import type { Project, TerminalStep } from "../_data/projects";

const pad = (n: number) => String(n).padStart(2, "0");

// Session affichée par défaut : la fiche du projet et ses missions, comme dans un terminal
function defaultSession(p: Project): TerminalStep[] {
  return [
    {
      cmd: "cat projet.txt",
      out: [`titre     ${p.title}`, `contexte  ${p.school ? `${p.context}, ${p.school}` : p.context}`, `période   ${p.period}`],
    },
    { cmd: "ls missions/", out: p.missions.map((m, i) => `${pad(i + 1)}  ${m}`) },
  ];
}

// Visuel « terminal » utilisé à la place de la couverture classique (projets cyber et perso)
export default function TerminalCover({ project, large = false }: { project: Project; large?: boolean }) {
  const session = project.terminal ?? defaultSession(project);
  const all = session.flatMap((step) => [
    { kind: "cmd" as const, text: step.cmd },
    ...(step.out ?? []).map((text) => ({ kind: "out" as const, text })),
  ]);
  // Sur les petites cartes, seules les premières lignes tiennent
  const lines = large ? all : all.slice(0, 8);

  return (
    <div
      className={`terminal relative overflow-hidden rounded-2xl border border-line bg-surface ${
        large ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"
      }`}
    >
      <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="ml-3 truncate font-term text-xs text-muted">sawwan@portfolio: ~/projets/{project.slug}</span>
      </div>

      <div className="cover-inner terminal-scan absolute inset-x-0 bottom-0 top-12">
        <div className="cover-glow" style={{ right: "-20%", bottom: "-45%" }} />
        <div
          className={`relative space-y-1.5 font-term ${
            large ? "p-6 md:p-10 text-sm md:text-base" : "p-5 md:p-6 text-xs md:text-sm"
          }`}
        >
          {lines.map((line, i) => (
            <p
              key={i}
              className={`overflow-hidden text-ellipsis whitespace-pre ${line.kind === "cmd" ? "text-paper" : "text-muted"} ${large ? "fade-up" : ""}`}
              style={large ? { animationDelay: `${500 + i * 110}ms` } : undefined}
            >
              {line.kind === "cmd" && <span className="mr-3 text-accent">$</span>}
              {line.text}
            </p>
          ))}
          <p className={large ? "fade-up" : ""} style={large ? { animationDelay: `${500 + lines.length * 110}ms` } : undefined}>
            <span className="mr-3 text-accent">$</span>
            <span className="terminal-cursor" />
          </p>
        </div>
      </div>

      <span className="eyebrow absolute right-5 top-3.5 hidden sm:block">{project.year}</span>
    </div>
  );
}
