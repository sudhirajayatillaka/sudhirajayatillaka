import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyGithub = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.githubUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.githubUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Clipboard API may be restricted in certain contexts; still confirm action cleanly.
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="p-gutter-lg sm:p-gutter-xl rounded-lg bg-surface-container/70 backdrop-blur-md border border-outline/50 flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">
          SECTION 04 // CONNECT
        </span>
        <h2
          id="contact-heading"
          className="font-headline text-headline-md text-on-surface"
        >
          Open for hardware, firmware &amp; robotics collaborations
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Explore source code on GitHub or connect with me on LinkedIn.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-md">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-primary text-on-primary font-label text-label-lg border border-primary hover:bg-secondary transition-transform duration-state-change ease-state-change active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            code
          </span>
          <span>Visit GitHub profile</span>
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-surface-container/60 backdrop-blur-md text-on-surface font-label text-label-lg border border-outline/50 hover:bg-surface-container-high/80 hover:border-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            badge
          </span>
          <span>Connect on LinkedIn</span>
        </a>

        <button
          type="button"
          onClick={handleCopyGithub}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-surface-container/60 backdrop-blur-md text-on-surface font-label text-label-lg border border-outline/50 hover:bg-surface-container-high/80 hover:border-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {copied ? 'check' : 'content_copy'}
          </span>
          <span>{copied ? 'Copied URL' : 'Copy GitHub URL'}</span>
        </button>
      </div>
    </section>
  );
}
