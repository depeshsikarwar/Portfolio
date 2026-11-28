import { useEffect, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { OPEN_SOURCE_HIGHLIGHTS } from '@/config/opensource';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';

interface GitHubSummary {
  publicRepos: number;
  profileUrl: string;
}

const CACHE_KEY = 'gh_summary_depeshsikarwar_v1';
const CACHE_TTL_MS = 1000 * 60 * 30;

export function OpenSourceSection() {
  const [ghSummary, setGhSummary] = useState<GitHubSummary | null>(null);

  useEffect(() => {
    let cancelled = false;
    const username = PORTFOLIO_CONFIG.githubUsername;
    if (!username) return;

    try {
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw) as { ts: number; data: GitHubSummary };
        if (Date.now() - cached.ts < CACHE_TTL_MS) {
          setGhSummary(cached.data);
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    fetch(`https://api.github.com/users/${username}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data.public_repos !== 'number') return;
        const summary: GitHubSummary = {
          publicRepos: data.public_repos,
          profileUrl: data.html_url || PORTFOLIO_CONFIG.socials.github,
        };
        setGhSummary(summary);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: summary }));
        } catch {
          // Ignore storage quota errors
        }
      })
      .catch(() => {
        // Fallback silently to verified static links
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="opensource" tabIndex={-1} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              05 // Open Source
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Community &amp; Public Code
            </h2>
            <p className="mt-3 max-w-xl text-base text-ink-secondary">
              Building reusable tooling and contributing clean fixes, tests, and assets across
              public repositories.
            </p>
          </div>

          <a
            href={PORTFOLIO_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-white/[0.12] bg-surface/90 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-white/[0.28]"
          >
            <Github className="h-4 w-4 text-cyan-accent" aria-hidden="true" />
            <span>@{PORTFOLIO_CONFIG.githubUsername}</span>
            {ghSummary && (
              <span className="rounded bg-canvas px-2 py-0.5 font-mono text-xs text-ink-secondary">
                {ghSummary.publicRepos} repos
              </span>
            )}
            <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/85 backdrop-blur-md">
          {OPEN_SOURCE_HIGHLIGHTS.map((item, idx) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-4 px-6 py-5 transition-colors hover:bg-surface-elevated/80 sm:flex-row sm:items-center sm:px-8"
            >
              <div className="flex items-start gap-4 sm:items-center">
                <span className="font-mono text-xs text-ink-muted">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-base font-semibold text-ink transition-colors group-hover:text-cyan-accent">
                      {item.name}
                    </h3>
                    <span className="font-mono text-xs text-violet-accent">{item.scope}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">{item.summary}</p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-ink-muted transition-colors group-hover:text-ink">
                Explore
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
