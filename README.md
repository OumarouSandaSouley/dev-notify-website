# DevNotify website

The DevNotify landing page is a React + TypeScript application built with Vite.
It uses the desktop app mascot and a dark, minimal design with a lavender accent
sampled from the app icon.

## Local development

Use a Node.js version supported by the Vite dependency, then run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build with `npm run build`; Vite writes it to `dist/` and
pre-renders the landing page and documentation routes with route-specific
metadata. Documentation pages are emitted as static HTML so crawlers can read
their content without running client-side JavaScript.

## Deploy with Vercel

1. Import this `devnotify-website` repository into Vercel.
2. Keep the project Root Directory at the repository root.
3. Vercel detects Vite. Use `npm run build` as the build command and `dist` as the output directory.
4. Connect the `main` branch for production deployments. Pull requests receive preview deployments.
5. Add `www.devnotify.site` under the project’s **Settings → Domains** and set it as the production domain. Add `devnotify.site` as a redirect domain if desired. Configure the DNS records shown by Vercel at the domain registrar, then wait for Vercel to verify the domain and provision TLS.

DNS values are intentionally not hard-coded here; Vercel provides the exact records required for this project and domain.

## Structure

- `src/components/` contains the page sections and reusable install cards.
- `src/App.css` contains the visual system and responsive layouts.
- `src/assets/mascot.png` is the mascot asset from the desktop application.
- `public/` contains the favicon and robots file; the build generates sitemap
  entries for every documentation page.
- `scripts/prerender.mjs` generates static HTML and SEO metadata for site routes.
