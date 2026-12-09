import { FOCUS_AREAS } from '../data/portfolioData';

export function FocusSection() {
  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
    >
      <div className="lg:col-span-4 p-gutter-lg rounded-lg bg-surface-container/60 backdrop-blur-md border border-outline/45 flex flex-col gap-gutter-sm">
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">
          SECTION 02 // CAPABILITIES
        </span>
        <h2
          id="focus-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
        >
          Engineering Focus
        </h2>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          Bridging low-level microcontroller code with wireless protocols and physical actuation.
        </p>
      </div>

      <div className="lg:col-span-8 flex flex-col gap-gutter-md">
        {FOCUS_AREAS.map((area) => (
          <article
            key={area.spec}
            className="flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-surface-container/65 backdrop-blur-md border border-outline/45 text-on-surface"
          >
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-on-surface" aria-hidden="true">
                  {area.icon}
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  {area.title}
                </h3>
              </div>
              <span className="font-mono text-label-sm text-on-surface-variant">
                {area.spec}
              </span>
            </header>

            <p className="font-body text-body-md text-on-surface-variant">
              {area.description}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              {area.chips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-surface-container/60 backdrop-blur-md text-on-surface-variant font-mono text-label-sm border border-outline/40"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    {chip.icon}
                  </span>
                  <span>{chip.label}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
