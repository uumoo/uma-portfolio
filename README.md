# Uma Datta, Academic Portfolio

A clean, from-scratch personal academic portfolio built with Next.js (App Router), TypeScript,
and Tailwind CSS. No animation library, no scroll effects, static and simple by design.

## Design language

- **Navigation:** the sticky top navbar, centered links, glass background once you
  scroll, a slim reading progress line, and a working dark and light toggle.
- **Signature motif:** reticle corner brackets (borrowed from targeting overlays on satellite
  and drone footage) frame photos and cards, replacing generic soft-shadow rounded cards.
  Topographic contour-line dividers separate sections instead of plain rules.
- **Coordinate-style eyebrows** (e.g. `22.8456° N, 89.5403° E`, `01. About`) replace generic
  numbered section markers.
- **Real dark and light mode:** every surface color is a CSS variable that flips with the
  toggle, not a cosmetic switch, and your choice is remembered on your next visit.
- **Personal touch:** a short handwritten style note in the Personal section, and Uma's name in
  Bengali script in the hero and footer, set in italic Playfair Display.
- **No motion:** no scroll reveal animations, no typewriter effect, no spinning or drifting
  elements. Everything renders in place. Only ordinary hover color changes remain.
- **Colors:** a coastal survey palette, styled after the false color bands of a satellite
  composite. Deep Teal `#0C2B29`, Teal Green `#123F3B`, Amber Clay `#E0954B`, Warm Sand

  `#FAF7F0`, Seafoam `#8FD3C0`.
- **Type:** just two typefaces, kept simple on purpose. Playfair Display for headings
  (and, in italic, the one handwritten style note), Inter for everything else, including
  the small uppercase labels.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

## Editing content

**You should never need to touch component code to update text.** Everything — bio copy,
research details, courses, skills, timeline entries, gallery captions, contact links — lives in:

```
data/content.ts
```

Open that file and edit the plain objects/arrays. Save, and the site updates.

## Replacing images

Photos live in `public/images/`:

```
public/images/hero.jpg        — hero portrait (portrait or landscape both work)
public/images/about.jpg       — About section photo
public/images/profile1.jpg    — Personal section photo
public/images/profile2.jpg    — spare portrait
public/images/gallery/*.jpg   — masonry gallery (add/remove freely,
                                 then update data/content.ts → galleryImages)
```

Your CV PDF lives at `public/Uma_Datta_CV.pdf` — replace it with an updated version any time
(keep the filename, or update `profile.cvPath` in `data/content.ts`).

## Project structure

```
/app                — routes, layout, global styles, metadata, sitemap, robots
/components          — one component per section, each self-contained
/data/content.ts     — all editable site copy and structured data
/public/images        — your photography
/public/Uma_Datta_CV.pdf — downloadable CV
```

## Notes

- Dark mode toggle, reading-progress bar, back-to-top, and a lightbox gallery are built in.
- Reduced-motion is respected (`prefers-reduced-motion`), and all interactive elements have
  visible keyboard focus states.
- No external UI kit or portfolio template was used — every section is custom-built for this
  brief.
