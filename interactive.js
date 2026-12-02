/* Interactive layer: project explorer, in-browser retrieval demo,
   terminal, command palette, scroll effects and live GitHub stats. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lang = () => window.currentLang || "pt";
  const tr = (o) => (typeof o === "string" ? o : o[lang()] || o.en);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PROJECTS = window.PROJECTS || [];
  const FACTS = window.FACTS || [];

  const UI = {
    all: { pt: "Todos", en: "All" }, ai: { pt: "IA & RAG", en: "AI & RAG" },
    backend: { pt: "Backend", en: "Backend" }, data: { pt: "Dados", en: "Data" },
    web: { pt: "Web", en: "Web" }, social: { pt: "Impacto social", en: "Social impact" },
    team: { pt: "Equipe", en: "Team" },
    search: { pt: "Buscar por nome, tecnologia ou tema…", en: "Search by name, technology or topic…" },
    count: { pt: (n) => `${n} projeto${n === 1 ? "" : "s"}`, en: (n) => `${n} project${n === 1 ? "" : "s"}` },
    none: { pt: "Nenhum projeto encontrado.", en: "No projects found." },
    repo: { pt: "Ver repositório", en: "View repository" }, demo: { pt: "Abrir demo", en: "Open demo" },
    priv: { pt: "Repositório privado", en: "Private repository" },
    close: { pt: "Fechar", en: "Close" },
    stats: { pt: "Atualizado", en: "Updated" },
    noMatch: { pt: "Não encontrei nada relevante no portfólio para essa pergunta. Tente falar de RAG, Python, dados, ONGs ou INESC-ID.", en: "I found nothing relevant in the portfolio for that. Try RAG, Python, data, NGOs or INESC-ID." },
    best: { pt: "Melhor trecho encontrado", en: "Best matching passage" },
    others: { pt: "Outros trechos recuperados", en: "Other retrieved passages" },
    unknownCmd: { pt: "comando não encontrado. Digite help.", en: "command not found. Type help." }
  };
  const ui = (k, ...a) => { const v = UI[k][lang()]; return typeof v === "function" ? v(...a) : v; };

  document.documentElement.classList.add("js");

  /* ---------- scroll: progress bar, reveal, active nav ---------- */
  const bar = $("[data-progress]");
  const onScroll = () => {
    if (!bar) return;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const revealIO = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
      }), { threshold: 0.12 })
    : null;
  function reveal(root = document) {
    $$(".section-heading, .case-card, .build-grid article, .timeline article, .writing-grid a, .proj-card, .stat, .ask-box, .terminal, .w-shell", root)
      .forEach((n) => {
        if (n.classList.contains("reveal")) return;
        n.classList.add("reveal");
        revealIO ? revealIO.observe(n) : n.classList.add("in");
      });
  }

  const navLinks = $$(".site-nav a[href^='#']");
  if ("IntersectionObserver" in window) {
    const secIO = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) secIO.observe(s); });
  }

  /* spotlight that follows the cursor on cards */
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest?.(".proj-card, .case-card, .stat");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ---------- live GitHub data ---------- */
  const live = { repos: {}, stars: 0, publicRepos: 29 };
  const statEls = $$("[data-stat]");
  function countUp(node, to) {
    if (reduceMotion) { node.textContent = to; return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 900);
      node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function paintStats() {
    const values = {
      repos: live.publicRepos,
      featured: PROJECTS.length,
      team: PROJECTS.filter((p) => p.tags.includes("team")).length,
      stars: live.stars
    };
    statEls.forEach((n) => countUp(n.querySelector("b"), values[n.dataset.stat] ?? 0));
  }
  let statsPainted = false;
  const statsEl = $(".stats");
  const paintOnce = () => { if (!statsPainted) { statsPainted = true; paintStats(); } };
  if (statsEl && "IntersectionObserver" in window) {
    new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { paintOnce(); io.disconnect(); } }).observe(statsEl);
  } else paintOnce();

  fetch("https://api.github.com/users/enoGuarana/repos?per_page=100&sort=pushed")
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((repos) => {
      live.publicRepos = repos.length;
      repos.forEach((r) => { live.repos[r.full_name] = r; live.stars += r.stargazers_count; });
      if (statsPainted) paintStats();
    }).catch(() => {});

  /* ---------- project explorer ---------- */
  const grid = $("[data-proj-grid]");
  const filterBox = $("[data-proj-filters]");
  const search = $("[data-proj-search]");
  const countEl = $("[data-proj-count]");
  const FILTERS = ["all", "ai", "backend", "data", "web", "social", "team"];
  let activeFilter = "all";

  function renderFilters() {
    if (!filterBox) return;
    filterBox.textContent = "";
    FILTERS.forEach((k) => {
      const n = PROJECTS.filter((p) => k === "all" || p.tags.includes(k)).length;
      const b = el("button", "chip" + (k === activeFilter ? " active" : ""), `${ui(k)} · ${n}`);
      b.type = "button";
      b.setAttribute("aria-pressed", k === activeFilter);
      b.addEventListener("click", () => { activeFilter = k; renderFilters(); renderProjects(); });
      filterBox.appendChild(b);
    });
  }

  function haystack(p) {
    return [p.title, tr(p), p.stack.join(" "), p.tags.join(" "), p.role].join(" ").toLowerCase();
  }

  function renderProjects() {
    if (!grid) return;
    const q = (search?.value || "").trim().toLowerCase();
    const list = PROJECTS.filter((p) =>
      (activeFilter === "all" || p.tags.includes(activeFilter)) &&
      (!q || q.split(/\s+/).every((w) => haystack(p).includes(w))));
    grid.textContent = "";
    countEl && (countEl.textContent = ui("count", list.length));
    if (!list.length) { grid.appendChild(el("p", "muted", ui("none"))); return; }
    list.forEach((p) => {
      const card = el("button", "proj-card");
      card.type = "button";
      card.dataset.id = p.id;
      const top = el("div", "proj-top");
      top.append(el("span", "proj-role", p.role));
      if (p.private) top.append(el("span", "proj-badge", "🔒"));
      if (p.demo) top.append(el("span", "proj-badge live", "● live"));
      card.append(top, el("h3", null, p.title), el("p", null, tr(p)));
      if (p.metric) card.append(el("div", "proj-metric", tr(p.metric)));
      const chips = el("div", "mini-tags");
      chips.textContent = p.stack.slice(0, 4).join(" · ");
      card.append(chips);
      card.addEventListener("click", () => openProject(p.id));
      grid.appendChild(card);
    });
    reveal(grid);
  }
  search?.addEventListener("input", renderProjects);
  window.__countProjects = (q) => PROJECTS.filter((p) => haystack(p).includes(q.toLowerCase())).length;
  window.__searchProjects = (q) => {
    activeFilter = "all"; if (search) search.value = q;
    renderFilters(); renderProjects();
    document.querySelector("#projects")?.scrollIntoView();
  };

  /* ---------- project dialog ---------- */
  const dlg = $("[data-proj-dialog]");
  let openId = null;
  function openProject(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !dlg) return;
    openId = id;
    const body = $("[data-dialog-body]", dlg);
    body.textContent = "";
    body.append(el("p", "eyebrow", `${p.role} · ${p.tags.map((t) => ui(t)).join(" / ")}`));
    body.append(el("h3", null, p.title), el("p", "dialog-desc", tr(p)));
    if (p.metric) body.append(el("div", "proj-metric big", tr(p.metric)));
    if (p.chart) body.append(buildChart(p.chart));
    const stack = el("div", "tech-chips");
    p.stack.forEach((s) => stack.append(el("span", "tech-chip static", s)));
    body.append(stack);
    const gh = p.repo && live.repos[p.repo];
    if (gh) body.append(el("p", "muted small",
      `★ ${gh.stargazers_count} · ${ui("stats")} ${new Date(gh.pushed_at).toLocaleDateString(lang() === "pt" ? "pt-BR" : "en-US", { month: "short", year: "numeric" })}`));
    const links = el("div", "hero-actions");
    if (p.repo) { const a = el("a", "button primary", ui("repo")); a.href = "https://github.com/" + p.repo; a.target = "_blank"; a.rel = "noreferrer"; links.append(a); }
    if (p.demo) { const a = el("a", "button", ui("demo")); a.href = p.demo; a.target = "_blank"; a.rel = "noreferrer"; links.append(a); }
    if (p.private) links.append(el("span", "muted small", "🔒 " + ui("priv")));
    body.append(links);
    $("[data-dialog-close]", dlg).textContent = ui("close");
    dlg.showModal ? (dlg.open || dlg.showModal()) : dlg.setAttribute("open", "");
    history.replaceState(null, "", "#project-" + id);
  }
  function buildChart(chart) {
    const wrap = el("div", "chart");
    const max = 100;
    chart.rows.forEach(([label, val], i) => {
      const row = el("div", "bar-row");
      const fill = el("i");
      fill.style.setProperty("--w", (val / max * 100) + "%");
      fill.style.transitionDelay = (i * 70) + "ms";
      if (val === Math.max(...chart.rows.map((r) => r[1]))) fill.classList.add("top");
      row.append(el("span", "bar-label", label), (() => { const t = el("div", "bar-track"); t.append(fill); return t; })(), el("b", null, val.toFixed(1) + "%"));
      wrap.append(row);
    });
    wrap.append(el("p", "muted small", tr(chart.note)));
    requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add("in")));
    return wrap;
  }
  dlg?.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-dialog-close]")) dlg.close(); });
  dlg?.addEventListener("close", () => { openId = null; if (location.hash.startsWith("#project-")) history.replaceState(null, "", location.pathname); });

  /* ---------- retrieval engine (TF-IDF + cosine, in the browser) ---------- */
  const STOP = new Set(("a o e de da do das dos em um uma para com por que os as no na nos nas se ao the of and to in for is on with an or by at from how what who where which are was qual quais como onde quem voce you your sobre fala me tem teve ser foi sao mais muito seu sua meu minha eu tell about have has do does did tem tenho voce experience experiencia projeto projetos project projects work lista list ").split(" "));
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const stem = (t) => (t.length > 4 ? t.replace(/(s|es)$/, "") : t);
  const tokenize = (s) => (norm(s).match(/[a-z0-9+#]+/g) || []).filter((t) => t.length > 1 && !STOP.has(t)).map(stem);

  const TAG_WORDS = { ai: "IA AI inteligencia artificial", backend: "backend API servidor", data: "dados data analytics", web: "web frontend site", social: "social impacto impact ONG NGO voluntario volunteer", team: "equipe team colaboracao collaboration" };
  const docs = [
    ...PROJECTS.map((p) => ({
      title: p.title, url: "#project-" + p.id, project: p.id,
      text: `${p.title}. ${p.pt} ${p.en} Stack: ${p.stack.join(", ")}. ${p.role}. ${p.private ? "private client cliente" : ""} ${p.tags.map((t) => TAG_WORDS[t]).join(" ")}`,
      shown: () => tr(p)
    })),
    ...FACTS.map((f) => ({ ...f, shown: () => f.text.split(/(?<=\.)\s/)[0] }))
  ];
  const df = new Map();
  docs.forEach((d) => {
    d.tf = new Map();
    tokenize(d.title + " " + d.title + " " + d.text).forEach((t) => d.tf.set(t, (d.tf.get(t) || 0) + 1));
    d.tf.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1));
  });
  const idf = (t) => Math.log((docs.length + 1) / ((df.get(t) || 0) + 1)) + 1;
  docs.forEach((d) => {
    d.vec = new Map(); let n = 0;
    d.tf.forEach((c, t) => { const w = (1 + Math.log(c)) * idf(t); d.vec.set(t, w); n += w * w; });
    d.norm = Math.sqrt(n) || 1;
  });
  function retrieve(query, k = 4) {
    const qt = tokenize(query);
    const qtf = new Map(); qt.forEach((t) => qtf.set(t, (qtf.get(t) || 0) + 1));
    const qv = new Map(); let qn = 0;
    qtf.forEach((c, t) => { if (!df.has(t)) return; const w = (1 + Math.log(c)) * idf(t); qv.set(t, w); qn += w * w; });
    qn = Math.sqrt(qn) || 1;
    const ranked = docs.map((d) => {
      let dot = 0; const hits = [];
      qv.forEach((w, t) => { const dw = d.vec.get(t); if (dw) { dot += w * dw; hits.push(t); } });
      return { d, score: dot / (qn * d.norm), hits };
    }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
    return { tokens: qt, known: [...qv.keys()], ranked };
  }
  window.__retrieve = retrieve; // handy for tests / console

  function highlight(text, terms) {
    const frag = document.createDocumentFragment();
    text.split(/(\s+)/).forEach((w) => {
      const bare = stem(norm(w).replace(/[^a-z0-9+#]/g, ""));
      if (bare && terms.has(bare)) frag.append(el("mark", null, w)); else frag.append(w);
    });
    return frag;
  }

  /* ---------- "Ask my portfolio" ---------- */
  const askForm = $("[data-ask-form]");
  const askOut = $("[data-ask-out]");
  function renderAnswer(q, out, container) {
    container.textContent = "";
    const res = retrieve(q);
    const trace = el("div", "trace");
    const t1 = el("div", "trace-step"); t1.append(el("small", null, "1 · query"), el("span", null, q));
    const t2 = el("div", "trace-step"); t2.append(el("small", null, "2 · tokens"));
    const tk = el("div", "mini-tags"); tk.textContent = res.tokens.join(" · ") || "—"; t2.append(tk);
    const t3 = el("div", "trace-step"); t3.append(el("small", null, "3 · top-k (cosine)"), el("span", null, res.ranked.length + " / " + docs.length));
    trace.append(t1, t2, t3);
    container.append(trace);
    if (!res.ranked.length || res.ranked[0].score < 0.04) { container.append(el("p", "muted", ui("noMatch"))); return; }
    const terms = new Set(res.known);
    const best = res.ranked[0];
    const bestBox = el("div", "answer");
    bestBox.append(el("small", null, ui("best")), el("h4", null, best.d.title));
    const p = el("p"); p.append(highlight(best.d.shown(), terms)); bestBox.append(p);
    bestBox.append(sourceLink(best.d));
    container.append(bestBox);
    if (res.ranked.length > 1) {
      container.append(el("small", "muted", ui("others")));
      const list = el("div", "ranked");
      res.ranked.forEach((r, i) => {
        const row = el("button", "rank-row"); row.type = "button";
        const lab = el("span", null, `${i + 1}. ${r.d.title}`);
        const track = el("div", "bar-track"); const fill = el("i"); fill.style.setProperty("--w", (r.score / best.score * 100) + "%"); track.append(fill);
        row.append(lab, track, el("b", null, r.score.toFixed(2)));
        row.addEventListener("click", () => go(r.d));
        list.append(row);
        requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add("in")));
      });
      container.append(list);
    }
  }
  function sourceLink(d) {
    const b = el("button", "button", d.project ? "→ " + (lang() === "pt" ? "Abrir projeto" : "Open project") : "→ " + (lang() === "pt" ? "Ir para a seção" : "Go to section"));
    b.type = "button"; b.addEventListener("click", () => go(d)); return b;
  }
  function go(d) {
    if (d.project) openProject(d.project); else location.hash = d.url;
  }
  askForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = askForm.elements.q.value.trim();
    if (q) renderAnswer(q, null, askOut);
  });
  $$("[data-ask-example]").forEach((b) => b.addEventListener("click", () => {
    askForm.elements.q.value = b.textContent; askForm.requestSubmit();
  }));

  /* ---------- interactive terminal ---------- */
  const term = $("[data-term]");
  const termOut = $("[data-term-out]");
  const termIn = $("[data-term-in]");
  const history_ = []; let hIdx = 0;
  const out = (text, cls) => { const p = el("p", cls || "", text); termOut.append(p); termOut.scrollTop = termOut.scrollHeight; return p; };
  const COMMANDS = {
    help: () => out("help · whoami · projects [filter] · open <id> · skills · ask <question> · github · contact · theme · lang · clear"),
    whoami: () => out("João Victor Rikio Enomoto — Software Engineering student, Brasília-DF. AI Engineering, RAG, ML pipelines, data-driven apps."),
    skills: () => { out("AI      RAG · LLMs · FAISS · pgvector · LangChain · LiteLLM · PyTorch"); out("Backend Python · FastAPI · Flask · Java · Spring Boot · Go · TypeScript"); out("Data    PostgreSQL · Kafka · ETL · Streamlit · Power BI"); out("Infra   Docker · Linux · GitHub Actions"); },
    projects: (a) => { const f = a[0]; PROJECTS.filter((p) => !f || p.tags.includes(f)).forEach((p) => out(`${p.id.padEnd(14)} ${p.title}`)); out("→ open <id> to see details · filters: " + FILTERS.slice(1).join(", ")); },
    open: (a) => { const p = PROJECTS.find((x) => x.id === a[0]); p ? (out("opening " + p.title + "…"), openProject(p.id)) : out("unknown id. Run: projects"); },
    ask: (a) => { const q = a.join(" "); if (!q) return out("usage: ask <question>"); const r = retrieve(q); if (!r.ranked.length) return out(ui("noMatch")); r.ranked.slice(0, 3).forEach((x, i) => out(`${i + 1}. [${x.score.toFixed(2)}] ${x.d.title} — ${x.d.shown().slice(0, 110)}`)); },
    github: () => { out("opening github.com/enoGuarana …"); open("https://github.com/enoGuarana", "_blank", "noopener"); },
    contact: () => { out("LinkedIn  linkedin.com/in/joaoenomoto"); out("GitHub    github.com/enoGuarana"); },
    theme: () => { $("[data-theme-toggle]").click(); out("theme: " + document.documentElement.dataset.theme); },
    lang: () => { $("[data-lang-toggle]").click(); out("lang: " + lang()); },
    clear: () => { termOut.textContent = ""; },
    sudo: () => out("nice try :)")
  };
  function runCommand(line) {
    const [cmd, ...args] = line.trim().split(/\s+/);
    const echo = el("p", "cmd"); echo.append(el("b", null, "$ " + line)); termOut.append(echo);
    if (!cmd) return;
    (COMMANDS[cmd.toLowerCase()] || (() => out(cmd + ": " + ui("unknownCmd"))))(args);
    termOut.scrollTop = termOut.scrollHeight;
  }
  if (term) {
    out("João Enomoto — interactive terminal. Type help or try: ask rag", "muted");
    term.addEventListener("click", () => termIn.focus());
    term.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = termIn.value; termIn.value = "";
      if (v.trim()) { history_.push(v); hIdx = history_.length; }
      runCommand(v);
    });
    termIn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && history_.length) { hIdx = Math.max(0, hIdx - 1); termIn.value = history_[hIdx]; e.preventDefault(); }
      if (e.key === "ArrowDown") { hIdx = Math.min(history_.length, hIdx + 1); termIn.value = history_[hIdx] || ""; e.preventDefault(); }
      if (e.key === "Tab") { e.preventDefault(); const m = Object.keys(COMMANDS).find((c) => c.startsWith(termIn.value.toLowerCase()) && termIn.value); if (m) termIn.value = m + " "; }
    });
    $$("[data-term-cmd]").forEach((b) => b.addEventListener("click", () => { runCommand(b.dataset.termCmd); termIn.focus({ preventScroll: true }); }));
  }

  /* ---------- command palette (Ctrl/⌘ + K) ---------- */
  const pal = $("[data-palette]");
  const palIn = $("[data-palette-input]");
  const palList = $("[data-palette-list]");
  let palItems = [], palSel = 0;
  const sections = [["#top", "Home"], ["#systems", "Systems"], ["#work", "Case studies"], ["#projects", "Projects"], ["#experience", "Experience"], ["#stack", "Stack"], ["#ask", "Ask my portfolio"], ["#wumpus", "Wumpus World (play)"], ["#terminal", "Terminal"], ["#writing", "Writing"], ["#contact", "Contact"]];
  function buildPalette() {
    return [
      ...sections.map(([h, l]) => ({ group: "Go to", label: l, run: () => { location.hash = h; } })),
      ...PROJECTS.map((p) => ({ group: "Project", label: p.title, hint: p.stack[0], run: () => openProject(p.id) })),
      { group: "Action", label: "Toggle theme", run: () => $("[data-theme-toggle]").click() },
      { group: "Action", label: "Switch language (PT/EN)", run: () => $("[data-lang-toggle]").click() },
      { group: "Link", label: "GitHub", run: () => open("https://github.com/enoGuarana", "_blank", "noopener") },
      { group: "Link", label: "LinkedIn", run: () => open("https://www.linkedin.com/in/joaoenomoto/", "_blank", "noopener") },
      { group: "Link", label: "CV", run: () => { location.href = "cv.html"; } }
    ];
  }
  function renderPalette() {
    const q = norm(palIn.value.trim());
    palItems = buildPalette().filter((i) => !q || q.split(/\s+/).every((w) => norm(i.label + " " + i.group + " " + (i.hint || "")).includes(w)));
    palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
    palList.textContent = "";
    palItems.forEach((it, i) => {
      const li = el("li", i === palSel ? "sel" : ""); li.setAttribute("role", "option");
      li.append(el("span", null, it.label), el("small", null, it.group));
      li.addEventListener("click", () => runPalette(i));
      li.addEventListener("mousemove", () => { if (palSel !== i) { palSel = i; $$("li", palList).forEach((n, j) => n.classList.toggle("sel", j === i)); } });
      palList.append(li);
    });
    if (!palItems.length) palList.append(el("li", "muted", "—"));
    $(".sel", palList)?.scrollIntoView({ block: "nearest" });
  }
  function openPalette() { if (!pal) return; pal.hidden = false; palIn.value = ""; palSel = 0; renderPalette(); palIn.focus(); }
  function closePalette() { if (pal) pal.hidden = true; }
  function runPalette(i) { const it = palItems[i]; if (!it) return; closePalette(); it.run(); }
  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal?.hidden ? openPalette() : closePalette(); return; }
    if (e.key === "/" && !/input|textarea/i.test(document.activeElement?.tagName) && !dlg?.open) { e.preventDefault(); openPalette(); }
    if (pal && !pal.hidden) {
      if (e.key === "Escape") closePalette();
      if (e.key === "ArrowDown") { e.preventDefault(); palSel = Math.min(palItems.length - 1, palSel + 1); renderPalette(); }
      if (e.key === "ArrowUp") { e.preventDefault(); palSel = Math.max(0, palSel - 1); renderPalette(); }
      if (e.key === "Enter") { e.preventDefault(); runPalette(palSel); }
    }
  });
  palIn?.addEventListener("input", () => { palSel = 0; renderPalette(); });
  pal?.addEventListener("click", (e) => { if (e.target === pal) closePalette(); });
  $$("[data-palette-open]").forEach((b) => b.addEventListener("click", openPalette));

  /* ---------- hero diagram: auto-cycle until the user interacts ---------- */
  const nodes = $$("[data-node]");
  let cycle = null, ci = 0;
  if (nodes.length && !reduceMotion) {
    cycle = setInterval(() => { ci = (ci + 1) % nodes.length; nodes[ci].dispatchEvent(new Event("click")); }, 2600);
    const stop = () => { clearInterval(cycle); cycle = null; };
    $("[data-system-hero]")?.addEventListener("pointerenter", stop, { once: true });
    $("[data-system-hero]")?.addEventListener("focusin", stop, { once: true });
  }

  /* ---------- language refresh + deep links ---------- */
  function refresh() {
    renderFilters(); renderProjects();
    if (search) search.placeholder = ui("search");
    if (openId) openProject(openId);
  }
  addEventListener("langchange", refresh);
  refresh();
  reveal();
  const m = location.hash.match(/^#project-(.+)$/);
  if (m) openProject(m[1]);
})();
