import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';

export function ContactSection() {
  const { socials, location } = PORTFOLIO_CONFIG;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!socials.email) return;
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="contact" tabIndex={-1} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-surface/90 p-8 backdrop-blur-md sm:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
                07 // Contact
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Let&apos;s connect &amp; build.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                Open to collaborating on software engineering projects, competitive programming
                discussions, and open-source work. Based in {location}.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.1] bg-canvas px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-violet-accent/50"
                >
                  <span className="inline-flex items-center gap-3">
                    <Github className="h-4 w-4 text-violet-accent" aria-hidden="true" />
                    GitHub — @{PORTFOLIO_CONFIG.githubUsername}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
              )}

              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.1] bg-canvas px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-cyan-accent/50"
                >
                  <span className="inline-flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-cyan-accent" aria-hidden="true" />
                    LinkedIn Profile
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
              )}

              {socials.email && (
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${socials.email}`}
                    className="flex min-h-[48px] flex-1 items-center justify-between rounded-xl border border-white/[0.1] bg-canvas px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-blue-accent/50"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Mail className="h-4 w-4 text-blue-accent" aria-hidden="true" />
                      {socials.email}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-white/[0.1] bg-canvas text-ink-secondary transition-colors hover:text-ink"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-cyan-accent" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              )}

              {socials.resumeUrl && (
                <a
                  href={socials.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.1] bg-canvas px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-white/[0.25]"
                >
                  <span className="inline-flex items-center gap-3">
                    <FileText className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                    Resume (PDF)
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
