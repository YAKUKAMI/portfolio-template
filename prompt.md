# Handoff prompt: Zen's portfolio site

You are continuing work on a personal portfolio website. Read this whole file before changing anything.

## Where it is

| What | Value |
|---|---|
| Local folder | `C:\Users\relif\portfolio-template` |
| GitHub repo | https://github.com/YAKUKAMI/portfolio-template (public, branch `master`) |
| Live site | https://yakukami.github.io/portfolio-template/ |
| Owner | Patcharadanai Sukyukol (nickname: เซน / Zen), high-school student at PCSHS Phitsanulok |

The owner writes in Thai. Reply in short, plain Thai; keep technical terms in English.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `lucide-react` icons.
- Static export: `next.config.mjs` sets `output: "export"` and `basePath: "/portfolio-template"`. There is no server, so no API routes and no server actions.
- Every asset path must carry the base path. In `data/site.ts`, use the `asset("/...")` helper (or `cer("name")` for certificates). A bare `/foo.png` returns 404 on GitHub Pages.

## How to run

```bash
cd C:\Users\relif\portfolio-template
npm install        # first time only
npm run dev        # http://localhost:3000/portfolio-template/
npm run build      # must pass before every push; output goes to out/
```

To preview the real static build, copy `out/` into a folder named `portfolio-template` and serve its parent, for example with `python -m http.server 4321`. Then open http://localhost:4321/portfolio-template/.

## Deploy

Pushing to `master` deploys automatically. `.github/workflows/pages.yml` runs `npm ci`, then `npm run build`, then uploads `out/` to GitHub Pages. Concurrency group is `pages` with cancel-in-progress.

```bash
git add -A && git commit -m "..." && git push
gh run watch $(gh run list -L1 --json databaseId -q '.[0].databaseId') --exit-status
curl -s "https://yakukami.github.io/portfolio-template/?nc=$RANDOM" | grep "<new text>"
```

The owner has standing permission for build, commit and push to this repo. Ask first before any of these:

- force-push;
- deleting the repo or branches;
- changing visibility;
- anything outside this repo.

## Where things live

| Want to change | Edit |
|---|---|
| **Any content** (text, projects, certificates, skills, stats, socials, contact, photos) | `data/site.ts`. Almost every change happens here. Texts are `{ th, en }` pairs: always fill both. |
| Navbar (logo, links, theme and language toggle) | `components/Navbar.tsx` |
| Hero (name, role, photo, the side cards beside the title, Hire Me badge, marquee) | `components/Hero.tsx` |
| Stats row | `components/Stats.tsx` |
| About (photo, bio, info rows) | `components/About.tsx` |
| Projects grid, filter tabs, video modal | `components/Projects.tsx` |
| Skills (Programming / Tools / AI tools icons) | `components/Skills.tsx` |
| Experience highlights with photos, activities | `components/Experience.tsx` |
| Certificates grid, search, filter | `components/Certificates.tsx` |
| Contact form and channels | `components/Contact.tsx` |
| Footer | `components/Footer.tsx` |
| Shared section header, social icon | `components/Section.tsx` |
| TH/EN switch (`useLang`, `t()`) | `components/lang.tsx` |
| Dark mode (head script and toggle, saved in localStorage `theme`) | `components/theme.tsx` and `app/layout.tsx` |
| Colour tokens (light and `.dark`), grid background | `app/globals.css` (Tailwind v4 `@theme`) |
| Page order of sections | `app/page.tsx` |

### Assets in `public/`

| Path | What it holds |
|---|---|
| `me.png` | Hero cutout photo, background removed |
| `me-about.jpg` | About photo, 4:5 |
| `logo.png` | z2zs logo used in the navbar |
| `favicon.png` | Browser tab icon |
| `projects/*.jpg` | Project screenshots, 16:10, shown with `object-top` |
| `videos/*.mp4` | Project demo clips, 720p H.264, `+faststart` |
| `kosen/`, `experience/` | Photos for the Experience cards |
| `cer/*.jpg` | Certificates, max 1200 px, JPEG quality 85 |

## Common tasks

- **Add a certificate:**
  1. Save the image as `public/cer/<slug>.jpg` (max 1200 px).
  2. Add `{ title, issuer, category, image: cer("<slug>") }` to `certificates` in `data/site.ts`.
  3. Bump `profile.highlight.value`, the "NN+ certificates" figure in the hero.
  4. Categories that already exist: Competitions, Robotics, AI, Programming, Research, Olympiad Camp, Volunteer, Language. A new category creates a new filter tab automatically.
- **Add a project:**
  1. Add an item to `projects` with these fields: `title`, `subtitle{th,en}`, `year`, `category`, `active`, `desc{th,en}`, `tags`.
  2. Optional fields: `featured`, `award`, `image`, `video`, `url`.
  3. `featured` projects with an image also appear as the faded cards beside the hero title (first 2).
- **Add a skill icon:**
  - the `programming` list uses a devicon slug;
  - `software` and `ai` items can use `src: iconify("set/name")` or `src: lobe("name")`.
- **Photos:**
  - crop and resize with Pillow before adding;
  - keep JPEG quality around 85.

## Rules and preferences the owner has given

- Role line under the name: `AI & Python Developer` on the first line and `Founder of z2zs` on the second, with no dot separator. Do not use the word "CFO" anywhere.
- The navbar brand is "Zen." with the z2zs logo.
- No eyebrow line or small label above section headings. They were removed on purpose; do not add them back.
- The owner was team leader in every team competition. The bio text is the owner's own wording, so do not rewrite it.
- Stats: Years Coding 4+.
- Do not claim awards the owner has not confirmed. For example, Floodworks is *not* an NSC finalist.
- Keep both light and dark mode working. Use the `bg-card` token, not `bg-white`, for surfaces.
- Keep changes small. Build must pass. Check the page visually, in both themes for UI changes, before pushing.

## Open items (not done, waiting on the owner)

- A screen-share reviewer said "don't include … and …" about two tools in the Skills section. The audio was unclear, possibly CapCut or Docker. Ask the owner which ones before removing anything.
- Candidate projects found but not added: Courtroom Battle (Unity prototype), Pomodoro timer (time-relif.web.app).
- The Khao Yai SafeTrail screenshot shows the login page, because the dashboard needs a login.
