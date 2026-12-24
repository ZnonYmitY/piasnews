#!/usr/bin/env python3
"""Fetch and normalize the current Formula 1 calendar for static publication."""

from __future__ import annotations

import argparse
import json
import sys
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any


if __package__:
    from .should_refresh import CONFIRMATION_MINUTES, SESSION_DURATIONS, SESSION_RETRY_WINDOW
else:
    from should_refresh import CONFIRMATION_MINUTES, SESSION_DURATIONS, SESSION_RETRY_WINDOW


OPENF1 = "https://api.openf1.org/v1"
OPENF1_SESSIONS = {
    "Practice 1": "practice_1",
    "Practice 2": "practice_2",
    "Practice 3": "practice_3",
    "Sprint Qualifying": "sprint_qualifying",
    "Sprint": "sprint",
    "Qualifying": "qualifying",
    "Race": "race",
}
API_TEMPLATE = "https://api.jolpi.ca/ergast/f1/{year}.json"
OFFICIAL_CALENDAR_TEMPLATE = "https://www.formula1.com/en/racing/{year}"
HTTP_TIMEOUT_SECONDS = 30

RACE_NAMES_ZH = {
    "Portuguese Grand Prix": "葡萄牙大奖赛",
    "Turkish Grand Prix": "土耳其大奖赛",
    "Mexican Grand Prix": "墨西哥城大奖赛",
    "Australian Grand Prix": "澳大利亚大奖赛",
    "Chinese Grand Prix": "中国大奖赛",
    "Japanese Grand Prix": "日本大奖赛",
    "Bahrain Grand Prix": "巴林大奖赛",
    "Saudi Arabian Grand Prix": "沙特阿拉伯大奖赛",
    "Miami Grand Prix": "迈阿密大奖赛",
    "Canadian Grand Prix": "加拿大大奖赛",
    "Monaco Grand Prix": "摩纳哥大奖赛",
    "Barcelona Grand Prix": "巴塞罗那-加泰罗尼亚大奖赛",
    "Austrian Grand Prix": "奥地利大奖赛",
    "British Grand Prix": "英国大奖赛",
    "Belgian Grand Prix": "比利时大奖赛",
    "Hungarian Grand Prix": "匈牙利大奖赛",
    "Dutch Grand Prix": "荷兰大奖赛",
    "Italian Grand Prix": "意大利大奖赛",
    "Spanish Grand Prix": "西班牙大奖赛",
    "Azerbaijan Grand Prix": "阿塞拜疆大奖赛",
    "Singapore Grand Prix": "新加坡大奖赛",
    "United States Grand Prix": "美国大奖赛",
    "Mexico City Grand Prix": "墨西哥城大奖赛",
    "São Paulo Grand Prix": "圣保罗大奖赛",
    "Las Vegas Grand Prix": "拉斯维加斯大奖赛",
    "Qatar Grand Prix": "卡塔尔大奖赛",
    "Abu Dhabi Grand Prix": "阿布扎比大奖赛",
}

COUNTRY_CODES = {
    "United States": "USA",
    "United Kingdom": "GBR",
    "United Arab Emirates": "ARE",
    "Portugal": "PRT",
    "Turkey": "TUR",
    "Australia": "AUS",
    "China": "CHN",
    "Japan": "JPN",
    "Bahrain": "BHR",
    "Saudi Arabia": "SAU",
    "USA": "USA",
    "Canada": "CAN",
    "Monaco": "MCO",
    "Spain": "ESP",
    "Austria": "AUT",
    "UK": "GBR",
    "Belgium": "BEL",
    "Hungary": "HUN",
    "Netherlands": "NLD",
    "Italy": "ITA",
    "Azerbaijan": "AZE",
    "Singapore": "SGP",
    "Mexico": "MEX",
    "Brazil": "BRA",
    "Qatar": "QAT",
    "UAE": "ARE",
}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--year", type=int, help="Pin the season instead of rolling over after the final race.")
    parser.add_argument("--now", help="Override current time with an ISO-8601 value.")
    parser.add_argument("--output", default="data/calendar.json", help="Output JSON path.")
    return parser.parse_args()


def parse_now(value: str | None) -> datetime:
    if not value:
        return datetime.now(timezone.utc)
    parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def fetch_json(url: str) -> Any:
    request = urllib.request.Request(
        url,
        headers={
            "User-Agent": "piasnews-calendar/1.0 (+https://github.com/ZnonYmitY/piasnews)",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(request, timeout=HTTP_TIMEOUT_SECONDS) as response:
        return json.loads(response.read().decode("utf-8"))


def session_datetime(session: dict[str, Any] | None) -> datetime | None:
    if not session or not session.get("date") or not session.get("time"):
        return None
    time_value = session["time"]
    parsed = datetime.fromisoformat(f"{session['date']}T{time_value}".replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def iso_value(value: datetime | None) -> str | None:
    if value is None:
        return None
    return value.isoformat().replace("+00:00", "Z")


def normalize_race(raw: dict[str, Any], year: int) -> dict[str, Any]:
    circuit = raw.get("Circuit") or {}
    location = circuit.get("Location") or {}
    race_start = session_datetime({"date": raw.get("date"), "time": raw.get("time")})
    sessions = {
        "practice_1": session_datetime(raw.get("FirstPractice")),
        "practice_2": session_datetime(raw.get("SecondPractice")),
        "practice_3": session_datetime(raw.get("ThirdPractice")),
        "sprint_qualifying": session_datetime(raw.get("SprintQualifying")),
        "sprint": session_datetime(raw.get("Sprint")),
        "qualifying": session_datetime(raw.get("Qualifying")),
        "race": race_start,
    }
    known_sessions = [value for value in sessions.values() if value is not None]
    race_name = str(raw.get("raceName") or "Formula 1 Grand Prix")
    country = str(location.get("country") or "")
    round_number = int(raw.get("round") or 0)

    return {
        "id": f"{year}-round-{round_number}",
        "season": year,
        "round": round_number,
        "name": race_name,
        "name_zh": RACE_NAMES_ZH.get(race_name, race_name),
        "country": country,
        "country_code": COUNTRY_CODES.get(country, country[:3].upper()),
        "locality": location.get("locality"),
        "circuit": circuit.get("circuitName"),
        "circuit_id": circuit.get("circuitId"),
        "weekend_start": iso_value(min(known_sessions) if known_sessions else race_start),
        "race_start": iso_value(race_start),
        "sessions": {key: iso_value(value) for key, value in sessions.items() if value is not None},
        "official_url": OFFICIAL_CALENDAR_TEMPLATE.format(year=year),
    }


def build_calendar(payload: dict[str, Any], now: datetime, year: int) -> dict[str, Any]:
    race_table = payload.get("MRData", {}).get("RaceTable", {})
    raw_races = race_table.get("Races") or []
    races = [normalize_race(raw, year) for raw in raw_races]
    return calendar_payload(races, now, year, "Jolpica F1 API", API_TEMPLATE.format(year=year))


def calendar_payload(
    races: list[dict[str, Any]], now: datetime, year: int, provider: str, api_url: str,
) -> dict[str, Any]:
    races = [race for race in races if race["race_start"]]
    races.sort(key=lambda race: race["race_start"])
    next_race = next(
        (race for race in races if datetime.fromisoformat(race["race_start"].replace("Z", "+00:00")) > now),
        None,
    )
    return {
        "generated_at": now.isoformat().replace("+00:00", "Z"),
        "season": year,
        "race_count": len(races),
        "next_race": next_race,
        "races": races,
        "source": {
            "provider": provider,
            "api_url": api_url,
            "official_calendar_url": OFFICIAL_CALENDAR_TEMPLATE.format(year=year),
        },
    }


def complete_weekend(sessions: dict[str, str]) -> bool:
    common = {"practice_1", "qualifying", "race"}
    return set(sessions) in (common | {"practice_2", "practice_3"}, common | {"sprint_qualifying", "sprint"})


# The 2027 Melbourne feed initially used Sunday's UTC+10 for Friday and Saturday
# (both still UTC+11). Only correct the exact published discrepancies. A revised
# upstream time must not be shifted again.
MELBOURNE_2027 = "https://www.formula1.com/en/racing/2027/australia"
MELBOURNE_2027_STARTS = {
    "2027-04-02T02:30:00Z": "2027-04-02T01:30:00Z",
    "2027-04-02T06:30:00Z": "2027-04-02T05:30:00Z",
    "2027-04-03T02:00:00Z": "2027-04-03T01:00:00Z",
    "2027-04-03T06:00:00Z": "2027-04-03T05:00:00Z",
}


def openf1_calendar(meetings: list, sessions: list, now: datetime, year: int) -> dict[str, Any]:
    if not isinstance(meetings, list) or not isinstance(sessions, list):
        raise ValueError("Invalid OpenF1 season response")
    weekends = {}
    durations = {}
    for row in sessions:
        key = OPENF1_SESSIONS.get(row.get("session_name"))
        if not key or row.get("is_cancelled") or row.get("year") != year:
            continue
        start = row.get("date_start")
        if not start:
            continue
        parsed = parse_now(start)
        if parsed.year != year:
            raise ValueError("Session outside the requested season")
        weekend = weekends.setdefault(row["meeting_key"], {})
        if key in weekend:
            raise ValueError("Duplicate OpenF1 session")
        weekend[key] = iso_value(parsed)
        if row.get("date_end"):
            duration = parse_now(row["date_end"]) - parsed
            if timedelta(0) < duration <= timedelta(hours=4):
                durations.setdefault(row["meeting_key"], {})[key] = duration

    races = []
    for meeting in meetings:
        name = meeting["meeting_name"]
        if meeting.get("year") != year or meeting.get("is_cancelled") or not name.endswith("Grand Prix"):
            continue
        times = weekends.get(meeting["meeting_key"], {})
        if not complete_weekend(times) or max(times.values()) != times["race"]:
            raise ValueError(f"Incomplete OpenF1 weekend: {name}")
        country = meeting["country_name"]
        correction = {}
        if name == "Australian Grand Prix" and year == 2027:
            corrected = {key: MELBOURNE_2027_STARTS.get(t, t) for key, t in times.items()}
            if times != corrected:
                times = corrected
                correction["timing_correction_url"] = MELBOURNE_2027
        ends = {
            key: iso_value(parse_now(times[key]) + duration)
            for key, duration in durations.get(meeting["meeting_key"], {}).items()
        }
        races.append({
            "season": year,
            "name": name,
            "name_zh": RACE_NAMES_ZH.get(name, name),
            "country": country,
            "country_code": COUNTRY_CODES.get(country, meeting.get("country_code")),
            "locality": meeting.get("location"),
            "circuit": meeting.get("circuit_short_name"),
            "circuit_id": f"openf1-{meeting['circuit_key']}",
            "weekend_start": min(times.values()),
            "race_start": times["race"],
            "sessions": times,
            "session_ends": ends,
            **correction,
            "official_url": OFFICIAL_CALENDAR_TEMPLATE.format(year=year),
        })
    if not races or len({race["race_start"] for race in races}) != len(races):
        raise ValueError("Missing or duplicate OpenF1 races")
    races.sort(key=lambda race: race["race_start"])
    for number, race in enumerate(races, 1):
        race.update(id=f"{year}-round-{number}", round=number)
    calendar = calendar_payload(races, now, year, "OpenF1", f"{OPENF1}/sessions?year={year}")
    calendar["source"]["meetings_url"] = f"{OPENF1}/meetings?year={year}"
    return calendar


PROVIDER_ERRORS = (OSError, ValueError, KeyError, TypeError, AttributeError)


def fetch_season(year: int, now: datetime) -> dict[str, Any]:
    try:
        payload = fetch_json(API_TEMPLATE.format(year=year))
        calendar = build_calendar(payload, now, year)
        rows = payload["MRData"]["RaceTable"]["Races"]
        if (
            rows and len(rows) == calendar["race_count"] == int(payload["MRData"].get("total", len(rows)))
            and all(complete_weekend(race["sessions"]) for race in calendar["races"])
        ):
            return calendar
        print(f"Jolpica {year} schedule incomplete, checking OpenF1.")
    except PROVIDER_ERRORS as exc:
        print(f"Jolpica {year} unavailable: {exc}", file=sys.stderr)
    return openf1_calendar(
        fetch_json(f"{OPENF1}/meetings?year={year}"),
        fetch_json(f"{OPENF1}/sessions?year={year}"),
        now, year,
    )


def refresh_calendar(
    now: datetime, previous: dict[str, Any], year: int | None = None, *, handled_ref: str | None = None,
) -> dict[str, Any]:
    if year is not None:
        return fetch_season(year, now)
    # A temporary upstream outage must not roll an already published season back.
    active_year = max(now.year, previous.get("season") or now.year)
    try:
        calendar = fetch_season(active_year, now)
    except PROVIDER_ERRORS:
        if previous.get("season") != active_year or not previous.get("races"):
            raise
        calendar = previous
    last_race = calendar["races"][-1]
    finale = parse_now(last_race["race_start"])
    # Give the last race the same confirmation and retry window as any other race.
    ready = finale + timedelta(minutes=SESSION_DURATIONS["race"] + CONFIRMATION_MINUTES)
    confirmed = handled_ref == f"{last_race['id']}:race"
    if now >= ready and (confirmed or now > ready + SESSION_RETRY_WINDOW):
        try:
            return fetch_season(active_year + 1, now)
        except PROVIDER_ERRORS as exc:
            print(f"Next season not yet available: {exc}", file=sys.stderr)
    return calendar


def main() -> int:
    args = parse_args()
    now = parse_now(args.now)
    output_path = Path(args.output)
    previous = json.loads(output_path.read_text()) if output_path.exists() else {}
    try:
        results_path = output_path.with_name("session-results.json")
        results = json.loads(results_path.read_text()) if results_path.exists() else {}
        latest = results.get("latest") or {}
        calendar = refresh_calendar(now, previous, args.year, handled_ref=latest.get("session_ref"))
    except PROVIDER_ERRORS as exc:
        if previous.get("races"):
            print(f"Calendar refresh failed; keeping {output_path}: {exc}", file=sys.stderr)
            return 0
        print(f"Calendar refresh failed and no fallback exists: {exc}", file=sys.stderr)
        return 1
    if calendar is previous:
        print(f"Keeping previous {calendar['season']} schedule after provider outage.")
        return 0
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(calendar, indent=2, ensure_ascii=False) + "\n")
    print(f"Fetched {calendar['race_count']} races for {calendar['season']} from {calendar['source']['provider']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
