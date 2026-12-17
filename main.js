"use strict";
const $ = (id) => document.getElementById(id),
  query = new URLSearchParams(location.search),
  expanded = Boolean(window.EXPANDED) && query.get("field") !== "4",
  dataDir = expanded ? "data/expanded/" : "data/",
  D = expanded ? window.EXPANDED : window.ARENA,
  names = D.names;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const fmt = (t) => [Math.floor(t / 60), Math.floor(t % 60)].map((x) => ("0" + x).slice(-2)).join(":");
const option = (key, title) => `<option value="${esc(key)}">${esc(title)}</option>`;
if (window.EXPANDED) {
  $("fields").hidden = false;
  $("fields").children[expanded ? 0 : 1].setAttribute("aria-current", "page");
}
if (expanded) {
  document.body.classList.add("expanded");
  $("field-size").textContent = "Eight";
  $("per-player").textContent = D.board[0].history.length - 1;
  $("pairs").textContent = (D.board.length * (D.board.length - 1)) / 2;
  $("reuse").textContent =
    "The expanded table reuses the original 60 results and adds 220 new games. All ratings start over at 1500. Each group of four practiced separately.";
  for (const a of document.querySelectorAll('a[href^="data/"]'))
    a.setAttribute("href", dataDir + a.getAttribute("href").slice(5));
}
const movie = $("movie"),
  modal = $("screen");
function play(src) {
  $("hero").pause();
  movie.src = "media/" + src + ".mp4";
  modal.showModal();
  movie.play().catch(() => {});
}
modal.onclose = () => {
  movie.pause();
  movie.removeAttribute("src");
  movie.load();
};
$("watch").onclick = () => play("film");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) $("hero").pause();
$("numbers").textContent = D.count.R + " RANKED / " + D.board.reduce((v, p) => v + p.w, 0) + " DECIDED";
const maxElo = Math.ceil(D.board[0].elo / 100) * 100;
$("scale").textContent = maxElo;
$("rank").innerHTML = D.board
  .map(
    (p, i) => `<button class="row entrant" data-player="${p.id}" title="Inspect skills">
  <span class="index">0${i + 1}</span><span><b>${names[p.id]}</b><small>${D.harness[p.id]}</small></span>
  <div class="track" style="--base:${50000 / (maxElo - 1000)}%"><div class="fill" style="width:${(100 * (p.elo - 1000)) / (maxElo - 1000)}%"></div></div>
  <span class="rating">${Math.round(p.elo)}</span><span>${p.w}</span><span>${p.l}</span><span>${p.u}</span><span>↘</span></button>`,
  )
  .join("");
$("player").innerHTML = D.board.map((p) => option(p.id, names[p.id])).join("");
function skill(v) {
  const n = $("player").value,
    p = D.players[n],
    s = p.skills[v],
    pred = s.prediction,
    c = p.costs.training[v],
    path = dataDir + "skills/" + n + "/v" + v + "/";
  drawTraining(p);
  $("versions").innerHTML =
    '<div class="vrow mono"><span>SKILL</span><span>W / L / U</span><span>NESTS¹</span><span>HITS²</span></div>' +
    p.test
      .map(
        (t, j) =>
          `<button class="vrow ${j === v ? "active" : ""}" aria-pressed="${j === v}" data-v="${j}"><strong>v${j}</strong><span>${t.w} / ${t.l} / ${t.u}</span><span>${t.sent == null ? "–" : t.sent.toFixed(2)}</span><span>${t.passed} / ${t.tests}</span></button>`,
      )
      .join("") +
    '<div class="mini">¹ Average nests sent by 10:00 in fixed-opponent games.<br>² Forecasts met at 10:00. Each version sets its own target.</div>' +
    `<div class="mini"><b>v${v} forecast</b> &nbsp; ${esc(pred.metric + " " + pred.op + " " + pred.value)}<br>Generation · ${(c.input + c.output).toLocaleString("en-US")} tokens · ${c.wall}s<br>Live series · ${p.costs.live.attempts} attempts · ${p.costs.live.failed} failed</div>`;
  const prev = p.skills[v - 1]?.policy;
  const values = (x) =>
    Array.isArray(x)
      ? x.length
        ? x.map((y) => (Array.isArray(y) ? y.join(" ") : y)).join(", ")
        : "none"
      : String(x);
  const changes = Object.entries(s.policy).filter(
    ([k, val]) => k !== "reason" && (!prev || JSON.stringify(val) !== JSON.stringify(prev[k])),
  );
  const lines = changes
    .map(
      ([k, val]) =>
        `<li><strong>${esc(k)}</strong> · ${prev ? esc(values(prev[k])) + " → " : ""}${esc(values(val))}</li>`,
    )
    .join("");
  const info = v
    ? changes.length
      ? changes.length + " changed order fields vs. v" + (v - 1)
      : "All executable orders match v" + (v - 1)
    : "Opening orders";
  $("skills").innerHTML =
    `<a href="${path}game/SKILL.md">Game Skill ↗</a><p>${esc(s.game)}</p><a href="${path}learning/SKILL.md">Learning Skill ↗</a><p>${esc(s.learning)}</p><a href="${path}skill.json" download>v${v} orders ↓</a>
    ${lines ? `<details class="diff"><summary>${esc(info)}</summary><ul>${lines}</ul></details>` : `<div class="mini">${esc(info)}.</div>`}`;
}
$("rank").onclick = (e) => {
  let item = e.target.closest("[data-player]");
  if (item) {
    $("player").value = item.dataset.player;
    skill(2);
    $("lab").scrollIntoView();
  }
};
$("versions").onclick = (e) => {
  let b = e.target.closest("[data-v]");
  if (b) skill(+b.dataset.v);
};
$("player").onchange = () => skill(2);
skill(2);
const metrics = {
  silo: "Silo HP",
  sent: "Nests deployed",
  incoming: "Hostiles within 110 tiles",
  loaded: "Loaded turrets",
  units: "Active attackers",
  belts: "Belts intact",
  rebuilt: "Belts replaced",
  drills: "Mining drills",
  assemblers: "Assemblers",
  iron: "Iron plates smelted",
  copper: "Copper plates smelted",
  red: "Red science made",
  green: "Green science made",
};
$("metric").innerHTML = Object.entries(metrics)
  .map(([m, name]) => option(m, name))
  .join("");
let game;
function selectStage(prefer) {
  let games = Object.values(D.games).filter((g) => g.id[0] === $("stage").value);
  $("game").innerHTML = games
    .map((g) => option(g.id, g.id + "  /  " + names[g.north] + " vs " + names[g.south]))
    .join("");
  if (!games.length) return;
  if (prefer && games.some((g) => g.id === prefer)) $("game").value = prefer;
  selectGame();
}
function selectGame() {
  game = D.games[$("game").value];
  if (!game) return;
  $("duel").innerHTML =
    `<span class="north">N &nbsp; ${names[game.north]}</span><span class="mono muted">VS</span><span class="south">${names[game.south]} &nbsp; S</span>`;
  $("result").textContent = [
    game.id,
    "v" + game.v,
    "Seed " + game.seed,
    game.winner
      ? names[game.winner] + " won by " + (game.cause === "silo" ? "silo destruction" : "rocket launch")
      : "Unresolved",
    fmt(game.duration),
  ].join("  ·  ");
  $("raw").href = dataDir + (game.intervention ? "ablation" : "games") + "/" + game.id + ".json";
  const pair = (D.ablation || []).find((x) => x.original === game.id || x.variant === game.id);
  $("compare").innerHTML = "";
  if (pair) {
    const id = game.intervention ? pair.original : pair.variant;
    $("compare").innerHTML =
      "<span>Sol deployment threshold · " +
      (game.intervention ? "5 nests (experiment)" : "1 nest (ranked)") +
      "</span><button>Compare " +
      id +
      " →</button>";
    $("compare").querySelector("button").onclick = () => {
      $("stage").value = id[0];
      selectStage(id);
    };
  }
  const rng = $("moment");
  rng.max = game.frames.length - 1;
  rng.value = game.live ? Math.min(9, rng.max - 1) : rng.max;
  $("end").textContent = fmt(game.duration);
  draw();
}
function draw() {
  const f = game.frames,
    i = +$("moment").value,
    metric = $("metric").value,
    sel = f[i];
  const max = Math.max(1, ...f.flatMap((r) => [r.north[metric], r.south[metric]]));
  const x = (r) => 4 + (712 * r.t) / game.duration,
    y = (r, s) => 192 - (170 * r[s][metric]) / max;
  $("clock").textContent = fmt(sel.t);
  $("chart").innerHTML =
    [22, 107, 192].map((y) => `<path d="M4 ${y}H716" stroke="#474a4c" stroke-dasharray="4 6"/>`).join("") +
    `<path d="M${x(sel)} 4V196" stroke="#bbb"/>` +
    ["north", "south"]
      .map(
        (s, j) =>
          `<g stroke="${j ? "#74c8fa" : "#ff944f"}"><polyline points="${f.map((r) => x(r) + "," + y(r, s)).join(" ")}" fill="none" stroke-width="3.2" stroke-linejoin="round" ${j ? 'stroke-dasharray="9 4"' : ""}/><circle cx="${x(sel)}" cy="${y(sel, s)}" r="${j ? 4 : 7}" fill="#191b1d" stroke-width="3"/></g>`,
      )
      .join("");
  $("stats").innerHTML = Array.from(
    new Set([metric, "silo", "sent", "incoming", "loaded", "belts", "red", "green"]),
  )
    .slice(0, 7)
    .map(
      (k) =>
        `<div class="stat"><b class="north">${sel.north[k]}</b><span>${metrics[k]}</span><b class="south">${sel.south[k]}</b></div>`,
    )
    .join("");
  $("orders").innerHTML = "";
  if (game.live && i < f.length - 1) {
    $("orders").innerHTML = ["north", "south"]
      .map((s) => {
        let orig = D.players[game[s]].skills[game.v].policy;
        let d = i ? game.decisions[i - 1][s] : orig,
          prev = i > 1 ? game.decisions[i - 2][s] : orig;
        let diff = Object.keys(d)
          .filter((k) => k !== "reason" && JSON.stringify(d[k]) !== JSON.stringify(prev[k]))
          .map((k) => k + " → " + JSON.stringify(d[k]))
          .join(" · ");
        return `<div><b class="${s}">${names[game[s]]}</b><p>${esc(d.reason)}</p><p class="muted">${esc(i ? diff || "No order changes" : "Opening orders")}</p></div>`;
      })
      .join("");
  }
}
$("stage").onchange = () => selectStage();
$("game").onchange = selectGame;
$("metric").onchange = draw;
$("moment").oninput = draw;
$("chart").onclick = (e) => {
  const box = e.currentTarget.getBoundingClientRect(),
    t = (game.duration * (e.clientX - box.left)) / box.width;
  $("moment").value = game.frames.reduce(
    (best, r, i) => (Math.abs(r.t - t) < Math.abs(game.frames[best].t - t) ? i : best),
    0,
  );
  draw();
};
const requestedMatch = query.get("match");
if (Object.hasOwn(D.games, requestedMatch)) {
  $("stage").value = requestedMatch[0];
  selectStage(requestedMatch);
  if (query.has("at")) {
    const checkpoint = game.frames.findIndex((frame) => frame.t === Number(query.get("at")));
    if (checkpoint >= 0) {
      $("moment").value = checkpoint;
      draw();
    }
  }
} else selectStage(expanded ? "R1-7A" : "R1-6A");
const shortNames = {
  astra: "Astra",
  sol: "Sol",
  argon: "Argon",
  hydrogen: "Hydrogen",
  lite: "3.1 Lite",
  gemini: "3.5 Lite",
  deepseek: "DS Flash",
  pro: "DS Pro",
};
const ranked = Object.values(D.games).filter((g) => g.id.startsWith("R"));
const record = (a, b) => {
  const games = ranked.filter((g) => (g.north === a && g.south === b) || (g.north === b && g.south === a));
  const count = (n) => games.filter((g) => g.winner === n).length;
  const w = count(a),
    l = count(b),
    u = count(null);
  return {
    games,
    w,
    l,
    u,
    score: [w + (w === 1 ? " win" : " wins"), l + (l === 1 ? " loss" : " losses"), u + " unresolved"].join(
      " · ",
    ),
  };
};
function gridCell(a, b) {
  if (a === b) return '<td class="self" aria-label="Same player">—</td>';
  const { w, l, u, score } = record(a, b);
  const label = esc(names[a] + " vs " + names[b] + " · " + score);
  const tone = w === l ? "equal" : w > l ? "positive" : "negative";
  const margin = Math.abs(w - l);
  return `<td><button class="${tone} ${margin >= 7 ? "strong" : ""}" style="--shade:${16 + margin * 8}%" data-a="${a}" data-b="${b}" title="${label}" aria-label="${label}" aria-controls="head-to-head">
      <b>${w}<em>–</em>${l}</b>${u ? `<span>${u} U</span>` : ""}
    </button></td>`;
}
$("grid").innerHTML =
  '<thead><tr><th scope="col">W–L</th>' +
  D.board.map((p) => `<th scope="col" title="${names[p.id]}"><span>${shortNames[p.id]}</span></th>`).join("") +
  "</tr></thead><tbody>" +
  D.board
    .map(
      ({ id }) =>
        `<tr><th scope="row" aria-label="${names[id]}"><span>${names[id]}</span><span class="compact-name">${shortNames[id]}</span></th>${D.board.map((p) => gridCell(id, p.id)).join("")}</tr>`,
    )
    .join("") +
  "</tbody>";
$("matrix-download").href = expanded ? "media/head-to-head.png" : "media/head-to-head-4.png";
$("matrix-count").textContent = ranked.length + " RANKED GAMES";
$("grid").onclick = (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  $("first").value = button.dataset.a;
  $("head-to-head").open = true;
  pickRival(button.dataset.b);
  $("head-to-head").scrollIntoView({ block: "nearest" });
  $("head-to-head").querySelector("summary").focus({ preventScroll: true });
};
function highlightPair() {
  const a = $("first").value,
    b = $("second").value;
  for (const btn of $("grid").querySelectorAll("button")) {
    btn.classList.toggle("picked", $("head-to-head").open && btn.dataset.a === a && btn.dataset.b === b);
  }
}
$("head-to-head").ontoggle = highlightPair;

// The left column always puts the selected first player on the north side.
function showPair() {
  const a = $("first").value,
    b = $("second").value;
  const { games, score } = record(a, b);
  $("pair-score").textContent = score;
  highlightPair();
  const cell = (g) => {
    const result = !g.winner ? "Unresolved" : g.winner === a ? "Win" : "Loss";
    return `<button data-match="${g.id}" title="Inspect ${g.id}"><b>${result}</b> ${fmt(g.duration)} ↗</button>`;
  };
  $("pair-games").innerHTML =
    '<div class="mono muted">MAP</div><div class="mono muted">AS NORTH</div><div class="mono muted">AS SOUTH</div>' +
    [...new Set(games.map((g) => g.seed))]
      .sort((x, y) => x - y)
      .map(
        (seed) =>
          `<div>${seed}</div>` +
          [a, b].map((n) => cell(games.find((g) => g.seed === seed && g.north === n))).join(""),
      )
      .join("");
}
function pickRival(preferred) {
  const rivals = D.board.filter((p) => p.id !== $("first").value);
  $("second").innerHTML = rivals.map((p) => option(p.id, names[p.id])).join("");
  if (rivals.some((p) => p.id === preferred)) $("second").value = preferred;
  showPair();
}
$("first").innerHTML = $("player").innerHTML;
if (expanded) $("first").value = "astra";
pickRival(expanded ? "sol" : null);
$("first").onchange = () => pickRival($("second").value);
$("second").onchange = showPair;
$("pair-games").onclick = (e) => {
  const button = e.target.closest("[data-match]");
  if (!button) return;
  $("stage").value = "R";
  selectStage(button.dataset.match);
  $("matches").scrollIntoView();
};
const films = [
  ["R1-2B", "Through the trees"],
  ["R1-6A", "The last wave"],
  ["P1-deepseek", "The silent nest line"],
];
$("films").innerHTML = films
  .map(
    ([id, title]) =>
      `<button class="clip" data-id="${id}"><img loading="lazy" src="media/${id}.jpg" alt=""><span>▶ &nbsp; ${title}</span><small>${id} / ${id[0] === "P" ? "PRACTICE" : "RANKED"} · 18 S</small></button>`,
  )
  .join("");
$("films").onclick = (e) => {
  let item = e.target.closest("[data-id]");
  if (item) {
    let id = item.dataset.id;
    $("stage").value = id[0];
    selectStage(id);
    play(id);
  }
};

$("mirror").onclick = () => {
  const other = Object.values(D.games).find(
    (g) =>
      g.id[0] === game.id[0] &&
      g.north === game.south &&
      g.south === game.north &&
      g.seed === game.seed &&
      g.v === game.v,
  );
  if (other) selectStage(other.id);
};
function drawTraining(p) {
  let time = 0,
    tokens = 0;
  const byToken = $("budget").value === "tokens";
  const samples = p.costs.training.map((t, i) => {
    time += t.wall + (i ? p.practice[i - 1] : 0);
    tokens += t.input + t.output;
    return { x: byToken ? tokens : time, w: p.test[i].w, done: p.test[i].tests === 4 };
  });
  if (samples.some((s) => !s.done)) return;
  const xy = ({ x, w }) => [48 + (x / samples[2].x) * 358, 123 - w * 23];
  const format = (x) => (byToken ? (x / 1000).toFixed(1) + "k" : Math.round(x) + "s");
  $("curve").innerHTML =
    '<svg viewBox="0 0 450 160" role="img" aria-label="Fixed opponent wins by training budget">' +
    [0, 2, 4]
      .map(
        (w) =>
          '<text x="2" y="' +
          (128 - 23 * w) +
          '" fill="#666" font-size="13">' +
          w +
          '/4</text><path d="M40 ' +
          (123 - 23 * w) +
          'h391" stroke="#dbdcd7"/>',
      )
      .join("") +
    '<polyline points="' +
    samples.map((s) => xy(s).join(",")).join(" ") +
    '" stroke="#e05b00" stroke-width="3" fill="none"/>' +
    samples
      .map((s, i) => {
        const [x, y] = xy(s);
        return (
          '<g text-anchor="middle" font-size="13"><circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="5" fill="#d95500"/><text x="' +
          x +
          '" y="' +
          (y - 12) +
          '">v' +
          i +
          " · " +
          s.w +
          '/4</text><text x="' +
          x +
          '" y="149" fill="#676763">' +
          format(s.x) +
          "</text></g>"
        );
      })
      .join("") +
    "</svg>";
}
$("budget").onchange = () => drawTraining(D.players[$("player").value]);
function plotElo() {
  const color = ["#cf5000", "#14699b", "#7540aa", "#267644", "#b32d50", "#008684", "#87652a", "#3c456d"];
  const length = D.board[0].history.length - 1;
  const step = 870 / length;
  const max = Math.ceil(Math.max(...D.board.flatMap((p) => p.history)) / 100) * 100;
  const min = Math.floor(Math.min(...D.board.flatMap((p) => p.history)) / 100) * 100;
  const y = (v) => 24 + (202 * (max - v)) / (max - min);
  let str = '<svg viewBox="0 0 960 278" role="img" aria-label="Elo after each ranked match per agent">';
  for (let v = min; v <= max; v += 100)
    str +=
      '<text x="0" y="' +
      (y(v) + 6) +
      '" fill="#606365">' +
      v +
      '</text><path d="M66 ' +
      y(v) +
      'h870" stroke="#ccc"/>';
  for (let i = 0; i <= length; i += length > 40 ? 10 : 5)
    str += '<text x="' + (66 + step * i) + '" y="260" text-anchor="middle" fill="#606365">' + i + "</text>";
  D.board.forEach(
    (p, i) =>
      (str +=
        '<polyline points="' +
        p.history.map((v, i) => [66 + step * i, y(v)].join(",")).join(" ") +
        '" fill="none" stroke="' +
        color[i] +
        '" stroke-width="3"/>'),
  );
  $("trend").innerHTML =
    str +
    '</svg><div class="flex">' +
    D.board
      .map(
        (p, i) =>
          '<span><span class="swatch" style="background:' + color[i] + '"></span>' + names[p.id] + "</span>",
      )
      .join("") +
    "</div>";
}
plotElo();

if (D.ablation) {
  const records = (key) =>
    ["w", "l", "u"].map((result) => D.ablation.filter((x) => x[key] === result).length).join(" / ");
  $("probe").textContent =
    "We replayed Sol’s 30 fixtures from the original four-agent league. We changed only its deployment threshold from one available nest to five. Maps, sides and opponents stayed fixed. Sol went from " +
    records("before") +
    " to " +
    records("after") +
    " (wins / losses / unresolved). These extra matches carry no Elo. Select a Sol game to switch between its two runs.";
}
if (D.ablation?.length === 30) {
  const table = document.createElement("table");
  table.className = "probe-results";
  table.innerHTML =
    "<thead><tr><th>Sol vs.</th><th>One nest</th><th>Five nests</th></tr></thead><tbody>" +
    ["gemini", "deepseek", "lite"]
      .map((n) => {
        const pairs = D.ablation.filter((x) =>
          [D.games[x.original].north, D.games[x.original].south].includes(n),
        );
        const record = (k) => ["w", "l", "u"].map((v) => pairs.filter((x) => x[k] === v).length).join(" / ");
        return (
          "<tr><td>" +
          names[n] +
          "</td><td>" +
          record("before") +
          "</td><td>" +
          record("after") +
          "</td></tr>"
        );
      })
      .join("") +
    "</tbody>";
  $("probe").after(table);
}
