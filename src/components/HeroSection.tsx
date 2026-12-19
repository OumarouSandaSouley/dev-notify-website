import { useState } from "react";
import mascot from "../assets/mascot.png";
import type { IconType } from "react-icons";
import {
  SiGnubash,
  SiZsh,
  SiPowers,
  SiRust,
  SiNpm,
  SiDocker,
} from "react-icons/si";

const tools: { name: string; Icon: IconType }[] = [
  { name: "Bash", Icon: SiGnubash },
  { name: "Zsh", Icon: SiZsh },
  { name: "PowerShell", Icon: SiPowers },
  { name: "Cargo", Icon: SiRust },
  { name: "npm", Icon: SiNpm },
  { name: "Docker", Icon: SiDocker },
];

const usualCommands = ["cargo test", "npm run build", "docker build ."];

const SETUP_COMMAND = "devnotify setup";

const btnBase =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender";

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  async function copySetup() {
    try {
      await navigator.clipboard.writeText(SETUP_COMMAND);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="product"
      aria-labelledby="hero-title"
      className="relative mx-auto flex max-w-7xl flex-col items-center px-5 pb-10 pt-8 text-center md:px-8 md:pt-12"
    >
      {/* Halo d'ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_center,theme(--color-lavender)/18%,transparent_65%)]"
      />

      {/* Titre */}
      <h1
        id="hero-title"
        className="text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.05em] text-paper"
      >
        Keep building.
        <br />
        <span className="bg-gradient-to-b from-paper/70 to-muted/60 bg-clip-text text-transparent">
          Know when it’s done.
        </span>
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        Set up DevNotify once. After that, run your commands exactly as you
        always do and get a clear signal when they finish.
      </p>

      {/* Actions (visibles sans scroll) */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#install"
          className={`${btnBase} group bg-lavender text-ink hover:bg-lavender-bright`}
        >
          Find your install command
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
        <a
          href="https://github.com/OumarouSandaSouley/Dev-Notify"
          className={`${btnBase} group border border-paper/15 text-paper hover:border-lavender hover:text-lavender-bright`}
        >
          Explore on GitHub
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      </div>

      {/* Scène */}
      <div className="mt-14 grid w-full items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
        {/* Gauche : le setup */}
        <div className="text-left lg:max-w-xs">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-lavender">
            One-time setup
          </span>
          <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-paper">
            Install it.
            <br />
            Run setup once.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Right after the install, run a single command. No need to type
            devnotify before each command afterwards.
          </p>

          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-paper/10 bg-ink/60 py-2 pl-4 pr-2">
            <code className="min-w-0 flex-1 truncate font-mono text-sm text-paper">
              <span aria-hidden="true" className="mr-2 text-paper/40">
                $
              </span>
              {SETUP_COMMAND}
            </code>
            <button
              type="button"
              onClick={copySetup}
              aria-label="Copy the setup command"
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender ${
                copied
                  ? "bg-success/15 text-success"
                  : "bg-paper text-ink hover:bg-lavender-bright"
              }`}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? "Setup command copied" : ""}
          </span>
        </div>

        {/* Mascotte (en premier sur mobile) */}
        <div className="relative order-first mx-auto flex size-64 items-center justify-center sm:size-72 lg:order-none lg:size-80">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-lavender/25 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-6 animate-orbit rounded-full border border-paper/10 before:absolute before:left-1/2 before:top-0 before:size-2 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-lavender before:shadow-[0_0_14px_var(--color-lavender)] motion-reduce:animate-none"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-16 animate-orbit-reverse rounded-full border border-paper/5 before:absolute before:bottom-6 before:right-6 before:size-1.5 before:rounded-full before:bg-lavender-bright motion-reduce:animate-none"
          />
          <img
            src={mascot}
            alt="DevNotify mascot, a relaxed bell wearing sunglasses"
            width="256"
            height="256"
            fetchPriority="high"
            className="relative size-48 animate-float object-contain drop-shadow-[0_20px_50px_rgba(177,160,225,0.35)] motion-reduce:animate-none sm:size-56 lg:size-64"
          />
        </div>

        {/* Droite : ensuite, comme d'habitude */}
        <div className="text-left lg:max-w-xs lg:justify-self-end">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-lavender">
            Then, as usual
          </span>
          <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-paper">
            Same commands.
            <br />
            <span className="text-muted">Zero prefix.</span>
          </h2>
          <ul className="mt-5 space-y-2.5 border-l border-lavender/40 pl-5 font-mono text-sm text-paper/90">
            {usualCommands.map((cmd) => (
              <li key={cmd}>
                <span aria-hidden="true" className="mr-2 text-paper/40">
                  $
                </span>
                {cmd}
              </li>
            ))}
          </ul>
          <p className="mt-5 leading-relaxed text-muted">
            Keep your habits. DevNotify handles the signal.
          </p>
        </div>
      </div>

      {/* Bande de compatibilité */}
      <div
        aria-label="Works with your everyday tools"
        className="mt-20 flex w-full flex-col items-center gap-6 border-y border-paper/10 py-8 lg:flex-row lg:justify-between"
      >
        <span className="text-lg text-muted">Works where you build</span>
        <ul className="flex flex-wrap justify-center gap-x-10 gap-y-4">
          {tools.map(({ name, Icon }) => (
            <li
              key={name}
              className="group flex items-center gap-2.5 text-[15px] text-muted transition hover:text-paper"
            >
              <Icon
                aria-hidden="true"
                className="size-5 text-paper/70 transition group-hover:text-lavender-bright"
              />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
