# Prajwal Khandait: portfolio

A static portfolio site: an illustrated scrolling introduction, a full portfolio and three case studies. It is built with
Next.js (App Router), TypeScript and Tailwind CSS, and exported as plain files.
There is no server, database, API key or analytics.

## Requirements

- Node.js satisfying `package.json` (verified with Node.js 24.19.0)
- npm

## Install

```bash
npm ci
```

## Local development

```bash
npm run dev
```

Open http://localhost:3000. Pages reload as you edit.

## Routes

- `/`: opens with role, employer, availability, resume and one line of proof per system, then an illustrated introduction with reduced-motion and static fallbacks.
- `/portfolio/`: full portfolio, resume, selected work and contact information.
- `/work/<slug>/`: engineering case studies, each with an interactive simulation at `#try-it`.

The introduction uses a dynamically loaded GSAP timeline for its illustrated workbench and CSS animation for the project scenes. The workbench supports gentle mouse-driven depth and pauses when offscreen or in a hidden tab. The workbench loops while visible; project-scene animations also loop. Both animation systems respect reduced-motion preferences.
All copy and illustrations remain available without JavaScript or animation.
The header offers daylight and sunset themes. Daylight is the default regardless of the system colour scheme. Explicit theme choices are remembered; transitions respect reduced motion.

## Updating content

All text, figures and links live in `src/content`. Change a value there and
every page, diagram, page description and share image that uses it follows.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, role, opening copy, **availability line**, email, GitHub and LinkedIn links |
| `metrics.ts` | Every quoted figure (0.79 s, 20+, 200+, 7–9 FPS) with its label, context and disclosure status |
| `work.ts` | Employer, the intro to Industry experience, and the three case studies |
| `projects.ts` | Public projects and whether each repository may be linked |
| `experience.ts` | Internship entry, skill groups, education |
| `site.ts` | Site title, description and navigation labels |

Things worth knowing:

- **Availability.** Edit `availability` in `profile.ts`. Set it to `null` to hide the line.
- **Figures.** Edit the number in `metrics.ts` only. Do not type figures into sentences;
  the case studies insert them with `metricInText(...)`.
- **Case studies.** Each one should stay between 180 and 300 words. `npm run check` counts them.
  A case study's URL is `/work/<slug>/`, so changing a `slug` changes its address.
- **Simulations.** Each case study has a `lab` in `work.ts` with its heading, introduction and
  assumptions. The logic is plain TypeScript in `src/lib/sim`, covered by `npm test`; the
  interface is in `src/components/labs`. They are simplified models: keep the assumptions
  line accurate, and do not present their settings as measurements. Lab copy is not part of
  the case study word count. Nothing moves until the reader presses play, and with reduced
  motion the play button gives way to the position slider.
- **Project links.** A repository button appears only when the project has a
  `repository` with `safeToLink: true`. The Department of Justice Chatbot has no
  repository entry on purpose; add one only after the repository has been cleaned up.
- **Diagrams.** The drawings are React components in `src/components/diagrams`.
  They are conceptual. Do not add hostnames, IP addresses, queue or bucket names, schemas,
  footage or real faces.
- **Monogram and icons.** `src/components/monogram.tsx` and `src/app/icon.svg` hold the same
  drawing. `src/app/favicon.ico` and `src/app/apple-icon.png` are rendered copies of it.

## Adding the public resume

The reviewed public resume is included at `public/Prajwal_Khandait_Resume.pdf`.
The site shows no resume link when that file is absent at build time.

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
npm test             # logic behind the simulations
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

1. Obtain the actual deployment URL from your static hosting provider.
2. Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to that URL, including any project path.
3. Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`,
   `npm run check` and `npm run check -- --strict`.
4. Run `npm run preview` and inspect the exported pages and resume.
5. Upload the contents of `out/` to the static host's publishing directory.

The deployment URL is intentionally pending. A GitHub repository URL is not a
site deployment URL. Do not publish a build with an invented canonical address.
Build artifacts are excluded from the source repository; publish them through
the hosting provider's build pipeline or artifact upload workflow.

- Every page is a folder with an `index.html` (`/work/<slug>/index.html`), so direct links and
  refreshes work without rewrite rules.
- `404.html` is the not-found page. Most static hosts pick it up automatically.
- `out/.nojekyll` is included so GitHub Pages serves the `_next` folder.
- Set `NEXT_PUBLIC_SITE_URL` before the build you publish (see above).

## Before publishing

- [x] All four professional metrics are approved for public disclosure by the portfolio owner
      and marked `disclosure: "approved"`. Measurement scope and limitations remain attached.
- [ ] The case-study wording in `src/content/work.ts` is accurate, in particular the sentences
      that say what a figure does and does not measure.
- [ ] `NEXT_PUBLIC_SITE_URL` is set to the real address.
- [x] The included public resume has been reviewed by the portfolio owner.
- [ ] The GitHub and LinkedIn links open the right profiles.
- [ ] `npm run check -- --strict`, `npm run lint`, `npm run typecheck` and `npm run build` pass.

## Notes

- **Dependencies.** Versions are recorded in `package.json` and `package-lock.json`.
  Use `npm ci` for a reproducible installation.
- **Telemetry.** Next.js collects anonymous usage data during `dev` and `build`.
  `npx next telemetry disable` turns it off for this machine.
- **Fonts.** Instrument Sans and IBM Plex Mono are self-hosted from `src/assets/fonts` under the
  SIL Open Font License. The licence texts are in the same folder.
- **Repository hygiene.** Development prompts, local agent configuration, private files,
  environment files (except the empty `.env.example` template), QA artifacts and builds
  are excluded by `.gitignore`. Only the reviewed public resume is allowlisted.
- **Windows.** Use `npm.cmd` if PowerShell blocks `npm.ps1`. In restricted execution
  environments, Node's `os.userInfo()` can fail with `uv_os_get_passwd ENOMEM`, preventing
  `tsx` from starting. Run the unchanged content checker in a normal local terminal;
  do not remove validation or change dependencies to bypass this environment issue.
