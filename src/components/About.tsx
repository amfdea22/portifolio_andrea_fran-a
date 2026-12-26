import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section about section-divider dot-grid-bg reveal" id="sobre">
      <div className="container about-grid">
        <div className="about-side">
          <SectionHeading eyebrow="01 / SOBRE" title="Tecnologia com visão de negócio." />
          <div className="terminal-card" aria-label="Resumo técnico em formato de terminal">
            <div className="terminal-bar" aria-hidden="true">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
              <span className="terminal-title">andrea@dev: ~/profile</span>
            </div>
            <div className="terminal-body">
              <p className="terminal-cmd">
                <span>$</span> profile --summary
              </p>
              <div className="terminal-kv">
                <span>stack</span>
                <strong>Python · JS · UI/UX · Mobile</strong>
              </div>
              <div className="terminal-kv">
                <span>domínios</span>
                <strong>Saúde · LGPD · B3 & Forex</strong>
              </div>
              <div className="terminal-kv">
                <span>foco</span>
                <strong>Full Stack & Automação</strong>
              </div>
              <div className="terminal-kv">
                <span>status</span>
                <strong className="terminal-online">
                  online · open_to_work<span className="terminal-cursor" aria-hidden="true">_</span>
                </strong>
              </div>
            </div>
          </div>
        </div>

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
            Hoje, meu foco está no desenvolvimento Full Stack — unindo Backend com Python,
            arquitetura de dados e automação de processos operacionais a Frontend moderno,
            frameworks, UI/UX, aplicações Mobile e segurança orientada à LGPD — aplicando
            tecnologia em projetos de alto impacto nas áreas de saúde, privacidade de dados e
            mercado financeiro (ativos B3 e Forex).
          </p>
          <div className="objective">
            <div className="objective-icon">
              <Icon name="spark" />
            </div>
            <div>
              <span>OBJETIVO PROFISSIONAL</span>
              <p>
                Construir soluções que geram eficiência mensurável, segurança e impacto real nos
                negócios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
