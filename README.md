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

## DropMind MCP waitlist

- Public Tally form: `https://tally.so/r/EqLaMA` (opened from the homepage in a new tab). The Tally account/form is not edited from this repository.
- Privacy notice: `privacy/index.html` (served at `/privacy/`, linked from the MCP section).
- Thank-you page source: `mcp/thank-you/index.html` (served at `/mcp/thank-you`).

### Tally form structure to apply manually

1. **Interest question — required**:
   - `Yes, I'd consider using it.`
   - `Maybe, I'd like to know more.`
   - `I'm just curious.`
2. **Email field — optional**, label: `Your email address (optional).`
3. **Consent checkbox — optional, unchecked by default**:
   `I agree to receive email updates about DropMind MCP, including beta access and product availability. I can unsubscribe at any time.`
4. Add the privacy notice link manually in the form description/consent block:
   `https://dropmind.eu/privacy/`
5. **Redirect on completion**:
   `https://dropmind.eu/mcp/thank-you`

### Tally settings to verify manually (anonymity / metadata / notifications)

- **Respondent ID / Submission ID**: Tally automatically generates them; per Tally documentation the Respondent ID is a random UUID stored in browser local storage and persistent across forms in the same workspace. They cannot be disabled from public form settings, so responses without email must not be described as strictly anonymous.
- **Prevent duplicate submissions**: keep **OFF** (or at minimum do not select IP address; if IP-based duplicate prevention is enabled Tally stores only a hashed IP value). Recommended: OFF.
- **Email verification**: keep **OFF** (email is optional and no verification is needed).
- **Partial submissions**: keep **OFF**.
- **Email notifications / respondent notifications / autoresponder**: keep **OFF**; do not add external email services.
- **Integrations, webhooks, hidden fields, UTM parameters, tracking pixels, Google Analytics / Facebook Pixel / Google Tag Manager, code injection**: keep **OFF / none**.
- **Tally subprocessors for notifications**: Tally lists SendGrid (email, United States) as opt-in for form email notifications. With notifications disabled, SendGrid is not involved in processing the submission. Google Cloud (hosting/storage, Belgium) may process form submissions; Cloudflare (storage, EU) is for optional file uploads; Stripe (payments, US) is for optional payment forms. The waitlist form does not use file uploads or payments.
- **Retention**: delete waitlist data at the latest 12 months after collection; delete email contact data earlier on withdrawal/request. Tally’s automatic submission deletion is a Tally Business feature; verify the plan or delete submissions manually within the deadline.
- **Form insights**: Tally documents form insights as aggregate-only with no cookies, no personal data and no cross-device tracking; do not add external tracking.

The website itself does not collect email addresses, use analytics or use advertising cookies.

## Design notes

- Palette and component language are derived from the DropMind app: navy `#020617`, slate surfaces `#1E293B`, blue accent `#2563EB` / `#4F8CFF`, plus the violet→blue gradient of the app icon.
- Themes: Auto by default (follows the OS `prefers-color-scheme`), with Dark and Light overrides (stored in `localStorage` under `dropmind-site-theme`).
- Typography: Instrument Sans for UI/display, JetBrains Mono for technical labels and commands. Both are OFL-licensed; license texts are in `assets/fonts/`.
- Screenshots: `assets/img/desktop.webp` and `mobile.webp` are captures of the real DropMind 2.0.2 frontend running locally against an isolated temporary data directory, populated with neutral sample content (reserved `example.com` link, `Sample Place`, `sample-notes.pdf`, mountain photograph in the image card). `mountain.webp` is the same real mountain photograph used in the descriptive sample card. No real addresses, personal data or production attachments are shown.
- No analytics, no cookies, no external runtime requests. All assets are local.
- Production domain: `https://dropmind.eu/` (canonical URL, Open Graph and sitemap).

## Pending

- Privacy notice for the MCP waitlist created at `privacy/index.html` (not published). Before publishing: confirm the legal basis indicated for interest responses without email (legitimate interest), confirm whether the controller’s postal address must be added (not provided and not invented), and apply/verify the manual Tally settings above.
- Confirm legal/privacy/contact pages for the rest of the site beyond the MCP waitlist notice.
- Optionally add a light-theme application screenshot for the light site theme.
- A dedicated DropMind MCP product page is not built yet; the homepage shows the approved “Commercial product — In development” preview with waitlist.
