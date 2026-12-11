import { FiActivity, FiBookOpen, FiTarget } from "react-icons/fi";
import ContactCTA from "../_components/ContactCTA";
import PageHeader from "../_components/PageHeader";
import { parcours } from "../_data/site";

export const metadata = {
  title: "À propos",
  description: "Le parcours de Sawwan Akrour, étudiant en développement web à l’IIM.",
};

const interests = [
  { icon: FiBookOpen, title: "Enseignement", text: "Je donne des cours, surtout de maths." },
  { icon: FiActivity, title: "Natation", text: "Ça demande de la régularité, et ça vide la tête." },
  { icon: FiTarget, title: "Tennis", text: "Un sport où on réfléchit autant qu’on court." },
];

export default function AProposPage() {
  return (
    <>
      <PageHeader eyebrow="À propos" title="Un peu sur moi." />

      {/* PRÉSENTATION */}
      <section className="container-x pb-24 md:pb-32 grid gap-8 md:grid-cols-12">
        <p className="eyebrow section-label md:col-span-4" data-reveal>
          Présentation
        </p>
        <div className="md:col-span-8 space-y-8">
          <p data-reveal="1" className="font-display text-2xl md:text-4xl font-semibold leading-tight tracking-tight">
            Je n’ai pas commencé par le web : j’ai passé ma première année d’études en cybersécurité.
          </p>
          <p data-reveal="2" className="text-lg text-paper/75 leading-relaxed">
            Ensuite je suis passé au développement web, à l’IIM, où je suis aujourd’hui en deuxième année. De la
            cybersécurité, j’ai gardé le réflexe de me demander ce qui peut mal tourner quand j’écris du code.
          </p>
          <p data-reveal="3" className="text-lg text-paper/75 leading-relaxed">
            Je cherche un stage en développement web, pour passer des projets d’école à des projets en
            entreprise.
          </p>
        </div>
      </section>

      {/* PARCOURS */}
      <section className="container-x pb-24 md:pb-32 grid gap-8 md:grid-cols-12">
        <h2 className="eyebrow section-label md:col-span-4" data-reveal>
          Parcours
        </h2>
        <ol className="md:col-span-8 border-t border-line">
          {parcours.map((step, i) => (
            <li
              key={step.title}
              data-reveal={String(i + 1)}
              className="grid gap-2 md:grid-cols-[10rem_1fr] md:gap-8 py-8 border-b border-line"
            >
              <span className="font-mono text-xs text-muted pt-2">{step.period}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-1 text-muted">{step.school}</p>
                {step.detail && <p className="mt-1 text-sm text-muted">{step.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CENTRES D'INTÉRÊT */}
      <section className="container-x pb-28 md:pb-40 grid gap-8 md:grid-cols-12">
        <h2 className="eyebrow section-label md:col-span-4" data-reveal>
          En dehors du code
        </h2>
        <ul className="md:col-span-8 grid gap-4 sm:grid-cols-3">
          {interests.map(({ icon: Icon, title, text }, i) => (
            <li key={title} data-reveal={String(i + 1)} className="lift rounded-2xl border border-line bg-surface p-7">
              <Icon className="lift-icon text-2xl text-accent" aria-hidden="true" />
              <h3 className="mt-8 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <ContactCTA />
    </>
  );
}
