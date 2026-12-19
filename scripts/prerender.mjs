import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const root = process.cwd();
const dist = path.join(root, "dist");
const baseUrl = "https://www.devnotify.site";
const htmlTemplate = await readFile(path.join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(path.join(dist, ".vite", "manifest.json"), "utf8"));

const vite = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const [{ default: App }, { docs, docGroups }] = await Promise.all([
    vite.ssrLoadModule("/src/App.tsx"),
    vite.ssrLoadModule("/src/docsContent.ts"),
  ]);
  const pages = [
    {
      path: "/",
      title: "DevNotify — Know when your commands finish",
      description: "Run long commands, keep building, and get a desktop notification when DevNotify detects they have finished.",
      type: "WebSite",
    },
    {
      path: "/docs",
      title: "Documentation | DevNotify",
      description: "User guides, CLI reference, technical documentation, and release procedures for DevNotify.",
      type: "CollectionPage",
    },
    ...docs.map((doc) => ({
      path: `/docs/${doc.slug}`,
      title: `${doc.title} | DevNotify Docs`,
      description: doc.summary,
      type: "TechArticle",
      doc,
    })),
  ];

  const htmlEscape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  const jsonEscape = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
  const addOrReplaceMeta = (html, attribute, key, content) => {
    const tag = `<meta ${attribute}="${key}" content="${htmlEscape(content)}" />`;
    const matcher = new RegExp(`<meta\\s+${attribute}=["']${key}["'][^>]*>`, "i");
    return matcher.test(html) ? html.replace(matcher, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
  };

  for (const page of pages) {
    const url = `${baseUrl}${page.path === "/" ? "/" : page.path}`;
    const rendered = renderToString(React.createElement(App, { initialPath: page.path }));
    const mascotAsset = manifest["src/assets/mascot.png"]?.file;
    const body = mascotAsset
      ? rendered.replaceAll("/src/assets/mascot.png", `/${mascotAsset}`)
      : rendered;
    let html = htmlTemplate.replace("<div id=\"root\"></div>", `<div id="root">${body}</div>`);
    if (!html.includes(body)) throw new Error(`Could not insert rendered page at ${page.path}`);

    html = html.replace(/<title>[^<]*<\/title>/i, `<title>${htmlEscape(page.title)}</title>`);
    html = addOrReplaceMeta(html, "name", "description", page.description);
    html = addOrReplaceMeta(html, "property", "og:type", page.type === "TechArticle" ? "article" : "website");
    html = addOrReplaceMeta(html, "property", "og:site_name", "DevNotify");
    html = addOrReplaceMeta(html, "property", "og:title", page.title);
    html = addOrReplaceMeta(html, "property", "og:description", page.description);
    html = addOrReplaceMeta(html, "property", "og:url", url);
    html = addOrReplaceMeta(html, "name", "twitter:card", "summary");
    const canonical = `<link rel="canonical" href="${url}" />`;
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, canonical);

    const schema = page.doc
      ? { "@context": "https://schema.org", "@type": "TechArticle", headline: page.doc.title, description: page.description, url, inLanguage: "en", isPartOf: { "@type": "WebSite", name: "DevNotify", url: baseUrl } }
      : { "@context": "https://schema.org", "@type": page.type, name: page.title, description: page.description, url };
    html = html.replace("</head>", `  <script type="application/ld+json">${jsonEscape(schema)}</script>\n  </head>`);

    const outputDir = page.path === "/" ? dist : path.join(dist, ...page.path.slice(1).split("/"));
    await mkdir(outputDir, { recursive: true });
    await writeFile(path.join(outputDir, "index.html"), html);
  }

  const sitemapUrls = pages.map(({ path: pagePath }) => `  <url><loc>${baseUrl}${pagePath === "/" ? "/" : pagePath}</loc></url>`).join("\n");
  await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`);
  console.log(`Pre-rendered ${pages.length} pages (${docGroups.length} documentation sections).`);
} finally {
  await vite.close();
}
