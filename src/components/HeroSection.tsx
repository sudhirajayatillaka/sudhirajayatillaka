import { PROFILE, SPEC_ENTRIES } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
    >
      {/* Primary Bio Frosted Panel */}
      <div className="lg:col-span-8 relative p-gutter-lg sm:p-gutter-xl rounded-lg bg-surface-container/65 backdrop-blur-md border border-outline/50 flex flex-col justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline/30">
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">
              {PROFILE.sheetLabel}
            </span>
            <span className="font-mono text-label-sm text-on-surface-variant">
              {PROFILE.revision}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
          >
            {PROFILE.name}
          </h1>

          <p className="font-title text-title-lg text-on-surface-variant">
            {PROFILE.subtitle}
          </p>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {PROFILE.bio}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-primary text-on-primary font-label text-label-lg border border-primary hover:bg-secondary transition-transform duration-state-change ease-state-change active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Explore projects</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_downward
            </span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-surface-container/60 backdrop-blur-md text-on-surface font-label text-label-lg border border-outline/50 hover:bg-surface-container-high/80 hover:border-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Contact details</span>
          </a>
        </div>
      </div>

      {/* Blueprint Specification Block */}
      <aside
        aria-label="Technical specifications"
        className="lg:col-span-4 p-gutter-lg rounded-lg bg-surface-container/65 backdrop-blur-md border border-outline/50 flex flex-col justify-between gap-gutter-lg"
      >
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-outline/30">
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">
              TITLE BLOCK // SPEC
            </span>
            <span className="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">
              architecture
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md">
            {SPEC_ENTRIES.map((entry, idx) => {
              const isLast = idx === SPEC_ENTRIES.length - 1;
              return (
                <div
                  key={entry.label}
                  className={
                    isLast
                      ? 'flex flex-col gap-gutter-xs pb-gutter-sm border-b border-outline/20 lg:border-b-0 lg:pb-0'
                      : 'flex flex-col gap-gutter-xs pb-gutter-sm border-b border-outline/20'
                  }
                >
                  <dt className="font-mono text-label-sm text-on-surface-variant uppercase">
                    {entry.label}
                  </dt>
                  <dd
                    className={
                      entry.mono
                        ? 'font-mono text-mono-md text-on-surface'
                        : 'font-body text-body-md text-on-surface'
                    }
                  >
                    {entry.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div className="pt-gutter-md border-t border-outline/30 flex items-center justify-between">
          <span className="font-mono text-label-sm text-on-surface-variant">
            STATUS: ACTIVE BUILD
          </span>
          <span className="font-mono text-label-sm text-on-surface">
            SCALE 1:1
          </span>
        </div>
      </aside>
    </section>
  );
}
