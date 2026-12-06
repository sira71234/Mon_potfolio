/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONTENU DU PORTFOLIO — tout se modifie ici, dans ce seul fichier.
 *  Pour mettre à jour compétences / expériences / projets, édite les tableaux
 *  ci-dessous (dates, stack, liens GitHub/démo…). Les composants se chargeront
 *  automatiquement du reste.
 *
 *  RÈGLE DES LIENS PROJETS :
 *  - `demoUrl` renseigné  → le bouton principal « Voir le site ↗ » pointe vers
 *    la version HÉBERGÉE du projet (prioritaire sur GitHub).
 *  - `repoUrl` renseigné  → lien « Code source ↗ » vers le dépôt GitHub.
 *  - Laisser `""` pour masquer le bouton correspondant.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  firstName: "Sourou",
  lastName: "Siracide",
  fullName: "OKE Sourou Siracide",
  role: "Développeur Back-End & DevOps",
  location: "Bénin",
  availability: "Disponible",
  availabilityDetail: "Ouvert aux opportunités Back-End / DevOps",
  photo: "photo.jpg", // relatif : fonctionne à la racine comme sous /Mon_potfolio/
  email: "siracideoke@gmail.com",
  phoneMain: "(+229) 01 95 46 92 16",
  phoneMainHref: "tel:+2290195469216",
  phoneSecond: "(+229) 01 92 72 97 10",
  phoneSecondHref: "tel:+2290192729710",
  // Compte GitHub réel (vérifié via l'API GitHub) :
  github: "https://github.com/sira71234",
  // heroPitch mis en avant sous le nom
  heroPitch:
    "Je conçois des API et des services backend fiables — de la modélisation des données au déploiement — avec une approche rigoureuse et des outils maîtrisés : Python, MySQL, Git et Linux.",
  stats: [
    { value: "6", label: "Projets mis en valeur" },
    { value: "16", label: "Dépôts publics sur GitHub" },
    { value: "10+", label: "Technologies pratiquées" },
  ],
};

export const about = {
  paragraphs: [
    "Développeur back-end orienté fiabilité et maintenabilité, je transforme des besoins métier en systèmes propres : API REST structurées, bases de données bien modélisées et code lisible par toute une équipe.",
    "Mon parcours m'a aussi donné le goût du travail collectif — coordination d'équipe sur des projets académiques, répartition des tâches, revue et débogage partagés — et une culture DevOps en construction : versionnage rigoureux, environnements Linux et automatisation progressive.",
    "À long terme, je vise l'ingénierie en robotique et mécatronique, en m'appuyant sur mes bases en logiciel et systèmes.",
  ],
  facts: [
    { label: "Localisation", value: "Bénin" },
    { label: "Formation", value: "Licence LIIRT — ESGIS" },
    { label: "Spécialité", value: "Back-End · API · DevOps" },
    { label: "Statut", value: "Disponible", highlight: true },
  ],
  languages: [
    { name: "Français", level: "Courant" },
    { name: "Anglais", level: "Technique" },
    { name: "Fon", level: "Langue maternelle" },
  ],
};

export type SkillGroup = {
  title: string;
  summary: string;
  skills: { name: string; level?: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Back-End & API",
    summary: "Conception d'API REST, logique métier, gestion des rôles et des accès.",
    skills: [
      { name: "Python", level: "Avancé" },
      { name: "API REST", level: "Avancé" },
      { name: "Laravel", level: "Intermédiaire" },
      { name: "PHP", level: "Intermédiaire" },
      { name: "Django", level: "Notions" },
    ],
  },
  {
    title: "Bases de données",
    summary: "Modélisation relationnelle, requêtes efficaces et intégrité des données.",
    skills: [
      { name: "MySQL", level: "Avancé" },
      { name: "SQLite", level: "Avancé" },
    ],
  },
  {
    title: "Outils & DevOps",
    summary: "Versionnage, environnements Linux et recette d'API — la base d'un flux de travail propre et reproductible.",
    skills: [
      { name: "Git / GitHub", level: "Avancé" },
      { name: "Linux", level: "Intermédiaire" },
      { name: "Postman", level: "Intermédiaire" },
    ],
  },
  {
    title: "Front-End",
    summary: "Interfaces responsives et lisibles qui consomment les API de façon propre.",
    skills: [
      { name: "HTML / CSS", level: "Avancé" },
      { name: "React", level: "Intermédiaire" },
      { name: "JavaScript", level: "Intermédiaire" },
      { name: "Tailwind CSS", level: "Notions" },
    ],
  },
];

export type Project = {
  title: string;
  context: string;
  description: string;
  highlights: string[];
  stack: string[];
  // Laisser "" tant que le lien réel n'est pas fourni (aucun bouton ne s'affiche).
  repoUrl: string;
  demoUrl: string;
};

/**
 * Projets sélectionnés depuis les dépôts publics GitHub
 * (github.com/sira71234) — descriptions basées sur les README et le code réels.
 */
export const projects: Project[] = [
  {
    title: "GDec — Grace Divine Decor",
    context: "Plateforme web · Projet d'équipe",
    description:
      "Plateforme de location de matériel et de prestations de décoration : catalogue, demandes de commande avec calcul de caution, devis PDF générés automatiquement et tableau de bord administrateur.",
    highlights: [
      "Équipe de 4 — contribution côté front-end React",
      "Back-end Laravel 13 / React 19 : commandes, disponibilité, devis PDF et emails",
      "Authentification admin (Sanctum) et tests Pest sur les scénarios métier",
    ],
    stack: ["Laravel 13", "PHP 8.5", "React 19", "MySQL", "Tailwind CSS"],
    repoUrl: "https://github.com/sira71234/GDec",
    // Version hébergée (InfinityFree) — le bouton « Voir le site ↗ » y pointe
    // directement, par priorité sur le dépôt GitHub.
    demoUrl: "https://gdec.page.gd",
  },
  {
    title: "Agora — Réseau social web",
    context: "Projet d'équipe · Examen L2 ESGIS",
    description:
      "Réseau social développé en PHP/MySQL avec appels AJAX : authentification, fils de publications, réactions et commentaires.",
    highlights: [
      "Mon module : authentification (inscription, activation par email, mot de passe oublié)",
      "API des posts : création, fil d'actualité, like/dislike, commentaires AJAX",
      "Point d'entrée SPA et gestion de session côté client",
    ],
    stack: ["PHP", "MySQL", "AJAX", "JavaScript"],
    repoUrl: "https://github.com/sira71234/Agora",
    demoUrl: "",
  },
  {
    title: "API de Gestion de Voyages en Bus",
    context: "API REST",
    description:
      "API centralisant la gestion des utilisateurs, compagnies, véhicules, suivis de trajets et réservations, destinée à des applications web et mobiles.",
    highlights: [
      "Endpoints métier : utilisateurs, compagnies, véhicules, tracking, réservations",
      "Rôles ADMIN, CUSTOMER et AGENT avec accès différenciés",
      "Statuts de trajet et de paiement suivis en base (MySQL)",
    ],
    stack: ["PHP", "MySQL", "API REST", "JSON"],
    repoUrl: "https://github.com/sira71234/api_bus",
    demoUrl: "",
  },
  {
    title: "TechStock",
    context: "Application Laravel",
    description:
      "Application de gestion de stock développée avec Laravel : architecture MVC complète, migrations, seeders et tests automatisés. Projet en développement actif.",
    highlights: [
      "Base Laravel complète : routage, Eloquent, migrations et tests PHPUnit",
      "Front-end Vite, configuration par variables d'environnement",
      "Structure versionnée et prête pour la mise en production",
    ],
    stack: ["Laravel", "PHP", "MySQL", "Vite"],
    repoUrl: "https://github.com/sira71234/TechStock",
    // La page GitHub Pages actuelle sert encore la page par défaut de
    // Laravel : ne pas lier « Voir le site » tant que l'app n'est pas finalisée.
    demoUrl: "",
  },
  {
    title: "Fruit-Market — E-commerce",
    context: "Application web full-stack",
    description:
      "Site de vente de fruits et légumes en ligne : catalogue, panier d'achat et commandes, interface responsive connectée à un back-end PHP/MySQL.",
    highlights: [
      "Interface responsive pensée pour mobile",
      "Panier d'achat et parcours de commande",
      "Back-end PHP relié à une base MySQL",
    ],
    stack: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
    repoUrl: "https://github.com/sira71234/Fruit-Market",
    demoUrl: "",
  },
  {
    title: "Bibliothèque — Gestion des ouvrages",
    context: "Application Django",
    description:
      "Application web de gestion de bibliothèque développée avec Django : catalogue d'ouvrages et gestion des comptes utilisateurs, données persistées en SQLite.",
    highlights: [
      "Applications Django séparées (ouvrages, utilisateurs) via l'ORM",
      "Projet structuré en modules avec base SQLite",
    ],
    stack: ["Python", "Django", "SQLite"],
    repoUrl: "https://github.com/sira71234/bibliotheque",
    demoUrl: "",
  },
];

export type JourneyItem = {
  date: string;
  role: string;
  org: string;
  description?: string;
  points?: string[];
};

export const experience: JourneyItem[] = [
  {
    date: "2023 — 2024",
    role: "Chef de groupe — Développement web",
    org: "Projets académiques collaboratifs",
    points: [
      "Coordination d'une équipe de développeurs sur plusieurs projets",
      "Répartition et suivi des tâches techniques",
      "Participation active au développement et au débogage",
    ],
  },
];

export const education: JourneyItem[] = [
  {
    date: "Oct. 2024 — En cours",
    role: "Licence en informatique (LIIRT)",
    org: "ESGIS — École Supérieure de Gestion d'Informatique et de Sciences",
    description:
      "Réseaux informatiques, modèle OSI, TCP/IP, adressage IP, routage et systèmes Linux.",
  },
  {
    date: "Sept. 2019 — Juin 2024",
    role: "Baccalauréat",
    org: "CS Saint Georges",
    description: "Mathématiques, physique et sciences de l'ingénieur.",
  },
];

export const goal = {
  title: "Ce que je recherche",
  text: "Intégrer une équipe qui construit des produits sérieux, où je pourrai mettre mes bases back-end au service de systèmes fiables — et continuer à monter en compétence sur la chaîne DevOps de bout en bout.",
};
