import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Compass, Github, Linkedin, Search, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_CONFIG } from '@/config/portfolio';
import { PROJECTS } from '@/config/projects';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  group: 'Sections' | 'Projects' | 'Links';
  href: string;
  external?: boolean;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');

  const actions = useMemo<PaletteAction[]>(() => {
    const list: PaletteAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: `Go to ${item.label}`,
      group: 'Sections',
      href: item.href,
    }));

    PROJECTS.forEach((p) => {
      if (p.liveUrl) {
        list.push({
          id: `proj-${p.id}`,
          label: `${p.name} — Live Demo`,
          group: 'Projects',
          href: p.liveUrl,
          external: true,
        });
      }
    });

    if (PORTFOLIO_CONFIG.socials.github) {
      list.push({
        id: 'link-github',
        label: 'Open GitHub Profile',
        group: 'Links',
        href: PORTFOLIO_CONFIG.socials.github,
        external: true,
      });
    }
    if (PORTFOLIO_CONFIG.socials.linkedin) {
      list.push({
        id: 'link-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Links',
        href: PORTFOLIO_CONFIG.socials.linkedin,
        external: true,
      });
    }
    if (PORTFOLIO_CONFIG.socials.resumeUrl) {
      list.push({
        id: 'link-resume',
        label: 'View Resume',
        group: 'Links',
        href: PORTFOLIO_CONFIG.socials.resumeUrl,
        external: true,
      });
    }

    return list;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setQuery('');
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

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

  const handleSelect = (action: PaletteAction) => {
    dialogRef.current?.close();
    if (action.external) {
      window.open(action.href, '_blank', 'noopener,noreferrer');
    } else {
      const target = document.querySelector(action.href);
      if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: 'smooth' });
        target.focus({ preventScroll: true });
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-palette-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-[min(92vw,34rem)] rounded-2xl text-ink shadow-2xl"
    >
      <div className="overflow-hidden rounded-2xl border border-white/[0.12] bg-surface">
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
          <Search className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          <h1 id="command-palette-title" className="visually-hidden">
            Command Palette
          </h1>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or link..."
            aria-label="Search commands"
            autoFocus
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close command palette"
            className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-md text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-ink-muted">No matching actions.</li>
          ) : (
            filtered.map((action) => (
              <li key={action.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(action)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink"
                >
                  <span className="inline-flex items-center gap-2.5">
                    {action.id === 'link-github' ? (
                      <Github className="h-4 w-4 text-violet-accent" aria-hidden="true" />
                    ) : action.id === 'link-linkedin' ? (
                      <Linkedin className="h-4 w-4 text-cyan-accent" aria-hidden="true" />
                    ) : (
                      <Compass className="h-4 w-4 text-blue-accent" aria-hidden="true" />
                    )}
                    <span>{action.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                    {action.group}
                    {action.external && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </dialog>
  );
}
