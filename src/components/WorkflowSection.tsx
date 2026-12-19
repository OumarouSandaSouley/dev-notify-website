const terminalLines = [
  { prompt: true, text: "devnotify cargo test --workspace" },
  { tone: "muted", text: "Starting command and watching for completion…" },
  { text: "running 42 tests" },
  { tone: "success", text: "test result: ok. 42 passed; 0 failed" },
  { tone: "success", text: "✓ Command finished successfully in 42.8s" },
] as const;

const steps = [
  {
    number: "01",
    title: "Run it your way",
    text: "Start a command through the DevNotify CLI in the terminal you already use.",
  },
  {
    number: "02",
    title: "Keep doing your thing",
    text: "DevNotify follows the process while you switch tasks or step away.",
  },
  {
    number: "03",
    title: "Get a clear signal",
    text: "See whether it finished successfully or needs your attention.",
  },
];

const toneClass = {
  muted: "text-muted",
  success: "text-success",
} as const;

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      aria-labelledby="workflow-title"
      className="mx-auto max-w-7xl border-t border-paper/10 px-5 py-20 md:px-8 md:py-28"
    >
      {/* En-tête */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-lavender">
            <span className="size-1.5 rounded-full bg-lavender shadow-[0_0_12px_var(--color-lavender)]" />
            The flow
          </p>
          <h2
            id="workflow-title"
            className="mt-5 text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.04em] text-paper"
          >
            From a running command
            <br />
            <span className="text-muted">to a clear signal.</span>
          </h2>
        </div>
        <p className="leading-relaxed text-muted lg:text-right">
          No polling. No lost output.
          <br />
          Just your command, with a finish line.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        {/* Fenêtre terminal */}
        <div className="overflow-hidden rounded-3xl border border-paper/10 bg-gradient-to-b from-paper/[0.05] to-paper/[0.01] shadow-[0_40px_100px_-40px_rgba(177,160,225,0.3)]">
          {/* Barre de fenêtre */}
          <div className="flex items-center gap-4 border-b border-paper/10 px-5 py-3.5 text-xs text-muted">
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="size-2.5 rounded-full bg-failure/80" />
              <i className="size-2.5 rounded-full bg-lavender/80" />
              <i className="size-2.5 rounded-full bg-success/80" />
            </span>
            <span className="truncate font-mono">~/projects/devnotify</span>
            <span className="ml-auto rounded-md border border-paper/10 px-2 py-0.5 font-mono">
              zsh
            </span>
          </div>

          {/* Contenu */}
          <div
            aria-label="Example terminal session"
            className="overflow-x-auto px-5 py-6 font-mono text-[13px] leading-8 sm:text-sm"
          >
            {terminalLines.map((line, i) => (
              <p key={i} className="flex gap-5 whitespace-nowrap">
                <span
                  aria-hidden="true"
                  className="w-4 shrink-0 select-none text-right text-paper/25"
                >
                  {i + 1}
                </span>
                <span
                  className={
                    "tone" in line ? toneClass[line.tone] : "text-paper"
                  }
                >
                  {"prompt" in line && (
                    <span className="mr-2 text-muted">$</span>
                  )}
                  {line.text}
                </span>
              </p>
            ))}
            {/* Curseur */}
            <p className="flex gap-5" aria-hidden="true">
              <span className="w-4 shrink-0 text-right text-paper/25">
                {terminalLines.length + 1}
              </span>
              <span className="mt-2 h-4 w-2 animate-pulse bg-lavender motion-reduce:animate-none" />
            </p>
          </div>

          {/* Pied */}
          <div className="flex items-center justify-between border-t border-paper/10 bg-ink/40 px-5 py-4 text-sm text-muted">
            <span className="flex items-center gap-2.5">
              <i className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </i>
              Notification sent
            </span>
            <span>
              Exit code <b className="font-medium text-paper">0</b>
            </span>
          </div>
        </div>

        {/* Étapes */}
        <div className="flex flex-col justify-center">
          {steps.map(({ number, title, text }) => (
            <article
              key={number}
              className="group flex gap-5 border-b border-paper/10 py-7 first:pt-0"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-paper/20 font-mono text-sm text-paper transition group-hover:border-lavender group-hover:text-lavender-bright">
                {number}
              </span>
              <div>
                <h3 className="text-xl font-medium tracking-tight text-paper">
                  {title}
                </h3>
                <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
              </div>
            </article>
          ))}

          <a
            href="https://github.com/OumarouSandaSouley/Dev-Notify/tree/main/docs"
            className="group mt-8 inline-flex items-center gap-2 self-start text-[15px] font-medium text-paper transition hover:text-lavender-bright"
          >
            Explore the workflow
            <span
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
