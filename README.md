# Omar Ahmed — Portfolio

Personal portfolio of Omar Ahmed, front-end developer (React). Arabic-first (RTL) with an
English toggle, dark/light modes, set entirely in the official Thmanyah typeface.

## Stack

- **React 18 + TypeScript (TSX)** — Vite
- **Tailwind CSS** — theme tokens (`lime`, `orange`, `ink`, `mut`, `page`) map to CSS
  variables in `src/styles/index.css`; the special effects (brush strokes, neon glows,
  grid backdrop, marquee) live there too under the design-system classes
- **GSAP + ScrollTrigger** — floating decorations, section reveals, brush drawing,
  scroll-velocity skew. All motion respects `prefers-reduced-motion`

## Structure

```
src/
  data/content.ts     all copy (AR + EN), projects, experience, contacts — edit here
  data/icons.ts       inline SVG icon set (generated from Lucide + Simple Icons)
  components/         Icon, Brush, Topbar, SectionHead, Marquee, Backdrop
  sections/           Home, Work, Experience, Contact
  hooks/useSite.ts    language, theme, URL params (?lang=en, ?theme=light)
  hooks/useAnimations.ts  GSAP setup
  styles/index.css    Tailwind + the design system
public/
  fonts/              Thmanyah woff2 (not committed — see below)
  assets/proj/        project screenshots
```

## Run

```bash
npm install
./scripts/fetch-fonts.sh   # one time: downloads the official Thmanyah files
npm run dev
```

Build: `npm run build` → `dist/`. Type check: `npm run typecheck`.

## Fonts (important)

The site uses the official **Thmanyah** fonts (Serif Display, Serif Text, Sans) from
[font.thmanyah.com](https://font.thmanyah.com). Their license allows use on websites and
apps but **forbids redistributing the font files**, so the `.woff2` files are gitignored
and `scripts/fetch-fonts.sh` downloads them from the official source instead.
Without that step the site falls back to system serif/sans.

## Notes

- Contact form opens WhatsApp with the composed message (no backend needed).
- `?lang=en`, `?theme=light`, `?snap=1`, `?only=home|work|experience|contact` URL params
  control language, theme and static screenshot rendering.
