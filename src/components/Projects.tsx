import { type MouseEvent, useState } from "react";
import { type ProjectCategory, projectCategories, projects } from "../data/portfolio";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

function getDisplayHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function handleSpotlightMove(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<"Todos" | ProjectCategory>("Todos");

  const filteredProjects =
    selectedCategory === "Todos"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section className="section projects section-divider dot-grid-bg reveal" id="projetos">
      <div className="container">
        <div className="projects-header">
          <SectionHeading
            eyebrow="03 / PROJETOS"
            title="Projetos em destaque"
            description="Soluções construídas para resolver problemas reais, com impacto mensurável."
          />

          <div className="project-filters" role="group" aria-label="Filtrar projetos por área">
            {projectCategories.map((category) => {
              const count =
                category === "Todos"
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;
              const active = selectedCategory === category;

              return (
                <button
                  aria-pressed={active}
                  className={`filter-pill ${active ? "is-active" : ""}`}
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  type="button"
                >
                  <span>{category}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-list">
          {filteredProjects.map((project) => {
            const host = getDisplayHost(project.url);

            return (
              <article
                className="project-card featured spotlight-card"
                key={project.number}
                onMouseMove={handleSpotlightMove}
              >
                <div className="project-number">{project.number}</div>
                <div className="project-body">
                  <div className="project-meta-row">
                    <span className="project-label">{project.label}</span>
                    <span className="live-badge">
                      <span className="live-dot" aria-hidden="true" />
                      LIVE
                    </span>
                  </div>
                  <h3>
                    <a
                      className="project-title-link"
                      href={project.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p>{project.description}</p>
                  <div className="impact">
                    <Icon name="check" />
                    <span>
                      <strong>{project.highlightLabel}</strong> {project.highlight}
                    </span>
                  </div>
                  <div className="tags project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a className="project-link" href={project.url} rel="noreferrer" target="_blank">
                    Acessar projeto <Icon name="external" />
                  </a>
                </div>

                <figure className={`project-media ${project.image.landscape ? "landscape-media" : ""}`}>
                  <a
                    aria-label={`Abrir ${project.title} em nova aba`}
                    className="project-media-link"
                    href={project.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <div className="project-media-glow" aria-hidden="true" />
                    {project.image.landscape ? (
                      <div className="browser-frame">
                        <div className="browser-bar" aria-hidden="true">
                          <div className="browser-dots">
                            <span />
                            <span />
                            <span />
                          </div>
                          <span className="browser-url">{host}</span>
                        </div>
                        <picture>
                          <source srcSet={project.image.src} type="image/webp" />
                          <img
                            alt={project.image.alt}
                            decoding="async"
                            height={project.image.height}
                            loading="lazy"
                            src={project.image.fallbackSrc}
                            width={project.image.width}
                          />
                        </picture>
                      </div>
                    ) : (
                      <picture>
                        <source srcSet={project.image.src} type="image/webp" />
                        <img
                          alt={project.image.alt}
                          decoding="async"
                          height={project.image.height}
                          loading="lazy"
                          src={project.image.fallbackSrc}
                          width={project.image.width}
                        />
                      </picture>
                    )}
                  </a>
                  <figcaption>{project.image.caption}</figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
