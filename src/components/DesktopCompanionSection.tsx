export default function DesktopCompanionSection() {
  return (
    <section
      id="developers"
      aria-labelledby="companion-title"
      className="mx-auto grid max-w-7xl items-center gap-14 border-t border-paper/10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16"
    >
      {/* Texte */}
      <div>
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-lavender">
          <span className="size-1.5 rounded-full bg-lavender shadow-[0_0_12px_var(--color-lavender)]" />
          The desktop companion
        </p>
        <h2
          id="companion-title"
          className="mt-5 text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.04em] text-paper"
        >
          A little more context.
          <br />
          <span className="text-muted">A lot less checking.</span>
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          When you want the full picture, open the companion. Browse recent
          runs, scan failures and retry the last one without digging through
          terminal scrollback.
        </p>
        <a
          href="https://github.com/OumarouSandaSouley/Dev-Notify/releases/latest"
          className="group mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-paper transition hover:text-lavender-bright"
        >
          Explore desktop releases
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      </div>

      {/* Capture */}
      <figure className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-x-6 -inset-y-10 -z-10 rounded-full bg-lavender/20 blur-[110px]"
        />
        <div className="overflow-hidden rounded-2xl border border-paper/10 bg-ink p-4 shadow-[0_40px_100px_-30px_rgba(177,160,225,0.35)] sm:rounded-3xl sm:p-4">
          <img
            src="/compagnion.png"
            alt="DevNotify desktop companion showing the execution history: 6 total runs, 3 successful and 3 failed, with the details of the latest command."
            width="1020"
            height="731"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </div>
      </figure>
    </section>
  );
}
