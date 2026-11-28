import { PORTFOLIO_CONFIG } from '@/config/portfolio';

export function AboutSection() {
  return (
    <section id="about" tabIndex={-1} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              01 // About
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Engineering practical software with algorithmic rigor.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/[0.08] bg-surface/85 p-6 backdrop-blur-md sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
                {PORTFOLIO_CONFIG.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Core Engineering Focus
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {PORTFOLIO_CONFIG.coreFocus.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-white/[0.08] bg-canvas/80 px-3 py-1.5 font-mono text-xs text-ink-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
