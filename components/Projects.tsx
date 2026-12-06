import { projects } from "@/lib/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="section section-alt" id="projets">
      <div className="container">
        <SectionHead
          label="Projets"
          title={
            <>
              Ce que j'ai <span className="serif-i">construit.</span>
            </>
          }
          intro="Une sélection de mes dépôts publics : quand le projet est hébergé en ligne, le bouton « Voir le site » y mène directement."
        />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 110}>
              <article className="project-card" style={{ height: "100%" }}>
                <div className="project-top">
                  <span className="project-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="project-context">{project.context}</span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <ul className="project-points">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="project-footer">
                  <div className="project-stack" aria-label="Stack technique">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  {(project.demoUrl || project.repoUrl) && (
                    <div className="project-links">
                      {project.demoUrl && (
                        <a
                          className="project-demo-btn"
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Voir le site ↗
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Code source ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
