# PKC Coding Club — website

Official website for the coding club of the Department of Computer Science,
Pub Kamrup College, Baihata Chariali. A static HTML, CSS and JavaScript page
built with Vite — no backend, accounts or database.

## Run locally

```sh
npm install   # or: bun install
npm run dev
```

Open the URL printed by Vite.

## Build and publish

```sh
npm run build
npm run preview
```

The build produces `dist/`. To publish on Freebuff Sites, use `sites_deploy`
with `deploy.json`; its `worker/index.js` serves the built assets.

## SEO

Search and social metadata lives in the `<head>` of `index.html`: title,
description, canonical URL, robots directives, Open Graph and Twitter card
tags, and `EducationalOrganization` / `WebSite` JSON-LD. The static `public/`
files are copied verbatim by Vite:

- `public/og-image.png` — 1200×630 social card (regenerate with `tools/make-og.cjs`)
- `public/sitemap.xml`
- `public/robots.txt`

**One thing to change when you get a domain:** the site currently claims
`https://pkc-coding-club.vercel.app`. Replace that origin in `index.html`
(canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD `@id`s),
`public/sitemap.xml` and `public/robots.txt`.

### Logo assets

The club mark (a lime brain-and-circuit glyph) is stored as
`public/logo.webp` and `public/logo.png`, both 512×512 with a transparent
background so it sits on the dark nav, footer, favicon and social card.
Re-generate them from a source image with:

```sh
OG_SHARP="$(cygpath -m /tmp/oggen/node_modules/sharp)" \
  node tools/make-logo.cjs path/to/mark.png
```

The script trims the black background, converts it to transparency and pads the
square, so any flat-colour source works.

### Regenerating the social card

The card is an SVG rendered to PNG, so the text stays sharp and no browser
is involved:

```sh
npm install --prefix /tmp/oggen sharp
OG_SHARP="$(cygpath -m /tmp/oggen/node_modules/sharp)" node tools/make-og.cjs
```

## Deploy to Vercel

This project is ready for Vercel as a static Vite site (`vercel.json`):

- Framework: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

Either import the Git repository at <https://vercel.com/new> (no environment
variables are needed), or deploy from the CLI:

```sh
npx vercel        # preview deployment
npx vercel --prod # production deployment
```

## Editing content

- `index.html` — all page content: hero, about, activities, tracks, events,
  projects, core team, join form, FAQ and footer.
- `src/style.css` — colours (see `:root` variables), typography and layout.
- `src/main.js` — mobile nav, scroll reveal, counters, active nav link and the
  membership form (opens the visitor's email app with the details filled in).

## College details used

Taken from Pub Kamrup College's own site and published college records:

- Established 1972, at Baihata Chariali, Kamrup, Assam 781381
- Affiliated to Gauhati University; NAAC accredited
- Arts, Science and Vocational streams (including computer application)
- College site: <https://www.pubkamrupcollege.co.in>
- Contact: `principal@pubkamrupcollege.org`, +91 86383 75658

## Still to confirm with the club

The college facts above are real, but nothing here should be invented, so a few
club-specific items stay deliberately general:

- Contact address for membership mail. The join form and footer currently use
the college office address above; switch them to a club or department address if
there is one (search `principal@pubkamrupcollege.org` in `index.html` and
`src/main.js`).
- Session day and time — the site says "weekly during the session" and points to
the department notice board.
- Event dates for the four session types in the Sessions section.
- Core team names and posts.
- Project briefs are described as briefs, not as shipped projects.
