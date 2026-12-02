/* Connection graph: me → experiences → projects → technologies.
   Small force-directed layout rendered as SVG; nodes can be dragged. */
(() => {
  "use strict";
  const root = document.querySelector("[data-graph]");
  if (!root) return;
  const svgEl = root.querySelector("[data-graph-svg]");
  const info = root.querySelector("[data-graph-info]");
  const legend = root.querySelector("[data-graph-legend]");
  const NS = "http://www.w3.org/2000/svg";
  const W = 960, H = 560;
  const lang = () => window.currentLang || "pt";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PROJECTS = window.PROJECTS || [], XP = window.EXPERIENCE || [];
  const T = {
    pt: { me: "Eu", xp: "Experiência", proj: "Projeto", tech: "Tecnologia", links: "conexões", open: "Abrir projeto →", timeline: "Ver na linha do tempo →", projects: "Ver projetos →", hint: "Passe o mouse ou clique em um nó.", all: "Tudo" },
    en: { me: "Me", xp: "Experience", proj: "Project", tech: "Technology", links: "connections", open: "Open project →", timeline: "See in the timeline →", projects: "See projects →", hint: "Hover or click a node.", all: "All" }
  };
  const t = (k) => T[lang()][k];

  /* ----- build nodes and edges from the same data the rest of the site uses ----- */
  const nodes = [], edges = [], byId = new Map();
  const add = (id, type, label, extra = {}) => { const n = { id, type, label, deg: 0, ...extra }; nodes.push(n); byId.set(id, n); return n; };
  const link = (a, b) => { if (!byId.has(a) || !byId.has(b)) return; edges.push({ a: byId.get(a), b: byId.get(b) }); byId.get(a).deg++; byId.get(b).deg++; };
  add("me", "me", "João Enomoto");
  XP.forEach((e) => add("xp:" + e.id, "xp", e.short || e.org, { ref: e.id }));
  PROJECTS.forEach((p) => add("p:" + p.id, "proj", p.title, { ref: p.id }));
  const techCount = new Map();
  PROJECTS.forEach((p) => p.stack.forEach((s) => techCount.set(s, (techCount.get(s) || 0) + 1)));
  [...techCount].filter(([, c]) => c >= 2).forEach(([s]) => add("t:" + s, "tech", s, { ref: s }));
  XP.forEach((e) => { link("me", "xp:" + e.id); (e.projects || []).forEach((id) => link("xp:" + e.id, "p:" + id)); });
  const linked = new Set(XP.flatMap((e) => e.projects || []));
  PROJECTS.forEach((p) => { if (!linked.has(p.id)) link("me", "p:" + p.id); p.stack.forEach((s) => link("p:" + p.id, "t:" + s)); });
  const nbrs = new Map(nodes.map((n) => [n, new Set()]));
  edges.forEach(({ a, b }) => { nbrs.get(a).add(b); nbrs.get(b).add(a); });

  /* ----- layout ----- */
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const R = (n) => (n.type === "me" ? 20 : n.type === "xp" ? 11 : n.type === "tech" ? 6 + Math.min(8, n.deg) : 8);
  nodes.forEach((n) => { const a = rnd() * 6.283, r = n.type === "me" ? 0 : n.type === "xp" ? 130 : n.type === "proj" ? 220 : 280; n.x = W / 2 + Math.cos(a) * r * 1.4; n.y = H / 2 + Math.sin(a) * r * 0.8; n.vx = n.vy = 0; });
  let hidden = new Set();
  const visible = (n) => !hidden.has(n.type);
  function tick(alpha) {
    const vs = nodes.filter(visible);
    for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) {
      const a = vs[i], b = vs[j]; let dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy || 1;
      const f = Math.min(12, 15000 / d2) * alpha, d = Math.sqrt(d2); dx /= d; dy /= d;
      a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
    }
    edges.forEach(({ a, b }) => {
      if (!visible(a) || !visible(b)) return;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, rest = a.type === "me" || b.type === "me" ? 190 : 105;
      const f = (d - rest) * 0.035 * alpha, ux = dx / d, uy = dy / d;
      a.vx += ux * f; a.vy += uy * f; b.vx -= ux * f; b.vy -= uy * f;
    });
    vs.forEach((n) => {
      n.vx += (W / 2 - n.x) * 0.0022 * alpha; n.vy += (H / 2 - n.y) * 0.006 * alpha;
      if (n === dragging) { n.vx = n.vy = 0; return; }
      n.vx *= 0.82; n.vy *= 0.82; n.x += n.vx; n.y += n.vy;
      n.x = Math.max(92, Math.min(W - 92, n.x)); n.y = Math.max(72, Math.min(H - 36, n.y));
    });
  }
  let dragging = null, alpha = 0, raf = null;
  for (let i = 0; i < 700; i++) tick(Math.max(0.1, 1 - i / 700));

  /* ----- render ----- */
  const mk = (tag, attrs = {}) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const gE = mk("g", { class: "g-edges" }), gN = mk("g", { class: "g-nodes" });
  svgEl.append(gE, gN);
  edges.forEach((e) => { e.el = mk("line"); gE.append(e.el); });
  const short = (s) => (s.length > 22 ? s.slice(0, 21) + "…" : s);
  nodes.forEach((n) => {
    n.el = mk("g", { class: "g-node g-" + n.type, tabindex: "0", role: "button", "aria-label": n.label });
    const c = mk("circle", { r: R(n) });
    const tx = mk("text", { y: R(n) + 12, "text-anchor": "middle" }); tx.textContent = n.type === "proj" ? short(n.label) : n.label;
    n.el.append(c, tx); gN.append(n.el);
    n.el.addEventListener("pointerenter", () => { if (!locked) focus(n); });
    n.el.addEventListener("pointerleave", () => { if (!locked && !dragging) focus(null); });
    n.el.addEventListener("focus", () => { if (!locked) focus(n); });
    n.el.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); select(n); } });
    n.el.addEventListener("pointerdown", (ev) => { dragging = n; moved = false; n.el.setPointerCapture(ev.pointerId); heat(0.5); });
    n.el.addEventListener("pointermove", (ev) => {
      if (dragging !== n) return;
      const p = svgEl.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
      const q = p.matrixTransform(svgEl.getScreenCTM().inverse());
      if (Math.hypot(q.x - n.x, q.y - n.y) > 3) moved = true;
      n.x = q.x; n.y = q.y; heat(0.35);
    });
    n.el.addEventListener("pointerup", () => { if (dragging === n) { dragging = null; if (!moved) select(n); } });
  });
  let moved = false, locked = null;
  function draw() {
    edges.forEach((e) => { e.el.setAttribute("x1", e.a.x); e.el.setAttribute("y1", e.a.y); e.el.setAttribute("x2", e.b.x); e.el.setAttribute("y2", e.b.y); e.el.style.display = visible(e.a) && visible(e.b) ? "" : "none"; });
    nodes.forEach((n) => { n.el.setAttribute("transform", `translate(${n.x.toFixed(1)},${n.y.toFixed(1)})`); n.el.style.display = visible(n) ? "" : "none"; });
  }
  function loop() {
    tick(alpha); draw(); alpha *= 0.965;
    raf = alpha > 0.02 || dragging ? requestAnimationFrame(loop) : null;
  }
  function heat(a) { alpha = Math.max(alpha, a); if (!raf) raf = requestAnimationFrame(loop); }

  /* ----- highlight, info panel ----- */
  function focus(n) {
    const set = n ? nbrs.get(n) : null;
    nodes.forEach((m) => { m.el.classList.toggle("on", !!n && (m === n || set.has(m))); m.el.classList.toggle("off", !!n && m !== n && !set.has(m)); m.el.classList.toggle("sel", m === n); });
    edges.forEach((e) => { e.el.classList.toggle("on", !!n && (e.a === n || e.b === n)); e.el.classList.toggle("off", !!n && e.a !== n && e.b !== n); });
    paintInfo(n);
  }
  function paintInfo(n) {
    info.textContent = "";
    const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };
    if (!n) { info.append(el("p", "hint", t("hint"))); return; }
    const list = [...nbrs.get(n)].filter(visible);
    info.append(el("span", "kicker", `${t(n.type)} · ${list.length} ${t("links")}`), el("h4", null, n.label));
    const chips = el("div", "chips");
    list.sort((a, b) => a.type.localeCompare(b.type)).slice(0, 14).forEach((m) => { const c = el("button", "chip g-chip-" + m.type, m.label); c.type = "button"; c.addEventListener("click", () => select(m)); chips.append(c); });
    info.append(chips);
    const api = window.__portfolio || {};
    const act = n.type === "proj" ? [t("open"), () => api.openProject?.(n.ref)] : n.type === "xp" ? [t("timeline"), () => api.selectXp?.(n.ref)] : n.type === "tech" ? [t("projects"), () => api.searchProjects?.(n.ref)] : null;
    if (act) { const b = el("button", "btn solid", act[0]); b.type = "button"; b.addEventListener("click", act[1]); info.append(b); }
  }
  function select(n) { locked = locked === n ? null : n; focus(locked); }
  svgEl.addEventListener("click", (ev) => { if (ev.target === svgEl && locked) { locked = null; focus(null); } });

  /* ----- legend / type toggles ----- */
  function paintLegend() {
    legend.textContent = "";
    ["xp", "proj", "tech"].forEach((k) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "chip g-leg g-leg-" + k + (hidden.has(k) ? "" : " active");
      b.textContent = `${t(k)} · ${nodes.filter((n) => n.type === k).length}`;
      b.setAttribute("aria-pressed", !hidden.has(k));
      b.addEventListener("click", () => { hidden.has(k) ? hidden.delete(k) : hidden.add(k); locked = null; focus(null); paintLegend(); reduce ? (() => { for (let i = 0; i < 200; i++) tick(0.5); draw(); })() : heat(0.9); });
      legend.append(b);
    });
  }
  addEventListener("langchange", () => { paintLegend(); focus(locked); });
  paintLegend(); draw(); focus(null);
  // a gentle settle when the graph first scrolls into view
  if (!reduce && "IntersectionObserver" in window) new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { heat(0.6); io.disconnect(); } }, { threshold: 0.3 }).observe(root);
})();
