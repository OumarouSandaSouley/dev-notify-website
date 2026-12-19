import { useState } from "react";
import mascot from "../assets/mascot.png";

const links = [
  { href: "#product", label: "Product" },
  { href: "#workflow", label: "How it works" },
  { href: "#developers", label: "For developers" },
  {
    href: "https://github.com/OumarouSandaSouley/Dev-Notify/tree/main/docs",
    label: "Docs",
  },
];

const ctaClass =
  "group inline-flex items-center gap-2.5 rounded-full bg-paper px-6 py-3 text-[15px] font-medium text-ink transition hover:bg-lavender-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-50 border-b border-paper/5 bg-ink/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8">
        {/* Brand */}
        <a
          href="#top"
          aria-label="DevNotify home"
          className="flex items-center gap-2.5 text-2xl font-medium tracking-tight text-paper"
        >
          <img src={mascot} alt="" width="32" height="32" className="size-8" />
          <span>devnotify</span>
        </a>

        {/* Navigation */}
        <nav
          id="site-nav"
          aria-label="Main navigation"
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-0 top-full flex-col gap-1 border-b border-paper/5 bg-ink/95 p-5 backdrop-blur-xl md:static md:flex md:flex-row md:items-center md:gap-10 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none`}
        >
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-[15px] text-paper/80 transition hover:text-lavender-bright md:p-0"
            >
              {label}
            </a>
          ))}
          <a
            href="#install"
            onClick={() => setOpen(false)}
            className={`${ctaClass} mt-3 justify-center md:hidden`}
          >
            Get DevNotify <span aria-hidden="true">↗</span>
          </a>
        </nav>

        {/* CTA desktop */}
        <a
          href="#install"
          className={`${ctaClass} hidden justify-self-end md:inline-flex`}
        >
          Get DevNotify
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>

        {/* Menu toggle (mobile) */}
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
          className="relative size-10 rounded-full border border-paper/15 transition hover:border-lavender md:hidden"
        >
          <span
            className={`absolute left-1/2 h-px w-5 -translate-x-1/2 bg-paper transition-all duration-300 ${
              open ? "top-1/2 rotate-45" : "top-[15px]"
            }`}
          />
          <span
            className={`absolute left-1/2 h-px w-5 -translate-x-1/2 bg-paper transition-all duration-300 ${
              open ? "top-1/2 -rotate-45" : "top-[24px]"
            }`}
          />
        </button>
      </div>
    </header>
  );
}
