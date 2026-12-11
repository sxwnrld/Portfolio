"use client";

import Link from "next/link";
import { useState } from "react";
import { projectGroups, type Project } from "../_data/projects";
import Arrow from "./Arrow";
import ProjectCover from "./ProjectCover";
import ProjectFilter, { ALL } from "./ProjectFilter";

// Recherche insensible à la casse et aux accents
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

// Nombre de colonnes selon la taille du groupe : chaque groupe a sa propre mise en page
const columns = (n: number) => (n >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2");

function ProjectCard({ project, cover, delay, wide = false }: { project: Project; cover: number; delay: number; wide?: boolean }) {
  return (
    <Link
      href={`/projets/${project.slug}`}
      className={`group block fade-up ${wide ? "md:grid md:grid-cols-2 md:items-center md:gap-12" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <ProjectCover project={project} index={cover} />
      <div className={`flex items-start justify-between gap-6 ${wide ? "mt-6 md:mt-0" : "mt-6"}`}>
        <div>
          <p className="eyebrow">{project.school ? `${project.context} · ${project.school}` : project.context}</p>
          <h3 className={`mt-3 font-display font-semibold tracking-tight ${wide ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}>
            <span className="title-underline">{project.title}</span>
          </h3>
          <p className="mt-3 text-paper/70">{project.summary}</p>
        </div>
        <Arrow className="text-2xl mt-1" />
      </div>
    </Link>
  );
}

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [group, setGroup] = useState(ALL);
  const [query, setQuery] = useState("");

  const options = [
    { id: ALL, label: "Tous", count: projects.length },
    ...projectGroups.map((g) => ({ id: g.id, label: g.label, count: projects.filter((p) => p.group === g.id).length })),
  ];

  const q = normalize(query.trim());
  const matches = (p: Project) => !q || normalize([p.title, p.client, p.summary, ...p.tags].join(" ")).includes(q);

  const sections = projectGroups
    .filter((g) => group === ALL || g.id === group)
    .map((g) => ({ ...g, items: projects.filter((p) => p.group === g.id && matches(p)) }))
    .filter((g) => g.items.length > 0);
  const total = sections.reduce((n, g) => n + g.items.length, 0);

  const reset = () => {
    setGroup(ALL);
    setQuery("");
  };

  return (
    <section className="container-x pb-28 md:pb-40">
      <ProjectFilter options={options} value={group} query={query} onChange={setGroup} onQueryChange={setQuery} />

      <p className="mt-8 eyebrow" aria-live="polite">
        {total} projet{total > 1 ? "s" : ""}
      </p>

      {total > 0 ? (
        <div className="mt-14 space-y-24 md:space-y-32">
          {sections.map((g) => (
            <section key={g.id} aria-labelledby={`groupe-${g.id}`}>
              <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-b border-line pb-6">
                <h2 id={`groupe-${g.id}`} className="font-display text-3xl md:text-5xl font-bold tracking-tight">
                  {g.label}
                </h2>
                <p className="max-w-sm text-paper/70 md:text-right">{g.intro}</p>
              </div>

              {g.items.length === 1 ? (
                <div className="mt-10">
                  <ProjectCard project={g.items[0]} cover={projects.indexOf(g.items[0])} delay={0} wide />
                </div>
              ) : (
                <div className={`mt-10 grid gap-x-8 gap-y-16 ${columns(g.items.length)}`}>
                  {g.items.map((p, i) => (
                    <ProjectCard key={p.slug} project={p} cover={projects.indexOf(p)} delay={i * 80} />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-line bg-surface p-10 md:p-14">
          <p className="font-display text-2xl md:text-3xl font-semibold tracking-tight">Aucun projet trouvé.</p>
          <p className="mt-3 text-paper/70">Essayez un autre mot-clé ou un autre filtre.</p>
          <button type="button" onClick={reset} className="group btn btn-ghost mt-8">
            Réinitialiser les filtres <Arrow />
          </button>
        </div>
      )}
    </section>
  );
}
