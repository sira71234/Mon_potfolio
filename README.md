# Portfolio — OKE Sourou Siracide

Portfolio **Next.js** (export statique) — Développeur Back-End & DevOps.
Thème clair minimaliste, entièrement reconstruit (v2).

## Lancer le site

```bash
npm install   # une seule fois
npm run dev   # développement → http://localhost:3000
```

## Mettre en ligne

```bash
npm run build # génère le dossier statique `out/`
```

Le contenu du dossier `out/` se dépose tel quel sur GitHub Pages, Netlify
ou Vercel.

## Mettre à jour le contenu

**Tout le contenu éditable est dans `lib/content.ts`** :

- `profile` — nom, rôle, photo, email, téléphones, GitHub, accroche, statistiques
- `about` — paragraphes, faits, langues
- `skillGroups` — groupes de compétences (nom + niveau)
- `projects` — titre, description, points forts, stack, `repoUrl` / `demoUrl`
  (laisser `""` pour masquer le bouton)
- `experience` / `education` — parcours
- `goal` — bande « Ce que je recherche »

La photo du hero est `public/photo.jpg` (remplaçable par un nouveau fichier).

## Structure

```
app/            layout, page, globals.css (design system clair)
components/     Nav, Hero, About, Skills, Projects, Journey, Contact, Footer
lib/content.ts  ← tout le contenu, en un seul endroit
public/photo.jpg
```
