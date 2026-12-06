import { about } from "@/lib/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section section-alt" id="profil">
      <div className="container">
        <SectionHead
          label="Profil"
          title={
            <>
              Développer <span className="serif-i">solide</span>, penser
              système.
            </>
          }
        />

        <div className="about-grid">
          <Reveal className="about-text">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <aside className="about-card" aria-label="Informations essentielles">
              <h3>En résumé</h3>
              {about.facts.map((fact) => (
                <div className="fact-row" key={fact.label}>
                  <span className="fact-label">{fact.label}</span>
                  <span
                    className={`fact-value${fact.highlight ? " highlight" : ""}`}
                  >
                    {fact.value}
                  </span>
                </div>
              ))}

              <div className="lang-list">
                <h3>Langues</h3>
                {about.languages.map((lang) => (
                  <div className="lang-item" key={lang.name}>
                    <span>{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
