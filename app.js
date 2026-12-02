/* Portfolio app: i18n, theme, featured work, project index, in-browser
   retrieval, playground tabs, terminal, command palette, live GitHub stats. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PROJECTS = window.PROJECTS || [];
  const FACTS = window.FACTS || [];
  document.documentElement.classList.add("js");

  /* ---------- i18n ---------- */
  const I18N = {
    pt: {
      navWork: "Trabalho", navPlay: "Playground", navAbout: "Sobre", navWriting: "Escrita", navContact: "Contato",
      heroKicker: "Engenharia de IA · Brasília, Brasil",
      heroTitle: "Construo sistemas de IA que dá para <em>auditar</em>.",
      heroLead: "Construo sistemas de IA e de dados e levo do protótipo à produção, ao lado de quem vai usar. Técnico na execução, claro na comunicação e à vontade liderando equipes.",
      askLabel: "Pergunte ao portfólio", askPlaceholder: "Ex.: quais projetos usam RAG?", askBtn: "Perguntar",
      askHint: "Busca TF-IDF + cosseno rodando no seu navegador. Sem LLM, sem servidor.",
      workKicker: "Trabalho selecionado", workTitle: "Projetos apresentados como decisões de engenharia.", indexTitle: "Índice completo",
      playKicker: "Playground", playTitle: "Experimente o agente lógico, o pipeline RAG e o terminal.", tabRag: "Pipeline RAG",
      wLead: "O ambiente da minha iniciação científica. Jogue você mesmo ou deixe o agente lógico jogar: ele só entra em casas que consegue provar seguras e mostra cada inferência.",
      wNew: "Novo mundo", wStep: "Agente: um passo", wAuto: "Deixar o agente jogar",
      wLegOk: "provada segura", wLegP: "possível poço", wLegW: "possível Wumpus", wLegSure: "certeza", wLegB: "brisa", wLegS: "fedor",
      wRepo: "Repositório da pesquisa: agente RAG vs agente lógico",
      ragLead: "Como eu penso um sistema RAG, etapa por etapa. Clique em uma etapa ou deixe a animação percorrer o fluxo.",
      ragPlay: "▶ Percorrer o fluxo",
      termHint: "Digite help. Tab completa, ↑ repete comandos.",
      aboutKicker: "Sobre", aboutTitle: "Trajetória em software, IA e pesquisa aplicada.",
      aboutP1: "AI Engineer, Data Scientist e Forward Deployed Engineer com experiência em IA aplicada no setor público, pesquisa e projetos de impacto social.",
      aboutP2: "Curso Engenharia de Software na Universidade do Distrito Federal (UnDF) e gosto de transformar protótipos em sistemas documentados, testados e reproduzíveis.",
      statRepos: "repositórios públicos", statFeatured: "projetos no índice", statTeam: "colaborações em equipe", statStars: "estrelas no GitHub",
      expTitle: "Linha do tempo", stackHint: "Clique em uma tecnologia para ver onde ela entra.",
      writeKicker: "Escrita & palestras", writeTitle: "Ideias técnicas explicadas com clareza.",
      articles: "Artigos", talks: "Palestras e ensino",
      talk1: "Previsão de Séries Temporais Epidemiológicas na Prática", talk3k: "Minicurso", talk3: "RAG na prática",
      contactKicker: "Contato", contactTitle: "Vamos construir algo útil.",
      footNote: "Feito à mão em HTML, CSS e JavaScript. Sem framework.", backTop: "Voltar ao topo ↑",
      palHint: "Buscar ou ir para… (Ctrl+K)",
      navRecs: "Recomendações", recKicker: "Recomendações", recTitle: "O que dizem quem trabalhou comigo.", letterK: "Carta de recomendação · INESC, Lisboa · 31 ago 2026", letterRole: "Professor Catedrático do Instituto Superior Técnico · Investigador Sénior do INESC · Líder do Grupo MLKD", letterCtx: "Sobre o estágio de julho de 2026 no grupo MLKD: reformulação e implementação de funcionalidades do site do grupo, da compreensão das necessidades dos investigadores à solução técnica.", recAll: "Ver todas no LinkedIn",
      launchK: "Experimente agora", go1: "Jogar contra um agente lógico", go2: "Explorar o grafo de conexões", go3: "Percorrer a linha do tempo", go4: "Abrir a paleta de comandos", hvLabel: "minha participação", hvIdeas: "Ideias que defendi →",
      talkClip: "▶ Ver o trecho (56 s)", talkFull: "▶ Episódio completo", talkNote: "O vídeo só é carregado do LinkedIn ou do YouTube quando você clica.", talkTitle: "Como construir IA que entrega impacto real para as organizações?", talkDesc: "Participei do CIIA Talk ao lado do coordenador do CIIA, Ricardo Barros Sampaio, e do convidado Marlus Jungton, CEO da Ai4Sellers. Falamos da distância entre adotar ferramentas de IA e transformar de fato processos, pessoas e resultados.", ideasKicker: "Ideias que defendi, e como elas aparecem no que eu construo", ideasNote: "Ideias resumidas a partir do trecho publicado; não são citações literais.",
      navGraph: "Grafo", graphKicker: "Grafo de conexões", graphTitle: "Como experiências, projetos e tecnologias se conectam.", graphLead: "Cada nó é uma experiência, um projeto ou uma tecnologia. Arraste os nós, passe o mouse para ver as ligações e clique para abrir.",
      p3s: "Setor público · ONGs · Startups · Pesquisa", t1t: "Técnico", t1d: "Pipeline RAG soberano, mensageria com Kafka e ETL para um datalake nacional no Ministério dos Transportes.", t2t: "Comunicativo", t2d: "Palestras, minicursos e artigos; guias técnicos e treinamento institucional para adoção segura de IA no CIIA.", t3t: "Gestor", t3d: "Vice-presidente da UnDTECH, coordenando mais de 10 desenvolvedores com Scrum; tech lead de uma equipe de estudantes na Liia.", mottoTag: "lema", mottoTr: "Não espere o destino. Construa-o.", mottoWait: "✗ timeout: nada acontece", mottoOk: "✓ costruito",
      heroProjects: "Ver projetos", buildKicker: "O que eu faço", buildTitle: "Sistemas que conectam IA, dados e produto.", p1t: "IA aplicada", p1d: "RAG, agentes e aplicações com LLM, com avaliação, rastreabilidade e governança desde o desenho.", p2t: "Backend & Dados", p2d: "ETL, análise e modelos de ML: de benchmarks reproduzíveis a dashboards que apoiam decisões.", p3t: "Sistemas de IA confiáveis", p3d: "Trabalho junto de quem usa: entendo o problema no contexto real e levo a solução do protótipo à produção.", xpHint: "Clique em uma experiência para ver os detalhes. Barras sobrepostas são atividades simultâneas."
    },
    en: {
      navWork: "Work", navPlay: "Playground", navAbout: "About", navWriting: "Writing", navContact: "Contact",
      heroKicker: "AI Engineering · Brasília, Brazil",
      heroTitle: "I build AI systems you can <em>audit</em>.",
      heroLead: "I build AI and data systems and take them from prototype to production, alongside the people who will use them. Technical in execution, clear in communication and comfortable leading teams.",
      askLabel: "Ask my portfolio", askPlaceholder: "e.g. which projects use RAG?", askBtn: "Ask",
      askHint: "TF-IDF + cosine retrieval running in your browser. No LLM, no server.",
      workKicker: "Selected work", workTitle: "Projects framed as engineering decisions.", indexTitle: "Full index",
      playKicker: "Playground", playTitle: "Try the logic agent, the RAG pipeline and the terminal.", tabRag: "RAG pipeline",
      wLead: "The environment from my undergraduate research. Play it yourself or let the logic agent play: it only enters cells it can prove safe, and shows every inference.",
      wNew: "New world", wStep: "Agent: one step", wAuto: "Let the agent play",
      wLegOk: "proven safe", wLegP: "possible pit", wLegW: "possible Wumpus", wLegSure: "certain", wLegB: "breeze", wLegS: "stench",
      wRepo: "Research repo: RAG agent vs logic agent",
      ragLead: "How I think about a RAG system, step by step. Click a step or let the animation walk through the flow.",
      ragPlay: "▶ Walk through the flow",
      termHint: "Type help. Tab completes, ↑ repeats commands.",
      aboutKicker: "About", aboutTitle: "A path through software, AI and applied research.",
      aboutP1: "AI Engineer, Data Scientist and Forward Deployed Engineer with experience in applied AI for the public sector, research and social-impact projects.",
      aboutP2: "I study Software Engineering at Universidade do Distrito Federal (UnDF) and I like turning prototypes into documented, tested and reproducible systems.",
      statRepos: "public repositories", statFeatured: "projects in the index", statTeam: "team collaborations", statStars: "GitHub stars",
      expTitle: "Timeline", stackHint: "Click a technology to see where it fits.",
      writeKicker: "Writing & talks", writeTitle: "Technical ideas explained clearly.",
      articles: "Articles", talks: "Talks and teaching",
      talk1: "Epidemiological Time Series Forecasting in Practice", talk3k: "Mini-course", talk3: "RAG in practice",
      contactKicker: "Contact", contactTitle: "Let's build something useful.",
      footNote: "Hand-built with HTML, CSS and JavaScript. No framework.", backTop: "Back to top ↑",
      palHint: "Search or jump to… (Ctrl+K)",
      navRecs: "References", recKicker: "Recommendations", recTitle: "What people I worked with say.", letterK: "Recommendation letter · INESC, Lisbon · 31 Aug 2026", letterRole: "Full Professor at Instituto Superior Técnico · Senior Researcher at INESC · Leader of the MLKD Group", letterCtx: "About the July 2026 internship with the MLKD group: redesign and implementation of features for the group's website, from understanding the researchers' needs to the technical solution. Original in Portuguese.", recAll: "See all on LinkedIn",
      launchK: "Try it now", go1: "Play against a logic agent", go2: "Explore the connection graph", go3: "Walk through the timeline", go4: "Open the command palette", hvLabel: "my participation", hvIdeas: "Ideas I argued for →",
      talkClip: "▶ Watch the clip (56 s)", talkFull: "▶ Full episode", talkNote: "The video is only loaded from LinkedIn or YouTube when you click.", talkTitle: "How do we build AI that delivers real impact for organizations?", talkDesc: "I took part in CIIA Talk alongside CIIA coordinator Ricardo Barros Sampaio and guest Marlus Jungton, CEO of Ai4Sellers. We discussed the gap between adopting AI tools and actually transforming processes, people and outcomes. The conversation is in Portuguese.", ideasKicker: "Ideas I argued for, and where they show up in what I build", ideasNote: "Ideas summarised from the published clip; they are not verbatim quotes.",
      navGraph: "Graph", graphKicker: "Connection graph", graphTitle: "How experiences, projects and technologies connect.", graphLead: "Each node is an experience, a project or a technology. Drag the nodes, hover to see the links and click to open.",
      p3s: "Public sector · NGOs · Startups · Research", t1t: "Technical", t1d: "Sovereign RAG pipeline, Kafka messaging and ETL for a national datalake at the Ministry of Transport.", t2t: "Communicator", t2d: "Talks, mini-courses and articles; technical guides and institutional training for safe AI adoption at CIIA.", t3t: "Leader", t3d: "Vice President of UnDTECH, coordinating 10+ developers with Scrum; tech lead of a student team at Liia.", mottoTag: "motto", mottoTr: "Don't wait for destiny. Build it.", mottoWait: "✗ timeout: nothing happens", mottoOk: "✓ costruito",
      heroProjects: "View projects", buildKicker: "What I do", buildTitle: "Systems that connect AI, data and product.", p1t: "Applied AI", p1d: "RAG, agents and LLM applications, with evaluation, traceability and governance built in from the design.", p2t: "Backend & Data", p2d: "ETL, analysis and ML models: from reproducible benchmarks to dashboards that support decisions.", p3t: "Reliable AI systems", p3d: "I work next to the people who use the system: I learn the problem in its real context and take the solution from prototype to production.", xpHint: "Click an experience to see the details. Overlapping bars are simultaneous activities."
    }
  };
  const UI = {
    all: { pt: "Todos", en: "All" }, ai: { pt: "IA & RAG", en: "AI & RAG" }, backend: { pt: "Backend", en: "Backend" },
    data: { pt: "Dados", en: "Data" }, web: { pt: "Web", en: "Web" }, social: { pt: "Impacto social", en: "Social impact" }, team: { pt: "Equipe", en: "Team" },
    search: { pt: "Buscar por nome ou tecnologia…", en: "Search by name or technology…" },
    count: { pt: (n) => `${n} projeto${n === 1 ? "" : "s"}`, en: (n) => `${n} project${n === 1 ? "" : "s"}` },
    none: { pt: "Nenhum projeto encontrado.", en: "No projects found." },
    repo: { pt: "Ver repositório", en: "View repository" }, demo: { pt: "Abrir demo", en: "Open demo" },
    priv: { pt: "Repositório privado", en: "Private repository" }, close: { pt: "Fechar", en: "Close" }, updated: { pt: "Atualizado", en: "Updated" },
    noMatch: { pt: "Não encontrei nada relevante para essa pergunta. Tente RAG, Python, dados, ONGs ou INESC-ID.", en: "Nothing relevant found for that. Try RAG, Python, data, NGOs or INESC-ID." },
    best: { pt: "Melhor trecho", en: "Best match" }, others: { pt: "Ranking da recuperação", en: "Retrieval ranking" },
    openProj: { pt: "Abrir projeto", en: "Open project" }, goSec: { pt: "Ir para a seção", en: "Go to section" },
    unknownCmd: { pt: "comando não encontrado. Digite help.", en: "command not found. Type help." },
    details: { pt: "Ver detalhes", en: "View details" },
    work: { pt: "Trabalho", en: "Work" }, research: { pt: "Pesquisa", en: "Research" }, volunteer: { pt: "Voluntariado", en: "Volunteer" }, lead: { pt: "Liderança", en: "Leadership" },
    now: { pt: "atual", en: "present" },
    tech: { pt: "Técnico", en: "Technical" }, comm: { pt: "Comunicação", en: "Communication" }, team: { pt: "Colaboração", en: "Teamwork" }, related: { pt: "Projetos relacionados", en: "Related projects" },
    seeProjects: { pt: (n, k) => `Ver ${n} projeto${n === 1 ? "" : "s"} de ${k} →`, en: (n, k) => `See ${n} ${k} project${n === 1 ? "" : "s"} →` }
  };
  const lang = () => window.currentLang;
  const tr = (o) => (typeof o === "string" ? o : o[lang()] || o.en);
  const ui = (k, ...a) => { const v = UI[k][lang()]; return typeof v === "function" ? v(...a) : v; };

  window.currentLang = localStorage.getItem("lang") || (navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en");
  const langToggle = $("[data-lang-toggle]");
  function applyLang() {
    const d = I18N[lang()];
    document.documentElement.lang = lang() === "pt" ? "pt-BR" : "en";
    if (langToggle) langToggle.textContent = lang() === "pt" ? "EN" : "PT";
    $$("[data-i18n]").forEach((n) => { if (d[n.dataset.i18n]) n.textContent = d[n.dataset.i18n]; });
    $$("[data-i18n-html]").forEach((n) => { if (d[n.dataset.i18nHtml]) n.innerHTML = d[n.dataset.i18nHtml]; });
    $$("[data-i18n-placeholder]").forEach((n) => { if (d[n.dataset.i18nPlaceholder]) n.placeholder = d[n.dataset.i18nPlaceholder]; });
    dispatchEvent(new Event("langchange"));
  }
  langToggle?.addEventListener("click", () => {
    window.currentLang = lang() === "pt" ? "en" : "pt";
    localStorage.setItem("lang", window.currentLang);
    applyLang();
  });

  /* ---------- theme, nav, year ---------- */
  $("[data-theme-toggle]")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
  const navToggle = $("[data-nav-toggle]"), nav = $("[data-nav]");
  navToggle?.addEventListener("click", () => navToggle.setAttribute("aria-expanded", String(nav.classList.toggle("open"))));
  nav?.addEventListener("click", (e) => { if (e.target.closest("a")) { nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); } });
  const year = $("[data-year]"); if (year) year.textContent = new Date().getFullYear();

  /* ---------- scroll: progress, reveal, active nav ---------- */
  const bar = $("[data-progress]");
  const onScroll = () => {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    $(".nav")?.classList.toggle("scrolled", h.scrollTop > 8);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const revealIO = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); } }), { threshold: 0.1 })
    : null;
  function reveal(root = document) {
    $$(".sec-head, .card, .index-row, .panel-lead, .pillars article, .traits > div, .graph, .talk, .letter, .rec, .about > *, .xp, .stack, .writing > *, .contact > *", root).forEach((n, i) => {
      if (n.classList.contains("reveal")) return;
      n.classList.add("reveal");
      n.style.transitionDelay = Math.min(i % 6, 5) * 50 + "ms";
      revealIO ? revealIO.observe(n) : n.classList.add("in");
    });
  }
  const navLinks = $$(".nav-links a[href^='#']");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) io.observe(s); });
  }

  /* ---------- marquee ---------- */
  const mq = $("[data-marquee]");
  if (mq) {
    const words = ["RAG", "Agents", "FAISS", "pgvector", "Python", "FastAPI", "PostgreSQL", "Z3", "Docker", "Go", "Streamlit", "Evaluation", "LLMs", "Kafka", "scikit-learn"];
    for (let k = 0; k < 2; k++) words.forEach((w) => mq.append(el("span", null, w), el("i", null, "✳")));
  }

  /* ---------- generative figures for featured cards ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const sv = (tag, attrs = {}) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  function rng(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  }
  function art(p) {
    const W = 400, H = 170, r = rng(p.id);
    const s = sv("svg", { viewBox: `0 0 ${W} ${H}`, class: "art art-" + p.art, "aria-hidden": "true", preserveAspectRatio: "xMidYMid meet" });
    if (p.art === "network") {
      const pts = Array.from({ length: 30 }, () => [20 + r() * (W - 40), 14 + r() * (H - 28)]);
      pts.forEach(([x, y], i) => pts.slice(i + 1).forEach(([a, b]) => { if (Math.hypot(x - a, y - b) < 74) s.append(sv("line", { x1: x, y1: y, x2: a, y2: b, class: "l" })); }));
      pts.forEach(([x, y], i) => s.append(sv("circle", { cx: x, cy: y, r: i % 7 === 0 ? 5 : 2.6, class: i % 7 === 0 ? "a" : "d" })));
    } else if (p.art === "grid") {
      const c = 32, g = 6, x0 = (W - 4 * c - 3 * g) / 2, y0 = (H - 4 * c - 3 * g) / 2;
      const path = new Set([12, 13, 9, 10, 6]), agent = 6, risk = new Set([14, 5, 2]);
      for (let i = 0; i < 16; i++) {
        const x = x0 + (i % 4) * (c + g), y = y0 + Math.floor(i / 4) * (c + g);
        s.append(sv("rect", { x, y, width: c, height: c, rx: 7, class: "c" + (i === agent ? " a" : path.has(i) ? " v" : risk.has(i) ? " k" : "") }));
      }
    } else if (p.art === "bars") {
      const rows = p.chart.rows, bw = 34, g = 16, x0 = (W - rows.length * bw - (rows.length - 1) * g) / 2, max = Math.max(...rows.map((x) => x[1]));
      rows.forEach(([, v], i) => {
        const h = ((v - 55) / 45) * (H - 36);
        s.append(sv("rect", { x: x0 + i * (bw + g), y: H - 14 - h, width: bw, height: h, rx: 6, class: "b" + (v === max ? " a" : "") }));
      });
      s.append(sv("line", { x1: x0 - 14, y1: H - 14, x2: W - x0 + 14, y2: H - 14, class: "l" }));
    } else if (p.art === "flow") {
      const labels = p.flow || ["A", "B", "C"], bw = 96, g = 38, x0 = (W - 3 * bw - 2 * g) / 2, y = H / 2 - 26;
      labels.forEach((t, i) => {
        const x = x0 + i * (bw + g);
        s.append(sv("rect", { x, y, width: bw, height: 52, rx: 12, class: "c" + (i === 2 ? " a" : "") }));
        const tx = sv("text", { x: x + bw / 2, y: y + 31, "text-anchor": "middle", class: "t" + (i === 2 ? " ta" : "") }); tx.textContent = t; s.append(tx);
        if (i < 2) s.append(sv("path", { d: `M${x + bw + 6} ${H / 2} h${g - 14} m-6 -5 l6 5 l-6 5`, class: "arrow" }));
      });
    } else {
      for (let i = 3; i >= 0; i--) {
        const y = 34 + i * 26, w = 200, x = (W - w) / 2;
        s.append(sv("path", { d: `M${x} ${y} l${w / 2} -22 l${w / 2} 22 l${-w / 2} 22 z`, class: "c" + (i === 0 ? " a" : "") }));
      }
    }
    return s;
  }

  /* ---------- live GitHub data ---------- */
  const live = { repos: {}, stars: 0, publicRepos: 29 };
  function countUp(node, to) {
    if (reduceMotion) { node.textContent = to; return; }
    const t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 900); node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  let statsPainted = false;
  function paintStats() {
    const v = { repos: live.publicRepos, featured: PROJECTS.length, team: PROJECTS.filter((p) => p.tags.includes("team")).length, stars: live.stars };
    $$("[data-stat]").forEach((n) => countUp($("b", n), v[n.dataset.stat] ?? 0));
  }
  const statsEl = $(".stats");
  if (statsEl && "IntersectionObserver" in window) new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { statsPainted = true; paintStats(); io.disconnect(); } }).observe(statsEl);
  fetch("https://api.github.com/users/enoGuarana/repos?per_page=100&sort=pushed")
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((repos) => { live.publicRepos = repos.length; repos.forEach((r) => { live.repos[r.full_name] = r; live.stars += r.stargazers_count; }); if (statsPainted) paintStats(); })
    .catch(() => {});

  /* ---------- featured work (bento) ---------- */
  const featuredEl = $("[data-featured]");
  function renderFeatured() {
    if (!featuredEl) return;
    featuredEl.textContent = "";
    PROJECTS.filter((p) => p.featured).sort((a, b) => a.featured - b.featured).forEach((p, i) => {
      const card = el("button", "card s" + (i + 1)); card.type = "button";
      const fig = el("div", "card-fig"); fig.append(art(p));
      const meta = el("div", "card-meta"); meta.append(el("span", null, String(i + 1).padStart(2, "0")), el("span", null, p.role + (p.private ? " · 🔒" : "")));
      const body = el("div", "card-body");
      body.append(el("h3", null, p.title), el("p", null, tr(p)));
      if (p.metric) body.append(el("span", "metric", tr(p.metric)));
      const foot = el("div", "card-foot"); foot.append(el("span", null, p.stack.slice(0, 4).join(" · ")), el("i", "arrow", "→"));
      card.append(meta, fig, body, foot);
      card.addEventListener("click", () => openProject(p.id));
      featuredEl.append(card);
    });
    reveal(featuredEl);
  }

  /* ---------- full index ---------- */
  const grid = $("[data-proj-grid]"), filterBox = $("[data-proj-filters]"), search = $("[data-proj-search]"), countEl = $("[data-proj-count]");
  const FILTERS = ["all", "ai", "backend", "data", "web", "social", "team"];
  let activeFilter = "all";
  const haystack = (p) => [p.title, tr(p), p.stack.join(" "), p.tags.join(" "), p.role].join(" ").toLowerCase();
  function renderFilters() {
    if (!filterBox) return;
    filterBox.textContent = "";
    FILTERS.forEach((k) => {
      const b = el("button", "chip" + (k === activeFilter ? " active" : ""), ui(k)); b.type = "button";
      b.setAttribute("aria-pressed", k === activeFilter);
      b.addEventListener("click", () => { activeFilter = k; renderFilters(); renderIndex(); });
      filterBox.append(b);
    });
  }
  function renderIndex() {
    if (!grid) return;
    const q = (search?.value || "").trim().toLowerCase();
    const list = PROJECTS.filter((p) => (activeFilter === "all" || p.tags.includes(activeFilter)) && (!q || q.split(/\s+/).every((w) => haystack(p).includes(w))));
    grid.textContent = "";
    if (countEl) countEl.textContent = ui("count", list.length);
    if (!list.length) { grid.append(el("p", "hint", ui("none"))); return; }
    list.forEach((p, i) => {
      const row = el("button", "index-row"); row.type = "button";
      const main = el("span", "ir-main"); main.append(el("strong", null, p.title), el("small", null, tr(p)));
      row.append(el("span", "ir-n", String(i + 1).padStart(2, "0")), main, el("span", "ir-stack", p.stack.slice(0, 3).join(" · ")),
        el("span", "ir-role", p.role + (p.private ? " 🔒" : p.demo ? " ●" : "")), el("i", "arrow", "→"));
      row.addEventListener("click", () => openProject(p.id));
      grid.append(row);
    });
    reveal(grid);
  }
  search?.addEventListener("input", renderIndex);
  function setFilter(k) { activeFilter = k; if (search) search.value = ""; renderFilters(); renderIndex(); $("#projects")?.scrollIntoView(); }
  const countProjects = (q) => PROJECTS.filter((p) => haystack(p).includes(q.toLowerCase())).length;
  function searchProjects(q) { activeFilter = "all"; if (search) search.value = q; renderFilters(); renderIndex(); $("#projects")?.scrollIntoView(); }

  /* ---------- project dialog ---------- */
  const dlg = $("[data-proj-dialog]");
  let openId = null;
  function buildChart(chart) {
    const wrap = el("div", "chart"), max = Math.max(...chart.rows.map((r) => r[1]));
    chart.rows.forEach(([label, val], i) => {
      const row = el("div", "bar-row"), track = el("div", "bar-track"), fill = el("i");
      fill.style.setProperty("--w", val + "%"); fill.style.transitionDelay = i * 70 + "ms";
      if (val === max) fill.classList.add("top");
      track.append(fill); row.append(el("span", "bar-label", label), track, el("b", null, val.toFixed(1) + "%")); wrap.append(row);
    });
    wrap.append(el("p", "hint", tr(chart.note)));
    requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add("in")));
    return wrap;
  }
  function buildVisual(v) {
    const w = el("div", "visual visual-" + v.type);
    if (v.type === "chain") v.items.forEach((t, i) => { if (i) w.append(el("i", null, "→")); w.append(el("span", null, t)); });
    if (v.type === "compare") v.cols.forEach(([title, items], i) => { const c = el("div", i ? "on" : ""); c.append(el("b", null, title)); items.forEach((t) => c.append(el("span", null, t))); w.append(c); });
    if (v.type === "fan") {
      const a = el("div", "fan-from"); v.from.forEach((t, i) => { if (i) a.append(el("i", null, "→")); a.append(el("span", null, t)); });
      const b = el("div", "fan-to"); v.to.forEach((t) => b.append(el("span", null, t)));
      w.append(a, el("i", "fan-arrow", "→"), b);
    }
    return w;
  }
  function openProject(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !dlg) return;
    openId = id;
    const body = $("[data-dialog-body]", dlg);
    body.textContent = "";
    body.append(el("p", "kicker", `${p.role} · ${p.tags.map((t) => ui(t)).join(" / ")}`), el("h3", null, p.title), el("p", "dialog-desc", tr(p)));
    if (p.metric) body.append(el("span", "metric", tr(p.metric)));
    if (p.detail) { const dl = el("dl", "detail"); tr(p.detail).forEach(([k, v]) => { const d = el("div"); d.append(el("dt", null, k), el("dd", null, v)); dl.append(d); }); body.append(dl); }
    if (p.chart) body.append(buildChart(p.chart));
    if (p.visual) body.append(buildVisual(p.visual));
    const stack = el("div", "tags"); p.stack.forEach((s) => stack.append(el("span", "tag", s))); body.append(stack);
    const gh = p.repo && live.repos[p.repo];
    if (gh) body.append(el("p", "hint", `★ ${gh.stargazers_count} · ${ui("updated")} ${new Date(gh.pushed_at).toLocaleDateString(lang() === "pt" ? "pt-BR" : "en-US", { month: "short", year: "numeric" })}`));
    const links = el("div", "dialog-links");
    if (p.repo) { const a = el("a", "btn solid", ui("repo") + " ↗"); a.href = "https://github.com/" + p.repo; a.target = "_blank"; a.rel = "noreferrer"; links.append(a); }
    if (p.demo) { const a = el("a", "btn", ui("demo") + " ↗"); a.href = p.demo; a.target = "_blank"; a.rel = "noreferrer"; links.append(a); }
    if (p.private) links.append(el("span", "hint", "🔒 " + ui("priv")));
    body.append(links);
    $("[data-dialog-close]", dlg).textContent = ui("close");
    if (!dlg.open) dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
    history.replaceState(null, "", "#project-" + id);
  }
  dlg?.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-dialog-close]")) dlg.close(); });
  dlg?.addEventListener("close", () => { openId = null; if (location.hash.startsWith("#project-")) history.replaceState(null, "", location.pathname); });

  /* ---------- retrieval engine (TF-IDF + cosine) ---------- */
  const STOP = new Set(("a o e de da do das dos em um uma para com por que os as no na nos nas se ao the of and to in for is on with an or by at from how what who where which are was qual quais como onde quem voce you your sobre fala me tem teve ser foi sao mais muito seu sua meu minha eu tell about have has do does did tenho experience experiencia projeto projetos project projects work lista list usam use uses using").split(" "));
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const stem = (t) => (t.length > 4 ? t.replace(/(s|es)$/, "") : t);
  const tokenize = (s) => (norm(s).match(/[a-z0-9+#]+/g) || []).filter((t) => t.length > 1 && !STOP.has(t)).map(stem);
  const TAG_WORDS = { ai: "IA AI inteligencia artificial", backend: "backend API servidor", data: "dados data analytics", web: "web frontend site", social: "social impacto impact ONG NGO voluntario volunteer", team: "equipe team colaboracao collaboration" };
  const docs = [
    ...PROJECTS.map((p) => ({
      title: p.title, project: p.id,
      text: `${p.title}. ${p.pt} ${p.en} Stack: ${p.stack.join(", ")}. ${p.role}. ${p.private ? "private client cliente" : ""} ${p.tags.map((t) => TAG_WORDS[t]).join(" ")} ${p.detail ? p.detail.pt.concat(p.detail.en).map((x) => x[1]).join(" ") : ""}`,
      shown: () => tr(p)
    })),
    ...FACTS.map((f) => ({ ...f, shown: () => f.text.split(/(?<=\.)\s/)[0] }))
  ];
  const df = new Map();
  docs.forEach((d) => { d.tf = new Map(); tokenize(d.title + " " + d.title + " " + d.text).forEach((t) => d.tf.set(t, (d.tf.get(t) || 0) + 1)); d.tf.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)); });
  const idf = (t) => Math.log((docs.length + 1) / ((df.get(t) || 0) + 1)) + 1;
  docs.forEach((d) => { d.vec = new Map(); let n = 0; d.tf.forEach((c, t) => { const w = (1 + Math.log(c)) * idf(t); d.vec.set(t, w); n += w * w; }); d.norm = Math.sqrt(n) || 1; });
  function retrieve(query, k = 4) {
    const qt = tokenize(query), qtf = new Map(); qt.forEach((t) => qtf.set(t, (qtf.get(t) || 0) + 1));
    const qv = new Map(); let qn = 0;
    qtf.forEach((c, t) => { if (!df.has(t)) return; const w = (1 + Math.log(c)) * idf(t); qv.set(t, w); qn += w * w; });
    qn = Math.sqrt(qn) || 1;
    const ranked = docs.map((d) => { let dot = 0; qv.forEach((w, t) => { const dw = d.vec.get(t); if (dw) dot += w * dw; }); return { d, score: dot / (qn * d.norm) }; })
      .filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
    return { tokens: qt, known: [...qv.keys()], ranked };
  }
  window.__retrieve = retrieve;
  function highlight(text, terms) {
    const frag = document.createDocumentFragment();
    text.split(/(\s+)/).forEach((w) => { const bare = stem(norm(w).replace(/[^a-z0-9+#]/g, "")); bare && terms.has(bare) ? frag.append(el("mark", null, w)) : frag.append(w); });
    return frag;
  }
  const go = (d) => { d.project ? openProject(d.project) : (location.hash = d.url); };

  /* ---------- ask (hero) ---------- */
  const askForm = $("[data-ask-form]"), askOut = $("[data-ask-out]");
  function renderAnswer(q) {
    askOut.textContent = "";
    const res = retrieve(q), box = el("div", "answer-box");
    const trace = el("div", "trace");
    [["query", q], ["tokens", res.tokens.join(" · ") || "—"], ["top-k · cosine", res.ranked.length + " / " + docs.length]].forEach(([k, v], i) => {
      const s = el("div", "trace-step"); s.append(el("small", null, `${i + 1} · ${k}`), el("span", null, v)); trace.append(s);
    });
    box.append(trace);
    if (!res.ranked.length || res.ranked[0].score < 0.04) { box.append(el("p", "hint", ui("noMatch"))); askOut.append(box); return; }
    const terms = new Set(res.known), best = res.ranked[0];
    const ans = el("div", "answer"), p = el("p");
    p.append(highlight(best.d.shown(), terms));
    const b = el("button", "btn solid", (best.d.project ? ui("openProj") : ui("goSec")) + " →"); b.type = "button"; b.addEventListener("click", () => go(best.d));
    ans.append(el("small", null, ui("best")), el("h4", null, best.d.title), p, b);
    box.append(ans);
    const list = el("div", "ranked"); list.append(el("small", "kicker", ui("others")));
    res.ranked.forEach((r, i) => {
      const row = el("button", "rank-row"); row.type = "button";
      const track = el("div", "bar-track"), fill = el("i"); fill.style.setProperty("--w", (r.score / best.score) * 100 + "%"); track.append(fill);
      row.append(el("span", null, `${i + 1}. ${r.d.title}`), track, el("b", null, r.score.toFixed(2)));
      row.addEventListener("click", () => go(r.d)); list.append(row);
    });
    box.append(list); askOut.append(box);
    requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add("in")));
  }
  askForm?.addEventListener("submit", (e) => { e.preventDefault(); const q = askForm.elements.q.value.trim(); if (q) renderAnswer(q); });
  $$("[data-ask-example]").forEach((b) => b.addEventListener("click", () => { askForm.elements.q.value = b.textContent; askForm.requestSubmit(); }));

  /* ---------- playground tabs ---------- */
  const tabs = $$("[data-tab]"), panels = $$("[data-panel]");
  function setTab(name, scroll) {
    if (!panels.some((p) => p.dataset.panel === name)) return false;
    tabs.forEach((t) => { const on = t.dataset.tab === name; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
    panels.forEach((p) => { p.hidden = p.dataset.panel !== name; });
    if (scroll) $("#playground")?.scrollIntoView();
    return true;
  }
  tabs.forEach((t) => t.addEventListener("click", () => setTab(t.dataset.tab)));

  /* ---------- RAG pipeline stepper ---------- */
  const RAG = [
    { k: "Documents", pt: ["Documentos", "Arquivos privados, artigos, políticas ou registros definem a fronteira do conhecimento antes de qualquer modelo entrar em cena."], en: ["Documents", "Private files, articles, policies or records define the knowledge boundary before any model is involved."] },
    { k: "Chunking", pt: ["Chunking", "Os documentos são divididos em unidades semânticas para a recuperação ser precisa, e não ruidosa."], en: ["Chunking", "Documents are divided into semantic units so retrieval can be precise instead of noisy."] },
    { k: "Embeddings", pt: ["Embeddings", "O texto vira vetores que preservam significado para a busca."], en: ["Embeddings", "Text is transformed into vector representations that preserve meaning for search."] },
    { k: "Retrieval", pt: ["Recuperação", "O sistema seleciona o contexto mais relevante antes de pedir para o modelo gerar."], en: ["Retrieval", "The system selects the most relevant context before asking the model to generate."] },
    { k: "LLM", pt: ["LLM", "O modelo responde usando a evidência recuperada, e não só a memória do pré-treino."], en: ["LLM", "The model answers using retrieved evidence, not only its pretraining memory."] },
    { k: "Audit", pt: ["Auditoria", "Fontes, traces e ciclos de avaliação tornam o sistema mais seguro de operar."], en: ["Audit", "Sources, traces and evaluation loops make the system safer to operate."] }
  ];
  const ragSteps = $("[data-rag-steps]");
  let ragI = 0, ragTimer = null;
  function paintRag() {
    if (!ragSteps) return;
    ragSteps.textContent = "";
    RAG.forEach((s, i) => {
      const b = el("button", "rag-step" + (i === ragI ? " active" : i < ragI ? " done" : "")); b.type = "button";
      b.append(el("span", null, String(i + 1).padStart(2, "0")), el("strong", null, s[lang()][0]));
      b.addEventListener("click", () => { clearInterval(ragTimer); ragI = i; paintRag(); });
      ragSteps.append(b);
    });
    $("[data-rag-n]").textContent = String(ragI + 1).padStart(2, "0") + " / 0" + RAG.length;
    $("[data-rag-title]").textContent = RAG[ragI][lang()][0];
    $("[data-rag-copy]").textContent = RAG[ragI][lang()][1];
  }
  $("[data-rag-play]")?.addEventListener("click", () => {
    clearInterval(ragTimer); ragI = 0; paintRag();
    ragTimer = setInterval(() => { if (ragI >= RAG.length - 1) return clearInterval(ragTimer); ragI++; paintRag(); }, 1500);
  });

  /* ---------- timeline + stack ---------- */
  /* ---------- hero system map ---------- */
  const SYSTEM = window.SYSTEM || [];
  const sysStage = $("[data-sys-stage]");
  let sysI = 0, sysTimer = null;
  function paintSystem() {
    if (!sysStage) return;
    sysStage.textContent = "";
    const svg = sv("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", class: "sys-lines", "aria-hidden": "true" });
    const pts = SYSTEM.map((n) => `${n.x},${n.y}`).join(" ");
    svg.append(sv("polyline", { points: pts, class: "sys-path" }), sv("polyline", { points: pts, class: "sys-flow" }));
    sysStage.append(svg);
    SYSTEM.forEach((n, i) => {
      const b = el("button", "sys-node" + (i === sysI ? " active" : ""), n.k); b.type = "button";
      b.style.left = n.x + "%"; b.style.top = n.y + "%";
      const pick = () => { clearInterval(sysTimer); sysI = i; paintSystem(); };
      b.addEventListener("click", pick); b.addEventListener("mouseenter", () => { if (sysI !== i) pick(); });
      sysStage.append(b);
    });
    const n = SYSTEM[sysI], count = PROJECTS.filter((p) => p.tags.includes(n.filter)).length;
    $("[data-sys-title]").textContent = n.k;
    $("[data-sys-copy]").textContent = tr(n);
    $("[data-sys-projects]").textContent = ui("seeProjects", count, ui(n.filter));
  }
  $("[data-sys-projects]")?.addEventListener("click", () => setFilter(SYSTEM[sysI].filter));
  if (sysStage && !reduceMotion) sysTimer = setInterval(() => { sysI = (sysI + 1) % SYSTEM.length; paintSystem(); }, 2800);

  /* ---------- interactive experience timeline ---------- */
  const XP = (window.EXPERIENCE || []).slice();
  const xpChart = $("[data-xp-chart]"), xpDetail = $("[data-xp-detail]"), xpFilters = $("[data-xp-filters]");
  const ym = (s) => { const [y, m] = s.split("-").map(Number); return y * 12 + (m - 1); };
  const today = new Date(), nowM = today.getFullYear() * 12 + today.getMonth();
  const xpStart = Math.min(...XP.map((e) => ym(e.start))), xpEnd = Math.max(nowM, ...XP.map((e) => (e.end ? ym(e.end) : nowM)));
  const MONTHS = { pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
  const fmtM = (m) => `${MONTHS[lang()][m % 12]} ${Math.floor(m / 12)}`;
  function period(e) {
    const a = ym(e.start), b = e.end ? ym(e.end) : nowM, n = b - a + 1;
    const dur = n >= 12 ? `${Math.floor(n / 12)} ${lang() === "pt" ? (n >= 24 ? "anos" : "ano") : (n >= 24 ? "yrs" : "yr")}${n % 12 ? ` ${n % 12} ${lang() === "pt" ? "m" : "mo"}` : ""}` : `${n} ${lang() === "pt" ? (n === 1 ? "mês" : "meses") : (n === 1 ? "month" : "months")}`;
    return `${fmtM(a)}${a === b && e.end ? "" : " – " + (e.end ? fmtM(b) : ui("now"))} · ${dur}`;
  }
  // pack bars into lanes so simultaneous activities sit on different rows
  const lanes = [];
  XP.slice().sort((a, b) => ym(a.start) - ym(b.start)).forEach((e) => {
    const s0 = ym(e.start), e0 = e.end ? ym(e.end) : nowM;
    let l = lanes.findIndex((end) => end < s0);
    if (l < 0) { l = lanes.length; lanes.push(0); }
    lanes[l] = e0; e.lane = l;
  });
  let xpSel = XP[0]?.id, xpKind = "all";
  function paintXp() {
    if (!xpChart) return;
    const cols = xpEnd - xpStart + 1;
    xpChart.textContent = "";
    xpChart.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    xpChart.style.gridTemplateRows = `auto repeat(${lanes.length}, 38px)`;
    for (let m = xpStart; m <= xpEnd; m++) {
      const c = m - xpStart + 1, isJan = m % 12 === 0, q = m % 3 === 0;
      const t = el("span", "xp-tick" + (isJan || m === xpStart ? " year" : ""), isJan || m === xpStart ? String(Math.floor(m / 12)) : q ? MONTHS[lang()][m % 12] : "");
      t.style.gridColumn = c; t.style.gridRow = 1; xpChart.append(t);
      if (isJan) { const g = el("i", "xp-grid"); g.style.gridColumn = c; g.style.gridRow = `2 / ${lanes.length + 2}`; xpChart.append(g); }
    }
    const nowLine = el("i", "xp-now"); nowLine.style.gridColumn = nowM - xpStart + 1; nowLine.style.gridRow = `1 / ${lanes.length + 2}`; xpChart.append(nowLine);
    XP.forEach((e) => {
      const a = ym(e.start) - xpStart + 1, b = (e.end ? ym(e.end) : nowM) - xpStart + 2;
      const bar = el("button", `xp-bar k-${e.kind}` + (e.id === xpSel ? " active" : "") + (xpKind !== "all" && xpKind !== e.kind ? " dim" : "") + (e.end ? "" : " open"));
      bar.type = "button"; bar.style.gridColumn = `${a} / ${b}`; bar.style.gridRow = e.lane + 2;
      bar.setAttribute("aria-label", `${tr(e.role)}, ${e.org}, ${period(e)}`); bar.title = `${e.short || e.org} · ${tr(e.role)}`;
      if (b - a >= 3) bar.append(el("span", null, e.short || e.org));
      bar.addEventListener("click", () => { xpSel = e.id; paintXp(); });
      xpChart.append(bar);
    });
    if (xpFilters) {
      xpFilters.textContent = "";
      ["all", "work", "research", "volunteer", "lead"].forEach((k) => {
        const c = el("button", `chip k-${k}` + (k === xpKind ? " active" : ""), ui(k)); c.type = "button";
        c.addEventListener("click", () => { xpKind = k; const first = XP.find((e) => k === "all" || e.kind === k); if (first && k !== "all") xpSel = first.id; paintXp(); });
        xpFilters.append(c);
      });
    }
    const order = XP.filter((e) => xpKind === "all" || e.kind === xpKind);
    const e = XP.find((x) => x.id === xpSel) || XP[0], idx = order.indexOf(e);
    xpDetail.textContent = "";
    const head = el("div", "xp-d-head");
    const kick = el("p", "kicker"); kick.append(el("b", "dot k-" + e.kind), `${ui(e.kind)} · ${period(e)}`);
    const nav2 = el("div", "xp-nav");
    [["←", -1], ["→", 1]].forEach(([t, d]) => { const b = el("button", "tool", t); b.type = "button"; b.disabled = !order[idx + d]; b.setAttribute("aria-label", d < 0 ? "Previous" : "Next"); b.addEventListener("click", () => { xpSel = order[idx + d].id; paintXp(); }); nav2.append(b); });
    head.append(kick, nav2);
    const ul = el("ul"); tr(e.pts).forEach((t) => ul.append(el("li", null, t)));
    xpDetail.append(head, el("h4", null, tr(e.role)), el("p", "xp-org", `${e.org} · ${tr(e.place)}`), ul);
    const rel = (e.projects || []).map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
    if (rel.length) {
      const r = el("div", "xp-rel"); r.append(el("small", "kicker", ui("related")));
      rel.forEach((p) => { const b = el("button", "chip", p.title + " →"); b.type = "button"; b.addEventListener("click", () => openProject(p.id)); r.append(b); });
      xpDetail.append(r);
    }
  }
  xpChart?.addEventListener("keydown", (ev) => {
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    const order = XP.slice().sort((a, b) => ym(a.start) - ym(b.start)), i = order.findIndex((x) => x.id === xpSel), n = order[i + (ev.key === "ArrowRight" ? 1 : -1)];
    if (n) { ev.preventDefault(); xpSel = n.id; paintXp(); $(".xp-bar.active", xpChart)?.focus(); }
  });
  let xpScrolled = false;
  const paintTimeline = () => { paintXp(); if (!xpScrolled && xpChart) { xpScrolled = true; xpChart.parentElement.scrollLeft = xpChart.scrollWidth; } };

  const TECH = {
    Languages: { Python: ["serviços de IA, ETL, automação, experimentos de RAG", "AI services, ETL, automation, RAG experiments"], Java: ["serviços de backend, sistemas Spring Boot", "backend services, Spring Boot systems"], Go: ["plataforma web de bem-estar corporativo", "corporate wellness web platform"], SQL: ["modelagem PostgreSQL, analytics, recuperação", "PostgreSQL modeling, analytics, retrieval workflows"], TypeScript: ["interfaces web e frontends tipados", "web interfaces and typed frontends"] },
    Backend: { FastAPI: ["MLKD AI Portal, APIs de serviços de IA", "MLKD AI Portal, AI service APIs"], Flask: ["APIs leves e protótipos", "lightweight web APIs and prototypes"], "Spring Boot": ["serviços Java e sistemas institucionais", "Java backend services and institutional systems"], REST: ["contratos de integração entre produto e dados", "integration contracts across product and data services"] },
    AI: { RAG: ["Sovereign AI, MLKD AI Portal, treinamento no CIIA", "Sovereign AI, MLKD AI Portal, CIIA training"], FAISS: ["Wumpus RAG Agent e experimentos de recuperação", "Wumpus RAG Agent and retrieval experiments"], LiteLLM: ["abstração de provedores e orquestração", "provider abstraction and AI service orchestration"], Ollama: ["modelos locais e protótipos de IA soberana", "local model workflows and sovereign AI prototypes"], "scikit-learn": ["benchmark PCA/SVM vs CNN", "PCA/SVM vs CNN benchmark"], PyTorch: ["estudo de ML e experimentos aplicados", "machine learning study and applied experiments"] },
    Data: { PostgreSQL: ["bancos de produto e plataformas de pesquisa", "product databases and research platforms"], pgvector: ["busca semântica e recuperação vetorial", "semantic search and vector retrieval"], Kafka: ["pipelines orientados a eventos", "event-driven pipelines"], Streamlit: ["dashboards e protótipos de dados", "dashboards and data prototypes"], ETL: ["ingestão, transformação e relatórios", "ingestion, transformation and reporting pipelines"] },
    Engineering: { Docker: ["serviços reproduzíveis e infraestrutura local", "reproducible services and local infrastructure"], "GitHub Actions": ["testes e CI/CD", "tests and CI/CD"], Linux: ["deploy, scripts e ambientes de desenvolvimento", "deployment, scripting and development environments"], Git: ["versionamento, colaboração e revisão", "version control, collaboration and review"] }
  };
  const techList = $("[data-tech-list]"), techBtn = $("[data-tech-projects]");
  let techCur = "RAG";
  function paintTech() {
    if (!techList) return;
    techList.textContent = "";
    Object.entries(TECH).forEach(([group, items]) => {
      const g = el("div", "tech-group"); g.append(el("h4", null, group));
      const chips = el("div", "chips");
      Object.keys(items).forEach((name) => {
        const c = el("button", "chip" + (name === techCur ? " active" : ""), name); c.type = "button";
        c.addEventListener("click", () => { techCur = name; paintTech(); });
        chips.append(c);
      });
      g.append(chips); techList.append(g);
    });
    const copy = Object.values(TECH).map((g) => g[techCur]).find(Boolean);
    $("[data-tech-title]").textContent = techCur;
    $("[data-tech-copy]").textContent = (lang() === "pt" ? "Usado em: " : "Used in: ") + copy[lang() === "pt" ? 0 : 1] + ".";
    const n = countProjects(techCur);
    techBtn.hidden = !n;
    techBtn.textContent = lang() === "pt" ? `Ver ${n} projeto${n === 1 ? "" : "s"} com ${techCur} →` : `See ${n} project${n === 1 ? "" : "s"} using ${techCur} →`;
  }
  techBtn?.addEventListener("click", () => searchProjects(techCur));

  /* ---------- terminal ---------- */
  const term = $("[data-term]"), termOut = $("[data-term-out]"), termIn = $("[data-term-in]");
  const hist = []; let hIdx = 0;
  const out = (text, cls) => { const p = el("p", cls || "", text); termOut.append(p); termOut.scrollTop = termOut.scrollHeight; };
  const COMMANDS = {
    help: () => out("help · whoami · motto · experience · projects [filter] · open <id> · skills · ask <question> · play · github · contact · theme · lang · clear"),
    whoami: () => out("João Victor Rikio Enomoto — AI Engineer · Data Scientist · Forward Deployed Engineer. Brasília, Brazil."),
    skills: () => Object.entries(TECH).forEach(([g, items]) => out(g.padEnd(12) + Object.keys(items).join(" · "))),
    projects: (a) => { PROJECTS.filter((p) => !a[0] || p.tags.includes(a[0])).forEach((p) => out(`${p.id.padEnd(15)} ${p.title}`)); out("→ open <id> · filters: " + FILTERS.slice(1).join(", "), "dim"); },
    open: (a) => { const p = PROJECTS.find((x) => x.id === a[0]); p ? (out("opening " + p.title + "…"), openProject(p.id)) : out("unknown id. Run: projects"); },
    ask: (a) => { const q = a.join(" "); if (!q) return out("usage: ask <question>"); const r = retrieve(q); if (!r.ranked.length) return out(ui("noMatch")); r.ranked.slice(0, 3).forEach((x, i) => out(`${i + 1}. [${x.score.toFixed(2)}] ${x.d.title} — ${x.d.shown().slice(0, 100)}`)); },
    play: () => { out("loading Wumpus World…"); setTab("wumpus"); },
    github: () => { out("opening github.com/enoGuarana …"); open("https://github.com/enoGuarana", "_blank", "noopener"); },
    experience: () => XP.forEach((e) => out(`${period(e).split(" · ")[0].padEnd(22)} ${tr(e.role)} @ ${e.short || e.org}`)),
    motto: () => { out("Non attendere il destino. Costruiscilo."); out(I18N[lang()].mottoTr, "dim"); },
    contact: () => { out("LinkedIn  linkedin.com/in/joaoenomoto"); out("GitHub    github.com/enoGuarana"); },
    theme: () => { $("[data-theme-toggle]").click(); out("theme: " + document.documentElement.dataset.theme); },
    lang: () => { langToggle.click(); out("lang: " + lang()); },
    clear: () => { termOut.textContent = ""; },
    sudo: () => out("nice try :)")
  };
  function runCommand(line) {
    const [cmd, ...args] = line.trim().split(/\s+/);
    const echo = el("p", "cmd"); echo.append(el("b", null, "$ " + line)); termOut.append(echo);
    if (cmd) (COMMANDS[cmd.toLowerCase()] || (() => out(cmd + ": " + ui("unknownCmd"))))(args);
    termOut.scrollTop = termOut.scrollHeight;
  }
  if (term) {
    out("Type help, or try: ask rag", "dim");
    term.addEventListener("click", (e) => { if (!e.target.closest("button")) termIn.focus({ preventScroll: true }); });
    term.addEventListener("submit", (e) => { e.preventDefault(); const v = termIn.value; termIn.value = ""; if (v.trim()) { hist.push(v); hIdx = hist.length; } runCommand(v); });
    termIn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && hist.length) { hIdx = Math.max(0, hIdx - 1); termIn.value = hist[hIdx]; e.preventDefault(); }
      if (e.key === "ArrowDown") { hIdx = Math.min(hist.length, hIdx + 1); termIn.value = hist[hIdx] || ""; e.preventDefault(); }
      if (e.key === "Tab") { e.preventDefault(); const m = termIn.value && Object.keys(COMMANDS).find((c) => c.startsWith(termIn.value.toLowerCase())); if (m) termIn.value = m + " "; }
    });
    $$("[data-term-cmd]").forEach((b) => b.addEventListener("click", () => { runCommand(b.dataset.termCmd); termIn.focus({ preventScroll: true }); }));
  }

  /* ---------- command palette ---------- */
  const pal = $("[data-palette]"), palIn = $("[data-palette-input]"), palList = $("[data-palette-list]");
  let palItems = [], palSel = 0;
  const jump = (h) => () => { location.hash = h; route(); };
  const buildPalette = () => [
    ...[["#top", "Home"], ["#ask", "Ask my portfolio"], ["#systems", "What I build"], ["#work", "Selected work"], ["#projects", "Full project index"], ["#graph", "Connection graph"], ["#wumpus", "Play Wumpus World"], ["#rag", "RAG pipeline"], ["#terminal", "Terminal"], ["#about", "About"], ["#recs", "Recommendations"], ["#ciia-talk", "CIIA Talk"], ["#writing", "Writing & talks"], ["#contact", "Contact"]]
      .map(([h, l]) => ({ group: "Go to", label: l, run: jump(h) })),
    ...PROJECTS.map((p) => ({ group: "Project", label: p.title, hint: p.stack.join(" "), run: () => openProject(p.id) })),
    { group: "Action", label: "Toggle theme", run: () => $("[data-theme-toggle]").click() },
    { group: "Action", label: "Switch language (PT/EN)", run: () => langToggle.click() },
    { group: "Link", label: "GitHub", run: () => open("https://github.com/enoGuarana", "_blank", "noopener") },
    { group: "Link", label: "LinkedIn", run: () => open("https://www.linkedin.com/in/joaoenomoto/", "_blank", "noopener") },
    { group: "Link", label: "CV", run: () => { location.href = "cv.html"; } }
  ];
  function renderPalette() {
    const q = norm(palIn.value.trim());
    palItems = buildPalette().filter((i) => !q || q.split(/\s+/).every((w) => norm(i.label + " " + i.group + " " + (i.hint || "")).includes(w)));
    palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
    palList.textContent = "";
    palItems.forEach((it, i) => {
      const li = el("li", i === palSel ? "sel" : ""); li.setAttribute("role", "option");
      li.append(el("span", null, it.label), el("small", null, it.group));
      li.addEventListener("click", () => runPalette(i));
      palList.append(li);
    });
    if (!palItems.length) palList.append(el("li", "hint", "—"));
    $(".sel", palList)?.scrollIntoView({ block: "nearest" });
  }
  const openPalette = () => { if (!pal) return; pal.hidden = false; palIn.value = ""; palSel = 0; renderPalette(); palIn.focus(); };
  const closePalette = () => { if (pal) pal.hidden = true; };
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

  /* ---------- recommendations ---------- */
  const recsEl = $("[data-recs]"), recFilters = $("[data-rec-filters]");
  let recKind = "all";
  function paintRecs() {
    if (!recsEl) return;
    const RECS = window.RECS || [];
    recFilters.textContent = "";
    ["all", "tech", "comm", "lead", "team"].forEach((k) => {
      const n = RECS.filter((r) => k === "all" || r.tags.includes(k)).length;
      const b = el("button", "chip" + (k === recKind ? " active" : ""), `${ui(k)} · ${n}`); b.type = "button";
      b.addEventListener("click", () => { recKind = k; paintRecs(); });
      recFilters.append(b);
    });
    recsEl.textContent = "";
    RECS.filter((r) => recKind === "all" || r.tags.includes(recKind)).forEach((r) => {
      const c = el("figure", "rec"), q = el("blockquote"); q.lang = r.lang;
      q.append(el("p", null, "“" + r.quote + "”"));
      if (r.more) { const m = el("p", "rec-more", "“" + r.more + "”"); q.append(m); }
      const cap = el("figcaption"); cap.append(el("b", null, r.name), el("span", null, r.role), el("small", null, tr(r.rel)));
      const tags = el("div", "rec-tags"); r.tags.forEach((t) => tags.append(el("span", "tag" + (t === recKind ? " on" : ""), ui(t))));
      c.append(q, cap, tags);
      recsEl.append(c);
    });
    reveal(recsEl);
  }

  /* ---------- CIIA Talk: ideas + click-to-load video ---------- */
  const ideasEl = $("[data-ideas]");
  function paintIdeas() {
    if (!ideasEl) return;
    ideasEl.textContent = "";
    (window.IDEAS || []).forEach((it, i) => {
      const c = el("div", "idea"), [title, text] = it[lang()];
      const tech = el("div", "idea-tech"); it.tech.forEach((t) => tech.append(el("span", "tag", t)));
      const rel = el("div", "chips");
      it.projects.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean).forEach((p) => { const b = el("button", "chip", p.title + " →"); b.type = "button"; b.addEventListener("click", () => openProject(p.id)); rel.append(b); });
      c.append(el("span", "idea-n", String(i + 1).padStart(2, "0")), el("h4", null, title), el("p", null, text), tech, rel);
      ideasEl.append(c);
    });
  }
  const EMBEDS = { clip: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7522355154092810241", full: "https://www.youtube-nocookie.com/embed/Ge8bnZswxsk?autoplay=1" };
  $$("[data-embed]").forEach((b) => b.addEventListener("click", () => {
    const slot = $("[data-embed-slot]"), f = document.createElement("iframe");
    f.src = EMBEDS[b.dataset.embed]; f.title = "CIIA Talk"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.loading = "lazy";
    slot.textContent = ""; slot.classList.add("loaded", "is-" + b.dataset.embed); slot.append(f);
  }));

  /* ---------- hero: motto wall, network, typed roles, launchers, clock, video ---------- */
  const hero = $("[data-hero]");
  if (hero) {
    // motto as an interactive wall of glyphs: decodes on load, re-scrambles near the cursor
    const wall = $("[data-hero-motto]"), GLYPHS = "01<>/{}[]#$%&*+=_";
    const LINES = ["NON ATTENDERE", "IL DESTINO.", "COSTRUISCILO."], chars = [];
    LINES.forEach((line, li) => {
      const row = el("span", "ml" + (li === 2 ? " hl" : ""));
      line.split("").forEach((ch) => { const c = el("i", "mc", ch === " " ? " " : ch); row.append(c); if (ch !== " ") chars.push({ el: c, ch, until: 0 }); });
      wall.append(row);
    });
    const rg = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    let wallRaf = null, lastFlip = 0;
    function wallLoop(t) {
      let active = false;
      const flip = t - lastFlip > 55; if (flip) lastFlip = t;
      chars.forEach((c) => {
        if (c.until > t) { active = true; if (flip) c.el.textContent = rg(); }
        else if (c.hot) { c.hot = false; c.el.textContent = c.ch; c.el.classList.remove("hot"); }
      });
      wallRaf = active ? requestAnimationFrame(wallLoop) : null;
    }
    const kick = () => { if (!wallRaf) wallRaf = requestAnimationFrame(wallLoop); };
    function decode() {
      const t = performance.now();
      chars.forEach((c, i) => { c.until = t + 350 + i * 45; c.hot = true; c.el.classList.add("hot"); });
      kick();
    }
    if (!reduceMotion) {
      decode();
      let rects = null;
      const measure = () => { const h0 = hero.getBoundingClientRect(); rects = chars.map((c) => { const r = c.el.getBoundingClientRect(); return [r.left - h0.left + r.width / 2, r.top - h0.top + r.height / 2]; }); };
      addEventListener("resize", () => { rects = null; });
      hero.addEventListener("pointermove", (e) => {
        if (!rects) measure();
        const h0 = hero.getBoundingClientRect(), x = e.clientX - h0.left, y = e.clientY - h0.top, t = performance.now();
        hero.style.setProperty("--gx", x + "px"); hero.style.setProperty("--gy", y + "px");
        const rad = Math.max(90, h0.width * 0.09);
        chars.forEach((c, i) => { if (Math.hypot(rects[i][0] - x, rects[i][1] - y) < rad) { c.until = t + 420 + Math.random() * 380; if (!c.hot) { c.hot = true; c.el.classList.add("hot"); } } });
        kick();
      }, { passive: true });
      hero.addEventListener("click", (e) => { if (!e.target.closest("a, button, input, form, figure, .answer-box")) decode(); });
    }

    // network of nodes behind the motto
    const cv = $("[data-hero-net]");
    if (cv && cv.getContext && !reduceMotion) {
      const ctx = cv.getContext("2d"); let w = 0, hh = 0, pts = [], raf = null, vis = true; const mouse = { x: -999, y: -999 };
      const size = () => { const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); w = r.width; hh = r.height; cv.width = w * d; cv.height = hh * d; ctx.setTransform(d, 0, 0, d, 0, 0);
        pts = Array.from({ length: Math.min(80, Math.round(w * hh / 15000)) }, () => ({ x: Math.random() * w, y: Math.random() * hh, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 })); };
      const frame = () => {
        ctx.clearRect(0, 0, w, hh);
        for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > hh) p.vy *= -1; ctx.fillStyle = "rgba(143,188,255,.55)"; ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, 6.3); ctx.fill(); }
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i];
          for (let j = i + 1; j < pts.length; j++) { const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 130) { ctx.strokeStyle = `rgba(143,188,255,${(1 - d / 130) * .16})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
          const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (dm < 190) { ctx.strokeStyle = `rgba(255,255,255,${(1 - dm / 190) * .55})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        }
        raf = vis && !document.hidden ? requestAnimationFrame(frame) : null;
      };
      const start = () => { if (!raf && vis && !document.hidden) raf = requestAnimationFrame(frame); };
      size(); start();
      addEventListener("resize", size);
      hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
      hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
      document.addEventListener("visibilitychange", start);
      new IntersectionObserver((es) => { vis = es[0].isIntersecting; start(); }).observe(hero);
    }

    // typed roles
    const typed = $("[data-typed]"), ROLES = ["AI Engineer", "Data Scientist", "Forward Deployed Engineer"];
    if (typed && !reduceMotion) {
      let ri = 0, ci = ROLES[0].length, del = true;
      const tick = () => {
        const word = ROLES[ri]; ci += del ? -1 : 1; typed.textContent = word.slice(0, ci);
        let wait = del ? 32 : 62;
        if (!del && ci === word.length) { del = true; wait = 1900; } else if (del && ci === 0) { del = false; ri = (ri + 1) % ROLES.length; wait = 280; }
        setTimeout(tick, wait);
      };
      setTimeout(tick, 2200);
    } else if (typed) typed.textContent = ROLES.join(" · ");

    // launchers
    $$("[data-go]", hero).forEach((b) => b.addEventListener("click", () => {
      const g = b.dataset.go;
      if (g === "palette") return openPalette();
      if (!setTab(g.slice(1), true)) $(g)?.scrollIntoView();
    }));

    // Brasília clock + build bar
    const clock = $("[data-clock]");
    if (clock) { const fmt = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", second: "2-digit" }); const up = () => { clock.textContent = fmt.format(new Date()); }; up(); setInterval(up, 1000); }
    requestAnimationFrame(() => hero.classList.add("on"));

    // video: a local clip if the file exists, otherwise the full episode from YouTube
    const hvFrame = $("[data-hv-frame]"), hvBox = $("[data-hero-video]"), snd = $("[data-hv-sound]");
    if (hvFrame) {
      const useYoutube = () => {
        const f = document.createElement("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/Ge8bnZswxsk?autoplay=${reduceMotion ? 0 : 1}&mute=1&playsinline=1&rel=0`;
        f.title = "CIIA Talk"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; hvFrame.append(f);
      };
      const useClip = () => {
        const v = document.createElement("video");
        v.src = "assets/ciia-talk.mp4"; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata"; v.controls = reduceMotion; v.setAttribute("aria-label", "CIIA Talk");
        hvFrame.append(v); hvBox.classList.add("portrait");
        if (!reduceMotion) { v.autoplay = true; v.play?.().catch(() => { v.controls = true; }); new IntersectionObserver((es) => { es[0].isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.25 }).observe(v); }
        snd.hidden = false;
        const paint = () => { snd.textContent = v.muted ? "🔇 " + (lang() === "pt" ? "Ativar som" : "Unmute") : "🔊 " + (lang() === "pt" ? "Silenciar" : "Mute"); };
        snd.addEventListener("click", () => { v.muted = !v.muted; if (!v.muted) v.play().catch(() => {}); paint(); });
        v.addEventListener("click", () => (v.paused ? v.play() : v.pause()));
        addEventListener("langchange", paint); paint();
      };
      fetch("assets/ciia-talk.mp4", { method: "HEAD" }).then((r) => (r.ok && /video/.test(r.headers.get("content-type") || "") ? useClip() : useYoutube())).catch(useYoutube);
    }
  }

  /* ---------- hash routing (deep links) ---------- */
  function route() {
    const h = location.hash.slice(1);
    if (!h) return;
    if (h.startsWith("project-")) return openProject(h.slice(8));
    if (setTab(h, true)) return;
    if (h === "ask") { $("#ask-q")?.focus(); }
  }
  addEventListener("hashchange", route);

  window.__portfolio = {
    openProject, searchProjects,
    selectXp: (id) => { xpSel = id; xpKind = "all"; paintXp(); $(".xp")?.scrollIntoView(); }
  };

  /* ---------- boot ---------- */
  function refresh() {
    renderFeatured(); renderFilters(); renderIndex(); paintRag(); paintTimeline(); paintTech(); paintSystem(); paintIdeas(); paintRecs();
    if (search) search.placeholder = ui("search");
    if (openId && dlg?.open) openProject(openId);
  }
  addEventListener("langchange", refresh);
  applyLang();
  reveal();
  route();
})();
