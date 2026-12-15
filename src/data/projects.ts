interface CaseStudy {
  problem: string;
  contribution: string;
  solution: string;
  result: string;
}

export type ProjectCategory = 'all' | 'web' | 'iot' | 'devops' | 'data';

export interface Project {
  id: string;
  title: string;
  summary: string;
  category?: 'web' | 'iot' | 'devops' | 'data';
  image?: string;
  tags: string[];
  features: string[];
  caseStudy?: CaseStudy;
  githubUrl?: string;
  youtubeUrl?: string;
  demoLinks?: { label: string; url: string }[];
}

// Shared URLs
const URLS = {
  guitaGpt: {
    github: 'https://github.com/nicolassnider/guita-gpt_public'
  },
  repoStandardizer: {
    github: 'https://github.com/nicolassnider/repo-standardizer-public'
  },
  pulseNotify: {
    github: 'https://github.com/nicolassnider/dotnet_react_notifications-public'
  },
  usalMlPm: {
    github: 'https://github.com/nicolassnider/proyecto_investigacion_usal-public'
  },
  debugAndDragons: {
    github: 'https://github.com/nicolassnider/debug-and-dragons_public'
  },
  hiringAudit: {
    github: 'https://github.com/nicolassnider/contratacion_public',
    demo: 'https://contrataciondev.netlify.app/'
  },
  obspred: {
    github: 'https://github.com/nicolassnider/obspred_public'
  },
  digigym: {
    github: 'https://github.com/nicolassnider/digi-gym_public'
  },
  biConsulting: {
    github: 'https://github.com/nicolassnider/bi-consulting-ecommerce-analysis',
    lookerStudio: 'https://datastudio.google.com/reporting/f018ad32-ad7a-4298-bd32-47886943561f/page/5bIDG',
    drive: 'https://drive.google.com/drive/folders/14-8eHduYkfBSQloTnHgG2jChtONxZ7hz'
  },
  cornerClick: {
    github: 'https://github.com/nicolassnider/corner-click_public',
    youtube: 'https://www.youtube.com/watch?v=PEGx46k4s44'
  },
  gupcheck: {
    github: 'https://github.com/nicolassnider/gup-check_public'
  },
  fenixWeb: {
    github: 'https://github.com/nicolassnider/fenix_web_public'
  },
  homeMediaHub: {
    github: 'https://github.com/nicolassnider/home_media_automation_public'
  },
  cancunJournal: {
    github: 'https://github.com/nicolassnider/viaje_cancun',
    demo: 'https://cancuneyn26.netlify.app'
  }
} as const;

export const projects: Record<'en' | 'es', Project[]> = {
  en: [
    {
      id: 'guita-gpt',
      title: 'GuitaGPT — Privacy-First Personal & Household AI Finance',
      summary: 'Privacy-first local-AI financial platform for organizing multi-currency personal, household, and property expenses (MXN, ARS, USD) with deterministic .NET 10 analytics, immutable receipt evidence, MongoDB Vector Search, and local Ollama Q&A.',
      category: 'web',
      image: '/images/guita_gpt_cover.png',
      tags: ['.NET 10', 'Astro', 'React 19', 'MongoDB', 'Ollama', 'Clean Architecture', 'TypeScript', 'Docker'],
      features: [
        'Strict workspace isolation (Personal, Household, Property) with configurable time zones and per-space RBAC',
        '100% deterministic multi-currency analytics (MXN, ARS, USD) computed in .NET 10 with decoupled USD FX parity',
        'Local Ollama natural-language Q&A via space-scoped MongoDB Vector Search with source citations and private history',
        'Human-in-the-loop CSV/PDF ingestion storing immutable original receipts with SHA-256 hashes and soft-delete audit trails'
      ],
      caseStudy: {
        problem: 'Managing personal, shared household, and cross-border property finances across multiple currencies exposes major limitations in traditional budgeting tools, while cloud AI tools pose severe privacy risks and unreliable financial math.',
        contribution: 'Defined the domain business rules, multi-space security and isolation model, Clean Architecture .NET 10 backend foundation, Astro 7 + React 19 interface, and iterative v1.0 delivery roadmap.',
        solution: 'Separated 100% deterministic backend accounting and multi-currency USD parity from read-only local Ollama inference, pairing space-scoped MongoDB Vector Search with immutable SHA-256 receipt storage and human-confirmed CSV/PDF ingestion.',
        result: 'Established a privacy-by-design financial architecture with zero cloud AI data leakage, explicit dependency degradation, and decoupled testability across .NET 10 and Astro/React.'
      },
      githubUrl: URLS.guitaGpt.github
    },
    {
      id: 'repo-standardizer',
      title: 'Repo Standardizer — Multi-Repo Audit & AI Platform',
      summary: 'Privacy-first local CLI and read-only web dashboard for auditing and standardizing multi-stack repositories using deterministic rules, local Ollama AI reviews, MongoDB history, and safe human-in-the-loop remediation.',
      category: 'devops',
      image: '/images/repo_standardizer_cover.png',
      tags: ['Python', 'FastAPI', 'Ollama', 'MongoDB', 'Docker', 'CLI', 'DevOps'],
      features: [
        'Hybrid auditing separating deterministic linter/config findings from private local Ollama LLM recommendations',
        'Human-in-the-loop safe remediation with versioned plans, dry-run previews, diff approvals, and isolated Git branches',
        'Read-only FastAPI web dashboard backed by containerized MongoDB 7 for filtering historical audit runs by stack and status',
        'Security-by-default local architecture strictly bound to localhost with read-only repository mounts'
      ],
      caseStudy: {
        problem: 'Maintaining consistent linters, configurations, and documentation across dozens of multi-stack repositories leads to configuration drift, while sending private codebases to cloud AI tools creates confidentiality risks.',
        contribution: 'Architected the modular Python CLI, unified audit schema, containerized MongoDB persistence layer, read-only FastAPI web dashboard, and guided safe-repair workflow with verification gates.',
        solution: 'Combined repeatable deterministic rules with local Ollama semantic reviews, persisting full run histories in MongoDB 7 and gating all file modifications behind dry-run plans, human confirmation, and isolated branches.',
        result: 'Delivered 100% private multi-repo observability and automated hygiene enforcement across diverse stacks with zero cloud data leakage and auditable historical tracking.'
      },
      githubUrl: URLS.repoStandardizer.github
    },
    {
      id: 'pulse-notify',
      title: 'PulseNotify — Real-Time Social Notifications',
      summary: 'Interactive full-stack social notifications platform demonstrating instant WebSocket event delivery, multi-tab synchronization, and atomic concurrency control with .NET SignalR, Astro, React 19, and MongoDB.',
      category: 'web',
      image: '/images/pulsenotify_cover.png',
      tags: ['.NET', 'SignalR', 'MongoDB', 'Astro', 'React 19', 'TypeScript', 'Tailwind CSS', 'Docker'],
      features: [
        'Instant real-time alerts and live badge counters for likes, comments, @mentions, and follows',
        'Per-user SignalR channels with seamless persona switching and cross-tab inbox synchronization',
        'Atomic MongoDB toggles preventing duplicate notifications and race conditions under concurrent clicks',
        'Idempotent frontend state reducer with optimistic UI updates and automatic rollback on failure'
      ],
      caseStudy: {
        problem: 'Modern social and collaborative web apps require sub-second notification delivery without page reloads, duplicate alerts from concurrent clicks, or desynchronized unread counters across open browser tabs.',
        contribution: 'Architected the end-to-end event-driven platform: .NET Minimal API and SignalR hub, atomic MongoDB document toggles, xUnit contract tests, and the Astro + React 19 reactive UI.',
        solution: 'Combined per-user SignalR groups and global feed broadcasts with conditional atomic MongoDB updates and a centralized, idempotent frontend state reducer supporting optimistic rollbacks.',
        result: 'Delivered instantaneous multi-tab real-time notifications with zero duplicate alerts under concurrency, full cross-tab read/delete sync, and automated backend and frontend test coverage.'
      },
      githubUrl: URLS.pulseNotify.github
    },
    {
      id: 'usal-ml-pm',
      title: 'ML Project Management Assistant (USAL Thesis v2.0)',
      summary: 'Explainable Machine Learning decision-support system for software SMEs that recommends the Top-3 best-fit team members for a task using calibrated probabilities and SHAP transparency.',
      category: 'data',
      image: '/images/usal_ml_cover.png',
      tags: ['Python', 'LightGBM', 'SHAP', 'scikit-learn', 'XGBoost', 'Streamlit', 'Machine Learning'],
      features: [
        'Top-3 team member recommendations achieving 99.41% Top-3 accuracy and 84.12% CV accuracy with LightGBM',
        'Local and global SHAP explainability so project managers can audit why each candidate is suggested',
        'Leakage-free cross-validation and chronological temporal split across 680 historical effort records',
        'Interactive Streamlit web app modernized from an original 2020 R engineering thesis into Python v2.0'
      ],
      caseStudy: {
        problem: 'Software SMEs frequently assign tasks manually based on intuition, creating workload bottlenecks and skill mismatches, while managers distrust opaque black-box AI recommendations.',
        contribution: 'Modernized my original USAL Computer Engineering thesis from R (v1.0) into a modular Python v2.0 ML platform, benchmarking 6 algorithms under leakage-free validation and building the SHAP-powered Streamlit UI.',
        solution: 'Engineered a reproducible scikit-learn and LightGBM pipeline delivering calibrated Top-3 candidate rankings with visual SHAP feature attributions and chronological cold-start evaluation.',
        result: 'Improved cross-validation accuracy from 79.56% (2020 R baseline) to 84.12% with 99.41% Top-3 accuracy, while empirically proving the need for periodic retraining and human-in-the-loop oversight.'
      },
      githubUrl: URLS.usalMlPm.github
    },
    {
      id: 'digigym',
      title: 'DigiGYM - The Smart Gym',
      summary: 'Low-cost digitalization of free weights using Computer Vision and IoT to democratize smart fitness in neighborhood gyms.',
      category: 'iot',
      image: '/images/digigym_cover.png',
      tags: ['React', 'Vite', 'Firebase', 'Python', 'OpenCV', 'IoT'],
      features: [
        'Edge Computing with computer vision for real-time tracking',
        'Advanced VBT (Velocity Based Training) metrics',
        'Offline persistence and agile Auth with Firebase',
        'Real-time global leaderboards'
      ],
      caseStudy: {
        problem: 'Small and neighborhood gyms cannot afford expensive sensor-equipped machines or commercial Velocity Based Training (VBT) hardware ($2,000+ per station).',
        contribution: 'Architected the edge computer-vision tracking algorithm in Python/OpenCV and designed the real-time cloud sync interface using React and Firebase.',
        solution: 'Implemented low-cost optical camera tracking directly processing barbell velocity at the edge, integrated with offline-first client storage and Firebase cloud synchronization.',
        result: 'Delivered sub-50ms velocity tracking feedback on standard webcams, democratizing advanced strength training metrics at under 10% of commercial hardware cost.'
      },
      githubUrl: URLS.digigym.github
    },
    {
      id: 'obspred',
      title: 'Predictive Labor & Education Observatory',
      summary: 'Predictive intelligence web platform analyzing socioeconomic, labor, and education trends to guide public policies and vocational training across Argentina, Uruguay, and Chile.',
      category: 'data',
      image: '/images/obspred_cover.png',
      tags: ['FastAPI', 'Python', 'Clean Architecture', 'PostgreSQL', 'Docker', 'Data Pipelines'],
      features: [
        'Multidimensional Employability Index (0–100) across strategic productive sectors',
        'Skills Gap Analysis engine contrasting market demand with educational supply',
        'Automated ingestion pipelines for official APIs (World Bank, ILOSTAT, CEPALSTAT, SIMEL)',
        'Strict data lineage and zero-imputation policy ensuring maximum methodological transparency'
      ],
      caseStudy: {
        problem: 'Evidence-based decision-making in employment policies and educational planning is severely hindered by fragmented public statistical records and siloed reporting across the region.',
        contribution: 'Engineered the decoupled backend API in Python/FastAPI using Clean Architecture and SOLID principles, built automated ingestion connectors for international/national data APIs, and designed the relational PostgreSQL schema.',
        solution: 'Architected a scalable, modular RESTful platform integrating live statistical feeds, semantic standardization of occupational taxonomies (ISCO/CIUO), and an auditable employability score computation engine.',
        result: 'Centralized key indicators across 5 strategic sectors and 20 prioritized occupations into actionable, auditable dashboards for public policymakers and educational planners.'
      },
      githubUrl: URLS.obspred.github
    },
    {
      id: 'corner-click',
      title: 'Corner Click - ITF Tournament App',
      summary: 'A comprehensive web application designed for managing ITF Taekwondo tournaments with live, low-latency scoring.',
      category: 'web',
      image: '/images/corner_click_cover.png',
      tags: ['React', 'Firebase', 'Tailwind CSS', 'Real-time', 'Vite'],
      features: [
        'Bracket management with seeding and byes',
        'Live, low-latency scoring interface for Corner Referees',
        'Role-based access control and frictionless Judge login via PIN',
        'Strict adherence to official ITF Sparring Rules (V2026-1)'
      ],
      caseStudy: {
        problem: 'Taekwondo tournaments traditionally rely on manual paper scorecards or fragile legacy hardware, causing human counting errors, delays, and lack of spectator visibility.',
        contribution: 'Engineered the end-to-end tournament platform: bracket management engine, referee PIN authentication, and low-latency round timer scoring.',
        solution: 'Built an event-driven real-time scoring system on Firebase and React with separate mobile-optimized views for corner judges and a central spectator/admin board adhering strictly to official ITF Sparring Rules (V2026-1).',
        result: 'Sub-second score propagation across four corner judges simultaneously, eliminating tallying disputes and reducing match changeover times.'
      },
      githubUrl: URLS.cornerClick.github,
      youtubeUrl: URLS.cornerClick.youtube,
      demoLinks: [
        { label: 'Admin Web', url: 'https://cc-web-admin.netlify.app/' },
        { label: 'Judges App', url: 'https://cc-web-judges.netlify.app/' }
      ]
    },
    {
      id: 'bi-consulting-ecommerce',
      title: 'E-Commerce Performance & BI Consulting',
      summary: 'Comprehensive Business Intelligence consulting project diagnosing revenue concentration, demand seasonality, and cross-selling growth strategies for a regional e-commerce firm.',
      category: 'data',
      image: '/images/bi_consulting_cover.png',
      tags: ['Looker Studio', 'Google Sheets', 'Business Intelligence', 'Data Modeling', 'Storytelling'],
      features: [
        'Interactive executive dashboard in Google Looker Studio with real-time KPI tracking',
        'Data auditing, relational schemas, and BUSCARX cross-referencing in Google Sheets',
        'Commercial diagnosis: 55%+ revenue concentration in Electronics and quincenal seasonality',
        'SMART actionable recommendations: cross-selling bundles and mid-month flash campaigns'
      ],
      caseStudy: {
        problem: 'A fast-growing regional e-commerce store suffered from analytical opacity, blind to high revenue concentration risk and severe revenue dips during the second half of the month.',
        contribution: 'Performed end-to-end data auditing, normalized transactional databases, engineered relational models in Google Sheets, built the interactive Looker Studio dashboard, and crafted executive storytelling slides with actionable SMART recommendations.',
        solution: 'Developed a robust data pipeline transforming raw transactions and customer catalogs into consolidated models, designed dimensional drill-down charts and master KPIs, and outlined cross-selling bundle strategies.',
        result: 'Identified critical dependence on high-ticket electronics (over 55% of revenue) and designed a strategic bundle roadmap targeting an average ticket increase from $14,150 to $18,000 ARS.'
      },
      githubUrl: URLS.biConsulting.github,
      demoLinks: [
        { label: 'Looker Studio Dashboard', url: URLS.biConsulting.lookerStudio },
        { label: 'Deliverables & Slides (Drive)', url: URLS.biConsulting.drive }
      ]
    },
    {
      id: 'hiring-compliance-audit',
      title: 'Forensic Hiring Analytics & Compliance Audit',
      summary: 'Data analytics case study and forensic audit on an international enterprise hiring process, modeling purchasing power depreciation via Banxico API and mapping corporate compliance risks.',
      category: 'data',
      image: '/images/hiring_audit_cover.png',
      tags: ['Data Analytics', 'Banxico API', 'Financial Modeling', 'Process Mining', 'Compliance Audit', 'TypeScript'],
      features: [
        'Live integration with Banco de México (Banxico SIE API) for official inflation (INPC) time-series',
        'Quantitative econometric compensation deflator and real-time salary adjustment calculator',
        'Forensic process mining structuring +220 days and 90+ verified communications into an auditable event log',
        'Corporate risk matrix systematically classifying 8 governance red flags and compliance failures'
      ],
      caseStudy: {
        problem: 'Cross-border enterprise hiring workflows often suffer from operational silos, regulatory opacity, and procedural delays, causing salary depreciation and legal compliance exposure.',
        contribution: 'Architected the forensic audit model, integrated live macroeconomic APIs, engineered the econometric compensation deflator, and developed the interactive analytical platform.',
        solution: 'Built an interactive data platform featuring native SVG Spline Bézier inflation curves, dynamic salary purchasing power simulators, and multi-entity organizational bottleneck mapping.',
        result: 'Transformed 90+ unstructured communications into an auditable business intelligence dashboard, quantifying cumulative opportunity loss and demonstrating proactive compliance risk mitigation.'
      },
      githubUrl: URLS.hiringAudit.github,
      demoLinks: [
        { label: 'Interactive Case Study', url: URLS.hiringAudit.demo }
      ]
    },
    {
      id: 'debug-and-dragons',
      title: 'Debug And Dragons (Debug & Dragons)',
      summary: 'Real-time multi-agent tabletop role-playing game (TTRPG) observability platform featuring dual-stream telemetry, deterministic rules execution, atomic JSON diff state mutations, and human-in-the-loop interventions.',
      category: 'web',
      image: '/images/debug_dragons_cover.png',
      tags: ['FastAPI', 'Python', 'LangGraph', 'React 19', 'TypeScript', 'Pydantic v2', 'Tailwind CSS', 'Multi-Agent'],
      features: [
        'Dual-stream architecture decoupling public player narrative from deep technical telemetry',
        'Zero-hallucination deterministic mechanics delegating dice rolls and math to typed tool sandboxes',
        'Path-addressed atomic JSON diffs for world state mutations enabling time-travel debugging',
        'Strict context isolation preventing private agent character sheets and secrets from leaking into public scenes',
        'Human-in-the-loop (HITL) checkpoints via cyclic LangGraph turn orchestrator'
      ],
      caseStudy: {
        problem: 'Multi-agent LLM systems often suffer from arithmetic hallucinations during rule adjudication, catastrophic context leakage between autonomous agents, and opaque reasoning without reproducible state.',
        contribution: 'Architected the domain event schema in Pydantic v2, engineered the isolated ContextAssembler boundaries, and designed the immutable dual-stream telemetry and state diff protocols.',
        solution: 'Developed an asynchronous FastAPI backend paired with LangGraph cyclic turn state graphs, strict deterministic rules sandboxing (d20 library), and a React 19 / Zustand live console for real-time telemetry streaming.',
        result: 'Achieved 100% deterministic rule evaluations, zero narrative context leakage across isolated agent sheets, and sub-second live telemetry streaming for interactive TTRPG sessions.'
      },
      githubUrl: URLS.debugAndDragons.github
    },
    {
      id: 'gupcheck',
      title: 'GupCheck - Digital Pre-evaluations',
      summary: 'A web application designed for ITF Taekwondo schools that digitalizes and centralizes pre-evaluations for Gup (colored belt) students. Replaces paper notes with a unified dashboard.',
      category: 'web',
      image: '/images/gupcheck_cover.png',
      tags: ['Astro', 'React', 'Firebase', 'Auth', 'Firestore'],
      features: [
        'Mobile-first feedback system for Black Belt evaluators in the Dojang',
        'Unified Dashboard for the Sabum-Nim with consolidated evaluations',
        'Role-based access using Firebase Auth Custom Claims',
        'Comprehensive Audit Logs for system actions'
      ],
      caseStudy: {
        problem: 'Martial arts academies accumulated hundreds of handwritten evaluation sheets for belt testing, creating administrative bottlenecks and loss of historical student progress data.',
        contribution: 'Designed the responsive grading workflow, Firebase Custom Claims security rules for role-based permissions, and the Sabum-Nim management dashboard.',
        solution: 'Created a mobile-first Progressive Web App allowing black belt evaluators to grade criteria live on the tatami, feeding instant aggregates and audit trails into the head instructor portal.',
        result: '100% paperless belt grading workflow, reducing post-exam admin workload from hours to minutes with immediate feedback for students.'
      },
      githubUrl: URLS.gupcheck.github,
      demoLinks: [
        { label: 'Live Demo', url: 'https://gup-check.netlify.app/' }
      ]
    },
    {
      id: 'fenix-web',
      title: 'Fenix Web',
      summary: 'Official institutional website for Fenix ITF Taekwondo School based in Argentina, providing information about classes, locations, and events.',
      category: 'web',
      image: '/images/logo-fenix-web.png',
      tags: ['React', 'Web', 'Tailwind CSS'],
      features: [
        'Institutional presentation and school information',
        'Modern, responsive UI/UX tailored for students and parents',
        'Integration with social networks and contact forms'
      ],
      caseStudy: {
        problem: 'The school lacked a centralized, high-performance web portal to communicate class schedules across multiple dojang locations and convert prospective student inquiries.',
        contribution: 'Led UI/UX design, modern responsive frontend implementation, and social network integration.',
        solution: 'Developed a lightweight, high-performance React site optimized for mobile visitors with structured location maps, schedule filters, and direct WhatsApp contact channels.',
        result: 'Significant increase in monthly student inquiries and streamlined access to institutional event announcements.'
      },
      githubUrl: URLS.fenixWeb.github,
      demoLinks: [
        { label: 'Live Demo', url: 'https://fenixtkdweb.netlify.app/' }
      ]
    },
    {
      id: 'home-media-hub',
      title: 'Home Media & Automation Center',
      summary: 'A cost-effective, secure, and professional smart home hub built on legacy hardware utilizing a containerized architecture with Docker.',
      category: 'devops',
      image: '/images/automate_cover.png',
      tags: ['Docker', 'Home Assistant', 'Node-RED', 'Nginx', 'Prometheus', 'Grafana'],
      features: [
        'Hardware Upcycling for legacy systems',
        'Fully isolated services using Docker Compose',
        'Secure reverse proxy with Nginx and Tailscale',
        'Real-time metrics with Prometheus & Grafana'
      ],
      caseStudy: {
        problem: 'Commercial smart home hubs introduce vendor lock-in, recurring subscriptions, and privacy vulnerabilities, while older computing hardware often ends up discarded.',
        contribution: 'Designed containerized service topology, network proxy hardening, and automated telemetry dashboards.',
        solution: 'Upcycled legacy hardware into a private home automation server running Docker Compose, Home Assistant, Node-RED, Tailscale encrypted mesh VPN, and Prometheus/Grafana monitoring.',
        result: 'Achieved 99.9% uptime local home automation with zero external cloud subscriptions and full telemetry observability.'
      },
      githubUrl: URLS.homeMediaHub.github
    },
    {
      id: 'cancun-journal',
      title: 'Cancún 2026 | Bitácora de Viaje de Nico & Erika',
      summary: 'An interactive digital scrapbook and travel journal documenting a 4-day Riviera Maya trip using Astro Islands, Polaroid tilt aesthetics, culinary duels, and EXIF photo matching.',
      category: 'web',
      image: '/images/cancun_cover.png',
      tags: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify'],
      features: [
        'Interactive Digital Scrapbook with Polaroid tilt aesthetics, tape effects, and handwritten typography',
        'Gamified culinary showdown (Nico vs. Erika) with live confetti animations and localStorage voting',
        'Anecdotes & bloopers carousel featuring interactive reaction counters',
        'Custom vintage digital postcard creator with WhatsApp direct sharing and EXIF Lightroom photo matching'
      ],
      caseStudy: {
        problem: 'Personal travel memories often get lost in fragmented chat albums and static social posts, lacking chronological storytelling, culinary highlights, and personal anecdotes.',
        contribution: 'Designed and engineered an engaging, interactive travel journal utilizing Astro 5 Islands architecture, React 19 interactive widgets, and an automated EXIF metadata pipeline.',
        solution: 'Architected a zero-runtime-overhead static website featuring dynamic client islands for food showdown voting, scrapbook photo tilts, blooper reactions, and Netlify continuous branch previews.',
        result: 'Created a fast, emotionally engaging digital scrapbook balancing portfolio-level frontend engineering standards with a warm, memorable experience for family and friends.'
      },
      githubUrl: URLS.cancunJournal.github,
      demoLinks: [
        { label: 'Live Demo', url: URLS.cancunJournal.demo }
      ]
    }
  ],
  es: [
    {
      id: 'guita-gpt',
      title: 'GuitaGPT — Finanzas Personales y del Hogar con IA Local',
      summary: 'Plataforma financiera orientada a la privacidad para organizar gastos multimoneda personales, del hogar y de propiedades (MXN, ARS, USD) con analítica determinística en .NET 10, evidencias inmutables, MongoDB Vector Search y consultas con Ollama local.',
      category: 'web',
      image: '/images/guita_gpt_cover.png',
      tags: ['.NET 10', 'Astro', 'React 19', 'MongoDB', 'Ollama', 'Clean Architecture', 'TypeScript', 'Docker'],
      features: [
        'Aislamiento estricto por espacios (Personal, Hogar, Propiedad) con zonas horarias configurables y permisos RBAC',
        'Analítica multimoneda 100% determinística (MXN, ARS, USD) calculada en .NET 10 con paridad USD desacoplada',
        'Consultas en lenguaje natural con Ollama local y MongoDB Vector Search filtrado por espacio, citas e historial privado',
        'Ingesta asistida de CSV y PDF con confirmación humana, resguardo inmutable SHA-256 y borrado lógico auditable'
      ],
      caseStudy: {
        problem: 'Administrar finanzas personales, compartidas del hogar y propiedades en distintos países y monedas supera a las planillas tradicionales, mientras que las herramientas de IA en la nube exponen datos sensibles y fallan en cálculos exactos.',
        contribution: 'Definí las reglas de negocio de dominio, el modelo de aislamiento y permisos multiespacio, la base backend Clean Architecture en .NET 10, la interfaz en Astro 7 + React 19 y el plan iterativo hacia la v1.0.',
        solution: 'Separé los cálculos contables determinísticos y la paridad USD en el backend de la inferencia local de solo lectura con Ollama, combinando búsqueda vectorial acotada por espacio, archivos inmutables con SHA-256 y revisión humana en CSV/PDF.',
        result: 'Consolidó una arquitectura financiera privada por diseño, con cero fuga de datos a la nube, degradación explícita por subsistema y pruebas automatizadas desacopladas en .NET 10 y Astro/React.'
      },
      githubUrl: URLS.guitaGpt.github
    },
    {
      id: 'repo-standardizer',
      title: 'Repo Standardizer — Auditoría Multi-Repo e IA Local',
      summary: 'Plataforma local orientada a la privacidad con CLI y dashboard web de solo lectura para auditar y estandarizar repositorios multi-stack mediante reglas determinísticas, IA local con Ollama, historial en MongoDB y reparación segura supervisada.',
      category: 'devops',
      image: '/images/repo_standardizer_cover.png',
      tags: ['Python', 'FastAPI', 'Ollama', 'MongoDB', 'Docker', 'CLI', 'DevOps'],
      features: [
        'Auditoría híbrida que separa hallazgos determinísticos de recomendaciones semánticas generadas localmente con Ollama',
        'Flujo de reparación segura con planes versionados, previsualización dry-run, aprobación humana y ramas Git aisladas',
        'Dashboard web de solo lectura en FastAPI sobre MongoDB 7 en Docker para consultar y filtrar el historial por stack y estado',
        'Arquitectura local segura por defecto restringida a localhost y con montajes de repositorios en modo solo lectura'
      ],
      caseStudy: {
        problem: 'Mantener linters, configuraciones y documentación homogéneas en decenas de repositorios multi-stack genera deriva técnica, mientras que enviar código privado a servicios de IA en la nube expone datos confidenciales.',
        contribution: 'Diseñé e implementé la arquitectura modular en Python, el modelo unificado de auditorías, la persistencia en MongoDB contenerizado, el dashboard web de solo lectura en FastAPI y el flujo guiado de reparación segura.',
        solution: 'Combiné verificaciones determinísticas reproducibles con análisis semántico local en Ollama, persistiendo el historial completo en MongoDB 7 y resguardando cada cambio con dry-run, confirmación humana y ramas dedicadas.',
        result: 'Observabilidad 100% privada sobre múltiples repositorios y estandarización automatizada con cero fuga de datos a la nube y trazabilidad histórica auditable.'
      },
      githubUrl: URLS.repoStandardizer.github
    },
    {
      id: 'pulse-notify',
      title: 'PulseNotify — Notificaciones Sociales en Tiempo Real',
      summary: 'Plataforma fullstack interactiva de notificaciones en tiempo real que demuestra entrega instantánea por WebSockets, sincronización multipestaña y control atómico de concurrencia con .NET SignalR, Astro, React 19 y MongoDB.',
      category: 'web',
      image: '/images/pulsenotify_cover.png',
      tags: ['.NET', 'SignalR', 'MongoDB', 'Astro', 'React 19', 'TypeScript', 'Tailwind CSS', 'Docker'],
      features: [
        'Alertas en vivo y contador dinámico para likes, comentarios, menciones @handle y seguidores',
        'Canales SignalR por usuario con cambio fluido de perfil y sincronización de bandeja entre pestañas',
        'Operaciones atómicas en MongoDB que evitan notificaciones duplicadas y condiciones de carrera',
        'Estado idempotente en frontend con actualizaciones optimistas y rollback automático ante errores'
      ],
      caseStudy: {
        problem: 'Las aplicaciones sociales y colaborativas modernas exigen entrega instantánea de notificaciones sin recargar la página, sin alertas duplicadas por clics concurrentes y sin contadores desincronizados entre pestañas.',
        contribution: 'Diseñé y construí la plataforma completa orientada a eventos: Minimal API en .NET con hub SignalR, operaciones atómicas en MongoDB, pruebas con xUnit e interfaz reactiva en Astro y React 19.',
        solution: 'Combiné grupos SignalR por usuario y broadcasts globales con actualizaciones condicionales atómicas en MongoDB y un reducer centralizado e idempotente en el frontend con soporte de rollback.',
        result: 'Entrega instantánea de notificaciones en tiempo real entre múltiples pestañas, cero alertas duplicadas bajo concurrencia, sincronización completa de estado leído/eliminado y pruebas automatizadas.'
      },
      githubUrl: URLS.pulseNotify.github
    },
    {
      id: 'usal-ml-pm',
      title: 'Asistente ML para Dirección de Proyectos (Tesis USAL v2.0)',
      summary: 'Sistema de soporte a la decisión basado en Machine Learning explicable para PyMEs de software que recomienda los Top-3 integrantes ideales para cada tarea con probabilidades calibradas y transparencia SHAP.',
      category: 'data',
      image: '/images/usal_ml_cover.png',
      tags: ['Python', 'LightGBM', 'SHAP', 'scikit-learn', 'XGBoost', 'Streamlit', 'Machine Learning'],
      features: [
        'Recomendaciones Top-3 con 99,41% de precisión Top-3 y 84,12% de exactitud en validación cruzada con LightGBM',
        'Explicabilidad SHAP local y global para que el Director de Proyectos audite el porqué de cada sugerencia',
        'Evaluación rigurosa sin data leakage y validación temporal sobre 680 registros históricos de esfuerzo',
        'Aplicación web interactiva en Streamlit modernizada desde la tesis original en R (2020) a Python v2.0'
      ],
      caseStudy: {
        problem: 'Las PyMEs de software suelen asignar tareas de forma intuitiva, generando cuellos de botella y desajustes de perfil, mientras que los líderes desconfían de modelos de IA tipo caja negra.',
        contribution: 'Modernicé mi tesis de Ingeniería en Informática (USAL) de R (v1.0) a una plataforma modular en Python v2.0, comparando 6 algoritmos sin data leakage y creando la interfaz interactiva en Streamlit con SHAP.',
        solution: 'Desarrollé un pipeline reproducible con scikit-learn y LightGBM que entrega rankings Top-3 calibrados, explicabilidad visual SHAP y evaluación cronológica para medir escenarios reales de cold-start.',
        result: 'Incremento de la exactitud de 79,56% (baseline R 2020) a 84,12% con 99,41% en Top-3, demostrando empíricamente la importancia del reentrenamiento periódico y la supervisión humana.'
      },
      githubUrl: URLS.usalMlPm.github
    },
    {
      id: 'digigym',
      title: 'DigiGYM - El Gimnasio Inteligente',
      summary: 'Digitalización de bajo costo del peso libre mediante Visión Artificial e IoT para democratizar el fitness inteligente en gimnasios de barrio.',
      category: 'iot',
      image: '/images/digigym_cover.png',
      tags: ['React', 'Vite', 'Firebase', 'Python', 'OpenCV', 'IoT'],
      features: [
        'Edge Computing con visión por computadora para trackeo en tiempo real',
        'Métricas VBT (Velocity Based Training) avanzadas',
        'Persistencia Offline y Auth ágil con Firebase',
        'Leaderboards globales en tiempo real'
      ],
      caseStudy: {
        problem: 'Los gimnasios de barrio no pueden costear máquinas con sensores integrados ni hardware comercial de Entrenamiento Basado en Velocidad (VBT) (+$2,000 USD por estación).',
        contribution: 'Diseñé la arquitectura del algoritmo de seguimiento por visión artificial en Python/OpenCV y desarrollé la interfaz de sincronización en tiempo real con React y Firebase.',
        solution: 'Implementé procesamiento de visión artificial en el edge calculando la velocidad de la barra en tiempo real, combinado con persistencia offline y sincronización en la nube.',
        result: 'Logró feedback de velocidad en menos de 50ms usando cámaras estándar, democratizando métricas de fuerza avanzada a menos del 10% del costo comercial.'
      },
      githubUrl: URLS.digigym.github
    },
    {
      id: 'obspred',
      title: 'Observatorio Predictivo Laboral y Educativo',
      summary: 'Plataforma web de inteligencia prospectiva desarrollada con el Gobierno de la Ciudad de Buenos Aires (innova.lab) para anticipar tendencias de empleo, brechas de habilidades y orientar políticas públicas en Argentina, Uruguay y Chile.',
      category: 'data',
      image: '/images/obspred_cover.png',
      tags: ['FastAPI', 'Python', 'Clean Architecture', 'PostgreSQL', 'Docker', 'Data Pipelines'],
      features: [
        'Índice de Empleabilidad multidimensional (0–100) en sectores productivos estratégicos',
        'Motor de detección temprana de brechas de habilidades (demanda laboral vs. oferta formativa)',
        'Pipelines automatizados de ingesta para APIs oficiales (Banco Mundial, OIT/ILOSTAT, CEPALSTAT, SIMEL)',
        'Trazabilidad metodológica estricta y principio de honestidad del dato sin imputaciones arbitrarias'
      ],
      caseStudy: {
        problem: 'La toma de decisiones en formación y empleo se ve obstaculizada por la fragmentación de datos oficiales y la falta de taxonomías homogéneas entre organismos regionales.',
        contribution: 'Diseñé e implementé la arquitectura backend con FastAPI y Python bajo Clean Architecture y principios SOLID, construí los conectores de ingesta a APIs oficiales y modelé la base de datos relacional en PostgreSQL.',
        solution: 'Desarrollé una API modular y escalable con controladores delgados, persistencia asíncrona, validación estricta de contratos con Pydantic y armonización semántica de clasificaciones internacionales (CIUO/ISCO).',
        result: 'Consolidación de métricas de 5 sectores estratégicos y 20 ocupaciones clave en tableros accionables con linaje verificable, facilitando la toma de decisiones basada en evidencia empírica.'
      },
      githubUrl: URLS.obspred.github
    },
    {
      id: 'corner-click',
      title: 'Corner Click - App de Torneos ITF',
      summary: 'Una aplicación web integral diseñada para gestionar torneos de Taekwondo ITF con puntuación en vivo y de baja latencia.',
      category: 'web',
      image: '/images/corner_click_cover.png',
      tags: ['React', 'Firebase', 'Tailwind CSS', 'Real-time', 'Vite'],
      features: [
        'Gestión de llaves (brackets) con siembra (seeding) y byes',
        'Interfaz de puntuación en vivo y de baja latencia para Jueces de Esquina',
        'Control de acceso basado en roles e inicio de sesión sin fricción vía PIN',
        'Adherencia estricta a las Reglas Oficiales de Combate ITF (V2026-1)'
      ],
      caseStudy: {
        problem: 'Los torneos de Taekwondo tradicionalmente dependen de planillas en papel o hardware anticuado y frágil, provocando errores humanos, demoras y falta de visibilidad para el público.',
        contribution: 'Diseñé y construí la plataforma integral de torneo: motor de llaves (brackets), autenticación ágil por PIN para árbitros y sistema de puntuación con cronómetro en tiempo real.',
        solution: 'Desarrollé un sistema reactivo en Firebase y React con interfaces móviles optimizadas para jueces de esquina y un panel central para espectadores/mesa de control conforme al reglamento oficial ITF (V2026-1).',
        result: 'Propagación de puntos en menos de un segundo entre cuatro jueces simultáneos, eliminando disputas en el conteo y agilizando las transiciones entre combates.'
      },
      githubUrl: URLS.cornerClick.github,
      youtubeUrl: URLS.cornerClick.youtube,
      demoLinks: [
        { label: 'Web de Administración', url: 'https://cc-web-admin.netlify.app/' },
        { label: 'App de Jueces', url: 'https://cc-web-judges.netlify.app/' }
      ]
    },
    {
      id: 'bi-consulting-ecommerce',
      title: 'Rendimiento E-Commerce & Consultoría BI',
      summary: 'Proyecto integral de Business Intelligence y Analítica Comercial para resolver la opacidad analítica de un e-commerce en expansión, diagnosticando concentración de ventas y estacionalidad.',
      category: 'data',
      image: '/images/bi_consulting_cover.png',
      tags: ['Looker Studio', 'Google Sheets', 'Business Intelligence', 'Modelado de Datos', 'Storytelling'],
      features: [
        'Dashboard interactivo ejecutivo en Google Looker Studio con seguimiento de KPIs clave',
        'Auditoría de datos, modelos relacionales y cruces con BUSCARX en Google Sheets',
        'Diagnóstico comercial: más del 55% de ingresos concentrados en Electrónica y estacionalidad quincenal',
        'Recomendaciones estratégicas SMART: bundles de venta cruzada y promociones de mitad de mes'
      ],
      caseStudy: {
        problem: 'Un e-commerce regional en expansión operaba con opacidad analítica, desconociendo el riesgo de concentración de su catálogo y caídas pronunciadas en la facturación durante la segunda quincena.',
        contribution: 'Realicé la auditoría y saneamiento de datos crudos, modelado relacional en Google Sheets, diseño del dashboard interactivo en Looker Studio y presentación ejecutiva en 7 actos con recomendaciones SMART.',
        solution: 'Diseñé un flujo analítico integral desde fuentes CSV crudas hasta un modelo consolidado y visualización dimensional en Looker Studio con indicadores clave (Facturación, Ticket Promedio y Pedidos).',
        result: 'Se detectó que Electrónica concentra más del 55% de los ingresos y el 70% de las ventas ocurre en los primeros 11 días; se propuso un plan de venta cruzada para elevar el ticket promedio a $18.000 ARS.'
      },
      githubUrl: URLS.biConsulting.github,
      demoLinks: [
        { label: 'Dashboard en Looker Studio', url: URLS.biConsulting.lookerStudio },
        { label: 'Entregables y Presentación (Drive)', url: URLS.biConsulting.drive }
      ]
    },
    {
      id: 'hiring-compliance-audit',
      title: 'Auditoría Analítica de Contratación & Compliance',
      summary: 'Estudio de caso forense y plataforma de analítica de datos sobre un proceso de contratación corporativa internacional, modelando pérdida de poder adquisitivo vía API Banxico y matriz de riesgos de compliance.',
      category: 'data',
      image: '/images/hiring_audit_cover.png',
      tags: ['Data Analytics', 'API Banxico', 'Modelado Financiero', 'Process Mining', 'Auditoría Compliance', 'TypeScript'],
      features: [
        'Integración en tiempo real con API SIE de Banxico para series oficiales de inflación (INPC)',
        'Modelado econométrico de deflactación salarial y cálculo dinámico de pérdida de poder adquisitivo',
        'Minería de procesos forense sobre +220 días de trazabilidad y 90+ comunicaciones formales',
        'Matriz de gobernanza corporativa clasificando 8 banderas rojas de riesgo y compliance legal'
      ],
      caseStudy: {
        problem: 'Los procesos de contratación corporativa transnacional suelen padecer silos departamentales y dilaciones operativas que generan contingencias de compliance y depreciación salarial.',
        contribution: 'Diseñé la arquitectura analítica forense, construí la integración a la API de Banxico, modelé las fórmulas econométricas de pérdida salarial y desarrollé la plataforma interactiva.',
        solution: 'Desarrollé una plataforma analítica en Astro y TypeScript con trazado matemático de curvas Bézier en SVG, simulador dinámico de reajuste salarial y mapeo organizacional de cuellos de botella entre filiales internacionales.',
        result: 'Consolidación de un expediente forense auditable y tablero de BI que cuantifica el costo de oportunidad, documenta 3 fechas de ingreso fallidas y previene sanciones legales por debida diligencia.'
      },
      githubUrl: URLS.hiringAudit.github,
      demoLinks: [
        { label: 'Caso de Estudio en Vivo', url: URLS.hiringAudit.demo }
      ]
    },
    {
      id: 'debug-and-dragons',
      title: 'Debug And Dragons (Debug & Dragons)',
      summary: 'Plataforma de observabilidad y orquestación multi-agente en tiempo real para juegos de rol de mesa (TTRPG), con desacoplamiento de doble flujo, mecánicas determinísticas, mutaciones por diffs JSON e intervención humana en el bucle.',
      category: 'web',
      image: '/images/debug_dragons_cover.png',
      tags: ['FastAPI', 'Python', 'LangGraph', 'React 19', 'TypeScript', 'Pydantic v2', 'Tailwind CSS', 'Multi-Agente'],
      features: [
        'Arquitectura de doble flujo que separa la narrativa pública de la telemetría técnica privada',
        'Mecánicas determinísticas sin alucinaciones delegando tiradas de dados y cálculos a sandboxes tipados',
        'Mutaciones atómicas de estado mediante diffs JSON direccionados por path para replay y auditoría',
        'Aislamiento estricto de contexto que previene fugas de hojas de personaje y secretos',
        'Intervención humana en el bucle (HITL) mediante puntos de control en grafo cíclico LangGraph'
      ],
      caseStudy: {
        problem: 'Los sistemas multi-agente basados en LLMs sufren de alucinaciones aritméticas en el cálculo de reglas, fugas cognitivas entre agentes autónomos y opacidad en la toma de decisiones sin trazabilidad de estado.',
        contribution: 'Diseñé el esquema de eventos de dominio con Pydantic v2, construí el motor de aislamiento y ensamblaje de contexto (ContextAssembler) y definí los protocolos de telemetría de doble flujo y mutaciones inmutables.',
        solution: 'Implementé un backend asíncrono en FastAPI acoplado a un grafo cíclico de turnos en LangGraph, un motor determinístico de reglas (d20) y una consola en React 19 con Zustand para visualización reactiva de streams.',
        result: 'Garantizó 100% de reproducibilidad en tiradas y reglas, cero fugas de contexto privado entre agentes y latencia sub-segundo en la propagación de eventos narrativos y telemetría.'
      },
      githubUrl: URLS.debugAndDragons.github
    },
    {
      id: 'gupcheck',
      title: 'GupCheck - Pre-evaluaciones Digitales',
      summary: 'Aplicación web diseñada para escuelas de Taekwondo ITF que digitaliza y centraliza las pre-evaluaciones para estudiantes Gup (cinturones de color). Reemplaza las notas en papel.',
      category: 'web',
      image: '/images/gupcheck_cover.png',
      tags: ['Astro', 'React', 'Firebase', 'Auth', 'Firestore'],
      features: [
        'Sistema de feedback mobile-first para evaluadores Cinturones Negros en el Dojang',
        'Dashboard unificado para el Sabum-Nim con evaluaciones consolidadas',
        'Control de acceso por roles usando Firebase Auth Custom Claims',
        'Registros de auditoría exhaustivos para acciones del sistema'
      ],
      caseStudy: {
        problem: 'Las academias de artes marciales acumulaban cientos de hojas manuscritas en cada examen de graduación, generando demoras administrativas y pérdida de historial del alumno.',
        contribution: 'Diseñé el flujo de evaluación mobile-first, las reglas de seguridad basadas en roles con Firebase Custom Claims y el panel de control para el Sabum-Nim.',
        solution: 'Creé una aplicación web progresiva y táctil que permite a los evaluadores calificar en vivo en el tatami, sincronizando métricas y registros de auditoría al instante.',
        result: 'Eliminación del 100% del papel en exámenes de graduación, reduciendo el procesamiento administrativo de horas a minutos y brindando feedback inmediato.'
      },
      githubUrl: URLS.gupcheck.github,
      demoLinks: [
        { label: 'Demo en Vivo', url: 'https://gup-check.netlify.app/' }
      ]
    },
    {
      id: 'fenix-web',
      title: 'Fenix Web',
      summary: 'Sitio web institucional oficial para la Escuela de Taekwondo ITF Fenix en Argentina, brindando información sobre clases, sedes y eventos.',
      category: 'web',
      image: '/images/logo-fenix-web.png',
      tags: ['React', 'Web', 'Tailwind CSS'],
      features: [
        'Presentación institucional e información de la escuela',
        'UI/UX moderno y responsivo pensado para alumnos y padres',
        'Integración con redes sociales y formularios de contacto'
      ],
      caseStudy: {
        problem: 'La escuela carecía de un portal web centralizado y de alto rendimiento para comunicar horarios en múltiples sedes y canalizar consultas de nuevos alumnos.',
        contribution: 'Lideré el diseño UI/UX, la implementación del frontend responsivo y la integración con canales sociales.',
        solution: 'Desarrollé un sitio React ultraligero optimizado para dispositivos móviles con mapas de sedes, horarios organizados y contacto directo por WhatsApp.',
        result: 'Aumento notable en consultas mensuales de aspirantes y acceso centralizado a comunicados institucionales y eventos.'
      },
      githubUrl: URLS.fenixWeb.github,
      demoLinks: [
        { label: 'Demo en Vivo', url: 'https://fenixtkdweb.netlify.app/' }
      ]
    },
    {
      id: 'home-media-hub',
      title: 'Home Media & Automation Center',
      summary: 'Un hub de hogar inteligente rentable, seguro y profesional construido sobre hardware heredado utilizando una arquitectura en contenedores con Docker.',
      category: 'devops',
      image: '/images/automate_cover.png',
      tags: ['Docker', 'Home Assistant', 'Node-RED', 'Nginx', 'Prometheus', 'Grafana'],
      features: [
        'Reutilización de hardware para sistemas heredados',
        'Servicios completamente aislados usando Docker Compose',
        'Proxy inverso seguro con Nginx y Tailscale',
        'Métricas en tiempo real con Prometheus y Grafana'
      ],
      caseStudy: {
        problem: 'Los hubs comerciales de domótica imponen suscripciones mensuales, dependencia de la nube y riesgos de privacidad, mientras que equipos informáticos antiguos suelen descartarse.',
        contribution: 'Diseñé la topología de contenedores, la seguridad del proxy de red y los tableros de telemetría automatizada.',
        solution: 'Reutilicé hardware heredado convirtiéndolo en un servidor privado con Docker Compose, Home Assistant, Node-RED, red privada encriptada Tailscale y monitoreo con Prometheus/Grafana.',
        result: '99.9% de disponibilidad operativa en automatización local sin suscripciones a nubes externas y observabilidad total del sistema.'
      },
      githubUrl: URLS.homeMediaHub.github
    },
    {
      id: 'cancun-journal',
      title: 'Cancún 2026 | Bitácora de Viaje de Nico & Erika',
      summary: 'Un cuaderno de viaje interactivo y scrapbook digital que documenta una escapada de 4 días a la Riviera Maya con arquitectura Astro Islands, estética Polaroid, duelo culinario y auto-matching EXIF.',
      category: 'web',
      image: '/images/cancun_cover.png',
      tags: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify'],
      features: [
        'Scrapbook digital interactivo con estética Polaroid inclinada, efecto cinta adhesiva y tipografía manuscrita',
        'Duelo gastronómico gamificado (Nico vs Erika) con animación de confeti y votación en localStorage',
        'Carrusel de anécdotas y bloopers con contador interactivo de reacciones',
        'Generador de postales vintage para compartir por WhatsApp y auto-matching de fotos por EXIF de Lightroom'
      ],
      caseStudy: {
        problem: 'Los recuerdos de viaje familiares suelen dispersarse en galerías estáticas o chats de mensajería, perdiendo la narrativa cronológica, los detalles culinarios y el humor detrás de escena.',
        contribution: 'Diseñé y construí un diario de viaje interactivo aprovechando la arquitectura de islas de Astro 5, componentes dinámicos en React 19 y un pipeline de extracción de metadatos EXIF.',
        solution: 'Desarrollé una aplicación estática de alto rendimiento con islas interactivas para duelos gastronómicos con confeti, estética visual scrapbook con fotos polaroid inclinadas y despliegue continuo en Netlify.',
        result: 'Logré una experiencia web rápida y emotiva que conjuga ingeniería frontend de nivel profesional con un scrapbook digital cálido y entretenido para compartir en familia.'
      },
      githubUrl: URLS.cancunJournal.github,
      demoLinks: [
        { label: 'Demo en Vivo', url: URLS.cancunJournal.demo }
      ]
    }
  ]
};
