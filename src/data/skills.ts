interface SkillItem {
  name: string;
  levelKey: 'skills.mastery.advanced' | 'skills.mastery.proficient';
  percentage: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export const skillCategories: Record<'en' | 'es', SkillCategory[]> = {
  en: [
    {
      id: 'backend',
      title: 'Backend & Architecture',
      skills: [
        { name: '.NET & C# (.NET 10, ASP.NET Core, Framework)', levelKey: 'skills.mastery.advanced', percentage: 95 },
        { name: 'RESTful APIs, Microservices & Real-Time (SignalR)', levelKey: 'skills.mastery.advanced', percentage: 92 },
        { name: 'Python & FastAPI (Async APIs, Pydantic)', levelKey: 'skills.mastery.proficient', percentage: 88 },
        { name: 'Databases: SQL Server, PostgreSQL & MongoDB', levelKey: 'skills.mastery.advanced', percentage: 92 },
        { name: 'Clean Architecture, SOLID & Design Patterns', levelKey: 'skills.mastery.advanced', percentage: 95 },
        { name: 'Automated Testing (xUnit, pytest, Integration)', levelKey: 'skills.mastery.proficient', percentage: 86 }
      ]
    },
    {
      id: 'frontend',
      title: 'Frontend & UI',
      skills: [
        { name: 'React 19 & Vite', levelKey: 'skills.mastery.advanced', percentage: 90 },
        { name: 'Astro (Islands Architecture & Static Sites)', levelKey: 'skills.mastery.advanced', percentage: 90 },
        { name: 'TypeScript & JavaScript', levelKey: 'skills.mastery.advanced', percentage: 90 },
        { name: 'Tailwind CSS', levelKey: 'skills.mastery.advanced', percentage: 92 },
        { name: 'State Management & Real-Time UI (Zustand, Optimistic UI)', levelKey: 'skills.mastery.proficient', percentage: 86 },
        { name: 'Responsive UI/UX & Accessibility (a11y)', levelKey: 'skills.mastery.proficient', percentage: 85 }
      ]
    },
    {
      id: 'cloud-devops',
      title: 'Cloud, DevOps & Systems',
      skills: [
        { name: 'Docker & Docker Compose', levelKey: 'skills.mastery.proficient', percentage: 88 },
        { name: 'Git, Gitflow & CI/CD (GitHub Actions, Netlify)', levelKey: 'skills.mastery.advanced', percentage: 92 },
        { name: 'Firebase (Auth, Firestore, Realtime DB)', levelKey: 'skills.mastery.advanced', percentage: 90 },
        { name: 'Linux, Nginx, Reverse Proxies & Tailscale', levelKey: 'skills.mastery.proficient', percentage: 84 },
        { name: 'Observability & Monitoring (Prometheus, Grafana)', levelKey: 'skills.mastery.proficient', percentage: 82 }
      ]
    },
    {
      id: 'emerging',
      title: 'AI, Data & IoT',
      skills: [
        { name: 'Local & Cloud LLMs (Ollama, Gemini, Claude, RAG / Vector Search)', levelKey: 'skills.mastery.proficient', percentage: 88 },
        { name: 'Multi-Agent Systems & AI Workflows (LangGraph, HITL)', levelKey: 'skills.mastery.proficient', percentage: 84 },
        { name: 'Machine Learning & Explainable AI (LightGBM, scikit-learn, SHAP)', levelKey: 'skills.mastery.proficient', percentage: 85 },
        { name: 'BI, Data Pipelines & Analytics (Looker Studio, Streamlit)', levelKey: 'skills.mastery.proficient', percentage: 86 },
        { name: 'Computer Vision, IoT & Home Automation (OpenCV, Home Assistant)', levelKey: 'skills.mastery.proficient', percentage: 84 }
      ]
    }
  ],
  es: [
    {
      id: 'backend',
      title: 'Backend y Arquitectura',
      skills: [
        { name: '.NET y C# (.NET 10, ASP.NET Core, Framework)', levelKey: 'skills.mastery.advanced', percentage: 95 },
        { name: 'APIs RESTful, Microservicios y Tiempo Real (SignalR)', levelKey: 'skills.mastery.advanced', percentage: 92 },
        { name: 'Python y FastAPI (APIs Asíncronas, Pydantic)', levelKey: 'skills.mastery.proficient', percentage: 88 },
        { name: 'Bases de Datos: SQL Server, PostgreSQL y MongoDB', levelKey: 'skills.mastery.advanced', percentage: 92 },
        { name: 'Clean Architecture, Principios SOLID y Patrones', levelKey: 'skills.mastery.advanced', percentage: 95 },
        { name: 'Pruebas Automatizadas (xUnit, pytest, Integración)', levelKey: 'skills.mastery.proficient', percentage: 86 }
      ]
    },
    {
      id: 'frontend',
      title: 'Frontend y UI',
      skills: [
        { name: 'React 19 y Vite', levelKey: 'skills.mastery.advanced', percentage: 90 },
        { name: 'Astro (Arquitectura Islands y Sitios Estáticos)', levelKey: 'skills.mastery.advanced', percentage: 90 },
        { name: 'TypeScript y JavaScript', levelKey: 'skills.mastery.advanced', percentage: 90 },
        { name: 'Tailwind CSS', levelKey: 'skills.mastery.advanced', percentage: 92 },
        { name: 'Gestión de Estado y UI en Tiempo Real (Zustand, UI Optimista)', levelKey: 'skills.mastery.proficient', percentage: 86 },
        { name: 'UI/UX Responsivo y Accesibilidad (a11y)', levelKey: 'skills.mastery.proficient', percentage: 85 }
      ]
    },
    {
      id: 'cloud-devops',
      title: 'Cloud, DevOps y Sistemas',
      skills: [
        { name: 'Docker y Docker Compose', levelKey: 'skills.mastery.proficient', percentage: 88 },
        { name: 'Git, Gitflow y CI/CD (GitHub Actions, Netlify)', levelKey: 'skills.mastery.advanced', percentage: 92 },
        { name: 'Firebase (Auth, Firestore, Realtime DB)', levelKey: 'skills.mastery.advanced', percentage: 90 },
        { name: 'Linux, Nginx, Proxies Inversos y Tailscale', levelKey: 'skills.mastery.proficient', percentage: 84 },
        { name: 'Observabilidad y Monitoreo (Prometheus, Grafana)', levelKey: 'skills.mastery.proficient', percentage: 82 }
      ]
    },
    {
      id: 'emerging',
      title: 'IA, Datos e IoT',
      skills: [
        { name: 'LLMs Locales y Cloud (Ollama, Gemini, Claude, RAG / Vector Search)', levelKey: 'skills.mastery.proficient', percentage: 88 },
        { name: 'Sistemas Multi-Agente y Flujos IA (LangGraph, HITL)', levelKey: 'skills.mastery.proficient', percentage: 84 },
        { name: 'Machine Learning e IA Explicable (LightGBM, scikit-learn, SHAP)', levelKey: 'skills.mastery.proficient', percentage: 85 },
        { name: 'BI, Pipelines de Datos y Analítica (Looker Studio, Streamlit)', levelKey: 'skills.mastery.proficient', percentage: 86 },
        { name: 'Visión Artificial, IoT y Domótica (OpenCV, Home Assistant)', levelKey: 'skills.mastery.proficient', percentage: 84 }
      ]
    }
  ]
};

export const skills: Record<'en' | 'es', string[]> = {
  en: skillCategories.en.flatMap((cat) => cat.skills.map((s) => s.name)),
  es: skillCategories.es.flatMap((cat) => cat.skills.map((s) => s.name))
};
