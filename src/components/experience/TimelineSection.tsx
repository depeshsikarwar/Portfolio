import { GraduationCap, Terminal } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';

export function TimelineSection() {
  const { education, experience, technicalActivities } = PORTFOLIO_CONFIG;

  return (
    <section id="experience" tabIndex={-1} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
            06 // Education &amp; Activities
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Academic Background &amp; Technical Journey
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            {education.map((edu, idx) => (
              <article
                key={idx}
                className="rounded-2xl border border-white/[0.08] bg-surface/85 p-6 backdrop-blur-md"
              >
                <div className="flex items-center gap-2.5 text-violet-accent">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider">Education</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{edu.degree}</h3>
                {edu.institution && (
                  <p className="mt-1 text-sm text-ink-secondary">{edu.institution}</p>
                )}
                {edu.expectedGraduation && (
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    Expected Graduation: {edu.expectedGraduation}
                  </p>
                )}
                {edu.academicDetails && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {edu.academicDetails}
                  </p>
                )}
              </article>
            ))}

            {experience.length > 0 &&
              experience.map((exp, idx) => (
                <article
                  key={idx}
                  className="rounded-2xl border border-white/[0.08] bg-surface/85 p-6 backdrop-blur-md"
                >
                  <span className="font-mono text-xs text-cyan-accent">{exp.period}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">{exp.role}</h3>
                  <p className="text-sm text-ink-secondary">{exp.organization}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {exp.description}
                  </p>
                </article>
              ))}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-surface/85 p-6 backdrop-blur-md sm:p-8">
              <div className="flex items-center gap-2.5 text-cyan-accent">
                <Terminal className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Technical Activities
                </span>
              </div>

              <ol className="mt-6 space-y-6 border-l border-white/[0.1] pl-5">
                {technicalActivities.map((activity) => (
                  <li key={activity.title} className="relative">
                    <span
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-cyan-accent bg-canvas"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-violet-accent">
                      {activity.category}
                    </span>
                    <h3 className="mt-1 font-display text-base font-semibold text-ink">
                      {activity.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {activity.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
