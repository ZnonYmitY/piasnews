"""Card 2.0 views for the existing Piasnews digest. No fetching or model calls."""
from __future__ import annotations

import json
import re
import urllib.request
from datetime import datetime, timedelta, timezone
from urllib.parse import quote, urlsplit

from notify_feishu_refresh import item_map, parse_time

CST = timezone(timedelta(hours=8))
MISSING = datetime.min.replace(tzinfo=timezone.utc)
MAX_BYTES = 19_500  # allow room below the custom bot request limit


def clean(value, length=120):
    """Keep external headlines literal, including tags, mentions and Markdown."""
    text = " ".join(str(value or "").split())
    if len(text) > length:
        text = text[:length-1].rstrip() + "…"
    text = re.sub(r"(?<=[A-Za-z0-9])(?=[一-鿿])|(?<=[一-鿿])(?=[A-Za-z0-9])", " ", text)
    return re.sub(r"[&<>*~\[\]()#_`\\|!]", lambda m: f"&#{ord(m[0])};", text)


def url(value):
    raw = str(value or "").strip()
    try:
        parsed = urlsplit(raw)
        if parsed.scheme not in ("https", "http") or not parsed.hostname or parsed.username:
            return ""
    except ValueError:
        return ""
    return quote(raw, safe=":/?#%&=.+,;@-_~")


def plain(text):
    return {"tag": "plain_text", "content": text}


def md(text, size="normal", align="left"):
    return {"tag": "markdown", "content": text, "text_size": size, "text_align": align}


def muted(text):
    return f"<font color='grey'>{text}</font>"


def col(*elements, width="weighted", **options):
    column = dict(tag="column", width=width, direction="vertical", vertical_spacing="4px", elements=list(elements))
    if width == "weighted":
        column["weight"] = 1
    return {**column, **options}


def row(*columns):
    return dict(tag="column_set", flex_mode="none", horizontal_spacing="8px", columns=list(columns))


def button(label, link):
    return {"tag": "button", "text": plain(label + " ↗"), "width": "fill", "type": "default",
            "behaviors": [{"type": "open_url", "default_url": link}]}


def fold(title, elements):
    return {"tag": "collapsible_panel", "expanded": False, "vertical_spacing": "12px",
            "header": {"title": plain(title), "width": "fill", "background_color": "grey-50"},
            "elements": elements}


def stamp(time):
    return time.astimezone(CST).strftime("%m 月 %d 日 %H:%M") if time != MISSING else "时间待核实"


def card(title, color, sub, summary, elements):
    return {"schema": "2.0",
            "config": {"update_multi": True, "width_mode": "default", "summary": {"content": summary}},
            "header": {"title": plain(title), "template": color, "subtitle": plain(sub)},
            "body": {"direction": "vertical", "padding": "12px 12px 16px 12px",
                     "vertical_spacing": "16px", "elements": elements}}


def publication_count(payload, at):
    if at == MISSING:
        return None
    return sum(at - timedelta(hours=24) < parse_time(str(item["published_at"])) <= at
               for item in item_map(payload).values())


def metric(name, total, count):
    value = str(count) if count is not None else "—"
    return col(md(muted(name), "notation"),
               md(f"**<font color='orange'>{value}</font>**", "heading-1"),
               md(muted(f"当前收录 {total} 条"), "notation"), background_style="orange-50", padding="10px")


def story(label, item):
    link = url(item.get("url"))
    source = str(item.get("source") or "")
    if source.startswith(("https://", "http://")):
        source = (urlsplit(url(source)).hostname or "").removeprefix("www.")
    title = re.sub(r"^(?:X|Instagram) (?:发帖|转帖) @[^：:]+[：:]\s*", "", item.get("title") or "")
    published = parse_time(item.get("published_at"))
    time_text = published.astimezone(CST).strftime("%m/%d %H:%M") if published != MISSING else ""
    meta = " · ".join(x for x in (clean(source, 21), time_text) if x)
    line = f"**{label}**" + (f"   {muted(meta)}" if meta else "")
    return row(col(md(line, "notation"), md(clean(title) or "暂无内容")),
               *([col(md(f"[原文 ↗]({link})", "notation", "right"), width="48px")] if link else []))


def daily_card(summary, news, social, previous, at):
    sections = summary["sections"]
    news_count, social_count = (publication_count(p, at) for p in (news, social))
    info = []
    for k, label in (("news", "新闻"), ("social", "社媒")):
        data = sections[k]
        before = stamp(parse_time((previous.get(k) or {}).get("generated_at")))
        if before == "时间待核实":
            info.append(md(f"**{label}**  ·  缺少基准快照", "notation"))
            continue
        info.append(md(f"**{label}**  ·  相比 {before}\n"
                       f"新增收录 {data['new_count']}  ·  移出 {data['removed_count']}  ·  "
                       f"内容或翻译变更 {data['changed_count']}  ·  净变化 {data['count_delta']:+d}", "notation"))
    changes = "、".join(r["label"] for r in summary["changed_files"]) or "无变化"
    info.append(md(muted("更新模块  ·  " + clean(changes)), "notation"))
    page = summary["page_url"].rstrip("/") + "/"
    elements = [
        row(metric("新闻", sections["news"]["current_count"], news_count),
            metric("社媒", sections["social"]["current_count"], social_count)),
        story("最新新闻", sections["news"]["latest"]),
        story("最新社媒", sections["social"]["latest"]),
        fold("查看收录变化与对比时间", info),
        row(col(button("打开日报", page+"#daily")), col(button("浏览粉丝源", page+"#fan"))),
    ]
    summary_line = "Piasnews 每日更新"
    if at != MISSING:
        summary_line += f"｜近 24 小时发布 {news_count} 篇新闻、{social_count} 条社媒"
    return card("🏁 Piasnews 每日更新", "orange", stamp(at)+" 北京时间  ·  近 24 小时发布",
                summary_line, elements)


def ranked_row(event, page, compact=False):
    rank = int(event["rank"])
    items = event.get("items") or []
    anchor = next((it for it in items if it.get("item_id") == event.get("anchor_item_id")), {})
    source = url(anchor.get("url")) or next((url(i.get("url")) for i in items if url(i.get("url"))), "")
    title = event.get("hot_word_zh") or event.get("hot_word_en") or "未命名热点"
    if title.endswith("…") and str(anchor.get("title_zh") or "").startswith(title[:-1]):
        title = anchor["title_zh"]
    if title.count("“") == title.count("”") + 1 and title.endswith(("？", "！", "。")):
        title += "”"
    labels = {"官":"官方", "媒":"媒体", "粉":"粉丝"}
    meta = " / ".join(labels.get(k, clean(k, 10)) for k in event.get("source_labels", [])) or "未分类"
    detail = page + "#hot/" + quote(str(event["event_id"]), safe="") if event.get("event_id") else ""
    count = f"{len(items)} 条相关"
    if detail:
        count = f"[{count}]({detail})"
    if source and not compact:
        count += f"   [原文 ↗]({source})"
    color = "orange" if rank <= 3 else "grey"
    title = clean(title, 45 if compact else 84)
    return row(col(md(f"<font color='{color}'>**{rank:02d}**</font>", "heading-3"), width="28px"),
               col(md(f"**{title}**" if rank <= 3 else title), md(muted(meta) + "  ·  " + count, "notation")),
               col(md(f"**{int(event.get('heat') or 0)}**", "heading-3", "right"),
                   md(muted("热度"), "notation", "right"), width="38px"))


def hot_card(payload, events, page_url, compact=False):
    page = page_url.rstrip("/") + "/"
    rows = [ranked_row(e, page, compact) for e in events]
    elements = rows[:3] or [md("暂时没有上榜话题，稍后再来看看。")]
    if len(rows) > 3:
        first, last = events[3]["rank"], events[-1]["rank"]
        label = f"第 {first}–{last} 名" if first != last else f"第 {first} 名"
        elements.append(fold(f"查看{label}", rows[3:]))
    elements.append(button("打开完整热榜", page + "#hot"))
    ts = stamp(parse_time(payload.get("generated_at")))
    hours = int(payload.get("active_heat_hours") or 72)
    return card("🔥 Piasnews 今日热榜", "red", f"{ts} 北京时间  ·  近 {hours} 小时热度",
                f"Piasnews 今日热榜｜{len(rows)} 个话题", elements)


def encode(card_body):
    payload = json.dumps({"msg_type": "interactive", "card": card_body},
                         ensure_ascii=False, separators=(",", ":")).encode()
    if len(payload) > MAX_BYTES:
        raise OverflowError("Card exceeds the Feishu webhook size limit")
    return payload


def build_cards(summary, news, social, previous, hot, events):
    at = parse_time(hot.get("generated_at"))
    if at == MISSING:
        at = max(parse_time(payload.get("generated_at")) for payload in (news, social))
    daily = daily_card(summary, news, social, previous, at)
    ranking = hot_card(hot, events, summary["page_url"])
    try:
        encode(ranking)
    except OverflowError:
        ranking = hot_card(hot, events, summary["page_url"], compact=True)
    encode(daily)
    encode(ranking)
    return daily, ranking


def post_card(webhook_url, card_body):
    request = urllib.request.Request(webhook_url, data=encode(card_body),
                                     headers={"Content-Type": "application/json; charset=utf-8"})
    with urllib.request.urlopen(request, timeout=20) as response:
        result = json.load(response)
    if result.get("code", result.get("StatusCode")) != 0 or result.get("StatusCode", 0) != 0:
        raise RuntimeError(f"Feishu rejected the card (code {result.get('code',result.get('StatusCode'))})")
