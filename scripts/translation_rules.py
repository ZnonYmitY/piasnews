"""Shared glossary, manual translation rules and social formatting."""

from __future__ import annotations

import csv
import html
import re
from pathlib import Path
from typing import Any


URL_RE = re.compile(r"https?://\S+")
WHITESPACE_RE = re.compile(r"\s+")
ROOT = Path(__file__).resolve().parents[1]
DEFAULT_GLOSSARY_PATH = ROOT / "data" / "translation_glossary.csv"
DEFAULT_REVIEW_PATH = ROOT / "data" / "translation_review.csv"

TERM_REPLACEMENTS = (
    ("Oscar Piastri", "Oscar Piastri"),
    ("Piastri", "Piastri"),
    ("OP81", "OP81"),
    ("McLaren", "McLaren"),
    ("Formula 1", "Formula 1"),
    ("F1", "F1"),
    ("Grand Prix", "大奖赛"),
    ("Austrian GP", "奥地利大奖赛"),
    ("Austrian Grand Prix", "奥地利大奖赛"),
    ("Red Bull Ring", "Red Bull Ring"),
    ("qualifying", "排位赛"),
    ("Qualifying", "排位赛"),
    ("quali", "排位赛"),
    ("pole", "杆位"),
    ("practice", "练习赛"),
    ("FP1", "一练"),
    ("FP2", "二练"),
    ("FP3", "三练"),
    ("race", "正赛"),
    ("sprint", "冲刺赛"),
    ("podium", "领奖台"),
    ("team radio", "车队无线电"),
    ("Team Radio", "车队无线电"),
    ("helmet", "头盔"),
    ("Helmet", "头盔"),
    ("helmets", "头盔"),
    ("Helmets", "头盔"),
    ("Silverstone", "Silverstone"),
    ("British GP", "英国大奖赛"),
    ("British Grand Prix", "英国大奖赛"),
)


def clean_text(value: str | None) -> str:
    return WHITESPACE_RE.sub(" ", URL_RE.sub("", html.unescape(value or ""))).strip()


def approved_row(row: dict[str, str]) -> bool:
    return (row.get("status") or "").strip().lower() == "approved"


def load_glossary(path: Path | str = DEFAULT_GLOSSARY_PATH) -> tuple[tuple[str, str, bool], ...]:
    replacements: list[tuple[str, str, bool]] = [(source, target, True) for source, target in TERM_REPLACEMENTS]
    csv_path = Path(path)
    if csv_path.exists():
        with csv_path.open(newline="", encoding="utf-8") as handle:
            for row in csv.DictReader(handle):
                source = clean_text(row.get("source"))
                target = clean_text(row.get("target"))
                if not source or not target or not approved_row(row):
                    continue
                case_sensitive = (row.get("case_sensitive") or "").strip().lower() == "true"
                replacements.append((source, target, case_sensitive))
    # Longer phrases first prevents GP/Grand Prix from rewriting inside full race names.
    return tuple(sorted(replacements, key=lambda item: len(item[0]), reverse=True))


def replace_term(value: str, source: str, target: str, case_sensitive: bool) -> str:
    if case_sensitive:
        return value.replace(source, target)
    escaped = re.escape(source)
    if re.match(r"^[\w\s'’.-]+$", source):
        escaped = rf"(?<!\w){escaped}(?!\w)"
    return re.sub(escaped, target, value, flags=re.IGNORECASE)


def load_manual_translations(path: Path | str = DEFAULT_REVIEW_PATH) -> dict[str, str]:
    csv_path = Path(path)
    if not csv_path.exists():
        return {}
    translations: dict[str, str] = {}
    with csv_path.open(newline="", encoding="utf-8") as handle:
        for row in csv.DictReader(handle):
            source = clean_text(row.get("source_text"))
            target = clean_text(row.get("suggested_zh"))
            if source and target and approved_row(row):
                translations[source] = target
    return translations


def manual_translation_for(text: str, manual_translations: dict[str, str] | None) -> str | None:
    if not manual_translations:
        return None
    if text in manual_translations:
        return manual_translations[text]
    normalized_text = text.casefold()
    # Social posts often append media URLs, emojis, or hashtags. Let an
    # approved source_text cover that exact leading/body phrase without forcing
    # the review table to duplicate every post decoration.
    for source, target in sorted(manual_translations.items(), key=lambda item: len(item[0]), reverse=True):
        normalized_source = source.casefold()
        if len(source) >= 12 and (
            normalized_text.startswith(normalized_source) or normalized_source in normalized_text
        ):
            return target
    return None


def apply_glossary(value: str, glossary: tuple[tuple[str, str, bool], ...] | None = None) -> str:
    result = value
    for source, target, case_sensitive in glossary or load_glossary():
        result = replace_term(result, source, target, case_sensitive)
    result = result.replace("奥斯卡·Piastri(Oscar Piastri)", "Oscar Piastri")
    result = result.replace("奥斯卡・Piastri(Oscar Piastri)", "Oscar Piastri")
    result = re.sub(r"奥斯卡[·・]?Piastri(?:\(Oscar Piastri\))?", "Oscar Piastri", result)
    result = re.sub(r"皮亚斯特里(?:\(Piastri\))?", "Piastri", result)
    result = re.sub(r"麦克拉伦(?:\(McLaren\))?", "McLaren", result)
    result = re.sub(r"一级方程式(?:\(Formula 1\))?", "Formula 1", result)
    result = re.sub(r"\b[fF]1\b", "F1", result)
    result = result.replace("贝莫安", "谈到")
    result = result.replace("贝莫恩", "谈到")
    result = result.replace("Magicles", "没有“魔法”")
    result = result.replace("magicless", "没有“魔法”")
    result = result.replace("非常艰难的McLaren", "McLaren 的艰难")
    result = result.replace("迈凯伦", "McLaren")
    result = result.replace("皮亚斯特里", "Piastri")
    result = result.replace("奥斯卡·皮亚斯特里", "Oscar Piastri")
    result = result.replace("奥斯克", "Oscar")
    result = result.replace("一级方程式", "Formula 1")
    return clean_text(result)


def repair_translation_by_source(source_text: str, zh: str) -> str:
    source_lower = clean_text(source_text).casefold()
    if "britanya" in source_lower and "kask" in source_lower:
        return "Oscar Piastri 为英国大奖赛周末准备了三款头盔。"
    if "silverstone" in source_lower and "helmet" in source_lower and "weekend" in source_lower:
        return "Oscar Silverstone 周末特别头盔"
    if "newborn babies" in source_lower and ("proud mama" in source_lower or "mama" in source_lower):
        return "三款新头盔的骄傲妈妈"
    result = apply_glossary(zh)
    if "oscar" in source_lower:
        result = result.replace("奥斯卡奖", "Oscar")
        result = result.replace("奥斯卡", "Oscar")
        result = result.replace("奥斯克", "Oscar")
    if "helmet" in source_lower:
        result = result.replace("直升机", "头盔")
        result = result.replace("发射三个头盔", "发布三款头盔")
        result = result.replace("头盔周末", "头盔")
    if "silverstone" in source_lower:
        result = result.replace("银石", "Silverstone")
    if "british" in source_lower:
        result = result.replace("不列颠人", "英国")
        result = result.replace("英国人", "英国")
    if "weekend" in source_lower:
        result = result.replace("一周后", "周末")
        result = result.replace("一周", "周末")
    if "zak brown" in source_lower:
        result = result.replace("扎克·布朗", "Zak Brown")
        result = result.replace("扎克布朗", "Zak Brown")
        result = result.replace("扎克棕色", "Zak Brown")
        result = result.replace("Zak Brown书", "Zak Brown 的书")
    return clean_text(result)


def manual_headline_translation(text: str) -> str | None:
    lowered = text.lower()
    if "mark webber is now in talks with surprise midfield team over potential oscar piastri deal" in lowered:
        return "Mark Webber 正与一支意外的中游车队商谈潜在的 Oscar Piastri 转会"
    if "fia reaches oscar piastri decision after austrian gp investigation" in lowered:
        return "FIA 在奥地利站调查后作出 Oscar Piastri 裁定"
    if "fia clears oscar piastri following austrian grand prix investigation" in lowered:
        return "奥地利站调查后，FIA 认定 Oscar Piastri 无需处罚"
    if "oscar piastri issues mclaren 'evidence' in progress defence" in lowered:
        return "Oscar Piastri 以 McLaren 进步“证据”为近期表现辩护"
    if "oscar piastri leads lewis hamilton at the 2026 austrian grand prix" in lowered:
        return "2026 年奥地利大奖赛中，Oscar Piastri 跑在 Lewis Hamilton 前方"
    if "lando norris and oscar piastri agree about mclaren’s 2026 car as winless run continues" in lowered:
        return "McLaren 持续无胜，Lando Norris 与 Oscar Piastri 对 2026 赛车看法一致"
    if "lando norris and oscar piastri agree about mclaren's 2026 car as winless run continues" in lowered:
        return "McLaren 持续无胜，Lando Norris 与 Oscar Piastri 对 2026 赛车看法一致"
    if "everything went wrong" in lowered and "how piastri first silenced greats" in lowered:
        return "“一切都出了问题”：离奇失速原因解析；Piastri 如何先让名宿安静下来"
    if "as good as it gets for oscar piastri and lando norris in austria" in lowered:
        return "Oscar Piastri 与 Lando Norris 在奥地利已接近上限，但 McLaren 仍不够好"
    if "max verstappen transfer update" in lowered and "shock destination" in lowered:
        return "Max Verstappen 转会动态：在 Oscar Piastri 不确定性下，McLaren 成为意外下家"
    if "verstappen to leave red bull for mclaren" in lowered and "piastri to red bull" in lowered:
        return "Formula 1 传闻：Verstappen 可能离开 Red Bull 加盟 McLaren，Piastri 可能转投 Red Bull"
    if "mclaren’s piastri spotlights key progress with mcl40 after austrian gp friday" in lowered:
        return "奥地利大奖赛周五后，McLaren 车手 Piastri 强调 MCL40 的关键进步"
    if "mclaren's piastri spotlights key progress with mcl40 after austrian gp friday" in lowered:
        return "奥地利大奖赛周五后，McLaren 车手 Piastri 强调 MCL40 的关键进步"
    if all(token in lowered for token in ("monster", "piastri", "cans")):
        if "limited-edition" in lowered or "limited edition" in lowered:
            return "Monster 推出 Oscar Piastri 限量版 F1 联名罐"
        if "unveils" in lowered:
            return "Monster Energy 发布新的 Oscar Piastri 联名罐"
        return "Monster 推出 Oscar Piastri F1 联名罐"
    if "stewards make call" in lowered and "piastri" in lowered:
        return "F1 干事调查后决定是否处罚 Piastri、是否改写赛果"
    if all(token in lowered for token in ("piastri", "austria recovery", "reality check")):
        return "Piastri 奥地利站反弹，让 McLaren 与 Ferrari 看清现实差距"
    if "clear penalty" in lowered and "strong piastri signs" in lowered:
        return "“这明显该罚”：Max 再度点燃激烈对抗；Piastri 展现强势信号"
    if all(token in lowered for token in ("webber", "red bull move", "piastri")):
        return "Webber 准备推动 Piastri 转会 Red Bull"
    if all(token in lowered for token in ("piastri", "bemoans", "magicless", "mclaren")):
        return "Oscar Piastri 谈到 McLaren 的艰难处境：缺少“魔法”"
    if all(token in lowered for token in ("piastri", "reached its limit", "austria")):
        return "Piastri 承认 McLaren 在奥地利排位赛中已接近极限"
    if all(token in lowered for token in ("piastri", "qualifying", "seventh")):
        return "Piastri 奥地利排位赛获得第七"
    return None


def social_prefix(item: dict[str, Any]) -> str:
    platform = "Instagram" if item.get("source_type") == "instagram" else "X"
    kind = "转帖" if item.get("post_kind") == "repost" else "发帖"
    source = item.get("source") or ""
    return f"{platform} {kind} {source}："
