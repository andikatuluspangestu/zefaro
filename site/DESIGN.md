# Zefaro website: design direction

The landing page is simple and clean, the same feel as the app: flat cards with a hairline, one indigo
accent, Geist for everything, small radii, no shadows on the page. The app's direction is in
`../DESIGN.md`; this page uses the same tokens (`src/tokens.css` holds the app's values). The site is
one page, in English.

Reading this as: a product page for PHP and Laravel developers on Windows, calm and plain, dial
ENERGY 2 / RHYTHM 2 / MOTION 2.

## History, and why it is calm now

The page was redesigned three times. A plain version (hero, six icon cards) read as generic. A Material 3
Expressive version (brand colour fields, sticky stacked cards, springs, struck-out words) was colourful
and busy, and the owner judged Material 3 a poor fit for a "simple and clean UI" motto. This version
keeps what carried real information (the animated request path, the real screenshots, the grouped list
of what Zefaro runs) and drops the rest.

## Decisions and why

- **Colour.** Pink-tinted neutrals and the indigo primary, as in the app. Colour appears where it means
  something: the primary action, the one accent word in the headline (indigo on light, violet on dark),
  the current section in the top bar, and one dot per group in "What Zefaro runs" (indigo, coral,
  violet: the brand colours). No colour fields, no gradient except in the logo.
- **Type.** Geist only, as in the app. Headings are heavier and tighter, not a second typeface.
- **Shape.** 8 px buttons and fields, 12 px cards, hairline borders. Nothing is a pill.
- **Motion.** Purposeful and short, and nothing loops. The request path in the hero is drawn as it
  runs (the address is typed, then a packet passes through DNS, nginx and PHP; it plays once when it
  comes into view and again on Replay). Sections rise 12 px as they scroll in. Hover and open states
  use 150 to 200 ms. Under `prefers-reduced-motion` everything shows its finished state. The reveal
  styles apply only when scripts run (the `js` class), so the text is always readable and crawlable.
- **Layout.** A two-column hero (words, then the request path); four app views, each beside a few
  sentences, with the image side alternating; three plain lists; a statement with its reasons; one
  install card beside the steps; the FAQ. No bento grid, no logo bar, no three-step "how it works".
- **Content.** Only real screenshots of the app (from Zefaro 1.1.0, so the interface is older than the
  current release), no invented numbers or testimonials. Every nav link goes to a section that exists.
  Menus close on Escape and on a press outside them.
- **Language.** English only. `/id/*` redirects to the home page (`public/_redirects`).
- **Themes.** Light and dark, following Windows by default, switchable. The screenshots are light only.
