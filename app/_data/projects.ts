// Une commande et ce qu'elle affiche, pour le visuel « terminal »
export type TerminalStep = { cmd: string; out?: string[] };

// Les projets sont regroupés selon le cadre où ils ont été faits
export type ProjectGroup = "iim" | "perso" | "nexa";

export const projectGroups: { id: ProjectGroup; label: string; intro: string }[] = [
  { id: "iim", label: "À l’IIM", intro: "Des projets BAP, faits en équipe pour de vrais clients." },
  { id: "perso", label: "De mon côté", intro: "Ce que je fais en dehors des cours." },
  { id: "nexa", label: "À NEXA", intro: "Mes études de cybersécurité, pendant ma première année." },
];

export type Project = {
  slug: string;
  group: ProjectGroup;
  title: string;
  client: string;
  context: string;
  school?: string;
  period: string;
  year: string;
  domain: string;
  summary: string;
  description: string[];
  missions: string[];
  tags: string[];
  url?: string;
  // « terminal » : visuel et mise en page façon terminal (projets cyber et perso)
  theme?: "terminal";
  terminal?: TerminalStep[];
};

// Dans chaque groupe, du plus récent au plus ancien
const allProjects: Project[] = [
  {
    slug: "les-renardieres",
    group: "iim",
    title: "Le site des Renardières",
    client: "Les Renardières",
    context: "Projet BAP",
    school: "IIM, Paris",
    period: "Oct. 2026 — Déc. 2026",
    year: "2026",
    domain: "Développement web",
    summary: "Le site des Renardières, monté sous WordPress. J’étais côté développement.",
    description: [
      "Un projet BAP à l’IIM sur le site des Renardières, fait avec WordPress.",
      "Dans l’équipe, j’avais le rôle de développeur : c’est moi qui m’occupais de monter le site dans WordPress.",
    ],
    missions: [
      "Installer et configurer WordPress",
      "Monter les pages du site",
      "Faire les ajustements demandés par l’équipe",
    ],
    tags: ["WordPress", "Développement", "Travail en équipe"],
  },
  {
    slug: "rocketchat-openshift",
    group: "perso",
    title: "Rocket.Chat sur OpenShift",
    client: "Rocket.Chat",
    context: "Projet perso",
    period: "2026",
    year: "2026",
    domain: "Perso",
    url: "https://rocketchat-openshift.netlify.app/",
    theme: "terminal",
    terminal: [
      { cmd: "make check", out: ["# vérifie que oc et helm sont prêts"] },
      { cmd: "make deploy", out: ["# déploie Rocket.Chat et MongoDB sur OpenShift"] },
      { cmd: "make status", out: ["# affiche l’état du déploiement"] },
      { cmd: "make url", out: ["# donne l’adresse de la messagerie"] },
    ],
    summary: "Déployer une messagerie d’équipe sur OpenShift, avec un site de documentation pour la mettre en route.",
    description: [
      "Un projet perso : faire tourner Rocket.Chat, une messagerie d’équipe open source, sur Red Hat OpenShift.",
      "J’ai aussi fait un site de documentation qui explique tout pas à pas, de l’installation à la sauvegarde de la base MongoDB. Quatre commandes make suffisent pour tout lancer.",
    ],
    missions: [
      "Déployer Rocket.Chat et sa base MongoDB sur OpenShift",
      "Écrire les commandes make pour déployer, vérifier, sauvegarder et restaurer",
      "Rédiger la documentation et le site qui la présente",
    ],
    tags: ["OpenShift", "Rocket.Chat", "MongoDB", "Helm", "Documentation"],
  },
  {
    slug: "lexilala",
    group: "iim",
    title: "Refonte du site LEXILALA",
    client: "LEXILALA",
    context: "Projet BAP",
    school: "IIM, Paris",
    period: "Oct. 2025 — Déc. 2025",
    year: "2025",
    domain: "Développement web",
    summary: "Un nouveau design et une navigation plus simple pour le site de LEXILALA.",
    description: [
      "Refonte du site de LEXILALA en groupe, pendant un projet BAP à l’IIM.",
      "Le site commençait à dater et la navigation n’était pas toujours claire. On a revu les deux : le look du site et la façon de passer d’une page à l’autre.",
    ],
    missions: [
      "Faire le tour du site actuel et noter ce qui n’allait pas",
      "Proposer une nouvelle maquette",
      "Simplifier la navigation",
      "Intégrer les pages en code",
    ],
    tags: ["Refonte", "UX/UI", "Front-End", "Travail en équipe"],
  },
  {
    slug: "curiositiz",
    group: "iim",
    title: "Refonte du site CURIOSITIZ",
    client: "CURIOSITIZ",
    context: "Projet BAP",
    school: "IIM, Paris",
    period: "2025",
    year: "2025",
    domain: "Développement web",
    summary: "Une refonte centrée sur l’expérience utilisateur, sur laquelle j’étais chef de projet.",
    description: [
      "Refonte du site de CURIOSITIZ dans le cadre d’un projet BAP à l’IIM, où j’occupais le rôle de chef de projet.",
      "Je faisais le lien entre les développeurs, l’équipe créa et design, et surtout le client : recueillir ses attentes, lui présenter l’avancement et faire remonter ses retours à l’équipe.",
      "Côté produit, le travail portait sur l’expérience utilisateur : rendre les contenus plus faciles à trouver et le parcours sur le site plus simple.",
    ],
    missions: [
      "Coordonner l’équipe : développeurs, créa et design",
      "Être l’interlocuteur principal du client",
      "Suivre le parcours d’un visiteur sur le site actuel",
      "Refaire les interfaces",
      "Rendre le parcours plus simple",
    ],
    tags: ["Gestion de projet", "Relation client", "Refonte", "UX"],
  },
  {
    slug: "biometrie",
    group: "nexa",
    title: "Étude des méthodes biométriques",
    client: "Biométrie",
    context: "Projet d’étude",
    school: "NEXA, Paris",
    period: "Avr. 2025 — Mai 2025",
    year: "2025",
    domain: "Cybersécurité",
    summary: "Comparer les différentes façons de s’authentifier par la biométrie.",
    description: [
      "Un projet fait pendant mon Bachelor Cybersécurité à NEXA.",
      "Le but était de passer en revue les méthodes d’authentification biométrique et de voir, pour chacune, ce qu’elle apporte et où elle coince.",
    ],
    missions: [
      "Chercher les méthodes biométriques qui existent",
      "Comparer leurs points forts et leurs limites",
      "Présenter les résultats",
    ],
    tags: ["Cybersécurité", "Authentification", "Analyse"],
    theme: "terminal",
  },
  {
    slug: "ransomware-wannacry",
    group: "nexa",
    title: "Le ransomware WannaCry",
    client: "WannaCry",
    context: "Projet d’étude",
    school: "NEXA, Paris",
    period: "Déc. 2024 — Janv. 2025",
    year: "2024",
    domain: "Cybersécurité",
    summary: "Comment WannaCry s’est propagé, et comment s’en protéger.",
    description: [
      "Un projet d’étude sur WannaCry, le ransomware qui a bloqué des centaines de milliers d’ordinateurs en 2017.",
      "Fait pendant mon Bachelor Cybersécurité à NEXA. Il fallait comprendre comment il a été mis en place et comment il s’est répandu, puis voir quelles mesures de sécurité permettent de s’en protéger.",
    ],
    missions: [
      "Comprendre comment WannaCry fonctionne et se propage",
      "Retracer son développement",
      "Lister les mesures qui permettent de s’en protéger",
    ],
    tags: ["Cybersécurité", "Ransomware", "Analyse"],
    theme: "terminal",
    terminal: [
      {
        cmd: "cat wannacry.txt",
        out: [
          "type         ransomware",
          "apparition   mai 2017",
          "propagation  faille SMBv1 (EternalBlue)",
          "correctif    MS17-010",
        ],
      },
      { cmd: "ls missions/", out: ["01  Fonctionnement et propagation", "02  Développement", "03  Mesures de protection"] },
    ],
  },
];

// Rangés dans l’ordre des groupes : la numérotation (01, 02…) suit l’ordre d’affichage partout
export const projects = projectGroups.flatMap((g) => allProjects.filter((p) => p.group === g.id));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
