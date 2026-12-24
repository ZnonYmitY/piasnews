import io
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import feishu_digest_cards as cards
import notify_feishu_daily as daily

NOW = "2026-12-24T11:26:24Z"


def topic(rank):
    return {"rank": rank, "heat": 95-rank, "event_id": "race-"+str(rank), "source_labels": ["官","媒"],
            "hot_word_zh": f"话题 {rank}", "anchor_item_id":"b",
            "items": [{"item_id":"a", "url":"https://example.org/other"},
                      {"item_id":"b", "url":"https://example.org/source"}]}


class DigestCards(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.out = self.root / "preview"
        before = self.root / "before"
        before.mkdir()
        self.hot = self.root / "hot.json"
        self.hot.write_text(json.dumps({"generated_at": NOW, "events":[topic(i) for i in range(10,0,-1)]
                                       + [dict(topic(11),hidden=True)]}))
        self.args = ["--before-dir",str(before),"--data-dir",str(self.root),"--hot-events",str(self.hot),
                     "--format","card","--webhook-url","https://example.org/secret"]
        for name in ["items.json","social.json"]:
            (before/name).write_text(json.dumps({"generated_at":"2026-12-17T02:56:04Z","items":[]}))
            (self.root/name).write_text(json.dumps({"generated_at":NOW,"items":[
                {"id":"x","title":"old","published_at":"2026-12-19T10:01:00Z"},
                {"id":"y","title":"new","published_at":NOW}]}))

    def test_preview_never_posts_and_preserves_visible_order(self):
        with patch("urllib.request.urlopen") as send:
            daily.main(self.args + ["--preview-dir",str(self.out)])
        send.assert_not_called()
        report = (self.out/"daily-card.json").read_text()
        self.assertIn("1 篇新闻、1 条社媒",report)
        self.assertIn("当前收录 2 条",report)
        self.assertIn("12 月 17 日 10:56",report)
        hot = (self.out/"hot-card.json").read_text()
        self.assertNotIn("话题 11",hot)
        self.assertNotIn("https://example.org/other",hot)
        self.assertEqual(hot.count("https://example.org/source"),10)
        self.assertLess(hot.index("race-1"),hot.index("race-2"))
        self.assertIn("查看第 4–10 名",hot)
        self.assertEqual(len(json.loads(hot)["card"]["body"]["elements"][3]["elements"]),7)
        self.assertLess(len(hot.encode()),20000)

    def test_two_posts_in_order(self):
        with patch("urllib.request.urlopen",side_effect=[io.BytesIO(b'{"code":0}'),io.BytesIO(b'{"StatusCode":0}')]) as send:
            daily.main(self.args)
        self.assertEqual(send.call_count,2)
        for call, name in zip(send.call_args_list, ["每日更新","今日热榜"]):
            payload = json.loads(call.args[0].data)
            self.assertEqual(payload["msg_type"],"interactive")
            self.assertEqual(payload["card"]["schema"],"2.0")
            self.assertIn(name,payload["card"]["header"]["title"]["content"])

    def test_api_rejection_stops_and_does_not_retry(self):
        for raw in [b'{"code":19012}',b'{"StatusCode":1}',b'{}']:
            with patch("urllib.request.urlopen",return_value=io.BytesIO(raw)) as send:
                with self.assertRaises(RuntimeError):
                    daily.main(self.args)
                send.assert_called_once()

    def test_window_boundaries_dedup_and_empty_ranking(self):
        rows = [{"id":str(i),"published_at":t} for i,t in enumerate(
            ["2026-12-23T11:26:24Z", NOW, "2026-12-24T11:26:25Z", "bad"])]
        self.assertEqual(cards.publication_count({"items":rows+rows},cards.parse_time(NOW)),1)
        result=cards.encode(cards.hot_card({},[],"https://example.org/")).decode()
        self.assertIn("暂时没有上榜话题", result)
        self.assertNotIn("collapsible_panel",result)

    def test_feed_markup_and_bad_urls_are_not_controls(self):
        item = topic(1)
        item["hot_word_zh"] = "<at id=all></at> [bad](https://example.org)"
        item["items"] = [{"item_id":"b","url":"javascript:alert(0)"}]
        data=cards.encode(cards.hot_card({},[item],"https://example.org/")).decode()
        for forbidden in ("<at ", "[bad](", "javascript:"):
            self.assertNotIn(forbidden,data)
        self.assertIn("#hot/race-1",data)
