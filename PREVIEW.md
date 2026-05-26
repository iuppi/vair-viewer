# Local preview

The build uses absolute internal links (`/strategie`, `/insights/...`, etc.) — the same paths that will work on a real web server at `https://vair.nl/`. **Opening the HTML files directly with `file://` will not work correctly**, because the browser resolves `/strategie` to your filesystem root (e.g. `C:\strategie`) instead of to a sibling file.

To preview the site locally as it would render when deployed, run a tiny local web server from this `build/` directory.

## Option A — Open `build-preview/index.html` directly (no server)

The sibling folder `../build-preview/` contains a mirror of these files with all absolute URLs rewritten to relative file paths with `.html` extensions. Open `build-preview/index.html` in any browser; all internal links work without a server. **Recommended for quick browsing.**

## Option B — Run a local web server

Tests the *production-shape* `build/` exactly as it will run at `https://vair.nl/` after deployment. Useful for verifying canonical URLs, schema rendering, and trailing-slash behaviour.

Open a PowerShell or Command Prompt in this folder and run:

```
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser. All internal links work, the sticky nav renders, and the layout is what visitors will see.

If Python isn't installed, the same works with Node.js:

```
npx serve -p 8000
```

## What this shows you

- The sticky nav at the top of every page (the `<details>` quirk is gone — replaced with a CSS-only checkbox toggle that works at both desktop and mobile widths without JS).
- The article-body alignment in the insight posts (now left-aligned to match the hero, no more 240px offset).
- Working internal links between hub pages, insights, and landing pages.
- The mobile menu (resize the browser window below 820px to test).

## What this does NOT show you

- Real deployed behaviour (SSL, redirects, server-side compression).
- Real Search Console signals (no indexation against a real domain).
- AVG cookie-consent UI (none of that ships until live deployment with tracking).
- Social-card previews (`og-vair.png` is referenced but does not exist — see `review.md` § "Placeholders owed before live deployment").

When the case moves from portfolio-path to launch-path, the deployment infrastructure (hosting, DNS, SSL) replaces this local-preview shape.
