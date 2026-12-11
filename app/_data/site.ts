import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaVuejs, FaNodeJs, FaPhp, FaPython, FaGit, FaDocker } from "react-icons/fa";
import { SiTailwindcss, SiSymfony, SiGithub, SiComposer, SiWordpress } from "react-icons/si";

export const site = {
  firstName: "Sawwan",
  lastName: "Akrour",
  role: "Étudiant en développement web",
  email: "sawwan7555@gmail.com",
  location: "Île-de-France",
  socials: [
    { label: "GitHub", handle: "@sxwnrld", href: "https://github.com/sxwnrld" },
    { label: "LinkedIn", handle: "Sawwan Akrour", href: "https://www.linkedin.com/in/sawwan-akrour-03142832b/" },
  ],
};

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/projets", label: "Projets" },
  { href: "/competences", label: "Compétences" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

// color : couleur de la marque, éclaircie si elle est trop sombre sur fond noir
export const skillCategories = [
  {
    title: "Front-End",
    description: "Tout ce qui se passe dans le navigateur.",
    skills: [
      { icon: FaHtml5, name: "HTML5", color: "#E34F26" },
      { icon: FaCss3Alt, name: "CSS3", color: "#2D8CDB" },
      { icon: FaJs, name: "JavaScript", color: "#F7DF1E" },
      { icon: FaReact, name: "React", color: "#61DAFB" },
      { icon: FaVuejs, name: "Vue.js", color: "#42B883" },
      { icon: SiTailwindcss, name: "TailwindCSS", color: "#38BDF8" },
    ],
  },
  {
    title: "Back-End",
    description: "Côté serveur et base de données.",
    skills: [
      { icon: FaNodeJs, name: "Node.js", color: "#6CC24A" },
      { icon: FaPhp, name: "PHP", color: "#8892BF" },
      { icon: SiSymfony, name: "Symfony", color: "#F2F1EC" },
      { icon: SiWordpress, name: "WordPress", color: "#4A9FD8" },
      { icon: FaPython, name: "Python", color: "#4B8BBE" },
    ],
  },
  {
    title: "Outils",
    description: "Pour versionner et gérer mon code.",
    skills: [
      { icon: FaGit, name: "Git", color: "#F05032" },
      { icon: SiGithub, name: "GitHub", color: "#F2F1EC" },
      { icon: SiComposer, name: "Composer", color: "#C49A6C" },
      { icon: SiSymfony, name: "Symfony CLI", color: "#F2F1EC" },
      { icon: FaDocker, name: "Docker", color: "#2496ED" },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills.map((s) => s.name));

export const softSkills = ["Écoute active", "Communication", "Relationnel", "Curiosité", "Travail en équipe"];

export const parcours = [
  {
    period: "2025 — 2026",
    title: "Bachelor 2 — Développement Web",
    school: "IIM, Nanterre",
  },
  {
    period: "2024 — 2025",
    title: "Bachelor 1 — Cybersécurité",
    school: "NEXA, Paris",
  },
  {
    period: "2023 — 2024",
    title: "Baccalauréat général",
    school: "Lycée Albert Camus, Bois-Colombes",
    detail: "Spécialités maths, physique, maths expertes",
  },
];
