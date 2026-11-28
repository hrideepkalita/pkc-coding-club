# Code Kamrup — Coding Club website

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

## Placeholders to replace with real details

- Email address `codingclub@pkc.ac.in` (join form + footer).
- The club name "Code Kamrup" and all event dates, project entries, team
  roles and the four numbers in the stats band.
- Session day/time ("Every Saturday, 2:00 PM") and venue.
