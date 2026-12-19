const signals = [
  {
    tone: "success",
    icon: "✓",
    heading: "Command complete",
    label: "Build · 42.8 seconds",
    title: "Your command passed.",
    command: "cargo test --workspace",
    exitCode: "0",
    status: "Ready for what’s next",
  },
  {
    tone: "failure",
    icon: "!",
    heading: "Command needs attention",
    label: "Tests · 8.4 seconds",
    title: "One test needs a look.",
    command: "npm run test",
    exitCode: "1",
    status: "Review the output",
  },
] as const;

// Classes complètes (et non dynamiques) pour que Tailwind les détecte
const tones = {
  success: {
    card: "before:bg-success/20",
    icon: "border-success/40 bg-success/10 text-success",
    dot: "bg-success",
    ping: "bg-success/60",
    label: "text-success",
    status: "bg-success/10 text-success",
  },
  failure: {
    card: "before:bg-failure/20",
    icon: "border-failure/40 bg-failure/10 text-failure",
    dot: "bg-failure",
    ping: "bg-failure/60",
    label: "text-failure",
    status: "bg-failure/10 text-failure",
  },
} as const;

export default function SignalsSection() {
  return (
    <section
      aria-labelledby="signals-title"
      className="mx-auto max-w-7xl border-t border-paper/10 px-5 py-16 md:px-8 md:py-20"
    >
      {/* En-tête centré */}
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <h2
          id="signals-title"
          className="mt-5 text-[clamp(2.25rem,6vw,4.25rem)] font-medium leading-[1] tracking-[-0.05em] text-paper"
        >
          Success is clear.
          <br />
          <span className="text-muted">So is failure.</span>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Know what happened at a glance, then choose your next move.
        </p>
      </div>

      {/* Cartes */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {signals.map((s) => {
          const t = tones[s.tone];
          return (
            <article
              key={s.tone}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-paper/10 bg-gradient-to-b from-paper/[0.06] to-paper/[0.01] transition before:pointer-events-none before:absolute before:-top-24 before:left-1/2 before:size-64 before:-translate-x-1/2 before:rounded-full before:blur-[90px] ${t.card}`}
            >
              {/* Haut */}
              <div className="relative flex items-center gap-3 px-6 py-5 text-[11px] font-medium uppercase tracking-[0.22em] text-paper/90">
                <span
                  aria-hidden="true"
                  className={`grid size-8 place-items-center rounded-full border text-sm ${t.icon}`}
                >
                  {s.icon}
                </span>
                <span>{s.heading}</span>
                <i aria-hidden="true" className="relative ml-auto flex size-2">
                  <span
                    className={`absolute inline-flex size-full animate-ping rounded-full motion-reduce:animate-none ${t.ping}`}
                  />
                  <span
                    className={`relative inline-flex size-2 rounded-full ${t.dot}`}
                  />
                </i>
              </div>

              {/* Corps */}
              <div className="relative flex-1 border-t border-paper/10 px-6 py-10">
                <span
                  className={`text-[11px] font-medium uppercase tracking-[0.22em] ${t.label}`}
                >
                  {s.label}
                </span>
                <h3 className="mt-4 text-3xl font-medium tracking-tight text-paper sm:text-4xl">
                  {s.title}
                </h3>
                <p className="mt-4 inline-block rounded-lg border border-paper/10 bg-ink/50 px-3 py-1.5 font-mono text-sm text-muted">
                  <span className="mr-2 text-paper/40">$</span>
                  {s.command}
                </p>
              </div>

              {/* Bas */}
              <div className="relative flex items-center justify-between border-t border-paper/10 bg-ink/40 px-6 py-4 text-sm text-muted">
                <span>
                  Exit code{" "}
                  <b className="font-medium text-paper">{s.exitCode}</b>
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${t.status}`}
                >
                  {s.status}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-10 text-center text-sm text-muted">
        Your command output stays in your terminal. DevNotify sends a concise
        completion signal.
      </p>
    </section>
  );
}
