import { profile } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          <strong>{profile.fullName}</strong> — {profile.role}
        </p>
        <p>
          {profile.location} · © {year}
        </p>
        <a href="#hero">Retour en haut ↑</a>
      </div>
    </footer>
  );
}
