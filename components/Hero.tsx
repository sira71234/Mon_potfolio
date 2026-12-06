import { profile } from "@/lib/content";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-grid">
        <div>
          <Reveal>
            <span className="hero-eyebrow">
              <span className="pulse-dot" aria-hidden="true" />
              {profile.availability} — {profile.availabilityDetail}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="hero-name">
              {profile.firstName}{" "}
              <span className="serif-i">{profile.lastName}</span>
            </h1>
            <p className="hero-role">{profile.role}</p>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero-pitch">{profile.heroPitch}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero-actions">
              <a href="#projets" className="btn btn-primary">
                Voir mes projets
                <span aria-hidden="true">↓</span>
              </a>
              <a href="#contact" className="btn btn-ghost">
                Me contacter
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="hero-stats">
              {profile.stats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <div className="hero-stat-value">{stat.value}</div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="hero-photo-wrap">
          <img
            className="hero-photo"
            src={profile.photo}
            alt={`${profile.fullName} — ${profile.role}`}
            width="800"
            height="1000"
          />
          <div className="hero-badge">
            <span className="pulse-dot" aria-hidden="true" />
            <div>
              <strong>{profile.availability}</strong>
              <span>Basé au {profile.location} · travail en équipe</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
