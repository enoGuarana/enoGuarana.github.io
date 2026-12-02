/* Curated portfolio data. Single source for the project explorer, the
   "Ask my portfolio" retrieval demo and the terminal. */
window.PROJECTS = [
  {
    id: "wumpus-rag",
    title: "Wumpus RAG Agent",
    repo: "enoGuarana/wumpus-rag-agent",
    tags: ["ai"],
    stack: ["Python", "Z3", "FAISS", "LLM", "Flask"],
    role: "Author",
    pt: "Iniciação científica que compara um agente RAG (LLM + índice FAISS) com um agente de lógica proposicional (solver Z3) no Wumpus World. Resultados preliminares.",
    en: "Scientific-initiation project comparing a RAG agent (LLM + FAISS index) with a propositional-logic agent (Z3 solver) in the Wumpus World. Preliminary results."
  },
  {
    id: "pikachu",
    title: "Pikachu: Linear Algebra vs CNN",
    repo: "enoGuarana/pikachu-algebra-linear",
    tags: ["ai"],
    stack: ["Python", "scikit-learn", "PCA/SVD", "CNN", "Streamlit"],
    role: "Author",
    metric: { pt: "CNN 90,7% vs PCA+SVM 81,5%", en: "CNN 90.7% vs PCA+SVM 81.5%" },
    pt: "Até onde dá para reconhecer um Pikachu só com Álgebra Linear? Benchmark reproduzível com demo interativa em Streamlit.",
    en: "How far can plain linear algebra go at recognising a Pikachu? Reproducible benchmark with an interactive Streamlit demo.",
    chart: {
      note: { pt: "243 imagens de teste (64×64). Diferenças de poucos pontos não são conclusivas.", en: "243 test images (64×64). Differences of a few points are not conclusive." },
      rows: [
        ["Mean colour (3 numbers)", 68.7],
        ["PCA gray k=2 + LogReg", 72.0],
        ["PCA colour k=50 + LogReg", 81.1],
        ["PCA colour k=50 + linear SVM", 81.5],
        ["Small CNN (3-seed mean)", 90.7],
        ["Small CNN + augmentation", 89.6]
      ]
    }
  },
  {
    id: "sql-python",
    title: "SQL → Python Modernization Pipeline",
    repo: "enoGuarana/pipeline-hibrido-modernizacao-sql-python",
    tags: ["ai", "backend"],
    stack: ["Python", "PostgreSQL", "LLM", "Ruff"],
    role: "Author",
    pt: "Pipeline auditável que analisa rotinas PL/pgSQL, gera uma proposta em Python com LLM e a valida (ast + Ruff) sem afirmar equivalência sem evidência.",
    en: "Auditable pipeline that analyses PL/pgSQL routines, generates a Python proposal with an LLM and validates it (ast + Ruff) without claiming unproven equivalence."
  },
  {
    id: "mlkd-portal",
    title: "MLKD AI Portal (INESC-ID)",
    repo: "eternaki/ai-portal-inesc",
    tags: ["ai", "backend", "team"],
    stack: ["Next.js", "Payload CMS", "FastAPI", "pgvector", "LiteLLM"],
    role: "Team",
    pt: "Plataforma em 3 serviços para um grupo de pesquisa: site + CMS, serviço de IA (ingestão OpenAlex, resumos, busca híbrida, RAG administrativo) e Postgres com pgvector.",
    en: "Three-service platform for a research group: site + CMS, AI service (OpenAlex ingest, summaries, hybrid search, admin RAG) and Postgres with pgvector."
  },
  {
    id: "hermes",
    title: "Hermes Benchmark (CIIA-DF)",
    repo: "CIIA-DF/benchmark-ciia-hermes",
    tags: ["ai", "team"],
    stack: ["Python", "Agents", "Docker", "GitHub Actions"],
    role: "Team",
    pt: "Projeto de equipe que constrói e compara dois agentes autônomos que consultam documentos administrativos do SEI em ambiente de testes controlado.",
    en: "Team project building and comparing two autonomous agents that query administrative documents exported from SEI in a controlled test environment."
  },
  {
    id: "wellness",
    title: "Corporate Wellness Platform",
    repo: null,
    private: true,
    tags: ["backend", "web", "team"],
    stack: ["Go", "PostgreSQL", "Docker", "Azure Container Apps"],
    role: "Core contributor",
    pt: "Plataforma web de bem-estar corporativo e cuidado preventivo com áreas por papel (colaborador, RH, saúde ocupacional), integração com WhatsApp, assistente LLM opcional e CI/CD no Azure. Projeto de cliente, repositório privado.",
    en: "Web platform for workplace wellness and preventive care with role-based areas (employee, HR, occupational health), WhatsApp integration, optional LLM assistant and CI/CD on Azure. Client project, private repository."
  },
  {
    id: "rag-webinar",
    title: "Build Your Own RAG",
    repo: "enoGuarana/build-your-own-rag-webinar",
    tags: ["ai"],
    stack: ["Python", "TF-IDF", "Jupyter"],
    role: "Author",
    pt: "Notebook enxuto de RAG (TF-IDF + similaridade de cosseno) criado para um webinar, sem chave de API. A demo \"Pergunte ao portfólio\" abaixo usa a mesma ideia.",
    en: "Lightweight RAG notebook (TF-IDF + cosine similarity) built for a webinar, no API key needed. The \"Ask my portfolio\" demo below uses the same idea."
  },
  {
    id: "canine",
    title: "CanineVision AI",
    repo: "enoGuarana/CanineVision-AI",
    tags: ["ai", "social"],
    stack: ["Python", "OpenCV", "Video models (planned)"],
    role: "Concept",
    pt: "Proposta de projeto: apoio à decisão para avaliar a aptidão de cães de serviço a partir de vídeos de treino. Problema, arquitetura e roteiro documentados; o modelo ainda não foi treinado.",
    en: "Project proposal: decision support for assessing service-dog aptitude from training videos. Problem, architecture and roadmap documented; the model has not been trained yet."
  },
  {
    id: "cargotrack",
    title: "CargoTrack VC",
    repo: "enoGuarana/cargoTrackVC",
    tags: ["backend"],
    stack: ["Python", "REST API", "Docker", "Verifiable Credentials"],
    role: "Author",
    pt: "MVP de logística que emite comprovantes digitais de entrega verificáveis, com arquitetura em camadas, trilha de auditoria, API REST, Docker e testes.",
    en: "Logistics MVP issuing verifiable digital delivery receipts, with layered architecture, audit trail, REST API, Docker and tests."
  },
  {
    id: "merterre",
    title: "MerTerre Impact Dashboard",
    repo: "enoGuarana/MerTerre-Impact-Dashboard",
    demo: "https://merterre-impact-dashboard.streamlit.app/",
    tags: ["data", "social"],
    stack: ["Python", "Folium", "Plotly", "Streamlit"],
    role: "Volunteer",
    pt: "Protótipo de dashboard geoespacial de resíduos marinhos em Marselha, feito como voluntário para uma ONG e pensado para tablets em campo. Usa dados de exemplo.",
    en: "Prototype geospatial dashboard of marine debris in Marseille, built as a volunteer for an NGO and designed for tablets in the field. Uses sample data."
  },
  {
    id: "espigoladors",
    title: "Espigoladors Barcelona",
    repo: "enoGuarana/Espigoladors_Barcelona",
    tags: ["data", "social"],
    stack: ["Python", "Pandas", "Streamlit"],
    role: "Volunteer",
    pt: "Protótipo de plataforma para uma organização que combate o desperdício de alimentos: registro de coletas em tablet e dashboard de impacto. A leitura de planilhas por IA ainda é simulada.",
    en: "Prototype platform for an organisation fighting food waste: tablet-friendly collection records and an impact dashboard. The AI sheet-scanning step is still mocked."
  },
  {
    id: "imagina",
    title: "Imagina_ai",
    repo: null,
    private: true,
    tags: ["ai", "social"],
    stack: ["Python", "Generative AI"],
    role: "Volunteer",
    pt: "IA generativa para interpretar e aprimorar desenhos de crianças atendidas por ONGs. Repositório privado por envolver dados de menores.",
    en: "Generative AI to interpret and enhance drawings by children supported by NGOs. Private repository because it involves minors' data."
  },
  {
    id: "poc-tcu",
    title: "Code Auditor (TCU guidelines)",
    repo: "enoGuarana/poc_tcu",
    tags: ["backend", "data"],
    stack: ["Python", "Streamlit", "Bandit", "Pylint"],
    role: "Author",
    pt: "Prova de conceito de auditoria automática de código Python: integra Bandit, Pylint e Safety em um dashboard com histórico e exportação.",
    en: "Proof of concept for automated Python code auditing: integrates Bandit, Pylint and Safety into a dashboard with history and export."
  },
  {
    id: "taiga",
    title: "Taiga Dashboard API",
    repo: "Matheus2henrique/Dashboard-por-API-das-APM",
    tags: ["backend", "data", "team"],
    stack: ["TypeScript", "Taiga", "Plane"],
    role: "Contributor",
    pt: "Backend que agrega tarefas do Taiga e do Plane em um modelo único, com burndown de sprint e métricas para um dashboard de gestão de projetos.",
    en: "Backend aggregating Taiga and Plane tasks into one model, with sprint burndown and metrics for a project-management dashboard."
  },
  {
    id: "bancart",
    title: "Bancart Digital Menu",
    repo: "enoGuarana/bancart",
    tags: ["web"],
    stack: ["HTML", "CSS", "JavaScript"],
    role: "Author",
    pt: "Cardápio digital leve para bares e restaurantes, com carrinho e pedido via WhatsApp, em JavaScript puro.",
    en: "Lightweight digital menu for bars and restaurants with cart and WhatsApp ordering, in vanilla JavaScript."
  },
  {
    id: "discbot",
    title: "CIIA/DF Discord Bot",
    repo: "gus-ant/disc_bots",
    tags: ["team"],
    stack: ["JavaScript", "Discord API"],
    role: "Contributor",
    pt: "Bot para acompanhar a produtividade de bolsistas (standup diário, metas semanais) e gerenciar conteúdo no Discord do CIIA/DF.",
    en: "Bot tracking scholarship-holder productivity (daily standups, weekly goals) and managing content on the CIIA/DF Discord."
  }
];

/* Extra passages for the retrieval demo (non-project facts). */
window.FACTS = [
  { title: "About", url: "#top",
    text: "João Victor Rikio Enomoto, Software Engineering student in Brasília-DF, Brazil. Focus on AI Engineering, RAG systems, ML pipelines and data-driven applications. Sobre mim: estudante de Engenharia de Software em Brasília, foco em IA aplicada, RAG, pipelines de ML e dados." },
  { title: "Skills", url: "#stack",
    text: "Python, Java, SQL, TypeScript, Go. FastAPI, Flask, Spring Boot. RAG, LangChain, LiteLLM, Ollama, PyTorch, TensorFlow, scikit-learn. PostgreSQL, pgvector, Kafka, ETL, Power BI. Docker, Git, Linux. Habilidades e tecnologias que uso." },
  { title: "Experience", url: "#experience",
    text: "UnDTECH 2024 Java Spring Boot. UnDF 2025 AI research RAG evaluation. Liia 2025 data tech lead ETL dashboards. Ministry of Transport 2026 data science and engineering. CIIA 2026 applied AI, RAG training, embeddings, semantic search. INESC-ID 2026 AI systems research. Experiência profissional e trajetória. Onde você trabalhou, empresas, carreira, emprego. Where did you work, jobs, career, employers, companies, trabalhou trabalho." },
  { title: "Talks and teaching", url: "#writing",
    text: "Palestra sobre previsão de séries temporais epidemiológicas na Jornada de Ciência de Dados e IA da UnB. Webinar Build Your Own RAG. Minicurso de RAG. Talks, palestras, ensino e escrita sobre IA soberana e governança." },
  { title: "Contact", url: "#contact",
    text: "Contact me on LinkedIn linkedin.com/in/joaoenomoto or GitHub github.com/enoGuarana. Contato, falar comigo, email, redes." }
];
