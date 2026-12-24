import json
import sys
import unittest
from pathlib import Path
from unittest.mock import Mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_seasons as seasons


class SeasonTests(unittest.TestCase):
    def test_archive_reconciles(self):
        archive = json.loads(seasons.OUTPUT.read_text())
        for year, count in zip(range(2023, 2027), [22, 24, 24, 23]):
            season = archive[str(year)]
            self.assertEqual(len(season["races"]), count)
            for driver in seasons.DRIVERS:
                total = sum(r[driver]["points"] + r[driver]["sprintPoints"] for r in season["races"])
                self.assertEqual(total, season["standings"][driver]["points"])
            self.assertTrue(all(r["url"].startswith("https://www.formula1.com/") for r in season["races"]))
        china = archive["2026"]["races"][1]["piastri"]
        self.assertEqual((china["finish"], china["sprintPoints"]), ("DNS", 3))

    def test_incomplete_snapshots_rejected(self):
        data = {kind: {"RaceTable": {"Races": []}} for kind in seasons.ENDPOINTS}
        data["driverstandings"] = {"StandingsTable": {"StandingsLists": [{"round": 1, "DriverStandings": []}]}}
        with self.assertRaises(ValueError):
            seasons.normalize(2027, data)
