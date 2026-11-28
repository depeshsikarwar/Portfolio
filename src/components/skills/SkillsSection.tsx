import { useState } from 'react';
import { Code2, Cpu, Database, GitBranch, Layers, Server } from 'lucide-react';
import { SKILL_CATEGORIES } from '@/config/skills';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layers,
  backend: Server,
  database: Database,
  fundamentals: Cpu,
  tools: GitBranch,
};

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" tabIndex={-1} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              02 // Technical Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Core Technologies &amp; Foundations
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skill categories">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              aria-pressed={selectedId === 'all'}
              className={`min-h-[36px] rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                selectedId === 'all'
                  ? 'border-violet-accent bg-violet-accent/15 text-ink'
                  : 'border-white/[0.08] bg-surface/80 text-ink-secondary hover:text-ink'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedId(category.id)}
                aria-pressed={selectedId === category.id}
                className={`min-h-[36px] rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                  selectedId === category.id
                    ? 'border-violet-accent bg-violet-accent/15 text-ink'
                    : 'border-white/[0.08] bg-surface/80 text-ink-secondary hover:text-ink'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <article
                key={category.id}
                className="group rounded-xl border border-white/[0.08] bg-surface/85 p-6 backdrop-blur-md transition-colors hover:border-violet-accent/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-canvas text-cyan-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">{category.title}</h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-white/[0.08] bg-canvas/90 px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
