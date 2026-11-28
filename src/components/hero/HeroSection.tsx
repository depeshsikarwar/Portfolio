import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';

export function HeroSection() {
  const { name, headline, subheadline, tagline, intro, socials } = PORTFOLIO_CONFIG;

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative flex min-h-[calc(100svh-4rem)] items-center py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl rounded-2xl border border-white/[0.06] bg-canvas/65 p-6 backdrop-blur-sm sm:border-none sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
          <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" aria-hidden="true" />
            {tagline}
          </p>

          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {name}
          </h1>

          <p className="mt-4 font-display text-lg font-medium text-ink-secondary sm:text-xl">
            {headline}
          </p>
          <p className="mt-1 font-mono text-xs text-violet-accent sm:text-sm">{subheadline}</p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-violet-accent"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-surface/80 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-white/[0.28] hover:bg-surface-elevated"
            >
              <Mail className="h-4 w-4 text-cyan-accent" aria-hidden="true" />
              Contact Me
            </a>

            {socials.resumeUrl && (
              <a
                href={socials.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-surface/80 px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-white/[0.28] hover:text-ink"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-ink-secondary">
            {socials.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {socials.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>

          <div className="mt-14 hidden items-center gap-2 font-mono text-xs text-ink-muted sm:inline-flex">
            <ArrowDown className="h-3.5 w-3.5 text-cyan-accent" aria-hidden="true" />
            <span>Scroll to disassemble core &amp; explore</span>
          </div>
        </div>
      </div>
    </section>
  );
}
