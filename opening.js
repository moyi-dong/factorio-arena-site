"use strict";
(() => {
  const hero = $("hero"),
    pop = $("opening"),
    step = $("step"),
    pieces = window.OPENING.pieces;
  const marker = new Image();
  marker.src = "media/openai.png";
  marker.onload = () => {
    if (pop.open) draw();
  };
  let playing = false,
    wasPlaying = false,
    frameId;
  $("original").onclick = () => {
    const plain = $("original").getAttribute("aria-pressed") !== "true";
    hero.src = plain ? "media/highlights.mp4" : "media/build.mp4";
    hero.poster = plain ? "media/poster.jpg" : "media/build.jpg";
    hero.setAttribute("aria-label", plain ? "Match footage" : "Rush blueprint reveal and match footage");
    $("original").setAttribute("aria-pressed", plain);
    $("original").textContent = plain ? "With build overlay" : "Footage only";
    hero.play().catch(() => {});
  };
  const ctx = $("layout").getContext("2d");
  const color = {
    "transport-belt": "#eeb55e",
    "underground-belt": "#ff813e",
    inserter: "#afdaeb",
    "long-handed-inserter": "#f47a63",
    "assembling-machine-1": "#4cc4cf",
    lab: "#bd98ff",
    "small-electric-pole": "#cad9b7",
    "steam-engine": "#a3afbd",
  };
  function draw() {
    const n = +step.value;
    ctx.fillStyle = "#0c1c26";
    ctx.fillRect(0, 0, 1728, 972);
    ctx.fillStyle = "#152e3b";
    for (let x = 0; x < 1728; x += 16) ctx.fillRect(x, 0, 1, 972);
    for (let y = 0; y < 972; y += 16) ctx.fillRect(0, y, 1728, 1);
    // Coordinates relative to the already present launch silo.
    ctx.fillStyle = "#374652";
    ctx.fillRect(792, 232, 144, 144);
    ctx.fillStyle = "#c4cbd1";
    ctx.font = "600 25px Menlo,monospace";
    ctx.textAlign = "center";
    ctx.fillText("SILO", 864, 312);
    let pos;
    pieces.forEach(([kind, x, y, , w, h, dir], i) => {
      const px = 864 + x * 16,
        py = 304 + (750 + y) * 16;
      ctx.fillStyle = i < n ? color[kind] || "#92a5b5" : "#203c4b";
      ctx.fillRect(px - w * 8 + 1.5, py - h * 8 + 1.5, w * 16 - 3, h * 16 - 3);
      if (i < n && w === 3) {
        ctx.strokeStyle = "#162c3c";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (i < n && kind === "transport-belt") {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate((dir * Math.PI) / 8);
        ctx.strokeStyle = "#7c5929";
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.moveTo(-4, 2);
        ctx.lineTo(0, -2);
        ctx.lineTo(4, 2);
        ctx.stroke();
        ctx.restore();
      }
      if (i === n - 1) pos = [px, py, kind];
    });
    const [x, y, kind] = pos;
    ctx.strokeStyle = "#ff7720";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, y, 33, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 27, 0, Math.PI * 2);
    ctx.stroke();
    if (marker.naturalWidth) ctx.drawImage(marker, x - 48, y < 136 ? y + 33 : y - 129, 96, 96);
    $("pieceName").textContent = (kind[0].toUpperCase() + kind.slice(1)).replaceAll("-", " ");
    $("pieceCount").textContent = n + " / " + pieces.length;
    $("previousPiece").disabled = n === 1;
    $("nextPiece").disabled = n === pieces.length;
  }
  function stop() {
    playing = false;
    cancelAnimationFrame(frameId);
    $("runPlan").textContent = "▶ Play";
  }
  function run() {
    if (playing) {
      stop();
      return;
    }
    if (+step.value === pieces.length) step.value = 1;
    playing = true;
    $("runPlan").textContent = "Ⅱ Pause";
    let time = performance.now(),
      index = +step.value;
    function tick(now) {
      if (!playing) return;
      index += (Math.max(0, Math.min(now - time, 100)) * Number($("rate").value)) / 1000;
      time = now;
      if (Math.floor(index) !== +step.value) {
        step.value = Math.floor(index);
        draw();
      }
      if (+step.value === pieces.length) stop();
      else frameId = requestAnimationFrame(tick);
    }
    frameId = requestAnimationFrame(tick);
  }
  $("inspect").onclick = () => {
    wasPlaying = !hero.paused;
    hero.pause();
    pop.showModal();
    draw();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) run();
  };
  $("runPlan").onclick = run;
  step.oninput = () => {
    stop();
    draw();
  };
  function advance(d) {
    stop();
    step.value = +step.value + d;
    draw();
  }
  $("previousPiece").onclick = () => advance(-1);
  $("nextPiece").onclick = () => advance(1);
  pop.onclose = () => {
    stop();
    if (wasPlaying) hero.play().catch(() => {});
  };
})();
