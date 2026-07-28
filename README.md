# Portfolio

One-page portfolio for Ladslaus. Vite + React 19 + Tailwind v4, no runtime
dependencies beyond React — fonts are self-hosted, every icon is inline SVG.

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # → dist/
npm run preview  # serve the built output
```

## Where things live

| File | What it holds |
| --- | --- |
| `src/content.js` | Every word on the page, plus all outbound links |
| `src/App.jsx` | Page composition and the entrance-animation timings |
| `src/index.css` | Design tokens, keyframes, and all interaction states |
| `src/icons.jsx` | Stack (Figma, Supabase, React, Claude) and social marks |
| `public/` | Avatar, wax seal, favicons |

### Contact

`contactHref` in `src/content.js` drives the "Chat with me" button. It is a
`mailto:` today; swapping it for a Cal.com or Telegram link is a one-line change.

## Layout

A single 628px sheet centred on white, bordered left and right, matching the
Figma frame's measurements exactly (94px avatar, 40px headline, 111px seal). It
collapses to a full-bleed 24px-gutter column below 768px, where the side borders
and the work list's left hairline are dropped.

## Motion

Everything is CSS. A staggered `rise` cascade brings the page in top to bottom;
the seal arrives last on a `press` keyframe that overshoots and settles, like it
was stamped. Buttons lift on hover and collapse their shadow stack on press,
with a ripple grown from the exact point pressed. The availability dot breathes
and throws a repeating halo. A pointer-tracked sheen follows the cursor across
the sheet.

Two rules keep it honest: every hover state sits behind `@media (hover: hover)`,
because a tap latches `:hover` on touch screens, and
`prefers-reduced-motion: reduce` collapses all of it.

## Deploying to Vercel

From this directory:

```bash
npx vercel
```

Then `npx vercel --prod` to promote it. Vercel detects Vite on its own — build
command `npm run build`, output directory `dist`, no configuration file needed.

To deploy from a Git import instead, note that `C:\Users\ladsl` is itself a Git
repository, so this folder needs its own before it can be pushed anywhere:

```bash
git init && git add . && git commit -m "Portfolio"
```
