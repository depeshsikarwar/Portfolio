import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Progressive light-dismiss fallback when closedby="any" is unsupported
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-[min(92vw,44rem)] rounded-2xl text-ink shadow-2xl"
    >
      {project && (
        <div className="overflow-y-auto rounded-2xl border border-white/[0.12] bg-surface p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-accent">
                Project {project.index} // {project.status}
              </p>
              <h1
                id="project-modal-title"
                className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl"
              >
                {project.name}
              </h1>
              <p className="mt-1 text-sm text-ink-secondary">{project.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/[0.1] bg-canvas text-ink-secondary transition-colors hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Problem
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.problem}</p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Engineering Solution
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.solution}</p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Implemented Capabilities
              </h2>
              <ul className="mt-3 space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-accent"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Technology Stack
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-canvas transition-colors hover:bg-violet-accent"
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
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.12] bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-white/[0.24]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
