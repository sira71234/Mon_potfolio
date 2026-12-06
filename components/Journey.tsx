import { education, experience, goal, type JourneyItem } from "@/lib/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

function Timeline({ items }: { items: JourneyItem[] }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <div className="tl-item" key={`${item.role}-${item.date}`}>
          <p className="tl-date">{item.date}</p>
          <h3 className="tl-role">{item.role}</h3>
          <p className="tl-org">{item.org}</p>
          {item.description ? (
            <p className="tl-desc">{item.description}</p>
          ) : null}
          {item.points ? (
            <ul className="tl-points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default function Journey() {
  return (
    <section className="section" id="parcours">
      <div className="container">
        <SectionHead
          label="Parcours"
          title={
            <>
              Expérience &amp; <span className="serif-i">formation.</span>
            </>
          }
        />

        <div className="journey-grid">
          <Reveal>
            <h3 className="journey-col-title">Expérience</h3>
            <Timeline items={experience} />
          </Reveal>
          <Reveal delay={120}>
            <h3 className="journey-col-title">Formation</h3>
            <Timeline items={education} />
          </Reveal>
        </div>

        <Reveal>
          <div className="goal-band">
            <h3>{goal.title}</h3>
            <p>{goal.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
