/* Curated portfolio data. Single source for the project explorer, the
   "Ask my portfolio" retrieval demo and the terminal. */
window.PROJECTS = [
  {
    id: "wumpus-rag",
    featured: 1,
    art: "grid",
    title: "Wumpus RAG Agent",
    repo: "enoGuarana/wumpus-rag-agent",
    demo: "https://enoguarana.github.io/wumpus-rag-agent/",
    tags: ["ai"],
    stack: ["Python", "Flask", "SQLite-free benchmark", "LLM optional"],
    role: "Author",
    metric: { pt: "500 mapas por grade · 2.000 episódios pareados · lógico: 33,8% vs. reativo: 13,6% no 4×4", en: "500 maps per grid · 2,000 paired episodes · logic: 33.8% vs reactive: 13.6% on 4×4" },
    pt: "Benchmark reproduzível de agentes em mapas parcialmente observáveis: o agente lógico venceu em 33,8% dos mundos 4×4 contra 13,6% do baseline reativo. Inclui replay, intervalos de confiança e arquivos por episódio; o RAG com LLM real segue sem medição.",
    en: "Reproducible benchmark of agents in partially observable maps: the logic agent found gold in 33.8% of 4×4 worlds versus 13.6% for the reactive baseline. Includes replay, confidence intervals and per-episode artifacts; real-LLM RAG remains unmeasured."
  },
  {
    id: "pikachu",
    art: "bars",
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
    featured: 3,
    art: "flow",
    flow: ["PL/pgSQL", "IR", "Python"],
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
    featured: 2,
    art: "network",
    visual: { type: "chain", items: ["OpenAlex", "Ingestion", "PostgreSQL", "pgvector", "Hybrid Search", "LiteLLM", "FastAPI", "Next.js"] },
    title: "MLKD AI Portal (INESC-ID)",
    repo: "eternaki/ai-portal-inesc",
    tags: ["ai", "backend", "team"],
    stack: ["Next.js", "Payload CMS", "FastAPI", "pgvector", "LiteLLM"],
    role: "Team",
    pt: "Plataforma em 3 serviços para um grupo de pesquisa: site + CMS, serviço de IA (ingestão OpenAlex, resumos, busca híbrida, RAG administrativo) e Postgres com pgvector.",
    en: "Three-service platform for a research group: site + CMS, AI service (OpenAlex ingest, summaries, hybrid search, admin RAG) and Postgres with pgvector.",
    detail: {
      pt: [["Problema", "Conteúdo científico distribuído, difícil de explorar e de manter editorialmente."], ["Solução", "Portal público, CMS, ingestão OpenAlex, busca semântica e serviço independente de IA."], ["Contribuição", "Backend, APIs, integração de IA, recuperação vetorial, ingestão científica e interface integrada."]],
      en: [["Problem", "Scientific content is scattered, hard to explore and hard to maintain editorially."], ["Solution", "Public portal, CMS, OpenAlex ingestion, semantic search and an independent AI service."], ["Contribution", "Backend, APIs, AI integration, vector retrieval, scientific ingestion and integrated interface."]]
    }
  },
  {
    id: "hermes",
    featured: 4,
    art: "network",
    title: "Hermes Benchmark (CIIA-DF)",
    repo: "CIIA-DF/benchmark-ciia-hermes",
    tags: ["ai", "team"],
    stack: ["Python", "LangGraph", "Agents", "Docker", "GitHub Actions"],
    role: "LangGraph & infra lead",
    demo: "https://niaundf.cloud/projeto.html?id=hermes",
    pt: "Benchmark que compara dois orquestradores de agentes, Hermes e LangGraph, na análise de processos públicos do SEI: dado dentro de casa, respostas rastreáveis e nota verificada antes de medir custo. Atuo como gerente de LangGraph e infraestrutura.",
    en: "Benchmark comparing two agent orchestrators, Hermes and LangGraph, on public administrative processes (SEI): data kept in-house, traceable answers and verified scoring before cost is measured. I lead the LangGraph track and the infrastructure.",
    detail: {
      pt: [["Problema", "Analisar processos públicos extensos consome tempo, e testar IA nisso esbarra em dois riscos: o dado sair de casa e não saber se o erro é do modelo ou do orquestrador."], ["Método", "Corpus rastreável do SEI, seis ferramentas comuns por API e o mesmo modelo para os dois orquestradores; quem corrige não sabe qual agente respondeu."], ["Resultados", "Plataforma no ar com portal de resultados e implantação contínua; 15 tarefas piloto, 9 exigindo a resposta 'não encontrei'; banner na 23ª SNCT."]],
      en: [["Problem", "Analysing long administrative processes takes time, and testing AI on it hits two risks: data leaving the organisation, and not knowing whether an error comes from the model or the orchestrator."], ["Method", "Traceable SEI corpus, six shared tools through an API and the same model for both orchestrators; graders do not know which agent answered."], ["Results", "Platform live with a results portal and continuous deployment; 15 pilot tasks, 9 requiring a 'not found' answer; poster at the 23rd SNCT."]]
    }
  },
  {
    id: "wellness",
    art: "layers",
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
    id: "sovereign",
    visual: { type: "compare", cols: [["Cloud AI", ["External inference", "External processing", "Lower control"]], ["Sovereign AI", ["Local inference", "Controlled environment", "Higher auditability"]]] },
    title: "Sovereign AI for Sensitive Documents",
    repo: null,
    tags: ["ai"],
    stack: ["Local LLM", "RAG", "Ollama", "Governance"],
    role: "Case study",
    pt: "Sistema de IA para documentos sensíveis com dependência reduzida de APIs externas e maior controle de dados.",
    en: "AI system for sensitive documents with reduced dependence on external APIs and greater data control.",
    detail: {
      pt: [["Problema", "Aplicar LLMs em ambientes institucionais sem expor dados internos."], ["Solução", "Embeddings locais, banco vetorial, recuperação auditável e inferência controlada."], ["Diferencial", "Sem dependência de API externa; governança e rastreabilidade como requisitos de arquitetura."]],
      en: [["Problem", "Applying LLMs in institutional environments without exposing internal data."], ["Solution", "Local embeddings, vector database, auditable retrieval and controlled inference."], ["Differentiator", "No external API dependency; governance and traceability as architecture requirements."]]
    }
  },
  {
    id: "envia",
    visual: { type: "fan", from: ["Producer", "Kafka Topic"], to: ["AI", "Analytics", "API"] },
    title: "EnvIA: Event-Driven AI Pipeline",
    repo: null,
    tags: ["backend", "data"],
    stack: ["Kafka", "AI services", "Analytics"],
    role: "Case study",
    pt: "Arquitetura orientada a eventos para comunicação escalável entre sistemas institucionais, analytics e serviços de IA.",
    en: "Event-driven architecture for scalable communication between institutional systems, analytics and AI services.",
    detail: {
      pt: [["Problema", "Fluxos síncronos acoplados reduzem escala, observabilidade e evolução independente."], ["Solução", "Eventos publicados em tópicos Kafka e consumidos por módulos de IA, API e análise."], ["Impacto", "Serviços desacoplados, processamento assíncrono e melhor base para automação."]],
      en: [["Problem", "Coupled synchronous flows limit scale, observability and independent evolution."], ["Solution", "Events published to Kafka topics and consumed by AI, API and analytics modules."], ["Impact", "Decoupled services, asynchronous processing and a better foundation for automation."]]
    }
  },
  {
    id: "neuronarrativa",
    title: "NeuroNarrativa AI",
    repo: null,
    private: true,
    tags: ["ai", "social"],
    stack: ["Generative AI", "Python"],
    role: "Case study",
    pt: "Solução de IA generativa para transformar desenhos infantis em animações em estilo 3D, aproximando engenharia e impacto social.",
    en: "Generative AI solution that turns children's drawings into 3D-style animations, bringing engineering and social impact together.",
    detail: {
      pt: [["Usuário", "Crianças, educadores e iniciativas de inclusão digital."], ["Solução", "Pipeline criativo com IA generativa, suporte técnico e ferramentas internas."], ["Impacto", "Uso de software para criatividade, aprendizado e acesso a tecnologia."]],
      en: [["User", "Children, educators and digital-inclusion initiatives."], ["Solution", "Creative pipeline with generative AI, technical support and internal tools."], ["Impact", "Software used for creativity, learning and access to technology."]]
    }
  },
  {
    id: "rag-webinar",
    title: "Build Your Own RAG",
    repo: "enoGuarana/build-your-own-rag-webinar",
    tags: ["ai"],
    stack: ["Python", "TF-IDF", "Jupyter"],
    role: "Author",
    pt: "Notebook enxuto de RAG (TF-IDF + similaridade de cosseno) criado para um webinar, sem chave de API. A busca no topo deste site usa a mesma ideia.",
    en: "Lightweight RAG notebook (TF-IDF + cosine similarity) built for a webinar, no API key needed. The search at the top of this site uses the same idea."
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
    stack: ["Python", "Streamlit", "SQLite"],
    role: "Volunteer",
    preview: "assets/projects/merterre.png",
    featured: 5,
    metric: { pt: "Kg em ações concluídas · ações planejadas · kg por hora", en: "Kg from completed cleanups · planned cleanups · kg per hour" },
    pt: "Protótipo local para planejar limpezas, registrar pesagens concluídas e explorar locais no mapa. Separa planos de resíduos efetivamente removidos; valores são informados pelo operador.",
    en: "Local prototype to plan cleanups, record completed weigh-ins and explore locations on a map. Separates planned work from waste actually removed; values are operator-reported."
  },
  {
    id: "espigoladors",
    title: "Espigoladors Barcelona",
    repo: "enoGuarana/Espigoladors_Barcelona",
    tags: ["data", "social"],
    stack: ["Python", "Streamlit", "SQLite"],
    role: "Volunteer",
    preview: "assets/projects/espigoladors.png",
    featured: 6,
    metric: { pt: "Kg recuperados · taxa entregue · saldo a conferir", en: "Kg recovered · delivered rate · balance to check" },
    pt: "Protótipo local para acompanhar alimentos recuperados e entregues, sinalizar saldo a conferir e exportar períodos. Dados são informados pelo operador; não são resultados oficiais da organização.",
    en: "Local prototype to track recovered and delivered food, flag balances for review and export date ranges. Operator-reported data; not official organizational results."
  },
  {
    id: "imagina",
    title: "Imagina · Oficinas criativas",
    repo: "enoGuarana/Imagina_ai",
    tags: ["ai", "social"],
    stack: ["Python", "Streamlit", "SQLite"],
    role: "Volunteer",
    preview: "assets/projects/imagina.png",
    featured: 4,
    metric: { pt: "Atividades registradas · taxa de devolução · tempo", en: "Activities logged · return rate · facilitation time" },
    pt: "Protótipo local para organizar oficinas criativas com códigos anônimos, anexar desenho e resultado, corrigir registros e medir devoluções. A geração por IA não está integrada; dados de demonstração são fictícios.",
    en: "Local prototype for running creative workshops with anonymous codes, storing original and returned artwork, correcting records and measuring returns. AI generation is not integrated; demo data is fictional."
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
    text: "João Victor Rikio Enomoto: AI Engineer, Data Scientist and Forward Deployed Engineer in Brasília, Brazil. Technical, communicative and a team leader. Motto: Non attendere il destino. Costruiscilo. Sobre mim, quem é você, perfil: engenheiro de IA, cientista de dados, técnico, comunicativo e gestor, lema." },
  { title: "Skills", url: "#about",
    text: "Python, Java, SQL, TypeScript, Go. FastAPI, Flask, Spring Boot. RAG, LangChain, LiteLLM, Ollama, PyTorch, TensorFlow, scikit-learn. PostgreSQL, pgvector, Kafka, ETL, Power BI. Docker, Git, Linux. Habilidades e tecnologias que uso." },
  { title: "Experience", url: "#about",
    text: "Software Engineer at Mirante Tecnologia since 2026. AI Developer at CIIA 2026, AI governance for the Federal District. Data Science Intern at Ministério dos Transportes 2026: sovereign RAG, ETL for RNDT datalake, Kafka EnvIA. Summer Research Intern at INESC-ID Lisbon, MLKD group. Software Developer at Psychomeasure, digital health. Data Tech Lead at Liia, BBSIA semantic search. CNPq undergraduate research scholarship on propositional logic and RAG. Pro bono at Save the Children Barcelona and MerTerre Marseille. Vice President at UnDTECH junior enterprise. Experiência profissional e trajetória. Onde você trabalhou, empresas, carreira, emprego, estágio. Where did you work, jobs, career, employers, companies, internship, trabalhou trabalho." },
  { title: "Talks and teaching", url: "#ciia-talk",
    text: "CIIA Talk: how to build AI that delivers real impact for organizations, with the CIIA coordinator and the CEO of Ai4Sellers. Ideas: the problem comes before the technology, measuring and trusting AI return, evals, human in the loop, token cost and efficiency. Palestra sobre previsão de séries temporais epidemiológicas na UnB. Webinar Build Your Own RAG. Minicurso de RAG. Talks, palestras, podcast, vídeo, ensino e escrita sobre IA soberana e governança." },
  { title: "Recommendations", url: "#recs",
    text: "Recommendation letter from Arlindo Oliveira, full professor at Instituto Superior Técnico and leader of the MLKD group at INESC: the result was excellent in every respect; initiative, responsibility, rigor, clear communication. LinkedIn recommendations from supervisors, professors and mentors about leadership, communication, analytical reasoning and teamwork. Recomendações, referências, carta de recomendação, o que dizem sobre você, depoimentos, liderança, comunicação." },
  { title: "Contact", url: "#contact",
    text: "Contact me on LinkedIn linkedin.com/in/joaoenomoto or GitHub github.com/enoGuarana. Contato, falar comigo, email, redes." }
];

window.EXPERIENCE = [
  { id: "mirante", country: "BR", org: "Mirante Tecnologia", kind: "work", start: "2026-10", end: null,
    role: { pt: "Engenheiro de Software", en: "Software Engineer" },
    place: { pt: "Brasília, DF · Híbrido · Tempo integral", en: "Brasília, Brazil · Hybrid · Full-time" },
    pts: { pt: ["Desenvolvimento e modernização de soluções de software com IA em projetos de inovação.", "Atuação da prototipação à implementação e aos testes, com foco em sistemas confiáveis e fáceis de manter."],
           en: ["Development and modernization of AI-enabled software solutions across innovation projects.", "Work from prototyping through implementation and testing, focused on reliable, maintainable systems."] },
    projects: [] },
  { id: "hermes", country: "BR", org: "Projeto Hermes · NIAUnDF com CIIA-DF", short: "Projeto Hermes", kind: "lead", start: "2026-09", end: null,
    role: { pt: "Gerente de LangGraph e Infraestrutura", en: "LangGraph and Infrastructure Lead" },
    place: { pt: "Brasília, DF · Extensão curricularizada", en: "Brasília, Brazil · University extension project" },
    url: "https://niaundf.cloud/projeto.html?id=hermes",
    pts: { pt: ["Benchmark que compara dois orquestradores de agentes, Hermes e LangGraph, na análise de processos públicos do SEI, com o dado dentro de casa e cada resposta rastreável.", "Responsável pela frente de LangGraph e pela infraestrutura da plataforma: corpus rastreável, seis ferramentas comuns por API, portal de resultados e implantação contínua.", "15 tarefas piloto, 9 delas exigindo que o agente responda 'não encontrei' em vez de inventar; nota verificada contra os autos antes de medir latência, tokens e custo.", "Trabalho apresentado em banner na 23ª Semana Nacional de Ciência e Tecnologia (novembro de 2026)."],
           en: ["Benchmark comparing two agent orchestrators, Hermes and LangGraph, on the analysis of public administrative processes (SEI), keeping the data in-house and every answer traceable.", "Responsible for the LangGraph track and the platform infrastructure: traceable corpus, six shared tools exposed through an API, results portal and continuous deployment.", "15 pilot tasks, 9 of which require the agent to answer 'not found' instead of inventing; answers are verified against the source before latency, tokens and cost are measured.", "Work presented as a poster at the 23rd National Science and Technology Week (November 2026)."] },
    projects: ["hermes"] },
  { id: "ciia", country: "BR", org: "CIIA · Centro Integrado de Inteligência Artificial", short: "CIIA", kind: "work", start: "2026-03", end: "2026-11",
    role: { pt: "Desenvolvedor de Inteligência Artificial", en: "Artificial Intelligence Developer" },
    place: { pt: "Brasília, DF · Remoto · Meio período", en: "Brasília, Brazil · Remote · Part-time" },
    pts: { pt: ["Modernização da infraestrutura pública digital e da governança de IA do Governo do Distrito Federal.", "Protótipos de IA com PyTorch, TensorFlow e scikit-learn para automatizar serviços públicos.", "Frameworks de governança de IA: requisitos de política pública convertidos em critérios técnicos de conformidade.", "Guias técnicos de implementação e treinamento institucional para adoção segura de IA.", "Participação no CIIA Talk sobre como construir IA que entrega impacto real para as organizações."],
           en: ["Modernizing digital public infrastructure and AI governance for the Federal District government.", "AI prototypes with PyTorch, TensorFlow and scikit-learn to automate public services.", "AI governance frameworks: public-policy requirements turned into technical compliance benchmarks.", "Technical implementation guides and institutional training for safe AI adoption.", "Speaker at CIIA Talk on building AI that delivers real impact for organizations."] },
    projects: ["hermes", "discbot"] },
  { id: "mt", country: "BR", org: "Ministério dos Transportes, Portos e Aviação Civil", short: "Ministério dos Transportes", kind: "work", start: "2026-02", end: "2026-09",
    role: { pt: "Estagiário de Ciência de Dados", en: "Data Science Intern" },
    place: { pt: "Brasília, DF · Híbrido · Estágio", en: "Brasília, Brazil · Hybrid · Internship" },
    pts: { pt: ["Apoio a iniciativas de engenharia de dados e IA aplicada na SGETI.", "Pipeline RAG soberano: fluxos de ingestão em banco vetorial, em Python, para busca semântica segura em documentação interna.", "Scripts de ETL em Python e SQL para o Datalake Nacional de Transportes (RNDT).", "Mensageria assíncrona com Apache Kafka (projeto EnvIA) para envio confiável de eventos."],
           en: ["Supported data engineering and applied AI initiatives at SGETI.", "Sovereign RAG pipeline: vector-database ingestion workflows in Python for secure semantic search over internal documentation.", "ETL scripts in Python and SQL for the National Transport Datalake (RNDT).", "Asynchronous messaging with Apache Kafka (EnvIA project) for reliable event dispatching."] },
    projects: ["sovereign", "envia"] },
  { id: "inesc", country: "PT", org: "INESC-ID", kind: "research", start: "2026-07", end: "2026-07",
    role: { pt: "Estagiário de Pesquisa de Verão", en: "Summer Research Intern" },
    place: { pt: "Lisboa, Portugal · Presencial", en: "Lisbon, Portugal · On-site" },
    pts: { pt: ["Pesquisa aplicada em ML com o grupo Machine Learning and Knowledge Discovery (MLKD).", "Plataforma de pesquisa com IA para acelerar a descoberta científica."],
           en: ["Applied ML research with the Machine Learning and Knowledge Discovery (MLKD) group.", "AI-augmented research platform to accelerate scientific discovery."] },
    projects: ["mlkd-portal"] },
  { id: "psycho", country: "PT", org: "Psychomeasure", kind: "work", start: "2026-06", end: "2026-06",
    role: { pt: "Desenvolvedor de Software (por projeto)", en: "Software Developer (project-based)" },
    place: { pt: "Aveiro, Portugal · Remoto · Freelance", en: "Aveiro, Portugal · Remote · Freelance" },
    pts: { pt: ["Pesquisa técnica e desenvolvimento em uma startup portuguesa de saúde digital.", "Avaliação de abordagens técnicas e arquitetura de software.", "Funcionalidades baseadas em grafos e dashboards interativos de visualização de dados."],
           en: ["Technical research and software development at a Portuguese digital health startup.", "Evaluation of technical approaches and software architecture.", "Graph-based features and interactive data-visualization dashboards."] },
    projects: [] },
  { id: "liia", country: "BR", org: "Liia · Laboratório de Inovação em Inteligência Artificial", short: "Liia", kind: "work", start: "2025-09", end: "2026-01",
    role: { pt: "Tech Lead de Dados", en: "Data Tech Lead" },
    place: { pt: "São Paulo, SP · Remoto · Meio período", en: "São Paulo, Brazil · Remote · Part-time" },
    pts: { pt: ["Líder técnico da arquitetura de backend do Banco Brasileiro de Soluções de IA (BBSIA).", "Arquitetura do motor de busca semântica, com contratos de API validados para padrões de interoperabilidade governamental (IBICT).", "Mentoria de uma equipe de estudantes: code reviews, sessões de design de sistemas e sprints ágeis."],
           en: ["Technical lead for the backend architecture of the Brazilian Bank of AI Solutions (BBSIA).", "Architecture of the semantic search engine, with API contracts validated against government interoperability standards (IBICT).", "Mentored a student team through code reviews, system design sessions and agile sprints."] },
    projects: [] },
  { id: "cnpq", country: "BR", org: "CNPq", kind: "research", start: "2025-02", end: "2026-01",
    role: { pt: "Bolsista de Iniciação Científica", en: "Undergraduate Research Scholarship" },
    place: { pt: "Brasília, DF · Híbrido · Meio período", en: "Brasília, Brazil · Hybrid · Part-time" },
    pts: { pt: ["Pesquisa \"Lógica Proposicional como Fundamento do Conhecimento em IA\".", "Investigação da interseção entre lógica formal e técnicas computacionais modernas, com foco em ML e RAG.", "Agentes que combinam o raciocínio da lógica simbólica com a escala de modelos baseados em dados."],
           en: ["Research titled \"Propositional Logic as a Foundation for AI Knowledge\".", "Investigating the intersection of formal logic and modern computational techniques, focused on ML and RAG.", "Agents that combine the reasoning of symbolic logic with the scale of data-driven models."] },
    projects: ["wumpus-rag"] },
  { id: "save", country: "ES", org: "Save the Children", kind: "volunteer", start: "2025-12", end: "2025-12",
    role: { pt: "Engenheiro de IA pro bono", en: "Pro Bono AI Engineer" },
    place: { pt: "Barcelona, Espanha", en: "Barcelona, Spain" },
    pts: { pt: ["Iniciativa técnica pro bono durante o recesso acadêmico.", "ImaginaAI: solução com IA generativa que transforma desenhos de crianças em animações em estilo 3D, para estimular expressão e criatividade."],
           en: ["Pro bono technical initiative during an academic break.", "ImaginaAI: a Generative AI solution that turns children's hand-drawn sketches into 3D-style animations, to foster expression and creativity."] },
    projects: ["imagina", "neuronarrativa"] },
  { id: "merterre", country: "FR", org: "MerTerre", kind: "volunteer", start: "2025-11", end: "2025-11",
    role: { pt: "Engenheiro de Software pro bono", en: "Pro Bono Software Engineer" },
    place: { pt: "Marselha, França · Presencial", en: "Marseille, France · On-site" },
    pts: { pt: ["Projeto pro bono intensivo na iniciativa \"Coding for Cleaner\".", "Software de apoio a missões de limpeza ambiental."],
           en: ["Intensive pro bono project in the \"Coding for Cleaner\" initiative.", "Software to support environmental cleanup missions."] },
    projects: ["merterre"] },
  { id: "undtech", country: "BR", org: "UnDTECH · Empresa Júnior", short: "UnDTECH", kind: "lead", start: "2024-08", end: "2025-09",
    role: { pt: "Vice-presidente", en: "Vice President" },
    place: { pt: "Brasília, DF", en: "Brasília, Brazil" },
    pts: { pt: ["Estratégia técnica: alinhamento entre requisitos de negócio e execução de engenharia.", "Coordenação de uma equipe de mais de 10 desenvolvedores com Scrum.", "Arquitetura e liderança do desenvolvimento de soluções web.", "Reestruturação dos fluxos de desenvolvimento e de code review."],
           en: ["Technical strategy: aligning business requirements with engineering execution.", "Coordinated a team of 10+ developers using Scrum.", "Architected and led the development of web solutions.", "Restructured development and code review workflows."] },
    projects: [] }
];

window.SYSTEM = [
  { k: "DATA", x: 12, y: 26, filter: "data", pt: "Fontes estruturadas e não estruturadas preparadas para recuperação, análise e fluxos de produto.", en: "Structured and unstructured sources prepared for retrieval, analysis and product workflows." },
  { k: "PIPELINES", x: 31, y: 66, filter: "data", pt: "Etapas de ingestão, limpeza e transformação que tornam os sistemas seguintes confiáveis.", en: "Ingestion, cleaning and transformation steps that make downstream systems dependable." },
  { k: "BACKEND", x: 50, y: 26, filter: "backend", pt: "APIs, lógica de domínio e camadas de integração feitas para manutenção.", en: "APIs, domain logic and integration layers built for maintainability." },
  { k: "AI / RAG", x: 69, y: 66, filter: "ai", pt: "Recuperação, prompts, avaliação e orquestração de modelos em torno de conhecimento real.", en: "Retrieval, prompting, evaluation and model orchestration around real knowledge." },
  { k: "APPLICATION", x: 85, y: 26, filter: "web", pt: "Interfaces que transformam capacidade técnica em software utilizável.", en: "Interfaces that turn technical capability into usable software." }
];

window.IDEAS = [
  { pt: ["O problema vem antes da tecnologia.", "Com o hype, a tendência é querer encaixar a IA em qualquer problema. O caminho é o contrário: partir do processo e do dado, e só então escolher o modelo."],
    en: ["The problem comes before the technology.", "With the hype, the temptation is to fit AI into any problem. It should go the other way: start from the process and the data, then choose the model."],
    tech: ["ETL", "RAG", "Kafka"], projects: ["sovereign", "envia"] },
  { pt: ["Fazer funcionar deixou de ser o desafio.", "O difícil agora é medir, explicar e confiar no retorno que está sendo construído, com avaliação contínua e humano no circuito."],
    en: ["Making it work is no longer the challenge.", "The hard part now is to measure, explain and trust the return being built, with continuous evaluation and a human in the loop."],
    tech: ["Evals", "Human-in-the-loop", "Auditability"], projects: ["hermes", "sql-python"] },
  { pt: ["O melhor resultado nem sempre é viável.", "Dá para gerar a melhor resposta possível, mas a que custo? Eficiência, tokens e latência entram na métrica junto com a qualidade."],
    en: ["The best result is not always viable.", "You can generate the best possible answer, but at what cost? Efficiency, tokens and latency belong in the metric together with quality."],
    tech: ["Token cost", "Latency", "Benchmarks"], projects: ["pikachu", "wumpus-rag"] },
  { pt: ["Fazer mais coisas ou fazer melhor?", "A pergunta que fica: a IA está servindo para aumentar o volume ou para melhorar o que já fazemos? A resposta define o que medir."],
    en: ["Doing more things, or doing them better?", "The open question: is AI being used to increase volume or to improve what we already do? The answer defines what to measure."],
    tech: ["Outcome metrics", "Governance"], projects: ["mlkd-portal"] }
];

window.RECS = [
  {"name": "Francisco Fabian Macedo Almeida", "role": "Analista em Tecnologia da Informação · Especialista em Interoperabilidade e Arquitetura de Sistemas", "rel": {"pt": "Supervisor direto", "en": "Direct supervisor"}, "lang": "pt", "tags": ["lead", "comm", "team"], "quote": "Ele é um talento raro. Como estagiário, ele vai muito além da execução técnica. É um pensador nato, altamente articulado e com um repertório e pensamento estratégico impressionantes para a sua idade.", "more": "Mesmo com pouco tempo de experiência, o João já demonstra um perfil natural de liderança e participação ativa nos nossos desafios."},
  {"name": "Carlos Becker", "role": "Cientista de Dados Sênior e Líder Técnico · GIS e Análise Geoespacial", "rel": {"pt": "Supervisor direto", "en": "Direct supervisor"}, "lang": "pt", "tags": ["tech", "lead"], "quote": "Diante de desafios técnicos complexos, ele demonstrou maturidade, raciocínio analítico e autonomia para encontrar soluções eficazes sem perder o foco nos prazos e objetivos do time.", "more": "Ficou evidente sua capacidade de entregar resultados consistentes mesmo sob pressão."},
  {"name": "Gunter Amorim", "role": "Full Stack Developer no MPDFT · Professor de Ciência da Computação na UnDF", "rel": {"pt": "Professor e mentor", "en": "Professor and mentor"}, "lang": "en", "tags": ["tech"], "quote": "He consistently thinks like an engineer: he breaks down messy problems, asks the right questions, and builds solutions with clarity, structure, and purpose.", "more": "He moves fast, but not recklessly. He's the kind of person who can deliver, improve, and iterate — and still keep the team sane and the codebase readable."},
  {"name": "Eick Nickson", "role": "Diretor da Escola Superior de Engenharia, Tecnologia e Inovação da UnDF", "rel": {"pt": "Professor", "en": "Professor"}, "lang": "pt", "tags": ["comm"], "quote": "Destaca-se pelo excelente desempenho acadêmico, organização exemplar em projetos e pela rara capacidade de traduzir conceitos técnicos complexos em linguagem acessível, conectando tecnologia e negócios com muita competência.", "more": ""},
  {"name": "Vinicius Soares Silva Marques", "role": "API Strategy & Integration Lead · Professor e pesquisador de Ciência da Computação", "rel": {"pt": "Professor", "en": "Professor"}, "lang": "pt", "tags": ["tech", "comm", "lead"], "quote": "Demonstrou domínio técnico de Python/Hardware e ótima habilidade de comunicação, gerência e troubleshooting.", "more": "É um profissional hands-on que transforma código em soluções funcionais rapidamente."},
  {"name": "Rodrigo Donato", "role": "Gerente Executivo · Gestão de Pessoas e Transformação Organizacional", "rel": {"pt": "Mentor", "en": "Mentor"}, "lang": "pt", "tags": ["team", "comm"], "quote": "É alguém que combina inteligência técnica com inteligência emocional: sabe ouvir, colabora genuinamente com o time e mantém uma postura ética e empática mesmo sob pressão.", "more": ""},
  {"name": "Ricardo Vilella", "role": "AI · Tech Policy · Cybersecurity · Digital Transformation", "rel": {"pt": "Profissional sênior", "en": "Senior professional"}, "lang": "en", "tags": ["tech"], "quote": "He is proactive, curious, and comfortable engaging with complex engineering topics. He consistently looks for ways to learn more and apply what he learns in practice.", "more": ""},
  {"name": "Paul Gongora", "role": "Packaging Machinery Programmer · PLC & Industrial Automation", "rel": {"pt": "Meetup em Barcelona", "en": "Meetup in Barcelona"}, "lang": "es", "tags": ["tech", "comm"], "quote": "Destaca por hacer buenas preguntas, debatir soluciones con criterio y mostrar una mentalidad orientada al aprendizaje continuo.", "more": "A pesar de estar al inicio de su carrera, demuestra una madurez técnica y una actitud muy positiva."},
  {"name": "Guilherme Peres Fonseca", "role": "DevOps · SRE · Senior Engineer", "rel": {"pt": "Colega de outra empresa", "en": "Peer from another company"}, "lang": "pt", "tags": ["tech"], "quote": "João se destaca pela capacidade analítica, aprendizado rápido e habilidade de transformar conceitos complexos em soluções práticas.", "more": ""}
];

window.VIDEOS = [
  { id: "zKhnVm2SYzQ", tag: "CIIA Talk #2", title: "Como saber se um agente de IA está pronto para ser usado em processos públicos?" },
  { id: "y5jnB2xYP-Q", tag: "CIIA Talk #1", title: "Como Explicar, Interpretar e Confiar em Decisões de IA" },
  { id: "9m8LYc1ZKa4", tag: "Webinário", title: "Como a IA Encontra Informações: Fundamentos de RAG e Embeddings" },
  { id: "Ge8bnZswxsk", tag: "CIIA Talk", title: "Desafio de desenvolver a IA que entrega resultado de impacto real para as organizações no Brasil" }
];

/* Case studies: situation -> task -> action -> result. Only facts already documented in the projects and experience entries. */
window.CASES = [
  { id: "hermes", project: "hermes", title: "Hermes Benchmark · CIIA-DF", role: { pt: "Gerente de LangGraph e infraestrutura", en: "LangGraph & infrastructure lead" },
    stack: ["LangGraph", "Python", "Docker", "GitHub Actions"],
    s: { pt: "Analisar processos públicos extensos consome tempo, e testar IA nisso arrisca expor dados e não separar erro do modelo de erro do orquestrador.", en: "Analysing long public processes is slow, and testing AI on them risks exposing data and mixing model errors with orchestrator errors." },
    t: { pt: "Comparar dois orquestradores de agentes (Hermes e LangGraph) de forma justa, com dado dentro de casa.", en: "Compare two agent orchestrators (Hermes and LangGraph) fairly, keeping data in-house." },
    a: { pt: "Lidero a frente de LangGraph e a infraestrutura: seis ferramentas comuns por API, o mesmo modelo nos dois, correção cega e implantação contínua.", en: "I lead the LangGraph track and the infrastructure: six shared tools through an API, the same model for both, blind grading and continuous deployment." },
    r: { pt: "Plataforma no ar com portal de resultados; 15 tarefas piloto, 9 exigindo a resposta \"não encontrei\"; pôster na 23ª SNCT.", en: "Platform live with a results portal; 15 pilot tasks, 9 requiring a \"not found\" answer; poster at the 23rd SNCT." } },
  { id: "mlkd", project: "mlkd-portal", title: "AI-Enhanced Research Platform · MLKD / INESC-ID", role: { pt: "Estagiário de pesquisa, backend e IA", en: "Research intern, backend and AI" },
    stack: ["FastAPI", "pgvector", "LiteLLM", "Next.js"],
    s: { pt: "A produção científica do grupo estava espalhada, difícil de explorar e de manter editorialmente.", en: "The group's scientific output was scattered, hard to explore and hard to maintain editorially." },
    t: { pt: "Reformular a plataforma web com IA do grupo de pesquisa em 3 semanas.", en: "Redesign the research group's AI-augmented web platform in 3 weeks." },
    a: { pt: "Backend e APIs, ingestão OpenAlex, recuperação vetorial com pgvector e integração do serviço de IA à interface.", en: "Backend and APIs, OpenAlex ingestion, pgvector retrieval and integration of the AI service into the interface." },
    r: { pt: "Todas as funcionalidades foram integradas; a carta de recomendação do líder do grupo avalia o trabalho como \"em todos os aspetos, excelente\".", en: "All features were integrated; the group leader's recommendation letter rates the work \"excellent in every respect\"." } },
  { id: "bbsia", project: null, title: "Brazilian AI Solutions Bank · BBSIA", role: { pt: "Tech Lead de Dados (Liia)", en: "Data Tech Lead (Liia)" },
    stack: ["Backend", "Busca semântica", "APIs", "IBICT"],
    s: { pt: "Gestores públicos precisam encontrar soluções de IA já existentes em vez de reinventá-las.", en: "Public managers need to find existing AI solutions instead of reinventing them." },
    t: { pt: "Entregar o backend e a busca semântica do banco seguindo padrões de interoperabilidade governamental.", en: "Deliver the bank's backend and semantic search following government interoperability standards." },
    a: { pt: "Liderei a arquitetura do backend e do motor de busca, validei contratos de API (IBICT) e orientei uma equipe de estudantes em code reviews e sprints.", en: "I led the backend and search-engine architecture, validated API contracts (IBICT) and mentored a student team through code reviews and sprints." },
    r: { pt: "Backend e busca semântica entregues dentro dos padrões de interoperabilidade exigidos.", en: "Backend and semantic search delivered within the required interoperability standards." } },
  { id: "sovereign", project: "sovereign", title: "Sovereign AI for Sensitive Documents", role: { pt: "Estudo de caso", en: "Case study" },
    stack: ["Local LLM", "RAG", "Ollama", "pgvector"],
    s: { pt: "Aplicar LLMs em ambientes institucionais sem expor dados internos a APIs externas.", en: "Applying LLMs in institutional environments without exposing internal data to external APIs." },
    t: { pt: "Desenhar um pipeline de RAG com controle total dos dados e rastreabilidade.", en: "Design a RAG pipeline with full data control and traceability." },
    a: { pt: "Embeddings locais, banco vetorial, recuperação auditável e inferência controlada, com governança como requisito de arquitetura.", en: "Local embeddings, vector database, auditable retrieval and controlled inference, with governance as an architecture requirement." },
    r: { pt: "Arquitetura sem dependência de API externa, com cada resposta ligada às fontes recuperadas (estudo de caso, não sistema em produção).", en: "Architecture with no external API dependency, every answer tied to the retrieved sources (case study, not a production system)." } }
];
