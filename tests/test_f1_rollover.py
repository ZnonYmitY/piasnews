import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import Mock, patch

from scripts import build_f1_calendar_ics, build_hot_events, fetch_f1_calendar as calendar, fetch_f1_session_results as results, should_refresh


START = datetime(2026, 12, 6, 13, tzinfo=timezone.utc)
READY = START + timedelta(hours=2, minutes=15)
NOW = START + timedelta(days=18)
FINALE = {
    "id": "2026-round-23", "name": "Abu Dhabi Grand Prix", "country": "UAE",
    "race_start": START.isoformat(), "season": 2026,
}
OLD = {"season": 2026, "races": [FINALE]}
FUTURE = {"season": 2027, "races": [{"id": "2027-round-1", "race_start": "2027-03-14T15:00:00Z"}]}


class SeasonSwitchTest(unittest.TestCase):
    def test_switch_after_confirmation_or_expiry_but_never_during_race(self):
        for now, handled, expected in [
            (START, True, OLD), (READY, False, OLD), (READY, True, FUTURE),
            (READY + timedelta(hours=18), False, OLD), (NOW, False, FUTURE),
        ]:
            with self.subTest(now=now, handled=handled), patch.object(calendar, "fetch_season", side_effect=[OLD, FUTURE]):
                ref = "2026-round-23:race" if handled else None
                self.assertEqual(calendar.refresh_calendar(now, OLD, handled_ref=ref), expected)

    def test_provider_outage_does_not_roll_back_next_year(self):
        with patch.object(calendar, "fetch_season", side_effect=TimeoutError) as fetch:
            self.assertEqual(calendar.refresh_calendar(NOW, FUTURE), FUTURE)
            fetch.assert_called_once_with(2027, NOW)
        with patch.object(calendar, "fetch_season", side_effect=[OLD, ValueError("not published")]):
            self.assertEqual(calendar.refresh_calendar(NOW, OLD), OLD)

    def test_melbourne_dst_is_corrected_once_and_ics_uses_session_duration(self):
        meeting = {
            "year": 2027, "meeting_name": "Australian Grand Prix", "meeting_key": 1,
            "circuit_key": 10, "country_name": "Australia",
        }
        rows = [
            {"year": 2027, "meeting_key": 1, "session_name": name, "date_start": start}
            for name, start in zip(
                ["Practice 1", "Sprint Qualifying", "Sprint", "Qualifying", "Race"],
                [*calendar.MELBOURNE_2027_STARTS, "2027-04-04T05:00:00Z"],
            )
        ]
        rows[1]["date_end"] = "2027-04-02T07:14:00Z"
        for updated in (False, True):
            if updated:
                rows[1].update(date_start="2027-04-02T05:30:00Z", date_end="2027-04-02T06:14:00Z")
            data = calendar.openf1_calendar([meeting], rows, NOW, 2027)
            race = data["next_race"]
            self.assertEqual(race["race_start"], "2027-04-04T05:00:00Z")
            self.assertEqual(race["weekend_start"], "2027-04-02T01:30:00Z")
            sq = build_f1_calendar_ics.event_for_session(race, "sprint_qualifying")
            self.assertEqual((sq["start"], sq["end"]), ("20270402T053000Z", "20270402T061400Z"))

    def test_openf1_fallback_excludes_tests_and_cancellations(self):
        meeting = {
            "year": 2027, "meeting_name": "Bahrain Grand Prix", "meeting_key": 1,
            "circuit_key": 63, "country_name": "Bahrain",
        }
        meetings = [
            dict(meeting, meeting_key=2, meeting_name="Pre-Season Testing"),
            dict(meeting, meeting_key=3, is_cancelled=True), meeting,
        ]
        sessions = [
            {"year": 2027, "meeting_key": 1, "session_name": name, "date_start": f"2027-03-14T{hour}:00:00Z"}
            for hour, name in enumerate(["Practice 1", "Sprint Qualifying", "Sprint", "Qualifying", "Race"], 11)
        ]
        with patch.object(calendar, "fetch_json", side_effect=[{"MRData": {"RaceTable": {"Races": []}}}, meetings, sessions]):
            result = calendar.fetch_season(2027, NOW)
        self.assertEqual(result["race_count"], 1)
        self.assertEqual(result["next_race"]["name_zh"], "巴林大奖赛")
        self.assertEqual(result["next_race"]["race_start"], "2027-03-14T15:00:00Z")
        self.assertEqual(len(result["next_race"]["sessions"]), 5)
        with self.assertRaises(ValueError):
            calendar.openf1_calendar(meetings, sessions[:-1], NOW, 2027)


class SessionRecoveryTest(unittest.TestCase):
    def test_retry_deadline_applies_to_gate_and_daily_collection(self):
        for offset, expected in [(timedelta(hours=18), True), (timedelta(hours=18, seconds=1), False)]:
            now = READY + offset
            run, _ = should_refresh.decision(
                now=now, last_generated=now, calendar=OLD, daily_hour=7, daily_timezone="Asia/Shanghai",
                confirmation_minutes=15, force=False,
            )
            self.assertEqual(run, expected)
        provider = Mock(side_effect=AssertionError("outside retry window"))
        for source in (OLD, FUTURE):
            results.build_payload(source, {}, now=NOW, fetcher=provider)
        provider.assert_not_called()

    def test_abbreviated_country_and_historical_recovery(self):
        session = {
            "session_key": 11436, "date_start": START.isoformat(), "country_name": "United Arab Emirates",
            "session_name": "Race", "date_end": (START + timedelta(hours=2)).isoformat(),
        }
        valid = {"session_key": 11436, "driver_number": 81, "position": 2, "number_of_laps": 58}
        provider = Mock(side_effect=[
            [dict(session, is_cancelled=True), dict(session, session_name="Sprint"), session],
            [dict(valid, driver_number=4), dict(valid, session_key=11428), valid],
        ])
        payload = results.build_payload(OLD, {}, now=NOW, backfill=True, fetcher=provider)
        self.assertNotIn("country_name", provider.call_args_list[0].args[0])
        self.assertIn("session_key=11436", provider.call_args_list[1].args[0])
        self.assertEqual(payload["latest"]["position"], 2)
        self.assertTrue(payload["latest"]["archive_only"])
        self.assertNotIn("first_ranked_at", payload["latest"])
        self.assertEqual(payload["results"], [payload["latest"]])
        kept = results.build_payload(FUTURE, payload, now=NOW + timedelta(days=1), fetcher=provider)
        self.assertEqual(kept, payload)
        self.assertEqual(build_hot_events.structured_session_result_events(kept, FUTURE, "manual_dispatch", NOW), [])

    def test_rejects_ambiguous_or_distant_sessions(self):
        row = {"session_key": 11436, "date_start": START.isoformat()}
        self.assertIsNone(results.choose_session([row, dict(row, session_key=123)], START))
        self.assertIsNone(results.choose_session([row], START + timedelta(days=2)))


if __name__ == "__main__":
    unittest.main()
