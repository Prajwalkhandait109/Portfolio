# Prajwal Khandait: portfolio

A static portfolio site: one homepage and three case studies. It is built with
Next.js (App Router), TypeScript and Tailwind CSS, and exported as plain files.
There is no server, database, API key or analytics.

## Requirements

- Node.js 18.18 or newer (built and tested on 18.19.1)
- npm

## Install

```bash
npm install
```

## Local development

```bash
npm run dev
```

Open http://localhost:3000. Pages reload as you edit.

## Updating content

All text, figures and links live in `src/content`. Change a value there and
every page, diagram, page description and share image that uses it follows.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, role, opening copy, **availability line**, email, GitHub and LinkedIn links |
| `metrics.ts` | Every quoted figure (0.79 s, 20+, 200+, 7–9 FPS) with its label, context and disclosure status |
| `work.ts` | Employer, the intro to Selected work, and the three case studies |
| `projects.ts` | Public projects and whether each repository may be linked |
| `experience.ts` | Internship entry, skill groups, education |
| `site.ts` | Site title, description and navigation labels |

Things worth knowing:

- **Availability.** Edit `availability` in `profile.ts`. Set it to `null` to hide the line.
- **Figures.** Edit the number in `metrics.ts` only. Do not type figures into sentences;
  the case studies insert them with `metricInText(...)`.
- **Case studies.** Each one should stay between 180 and 300 words. `npm run check` counts them.
  A case study's URL is `/work/<slug>/`, so changing a `slug` changes its address.
- **Project links.** A repository button appears only when the project has a
  `repository` with `safeToLink: true`. The Department of Justice Chatbot has no
  repository entry on purpose; add one only after the repository has been cleaned up.
- **Diagrams.** The drawings are React components in `src/components/diagrams`.
  They are conceptual. Do not add hostnames, IP addresses, queue or bucket names, schemas,
  footage or real faces.
- **Monogram and icons.** `src/components/monogram.tsx` and `src/app/icon.svg` hold the same
  drawing. `src/app/favicon.ico` and `src/app/apple-icon.png` are rendered copies of it.

## Adding the public resume

The site shows no resume link until the file exists.

1. Review the PDF. It will be downloadable by anyone, so it should not contain a phone number
   or anything else you would not publish.
2. Save it as `public/Prajwal_Khandait_Resume.pdf` (this exact name).
3. Run `npm run build`.

With the file present, a **Resume** link appears in the navigation and the second button in the
opening becomes **View resume**. Delete the file and rebuild to hide both again. To use another
file name, change `resumeFile` in `src/content/profile.ts`.

## Setting the public address

Canonical links, `sitemap.xml`, `robots.txt` and share-preview images need the site's real
address. Until it is set they are left out, so the build never contains a made-up domain.

```bash
cp .env.example .env.local
```

Then set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the full address, without a trailing slash,
and rebuild. If the address includes a path, as a GitHub Pages project site does
(`https://<user>.github.io/<repo>`), that path is used as the base path automatically, in
`npm run dev` as well.

## Checks

```bash
npm run lint         # ESLint
npm run typecheck    # TypeScript
npm run check        # content: word counts, placeholder text, open review items
```

`npm run check -- --strict` also fails while any review item is still open. Use it as the last
gate before publishing.

## Build and preview

```bash
npm run build        # writes the static site to ./out
npm run preview      # serves ./out at http://localhost:4173
```

`PORT=8080 npm run preview` uses another port. The preview serves the files the way a plain
static host does, including `404.html` and the base path.

## Static deployment

Upload the contents of `out/` to any static host. Nothing else is required.

- Every page is a folder with an `index.html` (`/work/<slug>/index.html`), so direct links and
  refreshes work without rewrite rules.
- `404.html` is the not-found page. Most static hosts pick it up automatically.
- `out/.nojekyll` is included so GitHub Pages serves the `_next` folder.
- Set `NEXT_PUBLIC_SITE_URL` before the build you publish (see above).

## Before publishing

- [ ] Each figure in `src/content/metrics.ts` is cleared by the employer, then marked
      `disclosure: "approved"`.
- [ ] The case-study wording in `src/content/work.ts` is accurate, in particular the sentences
      that say what a figure does and does not measure.
- [ ] `NEXT_PUBLIC_SITE_URL` is set to the real address.
- [ ] If a resume is published, it has been reviewed (no phone number).
- [ ] The GitHub and LinkedIn links open the right profiles.
- [ ] `npm run check -- --strict`, `npm run lint`, `npm run typecheck` and `npm run build` pass.

## Notes

- **Versions.** Next.js 15, Tailwind CSS 4.1, ESLint 9 and typescript-eslint 8.55 are pinned
  because they are the newest lines that run on Node 18. After moving to Node 20.19 or newer,
  Next.js 16, the current Tailwind CSS 4 and ESLint 10 become available.
- **Telemetry.** Next.js collects anonymous usage data during `dev` and `build`.
  `npx next telemetry disable` turns it off for this machine.
- **Fonts.** Instrument Sans and IBM Plex Mono are self-hosted from `src/assets/fonts` under the
  SIL Open Font License. The licence texts are in the same folder.
- **Working brief.** `Prajwal_Portfolio_Claude_Prompt.md` is listed in `.gitignore` and is not
  part of the site.
