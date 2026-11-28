import { Award, Code, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  COMPETITIVE_FOCUS,
  COMPETITIVE_PLATFORMS,
} from '@/config/achievements';

export function AchievementsSection() {
  const prominent = ACHIEVEMENTS.find((a) => a.prominent);
  const secondary = ACHIEVEMENTS.filter((a) => !a.prominent);
  const configuredPlatforms = COMPETITIVE_PLATFORMS.filter((p) => p.url);

  return (
    <section id="achievements" tabIndex={-1} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
            04 // Achievements &amp; Competitive Programming
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Competitive Programming &amp; Recognition
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {prominent && (
            <article className="relative overflow-hidden rounded-2xl border border-violet-accent/40 bg-gradient-to-br from-surface-elevated via-surface to-navy p-8 backdrop-blur-md lg:col-span-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-accent/40 bg-violet-accent/15 text-violet-accent">
                  <Trophy className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-md border border-violet-accent/30 bg-violet-accent/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-violet-accent">
                  {prominent.badge}
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {prominent.title}
              </h3>
              <p className="mt-2 font-mono text-sm text-cyan-accent">{prominent.subtitle}</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                {prominent.description}
              </p>
            </article>
          )}

          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondary.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-white/[0.08] bg-surface/85 p-6 backdrop-blur-md"
              >
                <div className="flex items-center gap-2.5 text-cyan-accent">
                  <Award className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider">{item.badge}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-violet-accent">{item.subtitle}</p>
                {item.organization && (
                  <p className="mt-1 text-xs text-ink-muted">{item.organization}</p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </article>
            ))}

            <article className="rounded-2xl border border-white/[0.08] bg-surface/85 p-6 backdrop-blur-md">
              <div className="flex items-center gap-2.5 text-blue-accent">
                <Code className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Problem-Solving Practice
                </span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {COMPETITIVE_FOCUS.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-md border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {topic}
                  </li>
                ))}
              </ul>

              {configuredPlatforms.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3 border-t border-white/[0.08] pt-4">
                  {configuredPlatforms.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-cyan-accent hover:underline"
                    >
                      {platform.name}
                    </a>
                  ))}
                </div>
              )}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
