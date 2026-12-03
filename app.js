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
      casesTitle: "Estudos de caso", casesHint: "Situação, tarefa, ação e resultado.", heroCvPt: "CV PT ↓", heroCvEn: "CV EN ↓", euBadge: "Cidadania italiana · direito de trabalho na UE", contactKicker: "Contato", contactTitle: "Vamos construir algo útil.",
      footNote: "Feito à mão em HTML, CSS e JavaScript. Sem framework. Estatísticas anônimas de visita, sem cookies.", backTop: "Voltar ao topo ↑",
      palHint: "Buscar ou ir para… (Ctrl+K)",
      videosTitle: "Vídeos no canal do CIIA",
      navRecs: "Recomendações", recKicker: "Recomendações", recTitle: "O que dizem quem trabalhou comigo.", letterK: "Carta de recomendação · INESC, Lisboa · 31 ago 2026", letterRole: "Professor Catedrático do Instituto Superior Técnico · Investigador Sénior do INESC · Líder do Grupo MLKD", letterCtx: "Sobre o estágio de julho de 2026 no grupo MLKD: reformulação e implementação de funcionalidades do site do grupo, da compreensão das necessidades dos investigadores à solução técnica.", recAll: "Ver todas no LinkedIn",
      launchK: "Experimente agora", go1: "Jogar contra um agente lógico", go2: "Explorar o grafo", go3: "Linha do tempo", go4: "Paleta ⌘K", hvLabel: "trecho da minha participação", hvIdeas: "Ideias que defendi →",
      talkClip: "▶ Ver o trecho (56 s)", talkFull: "▶ Episódio completo", talkNote: "O vídeo só é carregado do LinkedIn ou do YouTube quando você clica.", talkTitle: "Como construir IA que entrega impacto real para as organizações?", talkDesc: "Participei do CIIA Talk ao lado do coordenador do CIIA, Ricardo Barros Sampaio, e do convidado Marlus Jungton, CEO da Ai4Sellers. Falamos da distância entre adotar ferramentas de IA e transformar de fato processos, pessoas e resultados.", ideasKicker: "Ideias que defendi, e como elas aparecem no que eu construo", ideasNote: "Ideias resumidas a partir do trecho publicado; não são citações literais.",
      navGraph: "Grafo", graphKicker: "Grafo de conexões", graphTitle: "Como experiências, projetos e tecnologias se conectam.", graphLead: "Cada nó é uma experiência, um projeto ou uma tecnologia. Arraste os nós, passe o mouse para ver as ligações e clique para abrir.",
      p3s: "Setor público · ONGs · Startups · Pesquisa", t1t: "Técnico", t1d: "Pipeline RAG soberano, mensageria com Kafka e ETL para um datalake nacional no Ministério dos Transportes.", t2t: "Comunicativo", t2d: "Palestras, minicursos e artigos; guias técnicos e treinamento institucional para adoção segura de IA no CIIA.", t3t: "Gestor", t3d: "Vice-presidente da UnDTECH, coordenando mais de 10 desenvolvedores com Scrum; tech lead de uma equipe de estudantes na Liia.", mottoTag: "lema", mottoTr: "Não espere o destino. Construa-o.", mottoWait: "✗ timeout: nada acontece", mottoOk: "✓ costruito",
      heroProjects: "Ver projetos", buildKicker: "O que eu faço", buildTitle: "Sistemas que conectam IA, dados e produto.", p1t: "IA aplicada", p1d: "RAG, agentes e aplicações com LLM, com avaliação, rastreabilidade e governança desde o desenho.", p2t: "Backend & Dados", p2d: "ETL, análise e modelos de ML: de benchmarks reproduzíveis a dashboards que apoiam decisões.", p3t: "Sistemas de IA confiáveis", p3d: "Trabalho junto de quem usa: entendo o problema no contexto real e levo a solução do protótipo à produção.", xpHint: "Passe o mouse para ver o que acontecia em cada mês. Clique em uma experiência para abrir os detalhes."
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
      casesTitle: "Case studies", casesHint: "Situation, task, action and result.", heroCvPt: "CV PT ↓", heroCvEn: "CV EN ↓", euBadge: "Italian citizen · EU work authorization", contactKicker: "Contact", contactTitle: "Let's build something useful.",
      footNote: "Hand-built with HTML, CSS and JavaScript. No framework. Anonymous visit stats, no cookies.", backTop: "Back to top ↑",
      palHint: "Search or jump to… (Ctrl+K)",
      videosTitle: "Videos on the CIIA channel",
      navRecs: "References", recKicker: "Recommendations", recTitle: "What people I worked with say.", letterK: "Recommendation letter · INESC, Lisbon · 31 Aug 2026", letterRole: "Full Professor at Instituto Superior Técnico · Senior Researcher at INESC · Leader of the MLKD Group", letterCtx: "About the July 2026 internship with the MLKD group: redesign and implementation of features for the group's website, from understanding the researchers' needs to the technical solution. Original in Portuguese.", recAll: "See all on LinkedIn",
      launchK: "Try it now", go1: "Play against a logic agent", go2: "Explore the graph", go3: "Timeline", go4: "Palette ⌘K", hvLabel: "clip of my participation", hvIdeas: "Ideas I argued for →",
      talkClip: "▶ Watch the clip (56 s)", talkFull: "▶ Full episode", talkNote: "The video is only loaded from LinkedIn or YouTube when you click.", talkTitle: "How do we build AI that delivers real impact for organizations?", talkDesc: "I took part in CIIA Talk alongside CIIA coordinator Ricardo Barros Sampaio and guest Marlus Jungton, CEO of Ai4Sellers. We discussed the gap between adopting AI tools and actually transforming processes, people and outcomes. The conversation is in Portuguese.", ideasKicker: "Ideas I argued for, and where they show up in what I build", ideasNote: "Ideas summarised from the published clip; they are not verbatim quotes.",
      navGraph: "Graph", graphKicker: "Connection graph", graphTitle: "How experiences, projects and technologies connect.", graphLead: "Each node is an experience, a project or a technology. Drag the nodes, hover to see the links and click to open.",
      p3s: "Public sector · NGOs · Startups · Research", t1t: "Technical", t1d: "Sovereign RAG pipeline, Kafka messaging and ETL for a national datalake at the Ministry of Transport.", t2t: "Communicator", t2d: "Talks, mini-courses and articles; technical guides and institutional training for safe AI adoption at CIIA.", t3t: "Leader", t3d: "Vice President of UnDTECH, coordinating 10+ developers with Scrum; tech lead of a student team at Liia.", mottoTag: "motto", mottoTr: "Don't wait for destiny. Build it.", mottoWait: "✗ timeout: nothing happens", mottoOk: "✓ costruito",
      heroProjects: "View projects", buildKicker: "What I do", buildTitle: "Systems that connect AI, data and product.", p1t: "Applied AI", p1d: "RAG, agents and LLM applications, with evaluation, traceability and governance built in from the design.", p2t: "Backend & Data", p2d: "ETL, analysis and ML models: from reproducible benchmarks to dashboards that support decisions.", p3t: "Reliable AI systems", p3d: "I work next to the people who use the system: I learn the problem in its real context and take the solution from prototype to production.", xpHint: "Hover to see what was happening each month. Click an experience to open the details."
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
    countries: { pt: "Todos os países", en: "All countries" },
    play: { pt: "▶ Reproduzir a trajetória", en: "▶ Play the timeline" }, stop: { pt: "■ Parar", en: "■ Stop" },
    linkedin: { pt: "Ver no LinkedIn ↗", en: "View on LinkedIn ↗" }, site: { pt: "Página do projeto ↗", en: "Project page ↗" },
    simul: { pt: (n) => (n === 1 ? "1 atividade" : `${n} atividades simultâneas`), en: (n) => (n === 1 ? "1 activity" : `${n} simultaneous activities`) },
    xpIdle: { pt: (n, c) => `${n} experiências em ${c} países, de 2024 até hoje.`, en: (n, c) => `${n} experiences in ${c} countries, from 2024 to today.` },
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
    $$(".sec-head, .card, .index-row, .panel-lead, .pillars article, .traits > div, .graph, .talk, .letter, .rec, .video, .about > *, .xp, .stack, .writing > *, .contact > *", root).forEach((n, i) => {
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
    openId = id; xpOpen = null;
    const body = $("[data-dialog-body]", dlg);
    body.textContent = "";
    body.append(el("p", "kicker", `${p.role} · ${p.tags.map((t) => ui(t)).join(" / ")}`), el("h3", null, p.title), el("p", "dialog-desc", tr(p)));
    if (p.preview) {
      const actions = el("div", "dialog-links project-actions");
      const repoLink = el("a", "btn solid", lang() === "pt" ? "Abrir projeto no GitHub" : "Open project on GitHub");
      repoLink.href = "https://github.com/" + p.repo;
      repoLink.target = "_blank"; repoLink.rel = "noopener noreferrer";
      const screenLink = el("a", "btn", lang() === "pt" ? "Ampliar tela" : "Enlarge screenshot");
      screenLink.href = p.preview; screenLink.target = "_blank"; screenLink.rel = "noopener noreferrer";
      actions.append(repoLink, screenLink); body.append(actions);
      const figure = el("figure", "project-preview");
      const img = el("img"); img.src = p.preview;
      img.alt = (lang() === "pt" ? "Painel de " : "Dashboard for ") + p.title;
      img.width = 1440; img.height = 1100; img.decoding = "async";
      figure.append(img, el("figcaption", null, lang() === "pt" ? "Tela real da aplicação · dados fictícios de demonstração" : "Actual application screen · fictional demo data"));
      body.append(figure);
    }
    if (p.metric) body.append(el("span", "metric", tr(p.metric)));
    if (p.detail) { const dl = el("dl", "detail"); tr(p.detail).forEach(([k, v]) => { const d = el("div"); d.append(el("dt", null, k), el("dd", null, v)); dl.append(d); }); body.append(dl); }
    if (p.chart) body.append(buildChart(p.chart));
    if (p.visual) body.append(buildVisual(p.visual));
    const stack = el("div", "tags"); p.stack.forEach((s) => stack.append(el("span", "tag", s))); body.append(stack);
    const gh = p.repo && live.repos[p.repo];
    if (gh) body.append(el("p", "hint", `★ ${gh.stargazers_count} · ${ui("updated")} ${new Date(gh.pushed_at).toLocaleDateString(lang() === "pt" ? "pt-BR" : "en-US", { month: "short", year: "numeric" })}`));
    const links = el("div", "dialog-links");
    if (p.repo && !p.preview) { const a = el("a", "btn solid", ui("repo") + " ↗"); a.href = "https://github.com/" + p.repo; a.target = "_blank"; a.rel = "noreferrer"; links.append(a); }
    if (p.demo) { const a = el("a", "btn", ui("demo") + " ↗"); a.href = p.demo; a.target = "_blank"; a.rel = "noreferrer"; links.append(a); }
    if (p.private) links.append(el("span", "hint", "🔒 " + ui("priv")));
    body.append(links);
    $("[data-dialog-close]", dlg).textContent = ui("close");
    if (!dlg.open) dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
    history.replaceState(null, "", "#project-" + id);
  }
  dlg?.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-dialog-close]")) dlg.close(); });
  dlg?.addEventListener("close", () => { openId = null; xpOpen = null; if (location.hash.startsWith("#project-")) history.replaceState(null, "", location.pathname); });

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
  const ym = (v) => { const [y, m] = v.split("-").map(Number); return y * 12 + (m - 1); };
  const today = new Date(), nowM = today.getFullYear() * 12 + today.getMonth();
  const XP = (window.EXPERIENCE || []).slice().sort((p, q) => (q.end ? ym(q.end) : nowM + 1) - (p.end ? ym(p.end) : nowM + 1) || ym(q.start) - ym(p.start));
  const xpChart = $("[data-xp-chart]"), xpFilters = $("[data-xp-filters]"), xpCountries = $("[data-xp-countries]"), xpRead = $("[data-xp-read]"), xpPlayBtn = $("[data-xp-play]");
  const xpStart = Math.min(...XP.map((e) => ym(e.start))), xpEnd = Math.max(nowM, ...XP.map((e) => (e.end ? ym(e.end) : nowM)));
  const MONTHS = { pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
  const COUNTRY = { BR: { pt: "Brasil", en: "Brazil" }, PT: { pt: "Portugal", en: "Portugal" }, ES: { pt: "Espanha", en: "Spain" }, FR: { pt: "França", en: "France" } };
  const fmtM = (m) => `${MONTHS[lang()][m % 12]} ${Math.floor(m / 12)}`;
  const span = (e) => [ym(e.start), e.end ? ym(e.end) : nowM];
  function period(e) {
    const [a, b] = span(e), n = b - a + 1;
    const dur = n >= 12 ? `${Math.floor(n / 12)} ${lang() === "pt" ? (n >= 24 ? "anos" : "ano") : (n >= 24 ? "yrs" : "yr")}${n % 12 ? ` ${n % 12} ${lang() === "pt" ? "m" : "mo"}` : ""}` : `${n} ${lang() === "pt" ? (n === 1 ? "mês" : "meses") : (n === 1 ? "month" : "months")}`;
    return `${fmtM(a)}${a === b && e.end ? "" : " – " + (e.end ? fmtM(b) : ui("now"))} · ${dur}`;
  }
  let xpKind = "all", xpCountry = "all", xpAt = null, xpTimer = null, xpOpen = null;
  const xpMatch = (e) => (xpKind === "all" || e.kind === xpKind) && (xpCountry === "all" || e.country === xpCountry);
  function setAt(m) {
    xpAt = m;
    if (!xpChart) return;
    const live = [];
    $$(".xp-row", xpChart).forEach((row) => {
      const e = XP.find((x) => x.id === row.dataset.id), [a, b] = span(e), on = m != null && m >= a && m <= b;
      row.classList.toggle("is-live", on); row.classList.toggle("is-past", m != null && !on);
      if (on && xpMatch(e)) live.push(e.short || e.org);
    });
    const head = $(".xp-playhead", xpChart);
    if (head) { head.hidden = m == null; if (m != null) head.style.left = ((m - xpStart + 0.5) / (xpEnd - xpStart + 1)) * 100 + "%"; }
    if (xpRead) {
      xpRead.textContent = "";
      if (m == null) xpRead.append(el("span", null, ui("xpIdle", XP.length, new Set(XP.map((e) => e.country)).size)));
      else xpRead.append(el("b", null, fmtM(m)), el("span", null, ` · ${ui("simul", live.length)}${live.length ? ": " + live.join(", ") : ""}`));
    }
  }
  function paintXp() {
    if (!xpChart) return;
    const cols = xpEnd - xpStart + 1;
    xpChart.textContent = "";
    xpChart.style.setProperty("--cols", cols);
    const axisRow = el("div", "xp-axis"), axis = el("div", "xp-track");
    for (let m = xpStart; m <= xpEnd; m++) {
      const isY = m % 12 === 0 || m === xpStart, q = m % 3 === 0;
      const t = el("span", "xp-tick" + (isY ? " year" : ""), isY ? String(Math.floor(m / 12)) : q ? MONTHS[lang()][m % 12] : "");
      t.style.gridColumn = m - xpStart + 1; axis.append(t);
    }
    axisRow.append(el("span", "xp-label"), axis); xpChart.append(axisRow);
    XP.forEach((e) => {
      const [a, b] = span(e);
      const row = el("button", `xp-row k-${e.kind}` + (xpMatch(e) ? "" : " dim")); row.type = "button"; row.dataset.id = e.id;
      row.setAttribute("aria-label", `${tr(e.role)}, ${e.org}, ${period(e)}`);
      const label = el("span", "xp-label"), who = el("span", "xp-who");
      who.append(el("strong", null, e.short || e.org), el("small", null, tr(e.role)));
      label.append(el("span", "xp-flag", e.country), who);
      const track = el("span", "xp-track"), bar = el("span", "xp-bar" + (e.end ? "" : " open"));
      bar.style.gridColumn = `${a - xpStart + 1} / ${b - xpStart + 2}`;
      const when = el("span", "xp-when", period(e).split(" · ")[0]), right = b - xpStart + 2 <= cols - 5;
      when.style.gridColumn = right ? `${b - xpStart + 2} / -1` : `1 / ${a - xpStart + 1}`;
      if (!right) when.classList.add("left");
      track.append(bar, when); row.append(label, track);
      row.addEventListener("click", () => openXp(e.id));
      xpChart.append(row);
    });
    const overlay = el("div", "xp-overlay"), ph = el("i", "xp-playhead"); ph.hidden = true; overlay.append(ph);
    for (let m = xpStart; m <= xpEnd; m++) if (m % 12 === 0) { const g = el("i", "xp-grid"); g.style.left = ((m - xpStart) / cols) * 100 + "%"; overlay.append(g); }
    xpChart.append(overlay);
    const chips = (box, list, cur, set, text) => { if (!box) return; box.textContent = ""; list.forEach((k) => { const c = el("button", "chip" + (k === cur ? " active" : ""), text(k)); c.type = "button"; c.addEventListener("click", () => { set(k); paintXp(); }); box.append(c); }); };
    chips(xpFilters, ["all", "work", "research", "volunteer", "lead"], xpKind, (k) => { xpKind = k; }, (k) => ui(k));
    chips(xpCountries, ["all", ...new Set(XP.map((e) => e.country))], xpCountry, (k) => { xpCountry = k; }, (k) => (k === "all" ? ui("countries") : COUNTRY[k][lang()]));
    if (xpPlayBtn) xpPlayBtn.textContent = xpTimer ? ui("stop") : ui("play");
    setAt(xpAt);
  }
  if (xpChart) {
    const monthAt = (ev) => { const r = $(".xp-overlay", xpChart).getBoundingClientRect(); const p = (ev.clientX - r.left) / r.width; return p < 0 || p > 1 ? null : Math.min(xpEnd, xpStart + Math.floor(p * (xpEnd - xpStart + 1))); };
    xpChart.addEventListener("pointermove", (ev) => { if (!xpTimer) setAt(monthAt(ev)); });
    xpChart.addEventListener("pointerleave", () => { if (!xpTimer) setAt(null); });
    xpPlayBtn?.addEventListener("click", () => {
      if (xpTimer) { clearInterval(xpTimer); xpTimer = null; setAt(null); xpPlayBtn.textContent = ui("play"); return; }
      let m = xpStart; setAt(m);
      xpTimer = setInterval(() => { m++; if (m > xpEnd) { clearInterval(xpTimer); xpTimer = null; xpPlayBtn.textContent = ui("play"); return; } setAt(m); }, reduceMotion ? 60 : 260);
      xpPlayBtn.textContent = ui("stop");
    });
  }
  function openXp(id) {
    const order = XP.filter(xpMatch), e = XP.find((x) => x.id === id);
    if (!e || !dlg) return;
    xpOpen = id; openId = null;
    if (location.hash.startsWith("#project-")) history.replaceState(null, "", location.pathname);
    const body = $("[data-dialog-body]", dlg), idx = order.indexOf(e);
    body.textContent = "";
    const kick = el("p", "kicker"); kick.append(el("b", "dot k-" + e.kind), `${ui(e.kind)} · ${period(e)}`);
    const ul = el("ul", "xp-pts"); tr(e.pts).forEach((t) => ul.append(el("li", null, t)));
    body.append(kick, el("h3", null, tr(e.role)), el("p", "dialog-desc", `${e.org} · ${tr(e.place)}`), ul);
    const rel = (e.projects || []).map((pid) => PROJECTS.find((p) => p.id === pid)).filter(Boolean);
    if (rel.length) { const r = el("div", "xp-rel"); r.append(el("small", "kicker", ui("related"))); rel.forEach((p) => { const b = el("button", "chip", p.title + " →"); b.type = "button"; b.addEventListener("click", () => openProject(p.id)); r.append(b); }); body.append(r); }
    const links = el("div", "dialog-links");
    const li = el("a", "btn solid", ui("linkedin")); li.href = "https://www.linkedin.com/in/joaoenomoto/details/experience/"; li.target = "_blank"; li.rel = "noreferrer"; links.append(li);
    if (e.url) { const a = el("a", "btn", ui("site")); a.href = e.url; a.target = "_blank"; a.rel = "noreferrer"; links.append(a); }
    const nav2 = el("span", "xp-nav");
    [["←", -1], ["→", 1]].forEach(([t, dlt]) => { const b = el("button", "tool", t); b.type = "button"; b.disabled = !order[idx + dlt]; b.setAttribute("aria-label", dlt < 0 ? "Previous" : "Next"); b.addEventListener("click", () => openXp(order[idx + dlt].id)); nav2.append(b); });
    links.append(nav2); body.append(links);
    $("[data-dialog-close]", dlg).textContent = ui("close");
    if (!dlg.open) dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
  }
  const paintTimeline = () => { paintXp(); if (xpOpen && dlg?.open) openXp(xpOpen); };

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
    contact: () => { out("Citizen   Italy / EU work authorization"); out("Email     contato.joaoenomoto@gmail.com"); out("LinkedIn  linkedin.com/in/joaoenomoto"); out("GitHub    github.com/enoGuarana"); },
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
    // background: a field of digits that flickers, rains and lights up near the cursor
    const cv = $("[data-hero-digits]");
    if (cv && cv.getContext && !reduceMotion) {
      const ctx = cv.getContext("2d"), TOUCH = matchMedia("(pointer: coarse)").matches, CELL = TOUCH ? 28 : 22, STEP = TOUCH ? 100 : 55, DIG = "0123456789ABCDEF";
      let w = 0, hh = 0, cols = 0, rows = 0, cells = [], drops = [], raf = null, vis = true, last = 0; const mouse = { x: -999, y: -999 };
      const size = () => {
        const r = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
        w = r.width; hh = r.height; cv.width = w * dpr; cv.height = hh * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cols = Math.ceil(w / CELL); rows = Math.ceil(hh / CELL);
        cells = Array.from({ length: cols * rows }, () => ({ ch: DIG[Math.floor(Math.random() * 16)], b: 0 }));
        drops = Array.from({ length: Math.ceil(cols / 5) }, () => ({ c: Math.floor(Math.random() * cols), y: Math.random() * rows, v: 0.25 + Math.random() * 0.5 }));
      };
      const frame = (t) => {
        raf = vis && !document.hidden ? requestAnimationFrame(frame) : null;
        if (t - last < STEP) return; last = t;
        ctx.clearRect(0, 0, w, hh); ctx.font = "500 13px 'IBM Plex Mono', ui-monospace, monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        drops.forEach((d) => { d.y += d.v; if (d.y > rows + 6) { d.y = -4; d.c = Math.floor(Math.random() * cols); } const r0 = Math.floor(d.y); if (r0 >= 0 && r0 < rows) { const c = cells[r0 * cols + d.c]; c.b = 1; c.ch = DIG[Math.floor(Math.random() * 16)]; } });
        for (let i = 0; i < 26; i++) { const c = cells[Math.floor(Math.random() * cells.length)]; c.ch = DIG[Math.floor(Math.random() * 16)]; }
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const cell = cells[r * cols + c], x = c * CELL + CELL / 2, y = r * CELL + CELL / 2;
          const dm = Math.hypot(x - mouse.x, y - mouse.y), near = dm < 150 ? 1 - dm / 150 : 0;
          if (near > 0.5 && Math.random() < 0.3) cell.ch = DIG[Math.floor(Math.random() * 16)];
          const a = 0.07 + cell.b * 0.5 + near * 0.6;
          ctx.fillStyle = near > 0.55 ? `rgba(255,255,255,${Math.min(0.95, a)})` : `rgba(143,188,255,${Math.min(0.85, a)})`;
          ctx.fillText(cell.ch, x, y);
          cell.b *= 0.9;
        }
      };
      const start = () => { if (!raf && vis && !document.hidden) raf = requestAnimationFrame(frame); };
      size(); start();
      addEventListener("resize", size);
      hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; hero.style.setProperty("--gx", mouse.x + "px"); hero.style.setProperty("--gy", mouse.y + "px"); }, { passive: true });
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
      fetch("assets/ciia-talk.mp4", { method: "HEAD" }).then((r) => (r.ok ? useClip() : useYoutube())).catch(useYoutube);
    }
  }

  /* ---------- motto in the header: decodes on load, scrambles under the cursor ---------- */
  const navMotto = $("[data-nav-motto]");
  if (navMotto) {
    const GL = "01<>/{}[]#$%&*+=_", chars = [];
    $$("[data-line]", navMotto).forEach((line) => {
      const text = line.textContent; line.textContent = "";
      text.split("").forEach((ch) => { const c = el("i", "nm", ch === " " ? " " : ch); line.append(c); if (ch !== " ") chars.push({ el: c, ch, until: 0, hot: false }); });
    });
    if (!reduceMotion) {
      const rg = () => GL[Math.floor(Math.random() * GL.length)];
      let raf = null, lastFlip = 0;
      const loop = (t) => {
        let active = false; const flip = t - lastFlip > 50; if (flip) lastFlip = t;
        chars.forEach((c) => {
          if (c.until > t) { active = true; if (flip) c.el.textContent = rg(); }
          else if (c.hot) { c.hot = false; c.el.textContent = c.ch; c.el.classList.remove("hot"); }
        });
        raf = active ? requestAnimationFrame(loop) : null;
      };
      const heat = (c, ms) => { c.until = performance.now() + ms; if (!c.hot) { c.hot = true; c.el.classList.add("hot"); } if (!raf) raf = requestAnimationFrame(loop); };
      const decode = () => chars.forEach((c, i) => heat(c, 300 + i * 38));
      setTimeout(decode, 350);
      const link = navMotto.closest("a");
      link.addEventListener("pointerenter", decode);
      link.addEventListener("pointermove", (e) => {
        chars.forEach((c) => { const r = c.el.getBoundingClientRect(); if (Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY) < 34) heat(c, 260 + Math.random() * 240); });
      }, { passive: true });
      link.addEventListener("click", decode);
    }
  }


  /* ---------- case studies (situation / task / action / result) ---------- */
  const casesEl = $("[data-cases]");
  const paintCases = () => {
    if (!casesEl) return;
    const L = { pt: ["Situação", "Tarefa", "Ação", "Resultado", "Ver projeto →"], en: ["Situation", "Task", "Action", "Result", "See project →"] }[lang()];
    casesEl.textContent = "";
    (window.CASES || []).forEach((c) => {
      const card = el("article", "case"), head = el("header");
      head.append(el("h4", null, c.title), el("small", null, tr(c.role)));
      const dl = el("dl");
      [["s", 0], ["t", 1], ["a", 2], ["r", 3]].forEach(([k, i]) => { dl.append(el("dt", null, L[i]), el("dd", null, tr(c[k]))); });
      const foot = el("footer"), tags = el("div", "tags"); c.stack.forEach((t) => tags.append(el("span", "tag", t))); foot.append(tags);
      if (c.project && PROJECTS.find((p) => p.id === c.project)) { const b = el("button", "link-btn", L[4]); b.type = "button"; b.addEventListener("click", () => openProject(c.project)); foot.append(b); }
      card.append(head, dl, foot); casesEl.append(card);
    });
  };
  paintCases(); addEventListener("langchange", paintCases);


  /* keyboard access: horizontally scrollable regions must be focusable */
  [["[data-recs]", "Recommendations"], ["[data-ideas]", "Ideas"], ["[data-videos]", "Videos"], [".graph-stage", "Connection graph"], ["[data-cases]", "Case studies"]].forEach(([sel, label]) => {
    const n = $(sel); if (n) { n.tabIndex = 0; n.setAttribute("role", "region"); n.setAttribute("aria-label", label); }
  });

  /* ---------- videos (click to load) ---------- */
  const vidsEl = $("[data-videos]");
  if (vidsEl) (window.VIDEOS || []).forEach((v) => {
    const c = el("div", "video"), fr = el("button", "video-frame"); fr.type = "button"; fr.setAttribute("aria-label", "Play: " + v.title);
    const img = document.createElement("img"); img.src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`; img.alt = ""; img.loading = "lazy";
    fr.append(img, el("span", "video-play", "▶"));
    fr.addEventListener("click", () => { const f = document.createElement("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`; f.title = v.title; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; const box = el("div", "video-frame loaded"); box.append(f); fr.replaceWith(box); });
    const a = el("a", null, v.title); a.href = "https://youtu.be/" + v.id; a.target = "_blank"; a.rel = "noreferrer";
    c.append(fr, el("small", null, v.tag), a); vidsEl.append(c);
  });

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
    selectXp: (id) => { xpKind = "all"; xpCountry = "all"; paintXp(); openXp(id); }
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
