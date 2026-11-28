import { PORTFOLIO_CONFIG } from '@/config/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-canvas/90 py-8 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {PORTFOLIO_CONFIG.name}. Open-source MIT License.
        </p>
        <p className="font-mono">
          Press <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-ink-secondary">⌘K</kbd>{' '}
          to navigate
        </p>
      </div>
    </footer>
  );
}
