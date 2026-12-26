import type { IconName } from "../components/Icon";

export const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const CV_PATH = assetUrl("CV-Andrea-do-Monte-Franca.pdf");
export const CV_FILENAME = "CV-Andrea-do-Monte-Franca.pdf";

export const CONTACT_EMAIL = "andreafranca422@gmail.com";
export const LINKEDIN_URL = "https://linkedin.com/in/andreafranca422";
export const GITHUB_URL = "https://github.com/amfdea22";

export const navItems: readonly [label: string, id: string][] = [
  ["Sobre", "sobre"],
  ["Habilidades", "habilidades"],
  ["Projetos", "projetos"],
  ["Experiência & Formação", "experiencia"],
  ["Contato", "contato"],
];

export type SkillGroup = {
  title: string;
  icon: IconName;
  items: string[];
  accent: "cyan" | "violet" | "emerald" | "blue" | "amber";
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend & APIs",
    icon: "code",
    accent: "cyan",
    items: ["Python", "FastAPI", "Django", "APIs REST", "ETL", "Pandas", "NumPy"],
  },
  {
    title: "Frontend & UI",
    icon: "layers",
    accent: "violet",
    items: ["JavaScript", "HTML5", "CSS3", "Interfaces Responsivas"],
  },
  {
    title: "Banco de Dados",
    icon: "database",
    accent: "emerald",
    items: ["MySQL", "SQLite", "Modelagem Relacional", "Queries & Indexação"],
  },
  {
    title: "DevOps & Segurança",
    icon: "shield",
    accent: "blue",
    items: ["Git/GitHub", "Docker Compose", "Backups", "Infraestrutura", "Segurança de Dados (LGPD)"],
  },
  {
    title: "Gestão & Ágil",
    icon: "users",
    accent: "amber",
    items: ["Gestão de TI", "Governança", "Liderança", "Scrum", "Kanban"],
  },
];

export type ProjectCategory =
  | "HealthTech"
  | "Mercado Financeiro"
  | "Privacidade & IA"
  | "E-commerce";

export const projectCategories: readonly ("Todos" | ProjectCategory)[] = [
  "Todos",
  "HealthTech",
  "Mercado Financeiro",
  "Privacidade & IA",
  "E-commerce",
];

export type Project = {
  number: string;
  title: string;
  label: string;
  category: ProjectCategory;
  description: string;
  highlightLabel: string;
  highlight: string;
  tags: string[];
  image: {
    src: string;
    fallbackSrc: string;
    alt: string;
    caption: string;
    landscape?: boolean;
    width: number;
    height: number;
  };
  url: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Sistema Integrado de Gestão Laboratorial e App para atendimento ao usuário.",
    label: "ERP Health Tech",
    category: "HealthTech",
    description:
      "Arquitetura web full stack do MEDLAB para gestão de pacientes, agendamento de exames, catálogo de procedimentos, portal do paciente e emissão de laudos. Automatiza fluxos operacionais com scripts Python, rotinas ETL, backups e governança de TI com boas práticas de segurança defensiva.",
    highlightLabel: "Impacto:",
    highlight: "Reestruturação de queries e índices reduziu em 30% o tempo de resposta na recepção.",
    tags: ["Python", "FastAPI & Django", "MySQL", "ETL & Pandas", "Docker Compose", "Segurança de Dados (LGPD)"],
    image: {
      src: assetUrl("images/medlab-mobile-mockup.webp"),
      fallbackSrc: assetUrl("images/medlab-mobile-mockup.png"),
      alt: "Interface mobile do sistema MEDLAB com busca de exames, área do paciente e agendamento",
      caption: "Interface mobile · Portal MEDLAB",
      width: 1600,
      height: 1800,
    },
    url: "https://appmedlab.netlify.app/#/inicio",
  },
  {
    number: "02",
    title: "RendUP",
    label: "Fintech & Investimentos",
    category: "Mercado Financeiro",
    description:
      "Plataforma para acompanhar fundos imobiliários e construir renda passiva, com cotações da B3 em tempo real, simulador de juros compostos, gestão de carteira e radar de dividendos.",
    highlightLabel: "Destaque:",
    highlight: "Simulador interativo de renda passiva e painel consolidado de carteira de FIIs.",
    tags: ["JavaScript", "HTML5 / CSS3", "Dados B3", "Simulador Financeiro", "UI Responsiva"],
    image: {
      src: assetUrl("images/rendup-homepage.webp"),
      fallbackSrc: assetUrl("images/rendup-homepage.png"),
      alt: "Página inicial do RendUP, plataforma de investimentos em FIIs e renda passiva",
      caption: "Interface web · RendUP",
      landscape: true,
      width: 1440,
      height: 1000,
    },
    url: "https://rendup.site/",
  },
  {
    number: "03",
    title: "DevCafé Premium",
    label: "E-commerce & Cafeteria Tech",
    category: "E-commerce",
    description:
      "Experiência digital para uma cafeteria voltada à comunidade tech, com cardápio digital, busca de produtos, carrinho de compras, reservas de mesas e programa de fidelidade.",
    highlightLabel: "Destaque:",
    highlight: "Jornada completa de pedidos, reservas online e fidelização em interface responsiva.",
    tags: ["JavaScript", "HTML5 / CSS3", "Carrinho de Compras", "Reservas Online", "UI Responsiva"],
    image: {
      src: assetUrl("images/devcafe-homepage.webp"),
      fallbackSrc: assetUrl("images/devcafe-homepage.png"),
      alt: "Página inicial do DevCafé Premium com cardápio digital e vitrine de cafés",
      caption: "Interface web · DevCafé Premium",
      landscape: true,
      width: 1440,
      height: 1000,
    },
    url: "https://devcafepremium.netlify.app/",
  },
  {
    number: "04",
    title: "ANONYMIZE",
    label: "Privacidade & IA · LGPD + LAI",
    category: "Privacidade & IA",
    description:
      "Plataforma B2B e GovTech para anonimização irreversível e tarjamento de documentos (PDFs, processos do SEI/PJe, contratos e laudos) até 99% mais rápido com IA. Remove definitivamente a camada de texto e metadados com OCR integrado, detecção híbrida (IA + Regex) e trilha de auditoria criptográfica SHA-256.",
    highlightLabel: "Destaque:",
    highlight:
      "Sanitização irreversível (Teste de Extração Zero) com conformidade LGPD, LAI e ISO/IEC 20889.",
    tags: ["IA & Regex", "LGPD & LAI", "OCR Integrado", "Auditoria SHA-256", "API REST", "Privacidade"],
    image: {
      src: assetUrl("images/anonymizedocs-homepage.webp"),
      fallbackSrc: assetUrl("images/anonymizedocs-homepage.png"),
      alt: "Página inicial da plataforma ANONYMIZE para anonimização irreversível de documentos com IA",
      caption: "Interface web · ANONYMIZE",
      landscape: true,
      width: 1024,
      height: 640,
    },
    url: "https://anonymizedocs.com.br/",
  },
  {
    number: "05",
    title: "HubFX",
    label: "Quant & Automação Forex · MT5",
    category: "Mercado Financeiro",
    description:
      "Plataforma de automação quantitativa Forex e execução integrada ao MetaTrader 5 em baixa latência. Combina motor preditivo multi-indicador (EMAs, FVG institucional, RSI e ATR) com Confidence Score, Risk Manager com trava de drawdown, Break-Even e Trailing Stop automáticos, telemetria via WebSockets e Audit Trail imutável exportável em CSV.",
    highlightLabel: "Destaque:",
    highlight:
      "Execução automatizada via MT5 IPC (< 10ms) com stream WebSocket em tempo real e auditoria append-only.",
    tags: ["Python", "FastAPI", "WebSockets", "MetaTrader 5", "Risk Manager", "Audit Trail"],
    image: {
      src: assetUrl("images/hubfx-homepage.webp"),
      fallbackSrc: assetUrl("images/hubfx-homepage.png"),
      alt: "Página inicial da plataforma HubFX com sinais Forex em tempo real e execução automatizada no MetaTrader 5",
      caption: "Interface web · HubFX",
      landscape: true,
      width: 1024,
      height: 640,
    },
    url: "https://hubfx-frontend.onrender.com",
  },
];

export type ExperienceItem = {
  period: string;
  role: string;
  organization: string;
  linkHref: string;
  current?: boolean;
  bullets: string[];
};

export const experiences: ExperienceItem[] = [
  {
    period: "2024 — ATUAL",
    role: "Desenvolvimento de Software & Soluções Quantitativas — Mercado Financeiro (B3 & Forex)",
    organization: "Projetos Independentes · RendUP & HubFX",
    linkHref: "#projetos",
    current: true,
    bullets: [
      "Concepção e desenvolvimento de projetos inovadores para o mercado financeiro, atuando com ativos da B3 (Fundos Imobiliários e renda passiva) e automação quantitativa no mercado Forex",
      "Arquitetura de motor preditivo multi-indicador (EMAs, FVG institucional, RSI e ATR) com execução automatizada de baixa latência no MetaTrader 5, gestão ativa de risco e Audit Trail imutável",
      "Desenvolvimento de plataformas analíticas com cotações da B3 em tempo real, simuladores de juros compostos, gestão de carteira e radar de dividendos para apoio à tomada de decisão",
    ],
  },
  {
    period: "2022 — 2026",
    role: "Desenvolvedora Full Stack & Automação de TI",
    organization: "MEDLAB · Recife, PE",
    linkHref: "#projetos",
    current: true,
    bullets: [
      "Concepção e desenvolvimento de ERP Health Tech proprietário e portal do paciente",
      "Otimização de banco de dados MySQL com redução de 30% no tempo de consulta na recepção",
      "Automação de rotinas ETL em Python, backups e governança de segurança da informação",
    ],
  },
  {
    period: "JAN 2014 — 2026",
    role: "Gestora Administrativa & Operações de Saúde",
    organization: "MEDLAB · Recife, PE",
    linkHref: "#sobre",
    bullets: [
      "Liderança de equipes operacionais e administrativas por mais de 12 anos",
      "Mapeamento de processos críticos e tradução de regras de negócio para tecnologia",
      "Governança de indicadores, atendimento e continuidade operacional",
    ],
  },
];

export type EducationItem = {
  status: string;
  title: string;
  institution: string;
  completed?: boolean;
};

export const educationList: EducationItem[] = [
  {
    status: "EM ANDAMENTO",
    title: "Análise e Desenvolvimento de Sistemas",
    institution: "UniFatecie · Set/2025 — atual",
  },
  {
    status: "EM ANDAMENTO",
    title: "Cibersegurança & Segurança de Dados (LGPD)",
    institution: "RNP / SENAI-SP · Hackers do Bem",
  },
  {
    status: "PREVISÃO 2027",
    title: "Programador Full Stack",
    institution: "SENAC - Porto Digital",
  },
  {
    status: "CONCLUÍDO",
    title: "Bacharelado",
    institution: "Universidade Federal Rural de Pernambuco",
    completed: true,
  },
];
