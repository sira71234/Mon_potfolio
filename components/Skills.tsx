import { skillGroups } from "@/lib/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section className="section" id="competences">
      <div className="container">
        <SectionHead
          label="Compétences"
          title={
            <>
              Un socle back-end, <span className="serif-i">une culture DevOps.</span>
            </>
          }
          intro="Les compétences que j'ai développées, regroupées par domaine — ce sont les projets qui parlent le mieux du reste."
        />

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 2) * 100}>
              <article className="skill-card" style={{ height: "100%" }}>
                <h3>{group.title}</h3>
                <p>{group.summary}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
