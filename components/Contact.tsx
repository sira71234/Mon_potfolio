import { profile } from "@/lib/content";
import Reveal from "./Reveal";

export default function Contact() {
  const cards = [
    { label: "Téléphone principal", value: profile.phoneMain, href: profile.phoneMainHref },
    { label: "Téléphone secondaire", value: profile.phoneSecond, href: profile.phoneSecondHref },
    {
      label: "GitHub",
      value: profile.github.replace(/^https?:\/\//, ""),
      href: profile.github,
    },
  ];

  return (
    <section id="contact" aria-label="Contact">
      <div className="contact">
        <div className="container">
          <Reveal>
            <p className="contact-label">Contact</p>
            <h2>
              Un poste, un projet, <br />
              <span className="serif-i">parlons-en.</span>
            </h2>
            <p>
              Je suis actuellement disponible pour des opportunités en
              développement back-end et DevOps. Écrivez-moi — je réponds
              rapidement.
            </p>
            <a className="contact-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>

            <div className="contact-cards">
              {cards.map((card) => (
                <a
                  key={card.label}
                  className="contact-card"
                  href={card.href}
                  {...(card.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <span className="contact-card-label">{card.label}</span>
                  <span className="contact-card-value">{card.value}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
