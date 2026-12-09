<div align="center">

<a href="https://docs.baseti.me">
  <img src="public/basetime-logo.svg" width="56" height="56" alt="Basetime mark" />
</a>

# docs.baseti.me

> **From first inquiry to final payment, in one calm workspace.** One connected workspace for client-based businesses.

Official user, team, and developer documentation for **[Basetime](https://baseti.me)** — a single, calm workspace for running a client-based business, covering CRM, 90-day & custom-domain portals, scheduling, time tracking, contracts, invoicing, Stripe & Square payments, optional QuickBooks Online sync (US/USD), 4-tab live reports, teams, webhooks, and MCP AI tools — built with **Astro**, **Starlight**, **Pagefind**, and **`starlight-llms-txt`**, deployed globally on **Cloudflare Workers Static Assets**.

<p>
  <a href="https://docs.baseti.me"><strong>Documentation</strong></a> ·
  <a href="https://baseti.me"><strong>Website</strong></a> ·
  <a href="https://app.baseti.me"><strong>App</strong></a> ·
  <a href="https://baseti.me/demo"><strong>Live Demo</strong></a> ·
  <a href="https://baseti.me/pricing"><strong>Pricing</strong></a>
</p>

</div>

---

## Stack

- **Framework:** [Astro](https://astro.build) + [Starlight](https://starlight.astro.build)
- **Search:** Built-in static full-text search via [Pagefind](https://pagefind.app)
- **AI Discovery:** Auto-generated `/llms.txt`, `/llms-small.txt`, and `/llms-full.txt` via [`starlight-llms-txt`](https://github.com/delucis/starlight-llms-txt)
- **Hosting & CDN:** **Cloudflare Workers Static Assets** via [`wrangler.jsonc`](./wrangler.jsonc) and [`public/_headers`](./public/_headers)
- **Design System:** Self-hosted `Plus Jakarta Sans` variable fonts, light/dark tokens matching `baseti.me` and `app.baseti.me`, and adaptive light/dark SVG diagrams

---

## Local Development

Prerequisites: **Node.js `>= 22.13`** and **npm**.

```bash
npm ci
npm run dev
```

Open `http://localhost:4321` in your browser.

### Useful Scripts

```bash
npm run dev                 # Start local Astro dev server
npm run check               # Run Astro + TypeScript checks
npm run build               # Build static output, Pagefind index, and llms.txt into ./dist
npm run preview             # Preview ./dist locally with Astro
npm run preview:cloudflare  # Preview ./dist locally in Cloudflare Workers runtime (Wrangler)
```

---

## Project Structure

| Path | Purpose |
| :--- | :--- |
| [`astro.config.mjs`](./astro.config.mjs) | Site URL, Starlight configuration, sidebar groups, `starlight-llms-txt`, and GitHub edit links |
| [`wrangler.jsonc`](./wrangler.jsonc) | Cloudflare Workers Static Assets configuration for preview (`basetime-docs-preview`) and production (`docs.baseti.me`) |
| [`src/content.config.ts`](./src/content.config.ts) | Astro Content Layer collection definition (`docsLoader` + `docsSchema`) |
| [`src/content/docs/`](./src/content/docs) | Documentation MDX pages organized by product area |
| [`src/components/`](./src/components) | Custom `SiteTitle`, `Footer`, `ScreenFrame`, and theme-adaptive `ThemeDiagram` components |
| [`src/styles/basetime.css`](./src/styles/basetime.css) | Self-hosted fonts, light/dark brand palette tokens, CTA buttons, and screenshot framing |
| [`public/`](./public) | Favicons, OG image, self-hosted fonts (`fonts/themes/`), workspace screenshots (`screens/`), SVG diagrams (`diagrams/`), and [`_headers`](./public/_headers) |

---

## Cloudflare Workers Deployment

This site deploys as pure static assets on **Cloudflare Workers**—requiring zero server compute on documentation page views and no database for content.

### Preview & Production Commands

```bash
npm run deploy:preview     # Build ./dist and deploy preview Worker
npm run deploy:production  # Build ./dist and deploy to docs.baseti.me (--env production)
```

### Subdomain Setup (`docs.baseti.me`)

[`wrangler.jsonc`](./wrangler.jsonc) attaches `docs.baseti.me` as a Worker **Custom Domain** under `env.production`. When `baseti.me` DNS is managed in Cloudflare, deploying with `--env production` (or connecting this repository via Cloudflare Workers Builds) automatically provisions DNS routing and TLS certificates.

*(To target a different subdomain such as `docs.basetime.com`, update `site` in [`astro.config.mjs`](./astro.config.mjs), `env.production.routes` in [`wrangler.jsonc`](./wrangler.jsonc), and the HSTS host rule in [`public/_headers`](./public/_headers).)*

### Adding Dynamic Features Later (Optional Cloudflare D1)

If you add interactive endpoints later (such as *"Was this page helpful?"* feedback votes or search-gap analytics):

1. Add the `@astrojs/cloudflare` adapter to [`astro.config.mjs`](./astro.config.mjs) so documentation pages stay prerendered while `/api/*` endpoints run dynamically on Workers.
2. Create a **Cloudflare D1** database (`npx wrangler d1 create basetime-docs`) and bind it in [`wrangler.jsonc`](./wrangler.jsonc) under `d1_databases`.
