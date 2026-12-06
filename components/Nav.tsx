"use client";

import { useState } from "react";
import { profile } from "@/lib/content";

const links = [
  { href: "#profil", label: "Profil" },
  { href: "#competences", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#parcours", label: "Parcours" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#hero" className="nav-logo" onClick={() => setOpen(false)}>
          <span>
            {profile.fullName}
            <span className="dot-accent">.</span>
          </span>
          <span className="nav-role">{profile.role}</span>
        </a>

        <button
          className="nav-toggle"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>

        <ul className={`nav-links${open ? " open" : ""}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
              Me recruter
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
