/* Playable Wumpus World with a knowledge-based (propositional logic) agent.
   The agent only moves to cells it can prove safe, and shows what it infers. */
(() => {
  "use strict";
  const root = document.querySelector("[data-wumpus]");
  if (!root) return;
  const N = 4;
  const boardEl = root.querySelector("[data-w-board]");
  const logEl = root.querySelector("[data-w-log]");
  const statusEl = root.querySelector("[data-w-status]");
  const lang = () => window.currentLang || "pt";
  const T = {
    pt: {
      start: "Você está em (1,1). Clique em uma casa vizinha ou use as setas. Ache o ouro sem cair em um poço nem encontrar o Wumpus.",
      breeze: "brisa: há um poço em alguma casa vizinha",
      stench: "fedor: o Wumpus está em uma casa vizinha",
      nothing: "nada percebido: todas as vizinhas são seguras",
      won: "✨ Ouro encontrado em {s} passos!",
      pit: "🕳️ Caiu em um poço. Fim de jogo.",
      wumpus: "👹 O Wumpus te pegou. Fim de jogo.",
      stuck: "O agente lógico parou: nenhuma casa restante é comprovadamente segura. Ele não aposta. Você pode arriscar manualmente.",
      agentGo: "agente → ({x},{y}), casa provada segura",
      sure: "inferência: {what} com certeza em ({x},{y})",
      pitW: "poço", wW: "Wumpus",
      playing: "Em jogo · {s} passos", over: "Fim de jogo", win: "Vitória"
    },
    en: {
      start: "You are at (1,1). Click a neighbouring cell or use the arrow keys. Find the gold without falling into a pit or meeting the Wumpus.",
      breeze: "breeze: there is a pit in a neighbouring cell",
      stench: "stench: the Wumpus is in a neighbouring cell",
      nothing: "nothing perceived: all neighbours are safe",
      won: "✨ Gold found in {s} steps!",
      pit: "🕳️ Fell into a pit. Game over.",
      wumpus: "👹 The Wumpus got you. Game over.",
      stuck: "The logic agent stopped: no remaining cell is provably safe. It does not gamble. You can take the risk manually.",
      agentGo: "agent → ({x},{y}), cell proven safe",
      sure: "inference: {what} for certain at ({x},{y})",
      pitW: "pit", wW: "Wumpus",
      playing: "Playing · {s} steps", over: "Game over", win: "Victory"
    }
  };
  const t = (k, v = {}) => T[lang()][k].replace(/\{(\w+)\}/g, (_, n) => v[n]);
  const xy = (i) => ({ x: (i % N) + 1, y: Math.floor(i / N) + 1 });
  const nb = (i) => {
    const x = i % N, y = Math.floor(i / N), out = [];
    if (x > 0) out.push(i - 1); if (x < N - 1) out.push(i + 1);
    if (y > 0) out.push(i - N); if (y < N - 1) out.push(i + N);
    return out;
  };
  const rnd = (n) => Math.floor(Math.random() * n);
  let W, timer = null, announced;

  function reachable(pits, wumpus, gold) {
    const seen = new Set([0]), q = [0];
    while (q.length) {
      const c = q.shift();
      if (c === gold) return true;
      nb(c).forEach((n) => { if (!seen.has(n) && !pits.has(n) && n !== wumpus) { seen.add(n); q.push(n); } });
    }
    return false;
  }
  function newWorld() {
    stopAuto();
    for (;;) {
      const pits = new Set();
      for (let i = 1; i < N * N; i++) if (Math.random() < 0.18 && i !== 1 && i !== N) pits.add(i);
      const free = [...Array(N * N).keys()].filter((i) => i > 0 && !pits.has(i) && i !== 1 && i !== N);
      if (free.length < 2) continue;
      const wumpus = free.splice(rnd(free.length), 1)[0];
      const gold = free[rnd(free.length)];
      if (!reachable(pits, wumpus, gold)) continue;
      W = { pits, wumpus, gold, pos: 0, visited: new Set([0]), alive: true, won: false, stuck: false, steps: 0 };
      break;
    }
    announced = new Set();
    logEl.textContent = "";
    log(t("start"), "muted");
    perceive();
    render();
  }
  const breeze = (i) => nb(i).some((n) => W.pits.has(n));
  const stench = (i) => nb(i).includes(W.wumpus);
  const done = () => !W.alive || W.won;

  function knowledge() {
    const K = new Map();
    const frontier = new Set();
    W.visited.forEach((v) => nb(v).forEach((n) => { if (!W.visited.has(n)) frontier.add(n); }));
    frontier.forEach((c) => {
      const vs = nb(c).filter((n) => W.visited.has(n));
      K.set(c, { pit: vs.every(breeze) ? "?" : null, w: vs.every(stench) ? "?" : null });
    });
    // exactly one Wumpus: it must be adjacent to every stench cell we know
    const stenchCells = [...W.visited].filter(stench);
    if (stenchCells.length) {
      const cand = [...frontier].filter((c) => K.get(c).w && stenchCells.every((s) => nb(s).includes(c)));
      frontier.forEach((c) => { if (!cand.includes(c)) K.get(c).w = null; });
      if (cand.length === 1) K.get(cand[0]).w = "!";
    }
    // a breeze cell with a single remaining candidate pins the pit down
    [...W.visited].filter(breeze).forEach((v) => {
      const cand = nb(v).filter((n) => K.get(n)?.pit);
      if (cand.length === 1) K.get(cand[0]).pit = "!";
    });
    K.forEach((k) => { k.safe = !k.pit && !k.w; });
    return K;
  }

  function log(text, cls) {
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.textContent = text;
    logEl.append(p);
    logEl.scrollTop = logEl.scrollHeight;
  }
  function perceive() {
    const { x, y } = xy(W.pos);
    const parts = [];
    if (breeze(W.pos)) parts.push("💨 " + t("breeze"));
    if (stench(W.pos)) parts.push("🦨 " + t("stench"));
    if (!parts.length) parts.push("✓ " + t("nothing"));
    log(`(${x},${y}) ${parts.join(" · ")}`);
    knowledge().forEach((k, c) => {
      const p = xy(c);
      if (k.pit === "!" && !announced.has("p" + c)) { announced.add("p" + c); log("∴ " + t("sure", { what: t("pitW"), ...p }), "infer"); }
      if (k.w === "!" && !announced.has("w" + c)) { announced.add("w" + c); log("∴ " + t("sure", { what: t("wW"), ...p }), "infer"); }
    });
  }
  function move(to) {
    if (done() || !nb(W.pos).includes(to)) return;
    W.pos = to; W.visited.add(to); W.steps++; W.stuck = false;
    if (W.pits.has(to)) { W.alive = false; log(t("pit"), "bad"); }
    else if (to === W.wumpus) { W.alive = false; log(t("wumpus"), "bad"); }
    else if (to === W.gold) { W.won = true; log(t("won", { s: W.steps }), "good"); }
    else perceive();
    if (done()) stopAuto();
    render();
  }
  function agentStep() {
    if (done()) return false;
    const K = knowledge();
    const targets = new Set([...K].filter(([, k]) => k.safe).map(([c]) => c));
    if (!targets.size) { W.stuck = true; log(t("stuck"), "infer"); stopAuto(); render(); return false; }
    // BFS through visited cells to the nearest provably safe unvisited cell
    const prev = new Map([[W.pos, null]]), q = [W.pos];
    let goal = null;
    while (q.length && goal === null) {
      const c = q.shift();
      for (const n of nb(c)) {
        if (prev.has(n)) continue;
        if (targets.has(n)) { prev.set(n, c); goal = n; break; }
        if (W.visited.has(n)) { prev.set(n, c); q.push(n); }
      }
    }
    if (goal === null) { W.stuck = true; stopAuto(); render(); return false; }
    let step = goal;
    while (prev.get(step) !== W.pos) step = prev.get(step);
    if (step === goal) log(t("agentGo", xy(goal)), "muted");
    move(step);
    return true;
  }
  function stopAuto() { clearInterval(timer); timer = null; root.querySelector("[data-w-auto]")?.classList.remove("active"); }
  function toggleAuto() {
    if (timer) return stopAuto();
    if (done()) newWorld();
    root.querySelector("[data-w-auto]").classList.add("active");
    timer = setInterval(() => { if (!agentStep()) stopAuto(); }, 520);
  }

  function render() {
    const K = knowledge();
    const over = done();
    boardEl.textContent = "";
    for (let y = N - 1; y >= 0; y--) for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const b = document.createElement("button");
      b.type = "button"; b.className = "w-cell";
      b.setAttribute("aria-label", `(${x + 1},${y + 1})`);
      const k = K.get(i);
      let txt = "";
      if (W.visited.has(i)) {
        b.classList.add("visited");
        txt = (breeze(i) ? "💨" : "") + (stench(i) ? "🦨" : "");
      } else if (k) {
        if (k.safe) { b.classList.add("safe"); txt = "OK"; }
        else { b.classList.add("risk"); txt = [k.pit && "P" + k.pit, k.w && "W" + k.w].filter(Boolean).join(" "); }
      }
      if (over || W.visited.has(i)) {
        if (W.pits.has(i)) txt = "🕳️"; else if (i === W.wumpus) txt = "👹"; else if (i === W.gold) txt = "💰" + (over ? "" : "");
      }
      if (over && i === W.gold && !W.won) txt = "💰";
      if (i === W.pos && W.alive) { b.classList.add("agent"); txt = "🤖" + (W.won ? "💰" : txt.replace("💰", "")); }
      if (!over && nb(W.pos).includes(i)) b.classList.add("reach");
      b.textContent = txt;
      b.addEventListener("click", () => { stopAuto(); move(i); });
      boardEl.append(b);
    }
    statusEl.textContent = W.won ? t("win") : !W.alive ? t("over") : t("playing", { s: W.steps });
    statusEl.className = "w-status " + (W.won ? "good" : !W.alive ? "bad" : "");
  }

  root.querySelector("[data-w-new]").addEventListener("click", newWorld);
  root.querySelector("[data-w-step]").addEventListener("click", () => { stopAuto(); agentStep(); });
  root.querySelector("[data-w-auto]").addEventListener("click", toggleAuto);
  boardEl.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: N, ArrowDown: -N }[e.key];
    if (!d) return;
    e.preventDefault();
    const to = W.pos + d;
    if (nb(W.pos).includes(to)) { stopAuto(); move(to); boardEl.querySelector(".agent")?.focus(); }
  });
  addEventListener("langchange", () => { if (W) render(); });
  newWorld();
})();
