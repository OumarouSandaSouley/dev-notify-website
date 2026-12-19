import mascot from "../assets/mascot.png";

const footerLinks = [
  { href: "https://github.com/OumarouSandaSouley/Dev-Notify", label: "GitHub" },
  {
    href: "https://github.com/OumarouSandaSouley/Dev-Notify/releases/latest",
    label: "Releases",
  },
  {
    href: "https://github.com/OumarouSandaSouley/Dev-Notify/tree/main/docs",
    label: "Documentation",
  },
];

export default function SiteFooter() {
  return (
    <>
      {/* CTA final */}
      <section
        aria-labelledby="cta-title"
        className="relative mx-auto flex max-w-7xl flex-col items-center border-t border-paper/10 px-5 py-24 text-center md:px-8 md:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[420px] max-w-3xl -translate-y-1/2 rounded-full bg-lavender/15 blur-[120px]"
        />
        <img
          src={mascot}
          alt=""
          width="160"
          height="160"
          loading="lazy"
          className="size-32 object-contain drop-shadow-[0_20px_50px_rgba(177,160,225,0.35)] md:size-40"
        />

        <h2
          id="cta-title"
          className="mt-5 text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[1] tracking-[-0.05em] text-paper"
        >
          Start a task.
          <br />
          <span className="text-muted">Step away with confidence.</span>
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
          DevNotify keeps the signal close while you keep moving.
        </p>
        <a
          href="#install"
          className="group mt-9 inline-flex items-center justify-center gap-2.5 rounded-full bg-lavender px-7 py-4 text-[15px] font-medium text-ink transition hover:bg-lavender-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
        >
          Choose your install
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <a
            href="#top"
            aria-label="DevNotify, back to top"
            className="flex items-center gap-2.5 text-lg font-medium tracking-tight text-paper"
          >
            <img
              src={mascot}
              alt=""
              width="24"
              height="24"
              className="size-6"
            />
            <span>devnotify</span>
          </a>

          <span className="text-sm text-muted">
            Made for the long-running parts of your day.
          </span>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
          >
            {footerLinks.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                className="text-muted transition hover:text-lavender-bright"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-paper/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
            <span>DevNotify · MIT License</span>
            <span>
              Created by{" "}
              <a
                href="https://oumarouss.site"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-paper underline decoration-paper/30 underline-offset-4 transition hover:text-lavender-bright hover:decoration-lavender-bright"
              >
                Oumarou Sanda Souley
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
