# Zefaro website: design direction

The landing page follows [Material 3](https://m3.material.io/get-started) (color roles, type scale,
shape scale, state layers, window size classes), applied to Zefaro's own brand. `antislop` is the
filter on top. The app's direction is in `../DESIGN.md`; this page borrows its palette and persona.

Reading this as: a product page for PHP and Laravel developers on Windows, in a Material 3 language
(tonal surfaces, M3 type and shape scales), dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Decisions and why

- **Color.** M3 roles generated from the brand with Google's `@material/material-color-utilities`
  (tonal spot, contrast 0): primary and neutrals from indigo `#705EFF`, the one accent (tertiary) from
  coral `#FF6082`. Two core colors plus one accent. Coral appears once, as the privacy panel. The
  brand gradient stays in the logo. Every text pair is above WCAG AA (lowest body pair 7.2:1 in
  containers, 8.0:1 on surfaces); borders are above 3:1. Tokens: `src/tokens.css`.
- **Type.** The M3 scale (display, headline, title, body, label) in Geist, the app's own face, so the
  page and the product read as one. One typeface, no uppercase tracking labels.
- **Shape.** M3 scale: 4, 8, 12, 16, 28 px, and full only for buttons. Cards and screenshots are
  large and extra-large; nothing is pill-shaped except buttons.
- **Elevation.** Tonal, not shadow. Containers separate by surface color or a hairline outline. The
  only shadow is the open menu, which floats above the page.
- **State layers.** Hover 8%, focus and press 10% of the content color, on every control. Focus
  also draws a 3px ring in the secondary color.
- **Layout.** M3 window size classes: compact under 600, medium 600 to 839, expanded 840 to 1199,
  large from 1200. Sections do not share one template: the hero bleeds its screenshot off the edge,
  the first feature is a wide tinted container, the second puts the image first, the third is two
  cards of unequal width, the component list is a sticky heading beside a list, privacy is one
  statement on the accent container.
- **Content.** Only real screenshots of the app (they are from Zefaro 1.1.0, so the interface is
  older than the current release), no invented numbers, no testimonials, no logo bar, no icons used as
  decoration. Every nav link goes to a section that exists.
- **Motion.** Hover and focus transitions only. The page does not move on scroll.
- **Themes.** Light and dark both ship, switchable, following Windows by default. The app
  screenshots exist as dark only for Home, so other screenshots stay light on the dark theme.
