import { educationList, experiences } from "../data/portfolio";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function Journey() {
  return (
    <section className="section journey reveal" id="experiencia">
      <div className="container">
        <SectionHeading
          eyebrow="04 / JORNADA"
          title="Experiência & Formação"
          description="Uma trajetória construída entre liderança, tecnologia e aprendizado contínuo."
        />
        <div className="journey-grid">
          <div>
            <h3 className="column-title">
              <Icon name="briefcase" /> Experiência profissional
            </h3>
            <div className="timeline-list">
              {experiences.map((item) => (
                <article
                  className={`timeline-card ${item.current ? "current" : ""}`}
                  key={`${item.period}-${item.role}`}
                >
                  <span className="timeline-dot" aria-hidden="true" />
                  <span className="period">{item.period}</span>
                  <h4>{item.role}</h4>
                  <a href={item.linkHref}>
                    {item.organization} <Icon name="arrow" />
                  </a>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="column-title">
              <Icon name="layers" /> Formação & especializações
            </h3>
            <div className="education-list">
              {educationList.map((edu) => (
                <article
                  className={`education-card ${edu.completed ? "completed" : ""}`}
                  key={edu.title}
                >
                  <span>{edu.status}</span>
                  <h4>{edu.title}</h4>
                  <p>{edu.institution}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
