import {
  createIcons,
  Settings,
  Users,
  BookOpen,
  FolderOpen,
  Cloud,
  Orbit,
  Atom,
  House,
  Play,
  ArrowLeft,
  Radio,
  Star,
  Box,
  FlaskConical,
  ScanLine,
  Leaf,
  Lightbulb,
  Notebook,
  Backpack,
  Lock,
  Check,
  X,
  Send,
  Satellite,
  AudioLines,
  Volume2,
  RotateCcw,
  Waves,
  Hammer,
  ChevronRight,
  Wind,
  Droplet,
  Wifi,
  TriangleAlert,
  Target,
  Map,
  Headphones,
  Mic,
  Sun,
  MessageCircle,
} from "lucide";
import { levels, clues, measure } from "./missions.js";
const icons = {
  Settings,
  Users,
  BookOpen,
  FolderOpen,
  Cloud,
  Orbit,
  Atom,
  House,
  Play,
  ArrowLeft,
  Radio,
  Star,
  Box,
  FlaskConical,
  ScanLine,
  Leaf,
  Lightbulb,
  Notebook,
  Backpack,
  Lock,
  Check,
  X,
  Send,
  Satellite,
  AudioLines,
  Volume2,
  RotateCcw,
  Waves,
  Hammer,
  ChevronRight,
  Wind,
  Droplet,
  Wifi,
  TriangleAlert,
  Target,
  Map,
  Headphones,
  Mic,
  Sun,
  MessageCircle,
};
const main = document.querySelector("main"),
  dialog = document.querySelector("dialog");
const icon = (name) => (name ? '<i data-lucide="' + name + '"></i>' : "");
const btn = (id, t, i = "", c = "", attr = "") =>
  '<button data-act="' +
  id +
  '" class="' +
  c +
  '" ' +
  attr +
  ">" +
  icon(i) +
  t +
  "</button>";
const gold = (id, t, i = "Play") => btn(id, t, i, "gold");
const logo = '<div class="logo"><span>AXIOM</span><b>公理</b></div>';
const robot = '<img src="./art/bot.webp" alt="KEPLER">';
const key = "axiom.1";
let memory = false;
function read(k, f) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
  } catch {
    memory = true;
    return f;
  }
}
function write(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    memory = true;
  }
}
const saves = read(key, [null, null, null]),
  prefs = read("preferences", { sound: true, motion: true });
let index = read("last", 0),
  s = saves[index],
  page = "cover",
  slot = 0,
  drag,
  ctx;
function save() {
  if (s) {
    saves[index] = s;
    write(key, saves);
    write("last", index);
  }
}
function openSave(i) {
  index = i;
  s = saves[i] || {
    n: 0,
    page: "cockpit",
    seen: [],
    parts: [],
    history: [],
    help: [0, 0, 0, 0, 0],
    ore: 0,
  };
  go(s.page);
}
function tone(freq = 480, duration = 0.09, delay = 0) {
  if (!prefs.sound || !window.AudioContext) return;
  ctx ??= new AudioContext();
  const t = ctx.currentTime + delay,
    g = ctx.createGain(),
    o = ctx.createOscillator();
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.055, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + duration);
}
function go(p) {
  dialog.close();
  if (p === "base" && page !== "base" && page !== "cover") s.beforeBase = page;
  page = p;
  if (p !== "cover") {
    s.page = p;
    save();
  }
  render();
}
function popup(title, body) {
  dialog.innerHTML =
    btn("close", "", "X", "close", 'aria-label="关闭"') +
    "<h2>" +
    title +
    "</h2>" +
    body;
  createIcons({ icons });
  if (!dialog.open) dialog.showModal();
}
function cover() {
  return `<div class="identity"><div>— 用科学，探索宇宙的真相 —</div>${logo}<div>星际科学调查局</div></div>
<div class="launch">${gold("new", "开始探索")}<div class="row">${btn("continue", "继续旅程", "FolderOpen")}${btn("saves", "选择存档", "Cloud")}</div></div>
<aside>${btn("settings", "设置", "Settings")}${btn("parents", "家长中心", "Users")}${btn("about", "关于游戏", "BookOpen")}</aside>
<footer><span>${icon("Orbit")}探索未知星球</span><span>${icon("Atom")}解决科学谜题</span><span>${icon("House")}建设科研基地</span></footer>`;
}
function header() {
  const back = {
    cockpit: "cover",
    field: "map",
    lab: "field",
    map: "cockpit",
    base: s.beforeBase || "cockpit",
  }[page];
  return `<header>${btn(back, "", "ArrowLeft", "", 'aria-label="返回"')}${logo}<strong>${{ cockpit: "飞船驾驶舱", map: "星际任务地图", field: "寂静行星", lab: levels[s.n]?.title, base: "科研基地" }[page]}</strong><div class="grow"></div><span>${icon("Box")}${s.ore}</span><span>${icon("Star")}${s.n}/5</span>${btn("settings", "", "Settings", "", 'aria-label="设置"')}</header>
 <nav>${btn("bag", "装备", "Backpack")}${btn("notes", "调查档案", "Notebook")}${btn("base", "基地", "House")}${btn("chat", robot + " KEPLER")}</nav>${memory ? "<small>存档暂时仅在本页有效</small>" : ""}`;
}
function cockpit() {
  return `<section class="report panel"><em>第一章　·　异常信号</em><h1>寂静行星</h1><p>${s.n === 5 ? "通信已恢复。来自另一个星系的脉冲，正指向失重实验室。" : s.n ? "调查进行中 · " + levels[s.n].goal : "「这里是 A-01 观测站……全员安全。主天线……」信号断了。调查员，我们得去看看。"}</p>
<div class="row">${btn("bag", s.ready ? "装备就绪" : "检查装备", s.ready ? "Check" : "Backpack")}${gold("map", "打开星图", "Orbit")}</div></section>`;
}
function mapView() {
  return `<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M16 51 Q30 66 45 31 T75 42 T92 28" /></svg>
${["寂静行星", "失重实验室", "双星观测站"].map((t, i) => btn(i ? "preview" + i : "brief", "<div></div>0" + (i + 1) + "　" + t, i ? "Lock" : "", "planet p" + i)).join("")}
<section class="mission panel"><div><em>CASE 01　·　寂静行星</em><p>${s.n === 5 ? "调查完成 · 未知信号已归档" : levels[s.n].goal}</p></div><div class="steps">${levels.map((l, i) => '<span class="' + (i < s.n ? "done" : i === s.n ? "current" : "") + '">' + (i < s.n ? "✓" : "0" + i) + "</span>").join("")}</div>${gold("brief", s.n === 5 ? "查看档案" : s.n ? "继续调查" : "开始任务")}</section>`;
}
function field() {
  return (
    clues
      .map(([name, , i, x, y], j) =>
        btn(
          "clue" + j,
          name + (s.seen.includes(j) ? " ✓" : ""),
          i,
          "pin " + (s.seen.includes(j) ? "" : "lit"),
          'style="left:' + x + "%;top:" + y + '%"',
        ),
      )
      .join("") +
    `<div class="objective panel"><em>0${s.n}　${levels[s.n].title}</em><p>${s.seen.length < 2 ? "检查现场线索　" + s.seen.length + "/2" : levels[s.n].goal}</p>${s.seen.length >= 2 ? gold("enter", s.n === 1 ? "进入实验舱" : s.n === 2 ? "连接支架" : s.n === 3 ? "维修通信塔" : "启动探测器") : btn("hint", "调查提示", "Lightbulb")}</div>`
  );
}
function base() {
  return `<section class="report panel"><em>科研基地　/　设施建设</em><h1>通信站　Lv.${s.built ? 2 : 1}</h1><p>${s.built ? "深空监听已开启。捕获三短一长的脉冲，方位指向失重实验室。" : "升级后可监听深空信号。完成寂静行星调查获得 80 份合金。"}</p>${s.built ? btn("preview1", "下一事件", "Orbit") : gold("build", "升级设施 · 60 合金", "Hammer")}</section>`;
}
const partIcons = [
  "Orbit",
  "Wind",
  "Droplet",
  "Box",
  "Orbit",
  "Hammer",
  "Volume2",
  "Radio",
  "Mic",
  "Satellite",
  "Hammer",
  "Volume2",
  "Wifi",
];
function lab() {
  const l = levels[s.n],
    r = s.result;
  return `<section class="bench panel"><div class="row"><h2>${l.goal}</h2>${btn("hint", "提示", "Lightbulb")}</div><p>${l.intro}</p>
 <div class="device"><div>${icon(s.n < 3 ? "AudioLines" : "Satellite")}${s.n < 3 ? "声源" : "发送"}</div>${wave(r && (s.n < 3 || s.parts[0] === "无线电发射器" || r[0]))}
 ${l.slots.map((name, i) => btn("slot" + i, "<small>" + name + "</small>" + (s.parts[i] || "＋"), "", slot === i ? "slot lit" : "slot", 'data-slot="' + i + '"')).join(wave(r && (s.n === 2 ? s.parts[0] !== "真空间隙" : s.parts[0] === "无线电发射器")))}
 ${wave(r?.[0])}<div>${icon(r?.[0] ? "AudioLines" : "Headphones")}接收</div></div>
 <div role="status" class="feedback ${r?.[0] ? "success" : ""}">${r ? (r[0] ? "✓ 收到信号　" : "未收到　") + r[1] : "点击或拖动下方组件，装入高亮位置"}</div>
 <div class="parts">${l.parts.map((p, i) => btn("part" + i, p, partIcons[[0, 0, 3, 6, 10][s.n] + i], "part", 'data-part="' + i + '"')).join("")}</div>
 <div class="row">${btn("reset", "重置", "RotateCcw")}${gold("test", "测试")}${s.passed ? gold("next", "继续", "ChevronRight") : ""}</div></section>`;
}
function wave(on) {
  return (
    '<svg class="wave ' +
    (on ? "active" : "") +
    '" viewBox="0 0 100 50" preserveAspectRatio="none"><path d="' +
    (on
      ? "M0 25 q6 -40 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0"
      : "M0 25H100") +
    '"/></svg>'
  );
}
function render() {
  document.body.classList.toggle("still", !prefs.motion);
  main.className = page;
  main.innerHTML =
    page === "cover"
      ? cover()
      : header() + { cockpit, map: mapView, field, lab, base }[page]();
  createIcons({ icons });
}
function choose(i, target = slot) {
  const l = levels[s.n];
  s.parts[target] = l.parts[i];
  slot = (target + 1) % l.slots.length;
  s.result = null;
  save();
  render();
}
function test() {
  const l = levels[s.n];
  if (!l.slots.every((_, i) => s.parts[i]))
    return popup("还缺一个组件", "<p>点击空位，再选择要安装的组件。</p>");
  const result = measure(s.n, s.parts);
  s.result = result;
  s.history.push({
    stage: s.n,
    concept: ["", "sound-medium", "solid-path", "radio-link", "transfer"][s.n],
    parts: [...s.parts],
    ok: result[0],
    help: s.help[s.n],
  });
  if (result[0]) {
    if (s.n === 1 && !s.history.some((h) => h.parts[0] === "真空"))
      result[1] += " 再抽成真空作对照。";
    if (s.n === 2) for (let i = 0; i < 3; i++) tone(260, 0.23, i * 0.3);
    else tone(660, 0.55);
  }
  const trials = s.history.filter((h) => h.stage === s.n);
  s.passed =
    trials.some((h) => h.ok) && (s.n !== 1 || trials.some((h) => !h.ok));
  if (s.n === 1 && s.passed) result[1] += " 对照完成！";
  save();
  render();
  if (!result[0] && trials.filter((h) => !h.ok).length % 3 === 0 && !s.passed)
    hint();
}
function showSlots() {
  popup(
    "选择存档",
    saves
      .map((v, i) =>
        btn(
          "save" + i,
          "存档 0" +
            (i + 1) +
            "　" +
            (v
              ? (levels[v.n]?.title || "已结案") + "　" + v.n + "/5"
              : "空白 · 新旅程"),
          "FolderOpen",
          "wide",
        ),
      )
      .join("") +
      (saves.every(Boolean)
        ? btn("replace", "重新开始当前存档", "RotateCcw")
        : ""),
  );
}
function settings() {
  popup(
    "设置",
    btn(
      "sound",
      "设备声音　" + (prefs.sound ? "开" : "关"),
      "Volume2",
      "wide",
    ) +
      btn(
        "motion",
        "动态效果　" + (prefs.motion ? "开" : "关"),
        "Sun",
        "wide",
      ) +
      "<p>提示音来自操作界面。实验声音来自接收端的监听器。</p>" +
      (page === "cover" ? "" : btn("cover", "保存并返回标题", "House")),
  );
}
function hint() {
  const n = s.n;
  if (n === 5)
    return popup(
      "KEPLER",
      s.built ? "在星图里查看下一次调查。" : "去基地升级通信站吧！",
    );
  let h = Math.min(s.help[n], 3);
  const list =
    page === "field" && s.seen.length < 2
      ? [
          "看看哪些设备还亮着。",
          "比较舱内和舱外。",
          "检查金色标记。",
          "点击坠落探测器和生态舱。",
        ]
      : levels[n].hints;
  if (page !== "field" || s.seen.length >= 2) s.help[n] = h + 1;
  else {
    h = s.scanHint || 0;
    s.scanHint = Math.min(3, h + 1);
  }
  save();
  popup(
    "KEPLER　·　提示 " + (h + 1) + "/4",
    "<p>" +
      list[h] +
      "</p>" +
      btn("close", "我来试试", "Check") +
      (h < 3 ? btn("hint", "再提示一点", "Lightbulb") : ""),
  );
}
function chat() {
  popup(
    "KEPLER　·　调查伙伴",
    '<p id="answer" role="status">' +
      (levels[s.n]?.goal || "任务已完成") +
      '。想问我什么？</p><form><input required maxlength="80" placeholder="例如，声音是什么？" aria-label="向伙伴提问" autocomplete="off">' +
      btn("ask", "发送", "Send") +
      "</form><p>仅限本次调查，不要输入个人信息。问题不会上传或存档。</p>" +
      btn("hint", "下一步提示", "Lightbulb"),
  );
}
const facts = [
  [
    /真空|太空|没.*空气|听不|寂静/,
    "声音靠物质的振动传播。真空里没有物质接力。这里的地表接近真空，空气传来的声音很弱。",
  ],
  [
    /无线电|电磁|天线/,
    "无线电波是电磁波，能穿过真空。接收器可以把信号变回数据。",
  ],
  [/金属|木|支架|固体/, "固体里的微粒也能传递振动。检查一下连接处有没有空隙。"],
  [/水|液体/, "水里的微粒也会传递振动，鲸的叫声就能在水下传播。"],
  [
    /声|振动|介质|空气/,
    "物体振动能产生声音。周围的空气、水或固体可以把振动传给邻近的部分，这就是声波的传播。",
  ],
  [
    /你好|你是谁|名字/,
    "我是 KEPLER，你的调查伙伴。我们可以一起看看仪器的读数。",
  ],
];
dialog.onsubmit = (e) => {
  e.preventDefault();
  const input = dialog.querySelector("input"),
    q = input.value.trim();
  input.value = "";
  if (/下一步|怎么做|提示|怎么办/.test(q)) return hint();
  dialog.querySelector("#answer").textContent =
    /电话|学校|地址|\d{5}|危险|爆炸/.test(q)
      ? "请保护个人信息，只在模拟设备里做实验。"
      : /结果|刚才|读数/.test(q) && s.result
        ? s.result[1]
        : facts.find(([pattern]) => pattern.test(q))?.[1] ||
          "我还不能确定。我们可以在实验台上只改变一个条件，比较两次读数。";
};
function notes() {
  const records = s.history
    .slice()
    .reverse()
    .map(
      (h) =>
        "<p>" +
        levels[h.stage].title +
        "　·　" +
        h.parts.join(" → ") +
        "　" +
        (h.ok ? "收到" : "未收到") +
        "</p>",
    )
    .join("");
  popup(
    "调查档案",
    (s.n === 5 ? "<h3>未知信号　··· ━</h3><p>" + levels[4].next + "</p>" : "") +
      s.seen
        .map((i) => "<p><b>" + clues[i][0] + "</b>　" + clues[i][1] + "</p>")
        .join("") +
      (s.guess ? "<p>最初的猜想 · " + s.guess + "</p>" : "") +
      (records || "<p>进行实验后，读数将自动记录在这里。</p>"),
  );
}
function act(a) {
  if (a === "ask") return;
  if (a !== "test" && a !== "sound") tone();
  if (a === "close") return dialog.close();
  if (a === "new") {
    const i = saves.indexOf(null);
    return i < 0 ? showSlots() : openSave(i);
  }
  if (a === "continue") return s ? openSave(index) : showSlots();
  if (a === "saves") return showSlots();
  if (a === "replace")
    return popup(
      "覆盖存档 0" + (index + 1) + "？",
      "<p>当前存档的调查进度将被清除。</p>" +
        btn("close", "取消") +
        btn("erase", "确认重新开始"),
    );
  if (a === "erase") {
    saves[index] = null;
    return openSave(index);
  }
  if (/^save\d/.test(a)) return openSave(+a[4]);
  if (a === "settings") return settings();
  if (a === "motion" || a === "sound") {
    prefs[a] = !prefs[a];
    write("preferences", prefs);
    render();
    return settings();
  }
  if (a === "parents")
    return popup(
      "家长中心",
      "<p>适合 10–12 岁亲子探索。建议每完成一个小任务就休息一下。可以问孩子「怎样知道声源还在振动？」</p><p>进度仅保存在本浏览器。KEPLER 使用本地预设回答。</p>" +
        (s
          ? "<p>当前存档 · 已完成 " +
            s.n +
            "/5　实验 " +
            s.history.length +
            " 次</p>"
          : ""),
    );
  if (a === "about")
    return popup(
      "关于 AXIOM",
      "<p>2486 年，星际科学调查局。和 KEPLER 一起，用实验解开宇宙中的谜团。</p><p>第一章 · 异常信号　/　可玩原型</p>",
    );
  if (a === "bag") {
    s.ready = true;
    save();
    render();
    return popup(
      "调查装备",
      "<p>✓ 气压计　·　检测舱内外气压</p><p>✓ 振动传感器　·　感知机械振动</p><p>" +
        (s.n === 5
          ? "✓ 无线电探测器　·　已解锁"
          : "无线电探测器　·　结案后解锁") +
        "</p>" +
        gold("close", "装备就绪", "Check"),
    );
  }
  if (a === "notes") return notes();
  if (a === "chat") return chat();
  if (a === "hint") return hint();
  if (a.startsWith("preview"))
    return popup(
      a.endsWith("1") ? "失重实验室" : "双星观测站",
      "<p>" +
        (a.endsWith("1") && s.n === 5
          ? "一颗螺丝悬停在实验室中央。引力消失了吗？"
          : "尚未开放调查。") +
        "</p>",
    );
  if (a === "brief")
    return s.n === 5
      ? notes()
      : s.n
        ? go("field")
        : popup(
            "Case 01　寂静行星",
            "<p>KEPLER　「求救信标来自这颗几乎没有大气的行星。先去查查，为什么基地突然失联了？」</p>" +
              btn("bag", s.ready ? "装备就绪" : "检查装备", "Backpack") +
              gold("land", "出发"),
          );
  if (a === "land") {
    s.n = 1;
    s.ready = true;
    return go("field");
  }
  if (a.startsWith("clue")) {
    const i = +a[4];
    if (!s.seen.includes(i)) s.seen.push(i);
    save();
    render();
    return popup(
      clues[i][0],
      "<p>" + clues[i][1] + "</p>" + btn("close", "记入档案", "Notebook"),
    );
  }
  if (a === "enter" && !s.guess)
    return popup(
      "KEPLER　·　你的猜想",
      "<p>电机在转，麦克风却没录到声音。你觉得是怎么回事？</p>" +
        btn("guess0", "电机没有振动") +
        btn("guess1", "周围空气太少"),
    );
  if (a.startsWith("guess"))
    s.guess = a === "guess0" ? "电机没有振动" : "周围空气太少";
  if (a === "enter" || a.startsWith("guess")) {
    slot = 0;
    return go("lab");
  }
  if (a.startsWith("slot")) {
    slot = +a[4];
    return render();
  }
  if (a.startsWith("part")) return choose(+a[4]);
  if (a === "reset") {
    s.parts = [];
    s.result = null;
    slot = 0;
    save();
    return render();
  }
  if (a === "test") return test();
  if (a === "next" && s.passed)
    return popup(
      s.n === 4 ? "未知信号" : "KEPLER　·　收到回复",
      "<p>" +
        levels[s.n].next +
        "</p>" +
        (s.n === 4
          ? "<p>获得无线电探测器、80 份合金和未知信号档案。</p>"
          : "") +
        gold("advance", s.n === 4 ? "结案并返回飞船" : "前往下一现场"),
    );
  if (a === "advance" && s.passed) {
    s.n++;
    s.parts = [];
    s.result = null;
    s.passed = false;
    if (s.n === 5) s.ore += 80;
    return go(s.n === 5 ? "cockpit" : "field");
  }
  if (a === "build") {
    if (s.built) return;
    if (s.ore < 60) return popup("合金不足", "先完成寂静行星调查。");
    s.ore -= 60;
    s.built = true;
    save();
    return render();
  }
  if (["cover", "map", "field", "base", "cockpit", "lab"].includes(a)) go(a);
}
document.onclick = (e) => {
  const b = e.target.closest("button");
  if (b) act(b.dataset.act);
};
main.onpointerdown = (e) => {
  const b = e.target.closest("[data-part]");
  if (!b) return;
  b.setPointerCapture(e.pointerId);
  drag = { b, x: e.clientX, y: e.clientY };
};
main.onpointermove = (e) => {
  if (!drag) return;
  const { b, x, y } = drag;
  b.style.transform =
    "translate(" + (e.clientX - x) + "px," + (e.clientY - y) + "px)";
  b.style.zIndex = 5;
};
main.onpointercancel = () => {
  if (drag) drag.b.removeAttribute("style");
  drag = null;
};
main.onpointerup = (e) => {
  if (!drag) return;
  const { b, x, y } = drag;
  main.onpointercancel();
  if (Math.hypot(e.clientX - x, e.clientY - y) < 8) return;
  const t = document
    .elementFromPoint(e.clientX, e.clientY)
    ?.closest("[data-slot]");
  if (t) choose(+b.dataset.part, +t.dataset.slot);
  else render();
};
render();
