import { FormEvent, ReactNode, useState } from "react";

type IconName =
  | "arrow"
  | "briefcase"
  | "check"
  | "code"
  | "database"
  | "download"
  | "external"
  | "github"
  | "layers"
  | "linkedin"
  | "mail"
  | "map"
  | "menu"
  | "send"
  | "shield"
  | "spark"
  | "users"
  | "x";

const icons: Record<IconName, ReactNode> = {
  arrow: <path d="m9 18 6-6-6-6M4 12h11" />,
  briefcase: (
    <>
      <rect width="18" height="14" x="3" y="7" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  code: <path d="m8 9-4 3 4 3m8-6 4 3-4 3m-2-9-4 12" />,
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />
    </>
  ),
  download: <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />,
  external: <path d="M15 4h5v5m0-5-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />,
  github: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4a5 5 0 0 0-.1-3.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 .1 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.3 3.5 6.5 6.8 7A4.8 4.8 0 0 0 8 18v4" />
      <path d="M8 19c-3 .9-3-1.5-4.2-2" />
    </>
  ),
  layers: <path d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5" />,
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  mail: (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
  map: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  send: <path d="m22 2-7 20-4-9-9-4 20-7Zm-11 11 4-4" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm-3-10 2 2 4-4" />,
  spark: <path d="m12 3-1.6 4.4L6 9l4.4 1.6L12 15l1.6-4.4L18 9l-4.4-1.6L12 3ZM5 16l-.8 2.2L2 19l2.2.8L5 22l.8-2.2L8 19l-2.2-.8L5 16Z" />,
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  x: <path d="M18 6 6 18M6 6l12 12" />,
};

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {icons[name]}
    </svg>
  );
}

const navItems = [
  ["Sobre", "sobre"],
  ["Habilidades", "habilidades"],
  ["Projetos", "projetos"],
  ["Experiência & Formação", "experiencia"],
  ["Contato", "contato"],
];

const skillGroups: { title: string; icon: IconName; items: string[]; accent: string }[] = [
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
    items: ["Git/GitHub", "Docker Compose", "Backups", "Infraestrutura", "Blue Team"],
  },
  {
    title: "Gestão & Ágil",
    icon: "users",
    accent: "amber",
    items: ["Gestão de TI", "Governança", "Liderança", "Scrum", "Kanban"],
  },
];

type Project = {
  number: string;
  title: string;
  label: string;
  description: string;
  impact?: string;
  tags: string[];
  featured?: boolean;
  image?: { src: string; alt: string; caption: string; landscape?: boolean };
  url: string | null;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Sistema Integrado de Gestão Laboratorial e App para atendimento ao usuário.",
    label: "ERP Health Tech",
    description:
      "Arquitetura web full stack do MEDLAB para gestão de pacientes, agendamento de exames, catálogo de procedimentos, portal do paciente e emissão de laudos. Também automatiza fluxos operacionais com scripts Python e rotinas ETL para triagem de dados laboratoriais, integração de planilhas, backups e governança de TI. A solução aplica boas práticas de APIs REST, conteinerização e segurança da informação.",
    impact: "Reestruturação de queries e índices reduziu em 30% o tempo de resposta na recepção.",
    tags: [
      "Python",
      "FastAPI",
      "Django",
      "MySQL",
      "JavaScript",
      "HTML5/CSS3",
      "Pandas",
      "NumPy",
      "ETL",
      "Automação",
      "Docker Compose",
      "SQLite",
      "Git/GitHub",
      "Blue Team",
    ],
    featured: true,
    image: {
      src: "/images/medlab-mobile-mockup.png",
      alt: "Interface mobile do sistema MEDLAB com busca de exames, área do paciente e agendamento",
      caption: "Interface mobile · Portal MEDLAB",
    },
    url: "https://appmedlab.netlify.app/#/inicio",
  },
  {
    number: "02",
    title: "RendUP",
    label: "Site",
    description:
      "Plataforma para acompanhar fundos imobiliários e construir renda passiva, com cotações da B3 em tempo real, simulador de juros compostos, gestão de carteira e radar de dividendos.",
    tags: [],
    featured: true,
    image: {
      src: "/images/rendup-homepage.png",
      alt: "Página inicial do RendUP, plataforma de investimentos em FIIs e renda passiva",
      caption: "Interface web · RendUP",
      landscape: true,
    },
    url: "https://rendup.site/",
  },
  {
    number: "03",
    title: "DevCafé Premium",
    label: "Cafeteria tech",
    description:
      "Experiência digital para uma cafeteria voltada à comunidade tech, com cardápio digital, busca de produtos, carrinho de compras, reservas de mesas e programa de fidelidade.",
    tags: [],
    featured: true,
    image: {
      src: "/images/devcafe-homepage.png",
      alt: "Página inicial do DevCafé Premium com cardápio digital e vitrine de cafés",
      caption: "Interface web · DevCafé Premium",
      landscape: true,
    },
    url: "https://devcafepremium.netlify.app/",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(form.get("subject")));
    const body = encodeURIComponent(
      `Olá, Andréa!\n\n${form.get("message")}\n\nNome: ${form.get("name")}\nE-mail: ${form.get("email")}`,
    );
    setSent(true);
    window.location.href = `mailto:andreafranca422@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className="site-shell">
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Ir ao início">
            <span className="brand-mark">AF</span>
            <span>Andréa França</span>
          </a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <a
            className="button cv-button desktop-cv"
            download="CV-Andrea-do-Monte-Franca.pdf"
            href="/CV-Andrea-do-Monte-Franca.pdf"
          >
            <Icon name="download" />
            Baixar CV
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegação móvel">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="button cv-button"
              download="CV-Andrea-do-Monte-Franca.pdf"
              href="/CV-Andrea-do-Monte-Franca.pdf"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="download" /> Baixar CV
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="hero section" id="inicio">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="grid-pattern" />
          <div className="container hero-content">
            <div className="hero-portrait">
              <img
                alt="Retrato profissional de Andréa usando camisa turquesa"
                src="/images/andrea-portrait.png"
              />
            </div>
            <div className="availability">
              <span className="pulse-dot" />
              Disponível para oportunidades
              <span className="availability-detail">Recife • Híbrido • Remoto</span>
            </div>
            <p className="hero-kicker">FULL STACK DEVELOPER · IT & OPERATIONS</p>
            <h1>
              Andréa do Monte
              <span> França</span>
            </h1>
            <h2>Desenvolvedora Full Stack <b>/</b> Gestão de TI & Operações</h2>
            <p className="hero-copy">
              Desenvolvedora Full Stack em formação com mais de 12 anos de experiência sólida em gestão
              administrativa, liderança de equipes e governança de processos. Traduzo regras de negócio
              complexas em arquiteturas de software <strong>escaláveis e automatizadas.</strong>
            </p>
            <div className="hero-actions">
              <a className="button primary-button" href="#projetos">
                Ver Projetos <Icon name="arrow" />
              </a>
              <a className="button secondary-button" href="#contato">
                Entrar em Contato
              </a>
            </div>
            <div className="metrics">
              <article className="metric-card">
                <strong>12<span>+</span></strong>
                <p>Anos de experiência</p>
                <small>Gestão & Operações de TI</small>
              </article>
              <article className="metric-card">
                <strong className="green">−30<span>%</span></strong>
                <p>Tempo de resposta</p>
                <small>Otimização de queries MySQL</small>
              </article>
              <article className="metric-card">
                <strong className="full-stack">Full Stack</strong>
                <p>Engenharia ponta a ponta</p>
                <small>Python · APIs · Dados · Blue Team</small>
              </article>
            </div>
          </div>
        </section>

        <section className="section about" id="sobre">
          <div className="container about-grid">
            <SectionHeading eyebrow="01 / SOBRE" title="Tecnologia com visão de negócio." />
            <div className="about-content">
              <p className="lead">
                Minha trajetória une a <strong>maturidade executiva</strong> na gestão de operações de
                saúde ao <strong>desenvolvimento de software moderno.</strong>
              </p>
              <p>
                Após mais de uma década liderando equipes e processos em clínicas e laboratórios, fiz uma
                transição estratégica para o desenvolvimento de software — levando comigo algo que código
                sozinho não ensina: compreender pessoas, processos e o impacto real de cada decisão.
              </p>
              <p>
                Hoje, meu foco está em desenvolvimento Full Stack e Backend com Python, arquitetura de
                dados, automação de processos operacionais e segurança defensiva (Blue Team).
              </p>
              <div className="objective">
                <div className="objective-icon"><Icon name="spark" /></div>
                <div>
                  <span>OBJETIVO PROFISSIONAL</span>
                  <p>Construir soluções que geram eficiência mensurável, segurança e impacto real nos negócios.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills" id="habilidades">
          <div className="container">
            <SectionHeading
              eyebrow="02 / HABILIDADES"
              title="Stack tecnológica"
              description="Tecnologias e competências que conectam engenharia, segurança e gestão."
            />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className={`skill-card accent-${group.accent}`} key={group.title}>
                  <div className="skill-icon"><Icon name={group.icon} /></div>
                  <h3>{group.title}</h3>
                  <div className="tags">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects" id="projetos">
          <div className="container">
            <SectionHeading
              eyebrow="03 / PROJETOS"
              title="Projetos em destaque"
              description="Soluções construídas para resolver problemas reais, com impacto mensurável."
            />
            <div className="projects-list">
              {projects.map((project) => (
                <article className={`project-card ${project.featured ? "featured" : ""}`} key={project.number}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-body">
                    <span className="project-label">{project.label}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.impact && (
                      <div className="impact">
                        <Icon name="check" />
                        <span><strong>Impacto:</strong> {project.impact}</span>
                      </div>
                    )}
                    <div className="tags project-tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    {project.url && (
                      <a className="project-link" href={project.url} rel="noreferrer" target="_blank">
                        Acessar projeto <Icon name="external" />
                      </a>
                    )}
                  </div>
                  {project.image && (
                    <figure className={`project-media ${project.image.landscape ? "landscape-media" : ""}`}>
                      <div className="project-media-glow" />
                      <img
                        alt={project.image.alt}
                        loading="lazy"
                        src={project.image.src}
                      />
                      <figcaption>{project.image.caption}</figcaption>
                    </figure>
                  )}
                  <Icon name="external" className="project-arrow" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section journey" id="experiencia">
          <div className="container">
            <SectionHeading
              eyebrow="04 / JORNADA"
              title="Experiência & Formação"
              description="Uma trajetória construída entre liderança, tecnologia e aprendizado contínuo."
            />
            <div className="journey-grid">
              <div>
                <h3 className="column-title"><Icon name="briefcase" /> Experiência profissional</h3>
                <article className="timeline-card current">
                  <span className="timeline-dot" />
                  <span className="period">JAN 2014 — 2026</span>
                  <h4>Gestora Administrativa & Desenvolvedora Full Stack</h4>
                  <a href="#projetos">MEDLAB · Recife, PE <Icon name="arrow" /></a>
                  <ul>
                    <li>Concepção de ERP Health Tech proprietário</li>
                    <li>Otimização de banco de dados com redução de 30% no tempo de consulta</li>
                    <li>Liderança de equipes operacionais por mais de 12 anos</li>
                    <li>Automação de processos e governança de TI</li>
                  </ul>
                </article>
              </div>
              <div>
                <h3 className="column-title"><Icon name="layers" /> Formação & especializações</h3>
                <div className="education-list">
                  <article className="education-card">
                    <span>EM ANDAMENTO</span>
                    <h4>Análise e Desenvolvimento de Sistemas</h4>
                    <p>UniFatecie · Set/2025 — atual</p>
                  </article>
                  <article className="education-card">
                    <span>EM ANDAMENTO</span>
                    <h4>Cibersegurança — Blue Team</h4>
                    <p>RNP / SENAI-SP · Hackers do Bem</p>
                  </article>
                  <article className="education-card">
                    <span>PREVISÃO 2027</span>
                    <h4>Programador Full Stack</h4>
                    <p>SENAC</p>
                  </article>
                  <article className="education-card completed">
                    <span>CONCLUÍDO</span>
                    <h4>Bacharelado</h4>
                    <p>Universidade Federal Rural de Pernambuco</p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" id="contato">
          <div className="contact-glow" />
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">05 / CONTATO</span>
              <h2>Vamos construir algo <span>relevante?</span></h2>
              <p>
                Vamos conversar sobre tecnologia, arquitetura de sistemas ou oportunidades na sua equipe?
                Estou aberta a novos desafios.
              </p>
              <div className="contact-links">
                <a href="mailto:andreafranca422@gmail.com">
                  <span><Icon name="mail" /></span>
                  <div><small>E-MAIL</small><strong>andreafranca422@gmail.com</strong></div>
                </a>
                <a href="https://linkedin.com/in/andreafranca422" rel="noreferrer" target="_blank">
                  <span><Icon name="linkedin" /></span>
                  <div><small>LINKEDIN</small><strong>linkedin.com/in/andreafranca422</strong></div>
                </a>
                <a href="https://github.com/amfdea22" rel="noreferrer" target="_blank">
                  <span><Icon name="github" /></span>
                  <div><small>GITHUB</small><strong>github.com/amfdea22</strong></div>
                </a>
              </div>
              <div className="location"><Icon name="map" /> Recife, Pernambuco · Brasil</div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field-row">
                <label>Nome<input name="name" placeholder="Seu nome" required /></label>
                <label>E-mail<input name="email" type="email" placeholder="voce@empresa.com" required /></label>
              </div>
              <label>Assunto<input name="subject" placeholder="Como posso ajudar?" required /></label>
              <label>Mensagem<textarea name="message" placeholder="Conte um pouco sobre o projeto ou oportunidade..." rows={5} required /></label>
              <button className="button primary-button submit-button" type="submit">
                Enviar mensagem <Icon name="send" />
              </button>
              {sent && <p className="form-status">Seu aplicativo de e-mail foi aberto para concluir o envio.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div className="brand"><span className="brand-mark">AF</span><span>Andréa França</span></div>
          <p>© 2026 Andréa do Monte França. Todos os direitos reservados.</p>
          <a href="#inicio">Voltar ao topo <span>↑</span></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
