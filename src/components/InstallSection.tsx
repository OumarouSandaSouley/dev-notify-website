import { useState } from "react";
import type { IconType } from "react-icons";
import { SiHomebrew, SiWindsurf, SiNpm, SiRust } from "react-icons/si";

const packages: {
  Icon: IconType;
  platform: string;
  name: string;
  description: string;
  command: string;
  unavailable?: boolean;
}[] = [
  {
    Icon: SiHomebrew,
    platform: "macOS · Linux",
    name: "Homebrew",
    description: "Install the CLI from the DevNotify tap.",
    command: "brew install OumarouSandaSouley/tap/devnotify",
    unavailable: true,
  },
  {
    Icon: SiWindsurf,
    platform: "Windows",
    name: "WinGet",
    description: "Install the CLI from Windows Package Manager.",
    command: "winget install --id DevNotify.CLI --exact --source winget",
    unavailable: true,
  },
  {
    Icon: SiNpm,
    platform: "Node.js 18+",
    name: "npm",
    description: "Use the native CLI launcher from npm.",
    command: "npm install -g @devnotify/cli",
  },
  {
    Icon: SiRust,
    platform: "Rust",
    name: "crates.io",
    description: "Install the CLI directly with Cargo.",
    command: "cargo install devnotify-cli --locked",
  },
];

type Package = (typeof packages)[number];

function InstallCard({
  Icon,
  platform,
  name,
  description,
  command,
  unavailable,
}: Package) {
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="group flex flex-col rounded-3xl border border-paper/10 bg-gradient-to-b from-paper/[0.06] to-paper/[0.01] p-6 transition ">
      <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-xl border border-paper/10 bg-ink/50 text-paper/80 transition group-hover:border-lavender/40 group-hover:text-lavender-bright"
        >
          <Icon className="size-5" />
        </span>
        <span>{platform}</span>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <h3 className="text-2xl font-medium tracking-tight text-paper">
          {name}
        </h3>
        {unavailable && (
          <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2.5 py-1 text-[10px] font-medium text-amber-200">
            Not available yet
          </span>
        )}
      </div>
      <p className="mt-1.5 leading-relaxed text-muted">{description}</p>

      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-paper/10 bg-ink/60 py-2 pl-4 pr-2">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1.5 font-mono text-[13px] text-paper/90 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span aria-hidden="true" className="mr-2 text-paper/40">
            $
          </span>
          {command}
        </code>
        <button
          type="button"
          disabled={unavailable}
          onClick={copyCommand}
          aria-label={`Copy ${name} install command`}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender ${
            copied
              ? "bg-success/15 text-success"
              : "bg-paper text-ink hover:bg-lavender-bright"
          }
          ${unavailable ? "cursor-not-allowed opacity-50" : ""}
          `}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <span className="sr-only" aria-live="polite">
        {copied ? `${name} install command copied` : ""}
      </span>
    </article>
  );
}

export default function InstallSection() {
  return (
    <section
      id="install"
      aria-labelledby="install-title"
      className="mx-auto max-w-7xl border-t border-paper/10 px-5 py-16 md:px-8 md:py-20"
    >
      {/* En-tête */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-lavender">
            <span className="size-1.5 rounded-full bg-lavender shadow-[0_0_12px_var(--color-lavender)]" />
            Your terminal, your way
          </p>
          <h2
            id="install-title"
            className="mt-5 text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.04em] text-paper"
          >
            One tool.
            <br />
            <span className="text-muted">Your package manager.</span>
          </h2>
        </div>
        <p className="leading-relaxed text-muted lg:text-right">
          Pick the route that fits your setup.
          <br />
          Then get back to the work.
        </p>
      </div>

      <p className="mt-8 text-sm text-muted">
        CLI builds: Windows x64 · macOS Apple Silicon and Intel · Linux x86_64.
        Desktop builds: Windows and macOS.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {packages.map((item) => (
          <InstallCard key={item.name} {...item} />
        ))}
      </div>

      {/* Pied */}
      <div className="mt-10 flex flex-col gap-3 border-t border-paper/10 pt-6 text-sm text-muted md:flex-row md:items-center md:gap-4">
        <span>Need a direct download?</span>
        <a
          href="https://github.com/OumarouSandaSouley/Dev-Notify/releases/latest"
          className="group inline-flex items-center gap-2 font-medium text-paper transition hover:text-lavender-bright"
        >
          Browse all release assets
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
        <span className="md:ml-auto">
          Desktop builds are available for Windows and macOS.
        </span>
      </div>
    </section>
  );
}
