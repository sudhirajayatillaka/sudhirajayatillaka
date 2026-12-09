import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#about', label: '01. ABOUT' },
  { href: '#focus', label: '02. FOCUS' },
  { href: '#projects', label: '03. PROJECTS' },
  { href: '#contact', label: '04. CONTACT' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 bg-surface/75 backdrop-blur-lg border-b border-outline/40">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#about"
          className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-primary text-on-primary font-mono text-label-sm">
            {PROFILE.initials}
          </span>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface leading-none whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="font-mono text-label-sm text-on-surface-variant whitespace-nowrap">
              {PROFILE.departmentCode}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-label-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface-container/60 backdrop-blur-md text-on-surface font-label text-label-lg border border-outline/50 hover:bg-surface-container-high/80 hover:border-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              badge
            </span>
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary text-on-primary font-label text-label-lg border border-primary hover:bg-secondary transition-transform duration-state-change ease-state-change active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              code
            </span>
            <span>GitHub</span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container/60 backdrop-blur-md text-on-surface border border-outline/50 hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline/30 bg-surface-container/85 backdrop-blur-lg px-gutter-md py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-label-sm text-on-surface-variant hover:text-on-surface py-gutter-xs"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-gutter-xs font-mono text-label-sm text-on-surface pt-gutter-xs border-t border-outline/30"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                badge
              </span>
              <span>LINKEDIN PROFILE</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
