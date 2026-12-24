"""Build compact season records. Publish only complete, reconciled snapshots."""
from __future__ import annotations

import argparse
import json
import re
import time
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/season/seasons.json"
DRIVERS = ("piastri", "norris")
CODES = {"W": "DNS", "R": "DNF", "D": "DSQ", "N": "NC", "F": "DNQ"}
ENDPOINTS = ("driverstandings", "results", "qualifying", "sprint")


def get(year, kind, cache=None):
    path = cache / f"{year}-{kind}.json" if cache else None
    if path and path.exists():
        return json.loads(path.read_text())["MRData"]
    prefix = "" if kind == "driverstandings" else "constructors/mclaren/"
    url = f"https://api.jolpi.ca/ergast/f1/{year}/{prefix}{kind}.json?limit=100"
    time.sleep(1.2)
    with urllib.request.urlopen(url, timeout=15) as response:
        return json.load(response)["MRData"]


def classification(row):
    label = row["positionText"]
    return int(label) if label.isdigit() else CODES[label]


def index_rows(data, field):
    return {
        (int(event["round"]), item["Driver"]["driverId"]): item
        for event in data["RaceTable"]["Races"] for item in event[field]
    }


def normalize(year, data):
    table = data["driverstandings"]["StandingsTable"]["StandingsLists"][0]
    standings = {
        r["Driver"]["driverId"]: {"rank": int(r["position"]), "points": int(r["points"]), "wins": int(r["wins"])}
        for r in table["DriverStandings"] if r["Driver"]["driverId"] in DRIVERS
    }
    qualifying = index_rows(data["qualifying"], "QualifyingResults")
    sprint = index_rows(data["sprint"], "SprintResults")
    results = index_rows(data["results"], "Results")
    races = []
    for event in data["results"]["RaceTable"]["Races"]:
        n = int(event["round"])
        if n != len(races) + 1 or int(event["season"]) != year:
            raise ValueError("Non-contiguous or wrong season")
        race = {"round": n, "date": event["date"], "name": event["raceName"].removesuffix(" Grand Prix")}
        for driver in DRIVERS:
            key = n, driver
            row = results[key]
            q = qualifying.get(key, {}).get("position")
            st = sprint.get(key)
            race[driver] = {
                "qualifying": int(q) if q and q.isdigit() else None,
                "grid": int(row["grid"]), "finish": classification(row),
                "points": int(row["points"]), "sprint": classification(st) if st else None,
                "sprintPoints": int(st["points"]) if st else 0,
            }
        races.append(race)
    if not races or int(table["round"]) != len(races):
        raise ValueError("Results and standings cover different rounds")
    season = {"standings": standings, "races": races}
    validate(season)
    return season


def validate(season):
    standings, races = season["standings"], season["races"]
    if not races or [r["round"] for r in races] != list(range(1, len(races) + 1)):
        raise ValueError("Missing race in season")
    for driver in DRIVERS:
        points = sum(r[driver]["points"] + r[driver]["sprintPoints"] for r in races)
        wins = sum(r[driver]["finish"] == 1 for r in races)
        if points != standings[driver]["points"] or wins != standings[driver]["wins"]:
            raise ValueError(f"Standings do not reconcile for {driver}")


def official_links(year, season, cache):
    """During archive import, check each weekend against both official driver pages."""
    for driver, code in zip(DRIVERS, ("OSCPIA01/oscar-piastri", "LANNOR01/lando-norris")):
        path = cache / f"{year}{code[:3]}.html" if cache else None
        if path and path.exists():
            html = path.read_text()
        else:
            with urllib.request.urlopen(f"https://www.formula1.com/en/results/{year}/drivers/{code}", timeout=20) as res:
                html = res.read().decode()
        rows = re.findall(r"<tr\b.*?</tr>", html, re.S)[1:]
        if len(rows) != len(season["races"]):
            raise ValueError("Missing Formula 1 result")
        for tr, race in zip(rows, season["races"]):
            cells = [re.sub("<[^>]*>", "", x).strip() for x in re.findall(r"<td.*?</td>", tr, re.S)]
            link = re.search(rf'href="(/en/results/{year}/races/\d+/[a-z0-9-]+/race-result)"', tr)[1]
            record = race[driver]
            # A retired car can still have a classified position (90% rule).
            # Match the driver page for finish status and retain the classification.
            if cells[-2] == "DNF" and isinstance(record["finish"], int):
                record["classified"] = record["finish"]
                record["finish"] = "DNF"
            if (cells[-2] != str(record["finish"]) or int(cells[-1]) != record["points"] + record["sprintPoints"]
                    or race.setdefault("url", "https://www.formula1.com" + link) != "https://www.formula1.com" + link):
                raise ValueError(f"Official result mismatch {year} {driver} round {race['round']}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--archive", action="store_true")
    parser.add_argument("--cache", type=Path)
    parser.add_argument("--output", type=Path, default=OUTPUT)
    args = parser.parse_args()
    seasons = json.loads(args.output.read_text()) if args.output.exists() else {}
    now = datetime.now(timezone.utc)
    if args.archive:
        years = range(2023, 2027)
    else:
        calendar = json.loads((ROOT / "data/calendar.json").read_text())
        year = calendar["season"]
        for archived in seasons.values():
            validate(archived)
        print(f"Verified {len(seasons)} seasons, {sum(len(s['races']) for s in seasons.values())} rounds")
        if year < 2027 or not any((r.get("session_ends", {}).get("race") or r["race_start"]) <= now.isoformat()
                                 for r in calendar["races"]):
            print("No new season results due")
            return
        years = [year]
    for year in years:
        data = {kind: get(year, kind, args.cache) for kind in ENDPOINTS}
        season = normalize(year, data)
        if args.archive:
            official_links(year, season, args.cache)
        if len(season["races"]) < len(seasons.get(str(year), {}).get("races", [])):
            raise ValueError("Refusing to truncate a season")
        seasons[str(year)] = season
        print(year, len(season["races"]), season["standings"])
    temp = args.output.with_suffix(".tmp")
    temp.write_text(json.dumps(seasons, ensure_ascii=False, indent=2) + "\n")
    temp.replace(args.output)


if __name__ == "__main__":
    main()
