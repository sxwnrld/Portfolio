import { FiSearch } from "react-icons/fi";

type Option = { id: string; label: string; count: number };

type Props = {
  options: Option[];
  value: string;
  query: string;
  // Le filtre ne garde aucun état : il prévient le parent de chaque choix
  onChange: (id: string) => void;
  onQueryChange: (query: string) => void;
};

export const ALL = "all";

export default function ProjectFilter({ options, value, query, onChange, onQueryChange }: Props) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div role="group" aria-label="Filtrer par cadre" className="flex flex-wrap gap-3">
        {options.map((o) => {
          const active = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => onChange(o.id)}
              aria-pressed={active}
              className={`rounded-full border px-5 py-2.5 text-sm transition-colors duration-300 ${
                active ? "border-accent bg-accent text-ink" : "border-line-strong text-paper hover:border-paper"
              }`}
            >
              {o.label}
              <span className={`ml-2 font-mono text-xs ${active ? "text-ink/70" : "text-muted"}`}>{o.count}</span>
            </button>
          );
        })}
      </div>

      <label className="relative block md:w-72">
        <span className="sr-only">Rechercher un projet</span>
        <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Rechercher…"
          className="w-full rounded-full border border-line-strong bg-surface py-2.5 pl-11 pr-5 text-sm text-paper placeholder:text-muted outline-none transition-colors duration-300 focus:border-accent"
        />
      </label>
    </div>
  );
}
