"use strict";
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
let zh = localStorage.getItem("piasnewsLanguage") !== "en";
const t = (cn,en) => zh ? cn : en;
const names = {
  Australia:"澳大利亚",Australian:"澳大利亚",Chinese:"中国",Japanese:"日本",Bahrain:"巴林",
  "Saudi Arabian":"沙特阿拉伯",Miami:"迈阿密",Canadian:"加拿大",Monaco:"摩纳哥",Spanish:"西班牙",
  Barcelona:"巴塞罗那","Emilia Romagna":"艾米利亚-罗马涅",Austrian:"奥地利",British:"英国",
  Belgian:"比利时",Hungarian:"匈牙利",Dutch:"荷兰",Italian:"意大利",Azerbaijan:"阿塞拜疆",
  Singapore:"新加坡","United States":"美国","Mexico City":"墨西哥城","São Paulo":"圣保罗",
  Brazilian:"巴西","Las Vegas":"拉斯维加斯",Qatar:"卡塔尔","Abu Dhabi":"阿布扎比",
  "Bahrain Grand Prix in Malaysia":"巴林（马来西亚）",Portuguese:"葡萄牙",Turkish:"土耳其"
};
const raceName = (r) => esc(zh ? names[r.name] || r.name : r.name.replace(" Grand Prix in Malaysia"," (Malaysia)"));
const weekend = (d) => d.points+d.sprintPoints;
const podium = (r) => Number.isInteger(r.piastri.finish) && r.piastri.finish <= 3;
const position = (v) => v === 0 ? t("维修区","Pit") : Number.isInteger(v) ? "P"+v : esc(v ?? "—");
const pad = (n) => String(n).padStart(2,"0");
let archive, calendar, series, cursor, filters;
function schedule(){
  if (!calendar?.races?.length) return "";
  const fmt=new Intl.DateTimeFormat(zh?"zh-CN":"en-GB",{timeZone:"Asia/Shanghai",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false});
  const races=calendar.races.map(r=>`<tr><td><span class="round">R${pad(r.round)}</span>${esc(zh?r.name_zh:r.name)}</td><td>${esc(fmt.format(new Date(r.race_start)))}</td></tr>`).join("");
  return `<section class="weekends"><div class="heading"><h2>${calendar.season} · ${t("正赛赛历","Race calendar")}</h2><a class="subscribe" href="../data/full-season.ics">${t("导入日历","Add to calendar")} ↗</a></div>
    <p class="note">${t("北京时间 · 赛程可能调整，成绩核对后更新。","Beijing time · Schedule subject to change. Results appear after validation.")}</p>
    <table><tbody id="calendarRows">${races}</tbody></table></section>`;
}
function career(){
  const seasons=Object.values(archive);
  const rows=seasons.flatMap(s=>s.races);
  const firstWin=rows.find(r=>r.piastri.finish===1);
  const firstPodium=rows.find(podium);
  const milestone=r=>r.date.slice(0,4)+" "+raceName(r);
  return `<section class="weekends career"><div class="heading"><h2>${t("F1 生涯","F1 career")}</h2><span class="note">${rows[0].date.slice(0,4)} – ${rows.at(-1).date.slice(0,4)}</span></div>
    <div class="milestones">${[[seasons.reduce((a,s)=>a+s.standings.piastri.points,0),t("总积分","Points")],[rows.filter(podium).length,t("领奖台","Podiums")],[rows.filter(r=>r.piastri.finish===1).length,t("分站冠军","Wins")],[milestone(firstPodium),t("首次登台","First podium")],[milestone(firstWin),t("首胜","First win")]].map(([v,k])=>`<div><small>${k}</small><b>${v}</b></div>`).join("")}</div></section>`;
}
function compare(a,b,label) {
  const pct = a+b ? 100*a/(a+b) : 50;
  return '<div><div class="score"><b>'+a+'</b><span>'+label+'</span><b>'+b+'</b></div><div class="bar" aria-hidden="true"><span style="width:'+pct+'%"></span><i></i></div></div>';
}
function countWins(rows,key) {
  const matched=rows.filter(r=>[r.piastri[key],r.norris[key]].every(Number.isInteger));
  return [matched.filter(r=>r.piastri[key]<r.norris[key]).length,matched.filter(r=>r.norris[key]<r.piastri[key]).length];
}
function draw(){
  const svg=$("plot");
  if(!svg)return;
  const W=svg.clientWidth,H=svg.clientHeight, left=40,right=W-12,base=H-9;
  const max=Math.max(4,Math.ceil(Math.max(...series.flatMap(s=>[s.a,s.b]))/40)*40);
  const x=i=>left+(right-left)*i/Math.max(1,series.length-1);
  const y=p=>base-(base-12)*p/max;
  let html="";
  for(let i=0;i<=4;i++){
    const v=max*i/4;
    html+='<path d="M'+left+' '+y(v)+' H'+right+'" stroke="#e7e9ea"/><text text-anchor="end" x="31" y="'+(y(v)+4)+'">'+v+'</text>';
  }
  html+='<path d="M'+x(cursor)+' 4 V'+base+'" stroke="#888" stroke-dasharray="3 3"/>';
  for(const [key,color] of [["b","#557188"],["a","#f66b00"]]){
    const pts=series.map((s,i)=>x(i)+","+y(s[key])).join(" ");
    html+='<polyline points="'+pts+'" fill="none" stroke="'+color+'" stroke-width="3" stroke-linejoin="round"/>';
    html+='<circle cx="'+x(cursor)+'" cy="'+y(series[cursor][key])+'" r="5" fill="'+color+'" stroke="white" stroke-width="1.5"/>';
  }
  svg.innerHTML=html;
  const s=series[cursor];
  $("readout").innerHTML='<span>R'+pad(s.r.round)+' · '+raceName(s.r)+'</span><span><strong>PIA '+s.a+'</strong>　NOR '+s.b+'</span>';
  $("scrub").value=cursor;
  $("scrub").setAttribute("aria-valuetext",$("readout").innerText);
}
function showRows(filter) {
  const rows=series.map(s=>s.r).filter(filters[filter][1]);
  $("filters").querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-pressed",String(i===filter)));
  $("results").innerHTML=rows.map(r=>{
    const d=r.piastri, f=d.finish;
    const name=r.url && r.url.startsWith("https://www.formula1.com/") ? '<a target="_blank" rel="noopener noreferrer" href="'+esc(r.url)+'">'+raceName(r)+' ↗</a>' : raceName(r);
    return '<tr><td><span class="round">R'+pad(r.round)+'</span>'+name+'</td><td class="date">'+esc(r.date.slice(5).replace("-","/"))+'</td><td>'+position(d.qualifying)+'</td><td>'+position(d.grid)+'</td><td><span class="'+(podium(r)?"podium":"")+'">'+position(f)+'</span></td><td class="mate">'+position(r.norris.finish)+'</td><td>'+(d.sprint===null?"—":d.sprintPoints)+'</td><td><b>'+weekend(d)+'</b></td></tr>';
  }).join("") || '<tr><td colspan="8">'+t("没有符合条件的分站","No matching races")+'</td></tr>';
}
function render(){
  document.documentElement.lang=zh?"zh-CN":"en";
  const years=Object.keys(archive).reverse();
  if(calendar?.races?.length && !archive[calendar.season]) years.unshift(String(calendar.season));
  const requested=location.hash.replace(/^#(calendar-)?/,"");
  const year=years.includes(requested)?requested:Object.keys(archive).at(-1);

  document.title=year+" · Oscar Piastri | Piasnews";
  $("title").textContent=t("赛季数据","Season stats");
  $("home").textContent=t("← 返回首页","← News");
  $("language").textContent=t("EN","中");
  $("years").innerHTML=years.map(y=>'<a href="#'+y+'" '+(y===year?'aria-current="page"':'')+'>'+y+'</a>').join("");
  if(!archive[year]){
    $("content").innerHTML=schedule()+career();
    return;
  }
  const {standings,races}=archive[year],p=standings.piastri,n=standings.norris;
  const stats=[[p.points,t("积分","Points")],["P"+p.rank,t("排名","Rank")],[p.wins,t("胜场","Wins")],[races.filter(podium).length,t("领奖台","Podiums")],[races.filter(r=>r.piastri.grid===1).length,t("首位发车","P1 starts")]];
  let a=0,b=0;
  series=races.map(r=>({r,a:a+=weekend(r.piastri),b:b+=weekend(r.norris)}));
  cursor=series.length-1;
  const podiumCount=races.filter(podium).length;
  const headline=year==="2026"?t("从两次未发车，到收官三连台","Two missed starts. Three podiums to finish."):t(year+" 赛季 · "+races.length+" 站",year+" season · "+races.length+" races");
  const copy=year==="2026"?t("澳大利亚和中国两场正赛未能发车后，Oscar 在日本拿到亚军。拉斯维加斯站，他从第 17 位发车，最终登上领奖台。随后在卡塔尔拿到第三，阿布扎比拿到第二。最后三站贡献了全年 200 分中的 48 分。","After missing the starts in Australia and China, Oscar finished second in Japan. From 17th on the Las Vegas grid he climbed to third, before P3 in Qatar and P2 in Abu Dhabi. Those last three weekends delivered 48 of his 200 points."):t("Oscar Piastri 代表 McLaren 出战，"+podiumCount+" 次登上正赛领奖台。冲刺赛贡献 "+races.reduce((s,r)=>s+r.piastri.sprintPoints,0)+" 分。","Oscar Piastri recorded "+podiumCount+" Grand Prix podiums for McLaren and scored "+races.reduce((s,r)=>s+r.piastri.sprintPoints,0)+" points in Sprints.");
  const legend='<div class="legend"><span>Piastri</span><span>Norris</span></div>';
  filters=[[t("全部","All"),()=>true],[t("领奖台","Podiums"),podium],[t("冲刺周末","Sprints"),r=>r.piastri.sprint!==null],[t("未完赛 / 未发车等","DNF / DNS / DSQ"),r=>!Number.isInteger(r.piastri.finish)]];
  $("content").innerHTML=`
    <article class="hero"><div class="eyebrow">${year} &nbsp; / &nbsp; ${year==="2026"?t("年度回顾","YEAR IN REVIEW"):t("赛季概览","SEASON OVERVIEW")}</div>
      <h2>${headline}</h2><p>${copy}</p>
      <div class="stats">${stats.map(([v,label])=>'<div><strong>'+v+'</strong><small>'+label+'</small></div>').join("")}</div>
    </article>
    <div class="panels">
      <section class="panel"><div class="heading"><h2>${t("累计积分","Points progression")}</h2>${legend}</div>
        <svg id="plot" role="img" aria-label="${t("两位车手的累计积分曲线","Cumulative points by round")}"></svg>
        <input type="range" min="0" max="${cursor}" id="scrub" aria-label="${t("选择分站","Select round")}">
        <div class="line" id="readout"></div>
      </section>
      <section class="panel compare"><div class="heading"><h2>${t("队友对比","Head to head")}</h2>${legend}</div>
        ${compare(p.points,n.points,t("车手积分","Points"))}
        ${compare(...countWins(races,"qualifying"),t("排位领先","Qualifying"))}
        ${compare(...countWins(races,"finish"),t("正赛领先","Race finishes"))}
        <p class="note">${t("只比较两人都有数字名次的场次。排位按排位赛成绩计算，不含发车罚退。","Head to head counts only numeric results for both drivers. Qualifying excludes grid penalties.")}</p>
      </section>
    </div>
    <section class="weekends"><div class="heading"><h2>${t("分站成绩","Race results")}</h2><div class="filters" id="filters">${filters.map(([label])=>'<button>'+label+'</button>').join("")}</div></div>
      <table><thead><tr>${t(["分站","日期","排位","发车","正赛","NOR 正赛","冲刺分","总分"],["GP","Date","Qual.","Grid","Race","NOR","Sprint pts","Pts"]).map((s,i)=>'<th class="'+(i===1?"date":i===5?"mate":"")+'">'+s+'</th>').join("")}</tr></thead><tbody id="results"></tbody></table>
      <p class="note">${t("周末总分含冲刺赛积分。DNS 未发车，DNF 未完赛，DSQ 取消成绩。点击分站名可查看 F1 官方分类。","Points include Sprints. DNS did not start, DNF did not finish, DSQ disqualified. Linked rounds open official results.")}</p>
    </section>
    ${year===String(calendar?.season)?schedule():""}
    ${career()}
    <footer class="sources">${t("数据来源","Sources")}
    <a href="https://www.formula1.com/en/results/${year}/drivers/OSCPIA01/oscar-piastri">F1 · Piastri ↗</a>
    <a href="https://www.formula1.com/en/results/${year}/drivers/LANNOR01/lando-norris">F1 · Norris ↗</a>
    <a href="https://api.jolpi.ca/ergast/f1/${year}/constructors/mclaren/results.json?limit=100">Jolpica ↗</a>
    </footer>`;
  $("scrub").oninput=e=>{cursor=Number(e.target.value);draw()};
  $("plot").onpointermove=$("plot").onclick=e=>{
    const rect=$("plot").getBoundingClientRect();
    cursor=Math.min(series.length-1,Math.max(0,Math.round((e.clientX-rect.left-40)/(rect.width-52)*(series.length-1))));
    draw();
  };
  $("filters").querySelectorAll("button").forEach((el,i)=>el.onclick=()=>showRows(i));
  showRows(0);
  draw();
  if(location.hash==="#calendar-"+year) $("calendarRows")?.closest("section").scrollIntoView();
}
Promise.all(["seasons.json","../data/calendar.json"].map(path=>fetch(path,{cache:"no-store"}).then(res=>res.json()).catch(()=>null))).then(([data,plan])=>{
  calendar=plan;
  archive=data; render();
  $("language").onclick=()=>{zh=!zh;localStorage.setItem("piasnewsLanguage",zh?"zh":"en");render()};
  window.addEventListener("hashchange",render);
  window.addEventListener("resize",draw);
}).catch(()=>{$("content").textContent=t("赛季数据暂时无法读取，请刷新重试。","Could not load results. Refresh to retry.")});
