import { assetUrl } from "../data/portfolio";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section className="hero section" id="inicio">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="grid-pattern" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-portrait">
          <picture>
            <source srcSet={assetUrl("images/andrea-portrait-dark.webp")} type="image/webp" />
            <img
              alt="Retrato profissional de Andréa do Monte França usando camisa turquesa"
              decoding="async"
              fetchPriority="high"
              height={158}
              src={assetUrl("images/andrea-portrait-dark.jpg")}
              width={158}
            />
          </picture>
        </div>

        <div className="availability">
          <span className="pulse-dot" aria-hidden="true" />
          <span>Disponível para oportunidades</span>
          <span className="availability-detail">Recife • Híbrido • Remoto</span>
        </div>

        <p className="hero-kicker">FULL STACK DEVELOPER · IT & OPERATIONS</p>
        <h1>
          Andréa do Monte
          <span> França</span>
        </h1>
        <h2>
          Desenvolvedora Full Stack <b aria-hidden="true">/</b> Gestão de TI & Operações
        </h2>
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
            <strong>
              12<span>+</span>
            </strong>
            <p>Anos de experiência</p>
            <small>Gestão & Operações de TI</small>
          </article>
          <article className="metric-card">
            <strong className="green">
              5<span>+</span>
            </strong>
            <p>Projetos publicados</p>
            <small>HealthTech, Privacy AI, Quant & Fintech</small>
          </article>
          <article className="metric-card">
            <strong className="full-stack">Full Stack</strong>
            <p>Desenvolvimento ponta a ponta</p>
            <small>Python · APIs · Dados · Segurança LGPD</small>
          </article>
        </div>
      </div>
    </section>
  );
}
