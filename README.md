# dropmind-website

Official homepage for [DropMind](https://github.com/oldany/dropmind) — a free, open-source, self-hosted capture inbox.

The site is a dependency-free static build: plain HTML, CSS and JavaScript, self-hosted fonts, and real screenshots from the DropMind application. It is designed to be deployed on Cloudflare Pages (or any static host) with no backend.

## Preview locally

From the repository root:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or with any static file server that serves the directory root.

## Structure

```text
index.html                 Homepage (all sections)
assets/css/styles.css      Theme tokens, layout, components, responsive rules
assets/js/main.js          Theme toggle, mobile nav, scroll reveal, copy action
assets/fonts/              Self-hosted Instrument Sans + JetBrains Mono (OFL)
assets/img/                Icons, app screenshots (WebP), OG image
favicon.ico                Root favicon
robots.txt                 Search engine directives
sitemap.xml                Sitemap (https://dropmind.eu/)
```

## Design notes

- Palette and component language are derived from the DropMind app: navy `#020617`, slate surfaces `#1E293B`, blue accent `#2563EB` / `#4F8CFF`, plus the violet→blue gradient of the app icon.
- Themes: Auto by default (follows the OS `prefers-color-scheme`), with Dark and Light overrides (stored in `localStorage` under `dropmind-site-theme`).
- Typography: Instrument Sans for UI/display, JetBrains Mono for technical labels and commands. Both are OFL-licensed; license texts are in `assets/fonts/`.
- Screenshots: `assets/img/desktop.webp` and `mobile.webp` are captures of the real DropMind 2.0.2 frontend running locally against an isolated temporary data directory, populated with neutral sample content (reserved `example.com` link, `Sample Place`, `sample-notes.pdf`, abstract image). `demo-image.webp` is a locally generated abstract placeholder used in the homepage mockups. No real addresses, personal data or production attachments are shown.
- No analytics, no cookies, no external runtime requests. All assets are local.
- Production domain: `https://dropmind.eu/` (canonical URL, Open Graph and sitemap).

## Pending

- Confirm legal/privacy/contact pages (not included in this iteration).
- Optionally add a light-theme application screenshot for the light site theme.
- DropMind MCP page is not built yet; the homepage only shows the approved “Commercial product — In development” preview.
