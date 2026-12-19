import { useEffect, useState, type MouseEvent } from "react";
import mascot from "../assets/mascot.png";
import { docGroups, docs } from "../docsContent";

const githubDocs =
  "https://github.com/OumarouSandaSouley/Dev-Notify/tree/main/docs";
const getSlug = () =>
  typeof window === "undefined"
    ? ""
    : window.location.pathname.replace(/^\/docs\/?/, "").split("/")[0];
const sectionId = (title: string) =>
  `section-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

export default function DocsPage({ initialSlug }: { initialSlug?: string }) {
  const [slug, setSlug] = useState(initialSlug ?? getSlug);
  const doc = docs.find((item) => item.slug === slug);
  const pageSections =
    doc?.sections ?? docGroups.map((group) => ({ heading: group }));

  useEffect(() => {
    const onPopState = () => setSlug(getSlug());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const link = target.closest("a");
    if (
      !link ||
      link.target ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const url = new URL(link.href, window.location.href);
    if (
      url.origin !== window.location.origin ||
      !url.pathname.startsWith("/docs")
    )
      return;
    if (url.pathname === window.location.pathname && url.hash) return;
    event.preventDefault();
    window.history.pushState({}, "", `${url.pathname}${url.hash}`);
    setSlug(getSlug());
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <div onClick={navigate} className="min-h-screen bg-ink text-paper">
      <div className="docs-layout mx-auto max-w-[1500px] gap-8 px-5 py-8 md:px-8 lg:gap-10">
        <aside className="lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto">
          <a
            href="/docs"
            className="flex items-center gap-2.5 text-xl font-medium tracking-tight"
            aria-label="DevNotify documentation home"
          >
            <img
              src={mascot}
              alt=""
              width="30"
              height="30"
              className="size-8"
            />
            <span>
              devnotify <span className="text-muted">/ docs</span>
            </span>
          </a>
          <div className="mb-7 mt-2 pl-10 text-xs text-muted">
            <span className="font-mono">v2.0.0</span>
          </div>
          <nav aria-label="Documentation sections" className="space-y-6">
            {docGroups.map((group) => (
              <div key={group}>
                <h2 className="mb-2 text-[10px] font-semibold uppercase tracking-[.2em] text-muted">
                  {group}
                </h2>
                <ul className="space-y-1">
                  {docs
                    .filter((item) => item.group === group)
                    .map((item) => (
                      <li key={item.slug}>
                        <a
                          aria-current={item.slug === slug ? "page" : undefined}
                          className={`block rounded-lg px-3 py-2 text-sm transition ${item.slug === slug ? "bg-lavender/10 text-lavender-bright" : "text-paper/65 hover:bg-paper/5 hover:text-paper"}`}
                          href={`/docs/${item.slug}`}
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          {doc ? (
            <>
              <p className="text-xs font-medium uppercase tracking-[.22em] text-lavender">
                {doc.group}
              </p>
              <h1 className="mt-4 text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[.98] tracking-[-.055em]">
                {doc.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
                {doc.summary}
              </p>
              <div className="mt-10 divide-y divide-paper/10 border-y border-paper/10">
                {doc.sections.map((section) => (
                  <section
                    id={sectionId(section.heading)}
                    key={section.heading}
                    className="scroll-mt-28 py-8 first:pt-8"
                  >
                    <h2 className="text-xl font-medium tracking-tight">
                      {section.heading}
                    </h2>
                    {section.text && (
                      <p className="mt-3 max-w-3xl leading-7 text-paper/75">
                        {section.text}
                      </p>
                    )}
                    {section.bullets && (
                      <ul className="mt-4 max-w-3xl space-y-3">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-3 leading-7 text-paper/75"
                          >
                            <span className="mt-3 size-1.5 shrink-0 rounded-full bg-lavender" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.code && (
                      <pre className="mt-4 overflow-x-auto rounded-2xl border border-paper/10 bg-[#09090c] p-5 font-mono text-sm leading-7 text-lavender-bright">
                        <code>{section.code}</code>
                      </pre>
                    )}
                  </section>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
                <a
                  className="text-muted underline decoration-paper/20 underline-offset-4 transition hover:text-lavender-bright"
                  href={`${githubDocs}/${doc.source}`}
                >
                  Source document ↗
                </a>
                <a
                  className="text-muted transition hover:text-lavender-bright"
                  href="/docs"
                >
                  Browse all topics →
                </a>
              </div>
              <div className="mt-14 rounded-2xl border border-lavender/20 bg-lavender/[.06] p-6">
                <p className="text-sm leading-relaxed text-paper/75">
                  The Rust code is the source of truth. If these guides and the
                  implementation disagree, the implementation wins.
                </p>
                <a
                  href={githubDocs}
                  className="mt-3 inline-flex text-sm font-medium text-lavender-bright hover:underline"
                >
                  Browse source documents ↗
                </a>
              </div>
            </>
          ) : (
            <>
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-lavender">
                <span className="size-1.5 rounded-full bg-lavender" />{" "}
                Documentation
              </p>
              <h1 className="mt-6 max-w-3xl text-[clamp(3rem,8vw,6rem)] font-medium leading-[.95] tracking-[-.06em]">
                Everything you need <span className="text-muted">to know.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Guides, feature details, technical reference, and release
                procedures for DevNotify. Each section is kept separate and
                reflects the documented behavior of the project.
              </p>
              <div className="mt-14 space-y-14">
                {docGroups.map((group) => {
                  const items = docs.filter((item) => item.group === group);
                  return (
                    <section
                      id={sectionId(group)}
                      key={group}
                      className="scroll-mt-28"
                    >
                      <div className="flex items-end justify-between border-b border-paper/10 pb-4">
                        <h2 className="text-2xl font-medium tracking-tight">
                          {group}
                        </h2>
                        <span className="font-mono text-xs text-muted">
                          {String(items.length).padStart(2, "0")} pages
                        </span>
                      </div>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {items.map((item) => (
                          <a
                            key={item.slug}
                            href={`/docs/${item.slug}`}
                            className="group rounded-2xl border border-paper/10 bg-gradient-to-br from-paper/[0.055] to-paper/[0.015] p-6 transition hover:-translate-y-0.5 hover:border-lavender/50"
                          >
                            <span className="text-xs font-medium uppercase tracking-[.18em] text-lavender">
                              Read guide{" "}
                              <span className="transition group-hover:translate-x-1">
                                ↗
                              </span>
                            </span>
                            <h3 className="mt-4 text-xl font-medium tracking-tight">
                              {item.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted">
                              {item.summary}
                            </p>
                          </a>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
              <p className="mt-14 border-t border-paper/10 pt-6 text-sm text-muted">
                These guides are based on the project documentation. The Rust
                implementation is the source of truth if behavior and
                documentation differ.{" "}
                <a
                  className="text-paper underline decoration-paper/30 underline-offset-4 hover:text-lavender-bright"
                  href={githubDocs}
                >
                  View source documents ↗
                </a>
              </p>
            </>
          )}
        </main>

        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[.2em] text-muted">
            On this page
          </h2>
          <nav
            aria-label="On this page"
            className="space-y-1 border-l border-paper/10 pl-3"
          >
            {pageSections.map((section) => (
              <a
                key={section.heading}
                href={`#${sectionId(section.heading)}`}
                className="block py-1.5 text-sm text-paper/60 transition hover:text-lavender-bright"
              >
                {section.heading}
              </a>
            ))}
          </nav>
        </aside>
      </div>
      <footer className="border-t border-paper/10 px-5 py-8 text-center text-sm text-muted">
        DevNotify ·{" "}
        <a href="/" className="transition hover:text-lavender-bright">
          Website
        </a>{" "}
        ·{" "}
        <a href={githubDocs} className="transition hover:text-lavender-bright">
          Source documents
        </a>
      </footer>
    </div>
  );
}
