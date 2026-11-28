# Sindunata — Portfolio

Personal portfolio of **Sindunata**, application developer at PT Bali Towerindo Sentra Tbk.

An editorial, archive-style single page: every entry is numbered, the work index can be
scrolled or dragged sideways, and each project opens as a case file.

## Sections

| N° | Section | What it shows |
| --- | --- | --- |
| 01 | Index | Draggable / wheel-scrollable field of projects |
| 02 | Archive | Full project list with filters and hover preview |
| 03 | Career | Work history and résumé |
| 04 | About | Profile, services and stack |
| 05 | Contact | Email, links and contact form |

Navigation is a floating dock at the bottom centre. A live Jakarta clock (WIB) sits in the
top bar, with cursor coordinates and scroll progress in the bottom corners on large screens.

## Stack

- React 18 + Vite 4
- Tailwind CSS 3
- Framer Motion 10 (scroll reveals, drag, parallax)
- EmailJS (contact form)

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run lint     # ESLint, zero warnings allowed
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Editing content

All copy lives in [`src/data/content.js`](src/data/content.js): profile, projects, career
and about. To add a project, append an object to `projects`; numbering (N°001 …) is
generated from the order. Projects without an `image` render as typographic cards.

Project images in `src/assets/projects/` are laptop banners (2400 × 1500) imported at the
top of `content.js`. Raw screenshots live in `design/screens/`; to make a new banner, open
`design/laptop-banner.html?img=screens/<name>.png&url=<address>` and screenshot it at
2400 × 1500. Redact sensitive data before adding screenshots of internal systems, and set
`redacted: true` (or `demoData: true` for mock data) on the project.

## Contact form

The EmailJS service, template and public key have defaults in
`src/components/Contact.jsx`. To override them, copy `.env.example` to `.env` and fill in
the `VITE_EMAILJS_*` values.

## Project structure

```
src/
  App.jsx              page layout, case-file state
  data/content.js      all site copy
  components/
    Header.jsx         top bar: name + live clock
    Dock.jsx           floating bottom navigation with scroll-spy
    Hud.jsx            cursor coordinates + scroll progress
    Hero.jsx           name, statement, portrait
    WorkField.jsx      01 Index (drag + wheel)
    Archive.jsx        02 Archive
    Career.jsx         03 Career
    About.jsx          04 About
    Contact.jsx        05 Contact + footer
    CaseFile.jsx       project case-file overlay
    motion.jsx         shared scroll-reveal primitives
    Preloader.jsx      000 → 100 intro counter
  hooks/useClock.js    live time for a time zone
```

© Sindunata. All rights reserved.
