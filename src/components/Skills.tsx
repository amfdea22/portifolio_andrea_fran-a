import type { MouseEvent } from "react";
import { skillGroups } from "../data/portfolio";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

function handleSpotlightMove(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function Skills() {
  return (
    <section className="section skills reveal" id="habilidades">
      <div className="container">
        <SectionHeading
          eyebrow="02 / HABILIDADES"
          title="Stack tecnológica"
          description="Tecnologias e competências que conectam desenvolvimento de software, segurança e gestão."
        />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article
              className={`skill-card spotlight-card accent-${group.accent}`}
              key={group.title}
              onMouseMove={handleSpotlightMove}
            >
              <div className="skill-icon">
                <Icon name={group.icon} />
              </div>
              <h3>{group.title}</h3>
              <div className="tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
