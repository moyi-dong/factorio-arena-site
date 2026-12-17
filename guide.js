"use strict";
(() => {
  const $ = (id) => document.getElementById(id),
    video = $("match"),
    range = $("timeline"),
    D = window.WATCH;
  const en = document.documentElement.lang === "en";
  const captions = en ? window.EN_CAPTIONS : D.captions;
  const chapters = en
    ? [
        [0, "The opening", "The silo and the starter kit"],
        [90, "Mining and power", "Four iron drills or five?"],
        [205, "Production and research", "From science packs to nests"],
        [458, "First nests", "How an attack begins"],
        [655, "The turret line", "When Sol adds guns"],
        [1260, "Labs under attack", "A swarm hits the east side"],
        [1450, "Breaking through", "The southern silo takes a hit"],
        [1662, "The last wave", "Watch the silo fall at normal speed"],
      ]
    : [
        [0, "蓝图开局", "发射井和开局物资"],
        [90, "采矿、炼铁和供电", "两边各开了几台矿机"],
        [205, "生产与研究", "从红色科技包到虫巢"],
        [458, "第一批虫巢落地", "巢为什么出现在对方家门口"],
        [655, "炮塔迎敌", "Sol 什么时候加建炮塔"],
        [1260, "实验室被袭", "虫群绕到工厂东侧"],
        [1450, "突破防线", "南方的井第一次受伤"],
        [1662, "最后一波", "原速看发射井陷落"],
      ];
  const clock = (t) =>
    [Math.floor(t / 60), Math.floor(t % 60)].map((n) => String(n).padStart(2, "0")).join(":");
  const transition = D.slow / 3;
  function filmTime(t) {
    return t <= D.slow ? t / 3 : transition + (t - D.slow);
  }
  function gameTime(t) {
    return Math.min(D.end, t < transition ? t * 3 : D.slow + (t - transition));
  }
  const pane = $("cinema");
  function seek(t) {
    video.currentTime = Math.max(0, Math.min(video.duration || filmTime(D.end), t));
    update();
  }
  function play() {
    const rect = pane.getBoundingClientRect();
    if (!document.fullscreenElement && (rect.top < 0 || rect.bottom > innerHeight))
      $("playback").scrollIntoView({ block: "start" });
    video.play().catch(() => {
      if (video.error)
        $("spoken").textContent = en
          ? "Could not open media/guide-en.mp4."
          : "请检查 media/guide.mp4 是否在网页目录中。";
    });
  }
  function toggle() {
    if (video.paused) play();
    else video.pause();
  }
  const buttons = chapters.map(([start, title, explain], i) => {
    const btn = document.createElement("button");
    btn.innerHTML =
      "<span><b>" +
      title +
      "</b><small>" +
      explain +
      "</small></span><time>" +
      clock(filmTime(start)) +
      "</time>";
    btn.onclick = () => {
      seek(filmTime(start));
      play();
    };
    $("chapters").append(btn);
    return btn;
  });
  document.querySelectorAll("[data-game]").forEach((button) => {
    button.onclick = () => {
      seek(filmTime(Number(button.dataset.game)));
      play();
    };
  });
  let last = -1;
  function update() {
    const t = video.currentTime,
      s = Math.floor(gameTime(t) + 1e-5);
    range.value = t;
    range.style.setProperty("--done", (100 * t) / Number(range.max) + "%");
    $("elapsed").textContent = clock(t);
    range.setAttribute(
      "aria-valuetext",
      en ? "Video " + clock(t) + ", game " + clock(s) : "视频 " + clock(t) + "，游戏 " + clock(s),
    );
    if (s === last) return;
    last = s;
    const i = chapters.findLastIndex(([start]) => s >= start);
    buttons.forEach((btn, j) => btn.setAttribute("aria-current", i === j ? "true" : "false"));
    $("spoken").textContent = captions.findLast(([t]) => t <= s)[1];
    $("gameclock").textContent = clock(s);
    const side = D.camera[s] === "n" ? "北方" : "南方";
    const base = D.camera[s] === "n" ? "North" : "South";
    $("where").textContent = en
      ? s >= Math.ceil(D.finale)
        ? "Sol wins at " + clock(D.finale) + " · South silo destroyed"
        : base + " · " + (s < D.slow ? "3× game speed" : "Real time")
      : s >= Math.ceil(D.finale)
        ? "27:56 南方发射井被毁，Sol 获胜"
        : "镜头在" + side + " · " + (s < D.slow ? "3 倍速" : "原速");
    const row =
      s === 0
        ? [
            [5000, 0, 0],
            [5000, 0, 0],
          ]
        : D.history[Math.min(s, Math.ceil(D.finale)) - 1];
    document.querySelectorAll(".teams p").forEach((p, j) => {
      const [hp, guns, nests] = row[j];
      p.textContent = en
        ? "Silo HP " +
          hp.toLocaleString("en-US") +
          " · " +
          guns +
          " loaded turrets · " +
          nests +
          " nests sent"
        : "井耐久 " + hp.toLocaleString("en-US") + "　有弹炮塔 " + guns + " 座　已投巢 " + nests + " 个";
    });
  }
  function duration() {
    range.max = Number.isFinite(video.duration) ? video.duration : filmTime(D.end) + 2;
    $("length").textContent = clock(+range.max);
    update();
  }
  let frameId;
  function refresh() {
    update();
    if (!video.paused) frameId = requestAnimationFrame(refresh);
  }
  function sync() {
    $("toggle").textContent = video.paused ? "▶" : "Ⅱ";
    $("toggle").setAttribute(
      "aria-label",
      en ? (video.paused ? "Play" : "Pause") : video.paused ? "播放" : "暂停",
    );
    cancelAnimationFrame(frameId);
    refresh();
  }
  $("toggle").onclick = toggle;
  video.onclick = toggle;
  $("back").onclick = () => seek(video.currentTime - 10);
  $("forward").onclick = () => seek(video.currentTime + 10);
  $("speed").onchange = (e) => {
    video.playbackRate = Number(e.target.value);
  };
  $("full").onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (pane.requestFullscreen) pane.requestFullscreen();
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  };
  document.addEventListener("fullscreenchange", () => {
    $("full").textContent = en
      ? document.fullscreenElement
        ? "Exit full screen"
        : "Full screen"
      : document.fullscreenElement
        ? "退出全屏"
        : "全屏";
  });
  range.oninput = () => seek(+range.value);
  video.onloadedmetadata = duration;
  video.ontimeupdate = video.onseeked = update;
  video.onplay = video.onpause = video.onended = sync;
  // Both language editions use the same edit, including the final speed change.
  const language = $("language"),
    alternate = language.href;
  language.addEventListener("click", () => {
    const link = new URL(alternate);
    link.searchParams.set("at", video.currentTime.toFixed(3));
    link.searchParams.set("rate", String(video.playbackRate));
    if (!video.paused) link.searchParams.set("play", "1");
    const section = [...document.querySelectorAll("main > section[id]")]
      .filter((el) => el.getBoundingClientRect().top <= 100)
      .at(-1);
    if (section) link.hash = section.id;
    language.href = link.href;
  });
  const params = new URLSearchParams(location.search);
  if (params.has("at")) {
    function resume() {
      const rate = params.get("rate");
      if ([...$("speed").options].some((o) => o.value === rate)) {
        $("speed").value = rate;
        video.playbackRate = Number(rate);
      }
      const saved = Number(params.get("at"));
      if (Number.isFinite(saved)) seek(saved);
      if (params.get("play") === "1") video.play().catch(() => {});
    }
    if (video.readyState >= 1) resume();
    else video.addEventListener("loadedmetadata", resume, { once: true });
  }
  video.controls = false;
  duration();
  sync();
})();
