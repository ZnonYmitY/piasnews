const I18N = {
  zh: {
    htmlLang: "zh-CN",
    toggle: "EN",
    ariaToggle: "Switch to English",
    navLabel: "相关链接",
    rss: "RSS",
    github: "GitHub",
    kicker: "OSCAR PIASTRI · 最近 7 天",
    pageTitle: "Oscar Piastri 粉丝日报",
    deck: "最近七天值得关注的比赛、车队与围场动态。",
    updateLabel: "数据更新时间",
    socialUpdateLabel: "X / IG 数据",
    socialMeta: (generated, latest) => `采集 ${generated}\n最新内容 ${latest}`,
    loadingUpdatedAt: "正在读取...",
    refresh: "刷新",
    retry: "重新加载",
    windowDefault: "最近 7 天",
    loadingNews: "正在加载新闻",
    noNewsCount: "没有新信息",
    verifiedCount: (count) => `${count} 条已核验信息`,
    updatedSuffix: "北京时间",
    dateRange: (start, end) => `${start} 至 ${end}`,
    readErrorTitle: "暂时无法读取日报",
    readErrorDefault: "请稍后刷新页面。",
    readError: (message) => `数据读取失败：${message}`,
    tabsLabel: "日报版本",
    hotTab: "热榜",
    hotTabSub: "官 · 媒 · 粉",
    dailyTab: "日报",
    dailyTabSub: "完整整理",
    fanTab: "粉丝源",
    fanTabSub: "X / IG",
    hotTitle: "热点排行",
    hotNote: "近 72 小时热度，最近 7 天关联信息",
    hotEmptyTitle: "暂无可展示热点",
    hotEmptyBody: "热点需要达到最低热度并具备可核验来源。",
    hotRelated: (count) => `${count} 条相关信息`,
    hotBack: "返回热榜",
    hotContentTitle: "官方与报道",
    hotDiscussionTitle: "粉丝讨论",
    hotDetailTabsLabel: "热点内容分类",
    hotSectionEmpty: "当前没有这一类内容。",
    hotVideoLabel: "播放原视频",
    hotHeat: "热度",
    sourceOfficial: "官",
    sourceMedia: "媒",
    sourceFan: "粉",
    topPick: "最值得看",
    officialUpdate: "官方动态",
    mediaMain: "媒体主线",
    anotherFocus: "另一关注",
    rumorReminder: "传闻提醒",
    rumorUnconfirmed: "目前没有官方确认。",
    dailySearchLabel: "搜索",
    dailySearchPlaceholder: "Search titles and original English article text",
    dailySearchHint: "正文按英文原文搜索，不翻译正文",
    dailySearchClear: "清除",
    dailySearchResults: (count) => `${count} 条匹配结果`,
    dailySearchEmpty: "没有匹配结果",
    todayFocus: "今日重点",
    reliableFirst: "可靠来源优先",
    reportStats: "本期统计",
    statTotal: "最近 7 天",
    statToday: "最近日新增",
    statOfficial: "官方",
    statMedia: "媒体",
    statSocial: "X / 粉丝源",
    statRumor: "传闻",
    topicMerge: "话题合并",
    topicCount: (count) => `${count} 个话题`,
    officialSection: "官方动态",
    officialSpotlightNote: "优先展示来自车手、车队与 F1 官方来源的更新",
    officialSpotlightLabel: "官方优先",
    mediaSection: "媒体报道",
    mediaCount: (count) => `${count} 条`,
    fanFeedTitle: "粉丝源",
    fanFeedNote: "X / IG 动态",
    fanFeedRights: "粉丝源内容引用自公开 X / IG 动态；如有侵权请联系删除。",
    fanFeedEmptyTitle: "暂无粉丝源动态",
    fanFeedEmptyBody: "当前没有可展示的 X / IG 发帖或转帖；未配置访问能力时不会展示账号库或伪造内容。",
    rumorRadar: "传闻雷达",
    rumorNote: "尚待官方确认",
    lookingBack: "往日回顾",
    historyLink: "查看历史来源",
    originalTitle: "原题",
    originalText: "英文原文",
    noRecentTitle: "最近 7 天没有新信息",
    noRecentBody: "不会用更早的内容填充日报。",
    officialBadge: "官方",
    rumorBadge: "传闻",
    fanBadge: "粉丝",
    categoryFallback: "其他动态",
    nextRace: "NEXT SESSION",
    round: (round, code) => `ROUND ${round} · ${code}`,
    weekendStart: (time) => `周末开始 ${time}`,
    qualifying: (time) => `排位 ${time}`,
    raceStart: (time) => `正赛 ${time} 北京时间`,
    sessionStart: (name, time) => `${name} ${time} 北京时间`,
    calendarUpdated: (time) => `赛历更新于 ${time} 北京时间`,
    countdownLabel: (name) => `距离${name}`,
    liveLabel: (name) => `${name}进行中`,
    countdownAria: (name) => `距离下一次${name}的倒计时`,
    countupAria: (name) => `${name}已开始的正计时`,
    countdownUnits: ["天", "时", "分", "秒"],
    sessionLabels: {
      practice_1: "一练",
      practice_2: "二练",
      practice_3: "三练",
      sprint_qualifying: "冲刺排位",
      sprint: "冲刺赛",
      qualifying: "排位赛",
      race: "正赛",
    },
    addRaceCalendar: "添加正赛",
    addWeekendCalendar: "添加比赛周末",
    addSeasonCalendar: "添加全年赛历",
    calendarActionsLabel: "日历操作",
    calendarLink: "查看 F1 官方赛历",
    footerText: "非比赛周每日更新；比赛周按赛段更新。展示最近 7 天可核验信息。",
    stats: "统计",
    admin: "历史审核台",
    categoryLabels: {
      race: "比赛动态",
      team: "车队与赛车",
      interview: "采访与观点",
      contract: "合同与商业",
      fan: "车迷与场外",
      rumor: "围场传闻",
      other: "其他动态",
    },
    categorySummaries: {
      race: "围绕比赛表现、策略、处罚或周末进程的报道。",
      team: "围绕 McLaren 赛车表现、升级与车队运作的报道。",
      interview: "来自车手、车队或围场相关人物的公开表达。",
      contract: "围绕合同、合作或商业关系的报道。",
      fan: "与车迷活动、社区或场外互动有关的信息。",
      rumor: "尚未得到官方确认，阅读时应与事实报道分开。",
      other: "与 Oscar Piastri 直接相关、但不属于主要赛道类别的信息。",
    },
  },
  en: {
    htmlLang: "en",
    toggle: "中",
    ariaToggle: "切换到中文",
    navLabel: "Related links",
    rss: "RSS",
    github: "GitHub",
    kicker: "OSCAR PIASTRI · LATEST 7 DAYS",
    pageTitle: "Oscar Piastri Fan Daily",
    deck: "Race, team, and paddock updates worth tracking from the latest seven days.",
    updateLabel: "Data updated",
    socialUpdateLabel: "X / IG data",
    socialMeta: (generated, latest) => `Generated ${generated}\nNewest item ${latest}`,
    loadingUpdatedAt: "Loading...",
    refresh: "Refresh",
    retry: "Reload",
    windowDefault: "Latest 7 days",
    loadingNews: "Loading news",
    noNewsCount: "No new items",
    verifiedCount: (count) => `${count} verified items`,
    updatedSuffix: "China Standard Time",
    dateRange: (start, end) => `${start} to ${end}`,
    readErrorTitle: "Unable to load the daily",
    readErrorDefault: "Please refresh later.",
    readError: (message) => `Data load failed: ${message}`,
    tabsLabel: "Report versions",
    hotTab: "Hot",
    hotTabSub: "Official · Media · Fan",
    dailyTab: "Daily",
    dailyTabSub: "Full brief",
    fanTab: "Fan Sources",
    fanTabSub: "X / IG",
    hotTitle: "Hot Topics",
    hotNote: "Heat from the latest 72 hours, with seven days of context",
    hotEmptyTitle: "No hot topics yet",
    hotEmptyBody: "Topics must pass the heat threshold and have verifiable sources.",
    hotRelated: (count) => `${count} related items`,
    hotBack: "Back to Hot",
    hotContentTitle: "Official & media",
    hotDiscussionTitle: "Fan discussion",
    hotDetailTabsLabel: "Topic content categories",
    hotSectionEmpty: "No items in this section.",
    hotVideoLabel: "Play original video",
    hotHeat: "Heat",
    sourceOfficial: "O",
    sourceMedia: "M",
    sourceFan: "F",
    topPick: "Top pick",
    officialUpdate: "Official",
    mediaMain: "Media line",
    anotherFocus: "Another focus",
    rumorReminder: "Rumor note",
    rumorUnconfirmed: "No official confirmation yet.",
    dailySearchLabel: "Search",
    dailySearchPlaceholder: "Search titles and original English article text",
    dailySearchHint: "Article-body search uses the original English text; bodies are not translated.",
    dailySearchClear: "Clear",
    dailySearchResults: (count) => `${count} matching results`,
    dailySearchEmpty: "No matching results",
    todayFocus: "Key Points",
    reliableFirst: "Reliable sources first",
    reportStats: "Report Stats",
    statTotal: "Latest 7 days",
    statToday: "Latest day",
    statOfficial: "Official",
    statMedia: "Media",
    statSocial: "X / Fan",
    statRumor: "Rumors",
    topicMerge: "Topic Merge",
    topicCount: (count) => `${count} topics`,
    officialSection: "Official Updates",
    officialSpotlightNote: "Prioritising driver, team, and Formula 1 official sources",
    officialSpotlightLabel: "Official first",
    mediaSection: "Media Coverage",
    mediaCount: (count) => `${count} items`,
    fanFeedTitle: "Fan Sources",
    fanFeedNote: "X / IG updates",
    fanFeedRights: "Fan-source items reference public X / IG posts. Remove on rights request.",
    fanFeedEmptyTitle: "No fan-source updates",
    fanFeedEmptyBody: "No X / IG posts or reposts are available right now. Without configured access, the page does not expose the account list or invent social items.",
    rumorRadar: "Rumor Radar",
    rumorNote: "Awaiting official confirmation",
    lookingBack: "Looking Back",
    historyLink: "View historical source",
    originalTitle: "Original title",
    originalText: "Original text",
    noRecentTitle: "No new information in the latest 7 days",
    noRecentBody: "Older items are not used as filler.",
    officialBadge: "Official",
    rumorBadge: "Rumor",
    fanBadge: "Fan",
    categoryFallback: "Other",
    nextRace: "NEXT SESSION",
    round: (round, code) => `ROUND ${round} · ${code}`,
    weekendStart: (time) => `Weekend starts ${time}`,
    qualifying: (time) => `Qualifying ${time}`,
    raceStart: (time) => `Race ${time} CST`,
    sessionStart: (name, time) => `${name} ${time} CST`,
    calendarUpdated: (time) => `Calendar updated ${time} CST`,
    countdownLabel: (name) => `Until ${name}`,
    liveLabel: (name) => `${name} live`,
    countdownAria: (name) => `Countdown to the next ${name}`,
    countupAria: (name) => `${name} elapsed time`,
    countdownUnits: ["d", "h", "m", "s"],
    sessionLabels: {
      practice_1: "Practice 1",
      practice_2: "Practice 2",
      practice_3: "Practice 3",
      sprint_qualifying: "Sprint Qualifying",
      sprint: "Sprint",
      qualifying: "Qualifying",
      race: "Race",
    },
    addRaceCalendar: "Add race",
    addWeekendCalendar: "Add weekend",
    addSeasonCalendar: "Add full season",
    calendarActionsLabel: "Calendar actions",
    calendarLink: "View official F1 calendar",
    footerText: "Daily updates off race weeks and session-based updates on race weeks. Shows seven days of verified information.",
    stats: "Stats",
    admin: "History console",
    categoryLabels: {
      race: "Race",
      team: "Team & Car",
      interview: "Interviews",
      contract: "Contract & Business",
      fan: "Fans & Off-track",
      rumor: "Rumors",
      other: "Other",
    },
    categorySummaries: {
      race: "Race, strategy, penalty, performance, or weekend-progress coverage.",
      team: "McLaren car performance, upgrades, or team-operations coverage.",
      interview: "Public comments from drivers, teams, or paddock figures.",
      contract: "Contract, sponsorship, partnership, or business coverage.",
      fan: "Fan activity, community, or off-track coverage.",
      rumor: "Unconfirmed information that should be separated from factual reporting.",
      other: "Oscar Piastri-related coverage outside the main categories.",
    },
  },
};

const state = {
  items: [],
  daily: null,
  history: [],
  social: null,
  hotEvents: null,
  calendar: null,
  displayRace: null,
  countdownTimer: null,
  generatedAt: null,
  activeMode: "hot",
  language: localStorage.getItem("piasnewsLanguage") || "zh",
  dailySearchQuery: "",
  hotDetailTab: "coverage",
  hotDetailEventId: null,
  analyticsReported: false,
};

const DIRECT_PIASTRI_RE = /\b(piastri|oscar|op81)\b/i;
const SESSION_ORDER = [
  "practice_1",
  "practice_2",
  "practice_3",
  "sprint_qualifying",
  "sprint",
  "qualifying",
  "race",
];
const SESSION_DURATIONS_MS = {
  practice_1: 60 * 60 * 1000,
  practice_2: 60 * 60 * 1000,
  practice_3: 60 * 60 * 1000,
  sprint_qualifying: 60 * 60 * 1000,
  sprint: 60 * 60 * 1000,
  qualifying: 60 * 60 * 1000,
  race: 2 * 60 * 60 * 1000,
};
const SESSION_KEYWORDS = {
  race: /\b(race|grand prix|gp|win|podium|points|strategy|pit|lap)\b/i,
  qualifying: /\b(qualifying|quali|q1|q2|q3|pole|grid)\b/i,
  sprint: /\b(sprint)\b/i,
  sprint_qualifying: /\b(sprint qualifying|sprint shootout|sq1|sq2|sq3)\b/i,
  practice_3: /\b(fp3|practice 3|final practice|third practice)\b/i,
  practice_2: /\b(fp2|practice 2|second practice|friday practice)\b/i,
  practice_1: /\b(fp1|practice 1|first practice|friday practice)\b/i,
};

const elements = {
  languageToggle: document.querySelector("#languageToggle"),
  brand: document.querySelector(".brand"),
  headerNav: document.querySelector(".header-links"),
  seasonLink: document.querySelector("#seasonLink"),
  raceSeasonLink: document.querySelector("#raceSeasonLink"),
  companionLink: document.querySelector("#companionLink"),
  kicker: document.querySelector(".kicker"),
  pageTitle: document.querySelector("#pageTitle"),
  reportDeck: document.querySelector(".report-deck"),
  updateLabel: document.querySelector(".update-label"),
  updatedAt: document.querySelector("#updatedAt"),
  socialUpdatedAt: document.querySelector("#socialUpdatedAt"),
  socialUpdateLabel: document.querySelector(".social-update-label"),
  windowLabel: document.querySelector("#windowLabel"),
  itemCount: document.querySelector("#itemCount"),
  loadingState: document.querySelector("#loadingState"),
  errorState: document.querySelector("#errorState"),
  errorTitle: document.querySelector("#errorState h2"),
  errorMessage: document.querySelector("#errorMessage"),
  refreshButton: document.querySelector("#refreshButton"),
  retryButton: document.querySelector("#retryButton"),
  raceBoard: document.querySelector("#raceBoard"),
  raceKicker: document.querySelector(".race-kicker"),
  raceRound: document.querySelector("#raceRound"),
  raceName: document.querySelector("#raceName"),
  raceLocation: document.querySelector("#raceLocation"),
  raceWeekend: document.querySelector("#raceWeekend"),
  raceStartTime: document.querySelector("#raceStartTime"),
  raceCalendarMeta: document.querySelector("#raceCalendarMeta"),
  countdownLabel: document.querySelector("#countdownLabel"),
  countdownGrid: document.querySelector(".countdown-grid"),
  countdownDays: document.querySelector("#countdownDays"),
  countdownHours: document.querySelector("#countdownHours"),
  countdownMinutes: document.querySelector("#countdownMinutes"),
  countdownSeconds: document.querySelector("#countdownSeconds"),
  calendarActions: document.querySelector(".calendar-actions"),
  addRaceCalendarLink: document.querySelector("#addRaceCalendarLink"),
  addWeekendCalendarLink: document.querySelector("#addWeekendCalendarLink"),
  addSeasonCalendarLink: document.querySelector("#addSeasonCalendarLink"),
  officialCalendarLink: document.querySelector("#officialCalendarLink"),
  reportShell: document.querySelector(".report-shell"),
  footerText: document.querySelector(".site-footer p"),
  footerLinks: [...document.querySelectorAll(".footer-links a")],
  tabs: [...document.querySelectorAll("[role=tab]")],
  panels: {
    hot: document.querySelector("#panel-hot"),
    daily: document.querySelector("#panel-daily"),
    fan: document.querySelector("#panel-fan"),
  },
};

function t() {
  return I18N[state.language] || I18N.zh;
}

function escapeHtml(value) {
  const node = document.createElement("span");
  node.textContent = String(value ?? "");
  return node.innerHTML;
}

function safeMediaUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    return url.protocol === "https:" ? url.href : "";
  } catch (_error) {
    return "";
  }
}

function formatDateTime(value) {
  if (!value) return state.language === "zh" ? "未知" : "Unknown";
  return new Intl.DateTimeFormat(state.language === "zh" ? "zh-CN" : "en-US", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

function formatItemTime(value) {
  return new Intl.DateTimeFormat(state.language === "zh" ? "zh-CN" : "en-US", {
    timeZone: "Asia/Shanghai",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

function formatRaceTime(value) {
  if (!value) return state.language === "zh" ? "时间待定" : "TBC";
  return new Intl.DateTimeFormat(state.language === "zh" ? "zh-CN" : "en-US", {
    timeZone: "Asia/Shanghai",
    month: "long",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

function padded(value) {
  return String(Math.max(0, value)).padStart(2, "0");
}

function categoryLabel(category) {
  return t().categoryLabels[category] || t().categoryLabels.other;
}

function categorySummary(category) {
  return t().categorySummaries[category] || t().categorySummaries.other;
}

function localizedTitle(item) {
  if (state.language === "zh") return item.title_zh || item.title;
  return item.title;
}

function localizedSummary(item) {
  if (state.language === "zh") return item.summary_zh || categorySummary(item.category);
  return item.summary || categorySummary(item.category);
}

function localizedAttribution(item) {
  if (state.language === "zh") return item.attribution_zh || "";
  return item.attribution || "";
}

function localizedCopyrightNotice(item) {
  if (state.language === "zh") return item.copyright_notice_zh || "";
  return item.copyright_notice || "";
}

function isSocialItem(item) {
  return item.source_type === "x" || item.source_type === "instagram";
}

function safeLink(item) {
  return `<a href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(localizedTitle(item))}</a>`;
}

function socialOriginalText(item) {
  const text = item.summary || item.title || "";
  return text.replace(/^X (post|repost) from @[^:]+:\s*/i, "").trim();
}

function itemBadge(item) {
  if (item.official) return `<span class="badge badge-official">${escapeHtml(t().officialBadge)}</span>`;
  if (isSocialItem(item) || item.category === "fan") return `<span class="badge badge-fan">${escapeHtml(t().fanBadge)}</span>`;
  if (item.category === "rumor" || !item.verified) return `<span class="badge badge-rumor">${escapeHtml(t().rumorBadge)}</span>`;
  return `<span class="badge">${escapeHtml(categoryLabel(item.category))}</span>`;
}

function section(title, body, note = "") {
  return `
    <section class="report-section">
      <header class="section-heading">
        <h2>${escapeHtml(title)}</h2>
        ${note ? `<p>${escapeHtml(note)}</p>` : ""}
      </header>
      ${body}
    </section>`;
}

function sessionName(key) {
  return t().sessionLabels?.[key] || key.replace(/_/g, " ");
}

function sessionEntriesForRace(race) {
  const sessions = race?.sessions || {};
  return SESSION_ORDER
    .map((key) => {
      const time = sessions[key] || (key === "race" ? race?.race_start : null);
      const start = new Date(time).getTime();
      const scheduledEnd = Date.parse(race.session_ends?.[key] || "");
      return {
        key,
        time,
        start,
        end: scheduledEnd > start ? scheduledEnd : start + (SESSION_DURATIONS_MS[key] || 60 * 60 * 1000),
      };
    })
    .filter((session) => session.time && Number.isFinite(session.start))
    .sort((a, b) => a.start - b.start);
}

function selectCountdownTarget(calendar, now = Date.now()) {
  const races = Array.isArray(calendar?.races) ? calendar.races : [];
  const targets = races.flatMap((race) => sessionEntriesForRace(race).map((session) => ({
    race,
    session,
    live: session.start <= now && now < session.end,
  })));
  return targets
    .filter((target) => now < target.session.end)
    .sort((a, b) => a.session.start - b.session.start)[0] || null;
}

function selectCountdownRace(calendar, now = Date.now()) {
  return selectCountdownTarget(calendar, now)?.race || null;
}

function setRaceDetails(race) {
  state.displayRace = race;
  const qualifying = race.sessions?.qualifying;
  const scheduleParts = [];
  if (race.weekend_start) scheduleParts.push(t().weekendStart(formatRaceTime(race.weekend_start)));
  if (qualifying) scheduleParts.push(t().qualifying(formatRaceTime(qualifying)));

  elements.raceKicker.textContent = t().nextRace;
  elements.raceRound.textContent = t().round(race.round, race.country_code);
  elements.raceName.textContent = state.language === "zh" ? race.name_zh || race.name : race.name;
  elements.raceLocation.textContent = [race.circuit, race.locality].filter(Boolean).join(" · ");
  elements.raceWeekend.textContent = scheduleParts.join(" · ");
  elements.raceStartTime.textContent = t().raceStart(formatRaceTime(race.race_start));
  elements.raceStartTime.dateTime = race.race_start;
  elements.raceCalendarMeta.textContent = t().calendarUpdated(formatDateTime(state.calendar.generated_at));
  elements.calendarActions.setAttribute("aria-label", t().calendarActionsLabel);
  elements.addRaceCalendarLink.href = "data/next-race.ics";
  elements.addRaceCalendarLink.setAttribute("download", `${race.id || "next-f1-race"}.ics`);
  elements.addRaceCalendarLink.textContent = t().addRaceCalendar;
  elements.addWeekendCalendarLink.href = "data/next-weekend.ics";
  elements.addWeekendCalendarLink.setAttribute("download", `${race.id || "next-f1-weekend"}-weekend.ics`);
  elements.addWeekendCalendarLink.textContent = t().addWeekendCalendar;
  elements.addSeasonCalendarLink.href = "data/full-season.ics";
  elements.addSeasonCalendarLink.setAttribute("download", `${race.season || state.calendar?.season || "f1"}-full-season.ics`);
  elements.addSeasonCalendarLink.textContent = t().addSeasonCalendar;
  const year = Number(state.calendar.season || race.season);
  elements.raceSeasonLink.href = Number.isInteger(year) ? `season/#calendar-${year}` : "season/";
  elements.raceSeasonLink.textContent = state.language === "zh" ? `查看 ${year} 赛历 →` : `${year} calendar →`;
  elements.officialCalendarLink.href = state.calendar.source?.official_calendar_url || race.official_url;
  elements.officialCalendarLink.textContent = t().calendarLink;
}

function updateRaceCountdown() {
  const target = selectCountdownTarget(state.calendar);
  if (!target) {
    elements.raceBoard.hidden = true;
    return;
  }
  const currentRace = target.race;
  if (currentRace.id !== state.displayRace?.id) setRaceDetails(currentRace);

  const now = Date.now();
  const sessionLabel = sessionName(target.session.key);
  const elapsedOrRemaining = Math.max(0, target.live ? now - target.session.start : target.session.start - now);
  const days = Math.floor(elapsedOrRemaining / 86400000);
  const hours = Math.floor((elapsedOrRemaining % 86400000) / 3600000);
  const minutes = Math.floor((elapsedOrRemaining % 3600000) / 60000);
  const seconds = Math.floor((elapsedOrRemaining % 60000) / 1000);

  elements.raceStartTime.textContent = t().sessionStart(sessionLabel, formatRaceTime(target.session.time));
  elements.raceStartTime.dateTime = target.session.time;
  elements.raceBoard.classList.toggle("is-live", target.live);
  elements.countdownLabel.textContent = target.live ? t().liveLabel(sessionLabel) : t().countdownLabel(sessionLabel);
  elements.countdownGrid.setAttribute(
    "aria-label",
    target.live ? t().countupAria(sessionLabel) : t().countdownAria(sessionLabel),
  );
  [elements.countdownDays, elements.countdownHours, elements.countdownMinutes, elements.countdownSeconds].forEach((node, index) => {
    node.textContent = padded([days, hours, minutes, seconds][index]);
  });
}

function renderRaceCountdown(calendar) {
  window.clearInterval(state.countdownTimer);
  state.countdownTimer = null;
  state.calendar = calendar;
  state.displayRace = null;
  const target = selectCountdownTarget(calendar);
  if (!target) {
    elements.raceBoard.hidden = true;
    return;
  }

  setRaceDetails(target.race);
  elements.raceBoard.hidden = false;
  updateRaceCountdown();
  state.countdownTimer = window.setInterval(updateRaceCountdown, 1000);
}

function itemText(item) {
  return [
    item.title,
    item.title_zh,
    item.summary,
    item.summary_zh,
    item.article_search_text,
    item.attribution,
    item.attribution_zh,
    item.source,
    item.category,
    categoryLabel(item.category),
    ...(Array.isArray(item.tags) ? item.tags : []),
  ].filter(Boolean).join(" ");
}

function normalizeSearchText(value) {
  return String(value || "").trim().toLocaleLowerCase();
}

function searchTokens(query) {
  return normalizeSearchText(query).split(/\s+/).filter(Boolean);
}

function searchItems(items, query) {
  const tokens = searchTokens(query);
  if (!tokens.length) return [];
  return items.filter((item) => {
    const text = normalizeSearchText(itemText(item));
    return tokens.every((token) => text.includes(token));
  });
}

function currentSessionKey(now = Date.now()) {
  const target = selectCountdownTarget(state.calendar, now);
  if (!target) return null;
  return target.live || target.session.start <= now + 30 * 60 * 1000 ? target.session.key : null;
}

function sessionIndex(key) {
  return SESSION_ORDER.indexOf(key);
}

function itemSessionKey(item) {
  const text = itemText(item);
  for (const key of [...SESSION_ORDER].reverse()) {
    if (SESSION_KEYWORDS[key].test(text)) return key;
  }
  return null;
}

function itemPriorityScore(item, now = Date.now()) {
  const publishedAt = new Date(item.published_at).getTime();
  const ageHours = Number.isFinite(publishedAt) ? Math.max(0, (now - publishedAt) / 3600000) : 72;
  let score = Math.max(0, 36 - ageHours) * 3;
  if (isDirectPiastriItem(item)) score += 45;
  if (item.official) score += 24;
  else if (item.verified) score += 12;
  if (item.category === "race") score += 28;
  if (item.category === "team") score += 12;
  if (item.category === "interview") score += 10;
  if (item.category === "rumor" || !item.verified) score -= 45;

  const activeSession = currentSessionKey(now);
  const itemSession = itemSessionKey(item);
  if (activeSession && itemSession) {
    const delta = sessionIndex(activeSession) - sessionIndex(itemSession);
    if (delta === 0) score += 38;
    else if (delta === 1) score += 12;
    else if (delta > 1) score -= delta * 18;
  }
  return score;
}

function sortedItems(items = state.items, options = {}) {
  if (options.priority) {
    return [...items].sort((a, b) => {
      const priorityDifference = itemPriorityScore(b) - itemPriorityScore(a);
      if (priorityDifference) return priorityDifference;
      return new Date(b.published_at) - new Date(a.published_at);
    });
  }
  return [...items].sort((a, b) => {
    const officialDifference = Number(b.official) - Number(a.official);
    if (officialDifference) return officialDifference;
    const verifiedDifference = Number(b.verified) - Number(a.verified);
    if (verifiedDifference) return verifiedDifference;
    return new Date(b.published_at) - new Date(a.published_at);
  });
}

function renderNewsItem(item, options = {}) {
  const originalTitle = state.language === "zh" && !isSocialItem(item) && item.title_zh && item.title_zh !== item.title
    ? `<p class="original-title"><strong>${escapeHtml(t().originalTitle)}：</strong>${escapeHtml(item.title)}</p>`
    : "";
  const originalSocial = state.language === "zh" && isSocialItem(item) && socialOriginalText(item)
    ? `<p class="original-title social-original"><strong>${escapeHtml(t().originalText)}：</strong>${escapeHtml(socialOriginalText(item))}</p>`
    : "";
  const attribution = localizedAttribution(item);
  const copyrightNotice = options.showRights === false ? "" : localizedCopyrightNotice(item);
  const summary = localizedSummary(item);
  const showSummary = !(state.language === "zh" && isSocialItem(item));
  return `
    <article class="news-item">
      <div class="news-item-top">
        <div class="news-item-meta">
          <strong>${escapeHtml(item.source)}</strong>
          <time datetime="${escapeHtml(item.published_at)}">${escapeHtml(formatItemTime(item.published_at))}</time>
        </div>
        ${itemBadge(item)}
      </div>
      <h3>${safeLink(item)}</h3>
      ${originalTitle}
      ${originalSocial}
      ${showSummary && summary ? `<p>${escapeHtml(summary)}</p>` : ""}
      ${attribution ? `<p class="item-attribution">${escapeHtml(attribution)}</p>` : ""}
      ${copyrightNotice ? `<p class="item-rights">${escapeHtml(copyrightNotice)}</p>` : ""}
    </article>`;
}

function socialItems() {
  const items = Array.isArray(state.social?.items) ? state.social.items : [];
  return sortedItems(items).filter(isSocialItem);
}

function dailySocialItems() {
  return socialItems().filter((item) => item.source_group !== "fan_watch");
}

function fanSourceItems() {
  return socialItems().filter((item) => item.source_group === "fan_watch" || !item.source_group);
}

function latestSocialPublishedAt() {
  const timestamps = socialItems()
    .map((item) => new Date(item.published_at).getTime())
    .filter((value) => Number.isFinite(value));
  if (!timestamps.length) return null;
  return new Date(Math.max(...timestamps)).toISOString();
}

function exactAnniversary() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Shanghai",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(state.generatedAt || Date.now()));
  const month = parts.find((part) => part.type === "month")?.value;
  const date = parts.find((part) => part.type === "day")?.value;
  return state.history.find((event) => {
    const [, eventMonth, eventDate] = event.date.split("-");
    return eventMonth === month && eventDate === date;
  });
}

function renderHistory() {
  const event = exactAnniversary();
  if (!event) return "";
  const title = state.language === "zh" ? event.title_zh || event.title : event.title;
  const summary = state.language === "zh" ? event.summary_zh || event.summary : event.summary;
  return section(
    t().lookingBack,
    `<article class="history-item">
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(summary)}</p>
      <a href="${escapeHtml(event.url)}" target="_blank" rel="noreferrer">${escapeHtml(t().historyLink)}</a>
    </article>`,
    event.date,
  );
}

function hotSourceBadge(label) {
  const map = {
    官: [t().sourceOfficial, "official"],
    媒: [t().sourceMedia, "media"],
    粉: [t().sourceFan, "fan"],
  };
  const [text, kind] = map[label] || [label, "media"];
  return `<span class="hot-source hot-source-${kind}" title="${escapeHtml(label)}">${escapeHtml(text)}</span>`;
}

function hotItemTitle(item) {
  return state.language === "zh" ? item.title_zh || item.summary_zh || item.title : item.title || item.summary;
}

function hotItemSummary(item) {
  return state.language === "zh" ? item.summary_zh || item.summary : item.summary || item.summary_zh;
}

function hotEventRouteId() {
  const hash = window.location.hash.slice(1);
  if (!hash.startsWith("hot/")) return null;
  try {
    return decodeURIComponent(hash.slice(4));
  } catch (_error) {
    return hash.slice(4);
  }
}

function renderHotItemMedia(item) {
  const videoUrl = safeMediaUrl(item.video_url);
  const poster = safeMediaUrl(item.video_poster_url || item.image_url);
  const imageUrl = safeMediaUrl(item.image_url);
  if (videoUrl) {
    return `<span class="hot-content-media hot-content-video" data-media-kind="video">
      ${poster ? `<img src="${escapeHtml(poster)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ""}
      <span class="hot-video-placeholder">▶</span>
      <span class="hot-video-action">▶ ${escapeHtml(t().hotVideoLabel)}</span>
    </span>`;
  }
  if (imageUrl) {
    return `<span class="hot-content-media" data-media-kind="image"><img src="${escapeHtml(imageUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`;
  }
  return "";
}

function renderHotContentItem(item) {
  const title = hotItemTitle(item);
  const summary = hotItemSummary(item);
  const label = item.source_type === "official" ? "官" : item.source_type === "fan" ? "粉" : "媒";
  const media = renderHotItemMedia(item);
  return `<a class="hot-content-card" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(title)}">
    <header>
      ${hotSourceBadge(label)}
      <strong>${escapeHtml(item.source || "Piasnews")}</strong>
      ${item.published_at ? `<time datetime="${escapeHtml(item.published_at)}">${escapeHtml(formatDateTime(item.published_at))}</time>` : ""}
    </header>
    <div class="hot-content-card-body">
      <div>
        <h3>${escapeHtml(title)}</h3>
        ${summary && summary !== title ? `<p>${escapeHtml(summary)}</p>` : ""}
      </div>
      ${media}
    </div>
  </a>`;
}

function renderHotFeed(items) {
  return items.length
    ? `<div class="hot-content-feed">${items.map(renderHotContentItem).join("")}</div>`
    : `<p class="hot-section-empty">${escapeHtml(t().hotSectionEmpty)}</p>`;
}

function renderHotDetail(event) {
  const title = state.language === "zh" ? event.hot_word_zh || event.hot_word_en : event.hot_word_en || event.hot_word_zh;
  const labels = (event.source_labels || []).map(hotSourceBadge).join("");
  const items = Array.isArray(event.items) ? event.items : [];
  const content = items.filter((item) => item.source_type !== "fan");
  const discussion = items.filter((item) => item.source_type === "fan");
  const defaultTab = content.length ? "coverage" : "discussion";
  if (state.hotDetailEventId !== event.event_id) {
    state.hotDetailEventId = event.event_id;
    state.hotDetailTab = defaultTab;
  } else if (
    (state.hotDetailTab === "coverage" && !content.length)
    || (state.hotDetailTab === "discussion" && !discussion.length)
  ) {
    state.hotDetailTab = defaultTab;
  }
  const activeItems = state.hotDetailTab === "discussion" ? discussion : content;
  const tabs = [
    content.length
      ? `<button class="hot-detail-tab${state.hotDetailTab === "coverage" ? " is-active" : ""}" type="button" role="tab" aria-selected="${state.hotDetailTab === "coverage"}" data-hot-detail-tab="coverage">
          ${escapeHtml(t().hotContentTitle)} <span>${content.length}</span>
        </button>`
      : "",
    discussion.length
      ? `<button class="hot-detail-tab${state.hotDetailTab === "discussion" ? " is-active" : ""}" type="button" role="tab" aria-selected="${state.hotDetailTab === "discussion"}" data-hot-detail-tab="discussion">
          ${escapeHtml(t().hotDiscussionTitle)} <span>${discussion.length}</span>
        </button>`
      : "",
  ].join("");
  return `<div class="hot-detail-page">
    <a class="hot-back-link" href="#hot">← ${escapeHtml(t().hotBack)}</a>
    <header class="hot-topic-hero">
      <span class="hot-detail-rank">${escapeHtml(event.rank)}</span>
      <div>
        <h1>${escapeHtml(title)}</h1>
        <div class="hot-detail-meta"><span class="hot-source-list">${labels}</span><strong>${escapeHtml(t().hotHeat)} ${escapeHtml(event.heat)}</strong></div>
      </div>
    </header>
    <div class="hot-detail-tabs" role="tablist" aria-label="${escapeHtml(t().hotDetailTabsLabel)}">
      ${tabs}
    </div>
    <section class="hot-detail-tabpanel" role="tabpanel" aria-label="${escapeHtml(state.hotDetailTab === "discussion" ? t().hotDiscussionTitle : t().hotContentTitle)}">
      ${renderHotFeed(activeItems)}
    </section>
  </div>`;
}

function renderHotEvent(event) {
  const title = state.language === "zh" ? event.hot_word_zh || event.hot_word_en : event.hot_word_en || event.hot_word_zh;
  const labels = (event.source_labels || []).map(hotSourceBadge).join("");
  const videoUrl = safeMediaUrl(event.video_url);
  const posterUrl = safeMediaUrl(event.video_poster_url || event.image_url);
  const imageUrl = safeMediaUrl(event.image_url);
  const media = videoUrl
    ? `<span class="hot-media hot-media-video" data-media-kind="video">${posterUrl ? `<img src="${escapeHtml(posterUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ""}<span>▶</span></span>`
    : imageUrl || posterUrl
      ? `<span class="hot-media" data-media-kind="image"><img src="${escapeHtml(imageUrl || posterUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`
      : "";
  return `
    <a class="hot-event${media ? " has-media" : ""}" data-event-id="${escapeHtml(event.event_id)}" href="#hot/${encodeURIComponent(event.event_id)}">
      <div class="hot-rank">${escapeHtml(event.rank)}</div>
      <div class="hot-event-main">
        <h3>${escapeHtml(title)}</h3>
        <span class="hot-related-link">${escapeHtml(t().hotRelated((event.items || []).length))} →</span>
      </div>
      <span class="hot-media-slot${media ? "" : " is-empty"}" aria-hidden="${media ? "false" : "true"}">${media}</span>
      <div class="hot-source-list" aria-label="来源">${labels}</div>
      <strong class="hot-score"><span>${escapeHtml(t().hotHeat)}</span>${escapeHtml(event.heat)}</strong>
    </a>`;
}

function renderHot() {
  const events = Array.isArray(state.hotEvents?.events) ? state.hotEvents.events : [];
  const routeEventId = hotEventRouteId();
  const routeEvent = routeEventId
    ? events.find((row) => row.event_id === routeEventId)
    : null;
  document.body.classList.toggle("hot-detail-mode", Boolean(routeEvent));
  if (!routeEvent) state.hotDetailEventId = null;
  if (!events.length) {
    return section(
      t().hotTitle,
      `<div class="empty-copy"><h2>${escapeHtml(t().hotEmptyTitle)}</h2><p>${escapeHtml(t().hotEmptyBody)}</p></div>`,
      t().hotNote,
    );
  }
  if (routeEvent) return renderHotDetail(routeEvent);
  return section(t().hotTitle, `<div class="hot-list">${events.map(renderHotEvent).join("")}</div>`, t().hotNote);
}

function dailyItems() {
  return sortedItems([...state.items, ...dailySocialItems()]);
}

function isDirectPiastriItem(item) {
  return DIRECT_PIASTRI_RE.test(itemText(item));
}

function groupByCategory(items = sortedItems()) {
  return items.reduce((groups, item) => {
    const key = item.category || "other";
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {});
}

function renderTopicCard(category, items) {
  return `
    <article class="topic-card">
      <header class="topic-card-header">
        <h3>${escapeHtml(categoryLabel(category))}</h3>
        <p>${escapeHtml(t().mediaCount(items.length))}</p>
      </header>
      <p class="topic-summary">${escapeHtml(categorySummary(category))}</p>
      <ul class="topic-links">
        ${items.map((item) => `<li>${safeLink(item)} · ${escapeHtml(item.source)}</li>`).join("")}
      </ul>
    </article>`;
}

function renderOfficialSpotlight(items) {
  const [lead, ...rest] = items;
  if (!lead) return "";
  const leadSummary = localizedSummary(lead);
  const secondary = rest.slice(0, 3).map((item) => `
    <li>
      <span>${escapeHtml(item.source)}</span>
      ${safeLink(item)}
      <time datetime="${escapeHtml(item.published_at)}">${escapeHtml(formatItemTime(item.published_at))}</time>
    </li>`).join("");

  return `
    <div class="official-spotlight">
      <article class="official-lead">
        <div class="official-lead-meta">
          <span>${escapeHtml(t().officialSpotlightLabel)}</span>
          <time datetime="${escapeHtml(lead.published_at)}">${escapeHtml(formatItemTime(lead.published_at))}</time>
        </div>
        <h3>${safeLink(lead)}</h3>
        ${leadSummary ? `<p>${escapeHtml(leadSummary)}</p>` : ""}
        <div class="official-source">${escapeHtml(lead.source)}</div>
      </article>
      ${secondary ? `<ul class="official-secondary">${secondary}</ul>` : ""}
    </div>`;
}

function renderDailySearch() {
  const query = state.dailySearchQuery;
  return `
    <div class="daily-search" role="search">
      <label for="dailySearchInput">${escapeHtml(t().dailySearchLabel)}<small>${escapeHtml(t().dailySearchHint)}</small></label>
      <div class="daily-search-control">
        <input
          id="dailySearchInput"
          type="search"
          autocomplete="off"
          placeholder="${escapeHtml(t().dailySearchPlaceholder)}"
          value="${escapeHtml(query)}"
        >
        <button class="daily-search-clear" type="button" ${query ? "" : "hidden"}>${escapeHtml(t().dailySearchClear)}</button>
      </div>
    </div>`;
}

function renderDailySearchResults(ordered) {
  const query = state.dailySearchQuery.trim();
  if (!query) return "";
  const results = searchItems(ordered, query);
  const body = results.length
    ? `<div class="news-list">${results.map(renderNewsItem).join("")}</div>`
    : `<div class="search-empty">${escapeHtml(t().dailySearchEmpty)}</div>`;
  return section(t().dailySearchLabel, body, t().dailySearchResults(results.length));
}

function renderDaily() {
  const ordered = dailyItems();
  if (!ordered.length) return `${renderDailySearch()}${renderEmpty()}`;
  const officialItems = ordered.filter((item) => item.official);
  const mediaItems = ordered.filter((item) => !item.official && item.category !== "rumor" && item.verified);
  const rumorItems = ordered.filter((item) => item.category === "rumor" || !item.verified);
  const focusItems = sortedItems(ordered, { priority: true })
    .filter((item) => item.category !== "rumor" && isDirectPiastriItem(item))
    .slice(0, 3);
  const groups = groupByCategory(ordered);
  const topicCards = Object.entries(groups)
    .sort(([, a], [, b]) => b.length - a.length)
    .map(([category, items]) => renderTopicCard(category, items))
    .join("");

  let html = renderDailySearch();
  html += renderDailySearchResults(ordered);
  if (state.dailySearchQuery.trim()) return html;
  html += focusItems.length
    ? section(
      t().todayFocus,
      `<ol class="focus-list">${focusItems.map((item) => `<li>${safeLink(item)} <span>· ${escapeHtml(item.source)}</span></li>`).join("")}</ol>`,
      t().reliableFirst,
    )
    : "";
  if (officialItems.length) {
    html += section(t().officialSection, renderOfficialSpotlight(officialItems), t().officialSpotlightNote);
  }
  html += section(t().topicMerge, `<div class="topic-grid">${topicCards}</div>`, t().topicCount(Object.keys(groups).length));
  if (mediaItems.length) {
    html += section(t().mediaSection, `<div class="news-list">${mediaItems.map(renderNewsItem).join("")}</div>`, t().mediaCount(mediaItems.length));
  }
  if (rumorItems.length) {
    html += section(t().rumorRadar, `<div class="news-list">${rumorItems.map(renderNewsItem).join("")}</div>`, t().rumorNote);
  }
  html += renderHistory();
  html += renderStats();
  return html;
}

function renderStats() {
  const latestDay = Array.isArray(state.daily?.days) ? state.daily.days[0] : null;
  const totalItems = state.daily?.total_items ?? state.items.length;
  const todayItems = latestDay?.total_new_items ?? 0;
  const officialItems = latestDay?.official_new_items ?? state.items.filter((item) => item.official).length;
  const mediaItems = latestDay?.media_new_items ?? state.items.filter((item) => !item.official).length;
  const socialItemsCount = Array.isArray(state.social?.items) ? state.social.items.length : 0;
  const rumorItems = latestDay?.rumor_new_items ?? state.items.filter((item) => item.category === "rumor" || !item.verified).length;
  const metrics = [
    [t().statTotal, totalItems],
    [t().statToday, todayItems],
    [t().statOfficial, officialItems],
    [t().statMedia, mediaItems],
    [t().statSocial, socialItemsCount],
    [t().statRumor, rumorItems],
  ];
  return section(
    t().reportStats,
    `<div class="data-grid">${metrics.map(([label, value]) => `
      <div class="metric">
        <strong>${escapeHtml(value)}</strong>
        <span>${escapeHtml(label)}</span>
      </div>`).join("")}</div>`,
  );
}

function renderFanFeed() {
  const social = fanSourceItems();
  if (social.length) {
    return section(
      t().fanFeedTitle,
      `<p class="feed-rights-notice">${escapeHtml(t().fanFeedRights)}</p>
      <div class="news-list">${social.map((item) => renderNewsItem(item, { showRights: false })).join("")}</div>`,
      t().mediaCount(social.length),
    );
  }
  return section(
    t().fanFeedTitle,
    `<div class="empty-copy">
      <h2>${escapeHtml(t().fanFeedEmptyTitle)}</h2>
      <p>${escapeHtml(t().fanFeedEmptyBody)}</p>
    </div>`,
    t().fanFeedNote,
  );
}

function renderEmpty() {
  return `<div class="empty-copy"><h2>${escapeHtml(t().noRecentTitle)}</h2><p>${escapeHtml(t().noRecentBody)}</p></div>`;
}

function render() {
  elements.panels.hot.innerHTML = renderHot();
  elements.panels.daily.innerHTML = renderDaily();
  elements.panels.fan.innerHTML = renderFanFeed();
}

function renderDailyPanel(preserveFocus = false) {
  const activeElement = document.activeElement;
  const shouldRestoreFocus = preserveFocus && activeElement?.id === "dailySearchInput";
  const selectionStart = shouldRestoreFocus ? activeElement.selectionStart : null;
  const selectionEnd = shouldRestoreFocus ? activeElement.selectionEnd : null;

  elements.panels.daily.innerHTML = renderDaily();

  if (shouldRestoreFocus) {
    const input = document.querySelector("#dailySearchInput");
    input?.focus();
    if (input && selectionStart !== null && selectionEnd !== null) {
      input.setSelectionRange(selectionStart, selectionEnd);
    }
  }
}

function setMode(mode, updateHash = true) {
  const normalizedMode = mode === "standard" || mode === "deep"
    ? "daily"
    : mode === "short"
      ? "hot"
      : mode;
  if (!elements.panels[normalizedMode]) return;
  state.activeMode = normalizedMode;
  if (normalizedMode !== "hot") document.body.classList.remove("hot-detail-mode");
  elements.tabs.forEach((tab) => {
    const active = tab.dataset.mode === normalizedMode;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  Object.entries(elements.panels).forEach(([key, panel]) => {
    panel.hidden = key !== normalizedMode;
  });
  if (updateHash) window.history.replaceState(null, "", `#${normalizedMode}`);
}

function updateMeta(generatedAt) {
  elements.updatedAt.textContent = `${formatDateTime(generatedAt)} ${t().updatedSuffix}`;
  elements.updatedAt.dateTime = generatedAt;
  const socialGeneratedAt = state.social?.generated_at;
  const latestSocialAt = latestSocialPublishedAt();
  elements.socialUpdatedAt.textContent = t().socialMeta(
    `${formatDateTime(socialGeneratedAt)} ${t().updatedSuffix}`,
    `${formatDateTime(latestSocialAt)} ${t().updatedSuffix}`,
  );
  elements.socialUpdatedAt.dateTime = socialGeneratedAt || "";
  elements.itemCount.textContent = state.items.length ? t().verifiedCount(state.items.length) : t().noNewsCount;
  if (state.items.length) {
    const dates = state.items.map((item) => item.daily_key).sort();
    elements.windowLabel.textContent = t().dateRange(dates[0], dates[dates.length - 1]);
  } else {
    elements.windowLabel.textContent = t().windowDefault;
  }
}

function applyStaticLanguage() {
  document.documentElement.lang = t().htmlLang;
  document.title = `Piasnews | ${t().pageTitle}`;
  elements.languageToggle.textContent = t().toggle;
  elements.languageToggle.setAttribute("aria-label", t().ariaToggle);
  elements.brand.setAttribute("aria-label", state.language === "zh" ? "Piasnews 首页" : "Piasnews home");
  elements.headerNav.setAttribute("aria-label", t().navLabel);
  elements.seasonLink.textContent = state.language === "zh" ? "赛季数据" : "Seasons";
  elements.companionLink.textContent = state.language === "zh" ? "AI 对话" : "AI chat";
  elements.kicker.textContent = t().kicker;
  elements.pageTitle.textContent = t().pageTitle;
  elements.reportDeck.textContent = t().deck;
  elements.updateLabel.textContent = t().updateLabel;
  elements.socialUpdateLabel.textContent = t().socialUpdateLabel;
  elements.refreshButton.textContent = t().refresh;
  elements.retryButton.textContent = t().retry;
  elements.errorTitle.textContent = t().readErrorTitle;
  if (!elements.errorMessage.textContent || elements.errorMessage.textContent === I18N.zh.readErrorDefault || elements.errorMessage.textContent === I18N.en.readErrorDefault) {
    elements.errorMessage.textContent = t().readErrorDefault;
  }
  elements.reportShell.setAttribute("aria-label", t().pageTitle);
  document.querySelector(".tabs").setAttribute("aria-label", t().tabsLabel);
  document.querySelector("#tab-hot span").textContent = t().hotTab;
  document.querySelector("#tab-hot small").textContent = t().hotTabSub;
  document.querySelector("#tab-daily span").textContent = t().dailyTab;
  document.querySelector("#tab-daily small").textContent = t().dailyTabSub;
  document.querySelector("#tab-fan span").textContent = t().fanTab;
  document.querySelector("#tab-fan small").textContent = t().fanTabSub;
  elements.countdownGrid.setAttribute("aria-label", t().countdownAria);
  [elements.countdownDays, elements.countdownHours, elements.countdownMinutes, elements.countdownSeconds].forEach((node, index) => {
    node.nextElementSibling.textContent = t().countdownUnits[index];
  });
  elements.footerText.textContent = t().footerText;
  elements.footerLinks[0].textContent = "JSON";
  elements.footerLinks[1].textContent = t().stats;
  elements.footerLinks[2].textContent = t().admin;

  if (!state.generatedAt) {
    elements.updatedAt.textContent = t().loadingUpdatedAt;
    elements.socialUpdatedAt.textContent = t().loadingUpdatedAt;
    elements.windowLabel.textContent = t().windowDefault;
    elements.itemCount.textContent = t().loadingNews;
  } else {
    updateMeta(state.generatedAt);
  }
  if (state.calendar) renderRaceCountdown(state.calendar);
  render();
  setMode(state.activeMode, false);
}

async function fetchJson(path, required = true) {
  const url = new URL(path, window.location.href);
  url.searchParams.set("v", Date.now());
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    if (!required) return null;
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

async function fetchOptionalJson(path) {
  try {
    return await fetchJson(path, false);
  } catch (_error) {
    return null;
  }
}

async function reportPageView() {
  if (state.analyticsReported) return;
  state.analyticsReported = true;
  const config = await fetchOptionalJson("data/runtime-config.json");
  const analyticsUrl = String(config?.analytics_url || "").replace(/\/$/, "");
  if (!analyticsUrl) return;

  let referrerHost = null;
  if (document.referrer) {
    try {
      referrerHost = new URL(document.referrer).hostname || null;
    } catch (_error) {
      referrerHost = null;
    }
  }

  try {
    await fetch(`${analyticsUrl}/analytics/view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: window.location.pathname, referrer_host: referrerHost }),
      keepalive: true,
    });
  } catch (_error) {
    // Analytics must never affect the fan daily.
  }
}

async function loadData() {
  elements.refreshButton.disabled = true;
  elements.loadingState.hidden = false;
  elements.errorState.hidden = true;
  Object.values(elements.panels).forEach((panel) => {
    panel.hidden = true;
  });

  try {
    const [itemsPayload, dailyPayload, historyPayload, calendarPayload, socialPayload, hotEventsPayload] = await Promise.all([
      fetchJson("data/items.json"),
      fetchJson("data/daily.json"),
      fetchOptionalJson("data/history.json"),
      fetchOptionalJson("data/calendar.json"),
      fetchOptionalJson("data/social.json"),
      fetchOptionalJson("data/hot-events.json"),
    ]);
    state.items = Array.isArray(itemsPayload.items) ? itemsPayload.items : [];
    state.daily = dailyPayload;
    state.history = Array.isArray(historyPayload?.events) ? historyPayload.events : [];
    state.social = socialPayload;
    state.hotEvents = hotEventsPayload;
    state.generatedAt = itemsPayload.generated_at || dailyPayload.generated_at;
    updateMeta(state.generatedAt);
    renderRaceCountdown(calendarPayload);
    render();
    elements.loadingState.hidden = true;
    setMode(state.activeMode, false);
  } catch (error) {
    elements.loadingState.hidden = true;
    elements.errorState.hidden = false;
    elements.errorMessage.textContent = t().readError(error.message);
  } finally {
    elements.refreshButton.disabled = false;
  }
}

elements.tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => setMode(tab.dataset.mode));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + elements.tabs.length) % elements.tabs.length;
    elements.tabs[nextIndex].focus();
    setMode(elements.tabs[nextIndex].dataset.mode);
  });
});

elements.languageToggle.addEventListener("click", () => {
  state.language = state.language === "zh" ? "en" : "zh";
  localStorage.setItem("piasnewsLanguage", state.language);
  applyStaticLanguage();
});

elements.refreshButton.addEventListener("click", loadData);
elements.retryButton.addEventListener("click", loadData);

elements.panels.daily.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement) || event.target.id !== "dailySearchInput") return;
  state.dailySearchQuery = event.target.value;
  renderDailyPanel(true);
});

elements.panels.daily.addEventListener("click", (event) => {
  if (!(event.target instanceof Element) || !event.target.classList.contains("daily-search-clear")) return;
  state.dailySearchQuery = "";
  renderDailyPanel();
  document.querySelector("#dailySearchInput")?.focus();
});

elements.panels.hot.addEventListener("error", (event) => {
  if (!(event.target instanceof HTMLImageElement)) return;
  const media = event.target.closest("[data-media-kind]");
  if (!media) return;
  if (media.dataset.mediaKind === "image") {
    media.hidden = true;
    return;
  }
  media.classList.add("is-media-unavailable");
}, true);

elements.panels.hot.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const tab = event.target.closest("[data-hot-detail-tab]");
  if (!tab) return;
  const nextTab = tab.dataset.hotDetailTab;
  if (!['coverage', 'discussion'].includes(nextTab) || nextTab === state.hotDetailTab) return;
  state.hotDetailTab = nextTab;
  elements.panels.hot.innerHTML = renderHot();
  elements.panels.hot.querySelector(`[data-hot-detail-tab="${nextTab}"]`)?.focus();
});

window.addEventListener("hashchange", () => {
  const mode = window.location.hash.slice(1).split("/")[0];
  if (elements.panels[mode]) {
    state.activeMode = mode;
    render();
    setMode(mode, false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }
});

const initialMode = window.location.hash.slice(1).split("/")[0];
if (elements.panels[initialMode]) state.activeMode = initialMode;
if (initialMode === "standard" || initialMode === "deep") state.activeMode = "daily";
if (initialMode === "short") state.activeMode = "hot";
applyStaticLanguage();
reportPageView();
loadData();
