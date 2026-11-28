import { useState } from 'react';
import { ArrowUpRight, Github, Maximize2 } from 'lucide-react';
import { PROJECTS } from '@/config/projects';
import type { ProjectItem } from '@/types/portfolio';
import { ProjectModal } from './ProjectModal';

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  if (project.screenshotUrl) {
    return (
      <img
        src={project.screenshotUrl}
        alt={`${project.name} application preview`}
        loading="lazy"
        className="h-52 w-full object-cover object-top"
      />
    );
  }

  const accentColor = project.accent === 'violet' ? '#d4b483' : '#d6d2c8';

  return (
    <div
      className="relative flex h-52 w-full flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-canvas p-5"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[11px] text-ink-muted">
          SYS // {project.name.toUpperCase()}
        </span>
      </div>

      {/* Architectural schematic diagram */}
      <svg viewBox="0 0 360 110" className="my-auto h-28 w-full" fill="none">
        <rect x="8" y="14" width="94" height="82" rx="6" stroke="#262b3a" strokeWidth="1.2" />
        <rect x="18" y="26" width="52" height="6" rx="2" fill={accentColor} fillOpacity="0.8" />
        <rect x="18" y="40" width="72" height="4" rx="2" fill="#2a3142" />
        <rect x="18" y="50" width="60" height="4" rx="2" fill="#2a3142" />
        <rect x="18" y="68" width="44" height="16" rx="3" stroke={accentColor} strokeOpacity="0.5" />

        <path d="M104 55 H132" stroke={accentColor} strokeWidth="1.2" strokeDasharray="3 3" />

        <rect x="134" y="14" width="94" height="82" rx="6" stroke="#262b3a" strokeWidth="1.2" />
        <circle cx="181" cy="48" r="18" stroke={accentColor} strokeWidth="1.5" />
        <circle cx="181" cy="48" r="6" fill={accentColor} />
        <rect x="150" y="76" width="62" height="5" rx="2" fill="#2a3142" />

        <path d="M230 55 H258" stroke="#b39567" strokeWidth="1.2" strokeDasharray="3 3" />

        <rect x="260" y="14" width="92" height="82" rx="6" stroke="#27272a" strokeWidth="1.2" />
        <rect x="272" y="28" width="68" height="10" rx="2" fill="#18181d" stroke="#323238" />
        <rect x="272" y="46" width="68" height="10" rx="2" fill="#18181d" stroke="#323238" />
        <rect x="272" y="64" width="46" height="10" rx="2" fill="#d4b483" fillOpacity="0.35" />
      </svg>

      <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
        <span>{project.stack.slice(0, 3).join(' · ')}</span>
        <span>{project.status}</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" tabIndex={-1} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
            03 // Featured Projects
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Selected Engineering Work
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-secondary">
            Practical software systems built across full-stack web engineering and financial
            technology workflows.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/90 backdrop-blur-md transition-colors hover:border-white/[0.18]"
            >
              <ProjectVisualPreview project={project} />

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-violet-accent">
                    PROJECT {project.index}
                  </span>
                  <span className="rounded-md border border-white/[0.08] bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-ink">{project.name}</h3>
                <p className="mt-1 text-sm font-medium text-cyan-accent">{project.subtitle}</p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {project.shortDescription}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-surface-elevated px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    View Details
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-canvas px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-white/[0.24] hover:text-ink"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} GitHub repository`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-canvas px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-white/[0.24] hover:text-ink"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
