const translations = {
  pt: {
    navWork: "Cases",
    navProjects: "Projetos",
    navAsk: "Pergunte",
    navSystems: "Sistemas",
    navExperience: "Experiência",
    navStack: "Stack",
    navWriting: "Escrita",
    heroKicker: "Software Engineer · Applied AI · Data Infrastructure",
    heroLead: "Desenvolvo sistemas de IA aplicada, backend e infraestrutura de dados com foco em soluções confiáveis, escaláveis e auditáveis.",
    heroProjects: "Ver projetos",
    heroCv: "Download CV",
    buildKicker: "What I Build",
    buildTitle: "Sistemas que conectam IA, dados e produto.",
    workKicker: "Selected Work",
    workTitle: "Projetos apresentados como decisões de engenharia.",
    expKicker: "Experience",
        expTitle: "Trajetória em software, IA e pesquisa aplicada.",
    projKicker: "Projetos",
    projTitle: "Explore tudo o que construí.",
    projLead: "Filtre por tema, busque por tecnologia e abra qualquer projeto para ver detalhes.",
    askKicker: "Pergunte ao portfólio",
    askTitle: "Um RAG de verdade, rodando no seu navegador.",
    askLead: "Sua pergunta é tokenizada, comparada por TF-IDF e similaridade de cosseno com meus projetos e o resultado é ranqueado. Sem LLM e sem servidor: é a etapa de recuperação de um RAG, à vista.",
    askBtn: "Perguntar",
    termKicker: "Terminal",
    termTitle: "Prefere a linha de comando?",
    termHint: "Digite help. Tab completa, ↑ repete comandos.",
    statRepos: "repositórios públicos",
    statFeatured: "projetos em destaque",
    statTeam: "colaborações em equipe",
    statStars: "estrelas no GitHub",
    palHint: "Buscar ou ir para… (Ctrl+K)"
  },
  en: {
    navWork: "Cases",
    navProjects: "Projects",
    navAsk: "Ask",
    navSystems: "Systems",
    navExperience: "Experience",
    navStack: "Stack",
    navWriting: "Writing",
    heroKicker: "Software Engineer · Applied AI · Data Infrastructure",
    heroLead: "I build applied AI, backend and data infrastructure systems focused on reliability, scalability and auditability.",
    heroProjects: "View projects",
    heroCv: "Download CV",
    buildKicker: "What I Build",
    buildTitle: "Systems that connect AI, data and product.",
    workKicker: "Selected Work",
    workTitle: "Projects framed as engineering decisions.",
    expKicker: "Experience",
        expTitle: "A path through software, AI and applied research.",
    projKicker: "Projects",
    projTitle: "Explore everything I have built.",
    projLead: "Filter by topic, search by technology and open any project for details.",
    askKicker: "Ask my portfolio",
    askTitle: "A real RAG, running in your browser.",
    askLead: "Your question is tokenised, scored with TF-IDF and cosine similarity against my projects, and the results are ranked. No LLM and no server: it is the retrieval step of a RAG, made visible.",
    askBtn: "Ask",
    termKicker: "Terminal",
    termTitle: "Prefer the command line?",
    termHint: "Type help. Tab completes, ↑ repeats commands.",
    statRepos: "public repositories",
    statFeatured: "featured projects",
    statTeam: "team collaborations",
    statStars: "GitHub stars",
    palHint: "Search or jump to… (Ctrl+K)"
  }
};

const nodeContent = {
  "DATA": "Structured and unstructured sources prepared for retrieval, analysis and product workflows.",
  "PIPELINES": "Ingestion, cleaning and transformation steps that make downstream systems dependable.",
  "BACKEND": "APIs, domain logic and integration layers built for maintainability.",
  "AI / RAG": "Retrieval, prompting, evaluation and model orchestration around real knowledge.",
  "APPLICATION": "Interfaces that turn technical capability into usable software."
};

const ragContent = {
  documents: ["Documents", "Private files, articles, policies or records define the knowledge boundary before any model is involved."],
  chunking: ["Chunking", "Documents are divided into semantic units so retrieval can be precise instead of noisy."],
  embeddings: ["Embeddings", "Text is transformed into vector representations that preserve meaning for search."],
  retrieval: ["Retrieval", "The system selects the most relevant context before asking the model to generate."],
  llm: ["LLM", "The model answers using retrieved evidence, not only its pretraining memory."],
  audit: ["Audit", "Sources, traces and evaluation loops make the system safer to operate."]
};

const techGroups = {
  Languages: {
    Python: "Used in: AI services, ETL, automation, RAG experiments.",
    Java: "Used in: backend services, Spring Boot systems, delivery work.",
    SQL: "Used in: PostgreSQL modeling, analytics and retrieval workflows.",
    TypeScript: "Used in: web interfaces, typed frontends and product surfaces."
  },
  Backend: {
    FastAPI: "Used in: MLKD Research Platform, AI service APIs.",
    Flask: "Used in: lightweight web APIs and prototypes.",
    "Spring Boot": "Used in: Java backend services and institutional systems.",
    REST: "Used in: integration contracts across product and data services."
  },
  AI: {
    RAG: "Used in: Sovereign AI, MLKD Research Platform, CIIA training.",
    LangChain: "Used in: retrieval and LLM application experiments.",
    LiteLLM: "Used in: provider abstraction and AI service orchestration.",
    Ollama: "Used in: local model workflows and sovereign AI prototypes.",
    PyTorch: "Used in: machine learning study and applied AI experiments.",
    TensorFlow: "Used in: model experimentation and AI fundamentals."
  },
  Data: {
    PostgreSQL: "Used in: product databases, research platforms and structured data.",
    pgvector: "Used in: semantic search and vector retrieval.",
    Kafka: "Used in: event-driven pipelines and distributed communication.",
    ETL: "Used in: ingestion, transformation and reporting pipelines.",
    "Power BI": "Used in: dashboards and decision-support views."
  },
  Engineering: {
    Git: "Used in: version control, collaboration and review workflows.",
    GitHub: "Used in: portfolio, repositories and project delivery.",
    Docker: "Used in: reproducible services and local infrastructure.",
    Linux: "Used in: deployment, scripting and development environments."
  }
};

const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const year = document.querySelector("[data-year]");
const langToggle = document.querySelector("[data-lang-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");

if (year) year.textContent = new Date().getFullYear();

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
themeToggle?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
});

window.currentLang = localStorage.getItem("lang") ||
  (navigator.language && navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en");

function applyLang() {
  const lang = window.currentLang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  if (langToggle) langToggle.textContent = lang === "pt" ? "EN" : "PT";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = translations[lang][node.dataset.i18n];
    if (value) node.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const value = translations[lang][node.dataset.i18nPlaceholder];
    if (value) node.placeholder = value;
  });
  window.dispatchEvent(new Event("langchange"));
}

langToggle?.addEventListener("click", () => {
  window.currentLang = window.currentLang === "pt" ? "en" : "pt";
  localStorage.setItem("lang", window.currentLang);
  applyLang();
});
applyLang();

document.querySelectorAll("[data-node]").forEach((button) => {
  button.addEventListener("mouseenter", () => setNode(button));
  button.addEventListener("focus", () => setNode(button));
  button.addEventListener("click", () => setNode(button));
});

function setNode(button) {
  const title = button.dataset.node;
  document.querySelectorAll("[data-node]").forEach((node) => node.classList.remove("active"));
  button.classList.add("active");
  document.querySelector("[data-node-title]").textContent = title;
  document.querySelector("[data-node-copy]").textContent = nodeContent[title];
}

document.querySelectorAll("[data-case-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".case-card");
    document.querySelectorAll(".case-card").forEach((item) => {
      if (item !== card) item.classList.remove("is-open");
    });
    card.classList.toggle("is-open");
  });
});

document.querySelectorAll("[data-rag]").forEach((button) => {
  button.addEventListener("click", () => {
    const [title, copy] = ragContent[button.dataset.rag];
    document.querySelectorAll("[data-rag]").forEach((step) => step.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("[data-rag-title]").textContent = title;
    document.querySelector("[data-rag-copy]").textContent = copy;
  });
});

const techList = document.querySelector("[data-tech-list]");
if (techList) {
  Object.entries(techGroups).forEach(([group, items]) => {
    const section = document.createElement("section");
    section.className = "tech-group";
    section.innerHTML = `<h3>${group}</h3><div class="tech-chips"></div>`;
    const chips = section.querySelector(".tech-chips");
    Object.entries(items).forEach(([name, copy]) => {
      const chip = document.createElement("button");
      chip.className = "tech-chip";
      chip.type = "button";
      chip.textContent = name;
      chip.addEventListener("click", () => {
        document.querySelectorAll(".tech-chip").forEach((item) => item.classList.remove("active"));
        chip.classList.add("active");
        document.querySelector("[data-tech-title]").textContent = name;
        document.querySelector("[data-tech-copy]").textContent = copy;
      });
      if (name === "RAG") chip.classList.add("active");
      chips.appendChild(chip);
    });
    techList.appendChild(section);
  });
}
