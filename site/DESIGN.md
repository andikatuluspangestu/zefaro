# Zefaro website: design direction

The landing page follows [Material 3 Expressive](https://m3.material.io/blog/building-with-m3-expressive),
applied to Zefaro's own brand. `antislop` is the filter on top. The app's direction is in
`../DESIGN.md`; this page borrows its palette and persona.

Reading this as: a product page for PHP and Laravel developers on Windows, in a Material 3
Expressive language, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

Why the dials are higher than a calm page: Expressive exists to make key content stand out (Material's
research: key elements are spotted up to four times faster), and its seventh tactic is to build one or
two hero moments instead of applying expression everywhere. So the page has two: the hero, and the
install panel. Everything else uses the quieter baseline styles. Motion is 2 because Expressive's
motion is springs on interaction (press, select, open), never scroll-driven animation.

## Decisions and why

- **Color (tactic 2).** Vibrant M3 roles generated with Google's `@material/material-color-utilities`
  (vibrant scheme, contrast 0): primary and neutrals from indigo `#705EFF`, the one accent (tertiary)
  from coral `#FF6082`. Two core colors plus one accent. Coral appears once, as the privacy panel.
  The brand gradient stays in the logo. Every text pair is above WCAG AA (lowest body pair 7.2:1
  inside containers, 8.0:1 on surfaces); borders are above 3:1. Tokens: `src/tokens.css`.
- **Shape (tactic 1).** The ten-step M3 corner scale (0, 4, 8, 12, 16, 20, 28, 32, 48, full). Round
  and square are mixed on purpose: containers are 32 to 48 px with one corner at 12 px, lists are 28
  px at the ends and 4 px inside, buttons are round and morph to 12 px when pressed, the theme toggle
  morphs when selected, the split button has 4 px inner corners and its trailing part becomes a
  circle while its menu is open. Nested corners follow optical roundness (outer radius minus padding).
  The shape library is not used: screenshots are text-heavy, and Material advises against unusual
  shapes there.
- **Type (tactic 3).** Brand typeface for display and headlines: Roboto Flex, Material's suggested
  replacement for Roboto, chosen because its width axis makes the emphasized styles possible. Plain
  typeface for body and labels: Geist, the app's own face. Emphasized styles are heavier and slightly
  wider than baseline (display 720, headline 650 to 680) and are used for the hero headline, the
  primary actions, the selected nav item and the open FAQ item, next to baseline text.
- **Containers (tactic 4).** The most important content gets the strongest surface: the install panel
  is the primary color, the first feature is the primary container, privacy is the tertiary
  container; the rest sit on neutral surfaces.
- **Motion (tactic 5).** Material's spring tokens, converted to the cubic-bezier curves Material
  publishes for the web (fast spatial 350 ms, default spatial 500 ms, fast effects 150 ms, default
  effects 200 ms). Spatial springs move or reshape (radius, rotation), effects springs fade color
  and opacity (state layers). Under `prefers-reduced-motion` all transitions are off.
- **Components (tactic 6).** Split button (download, with other ways to install), top app bar with
  the section in view selected, icon toggle button, segmented lists (included programs, FAQ), menu.
  Menus close on Escape and on a press outside them.
- **State layers.** Hover 8%, focus and press 10%; focus also draws a 3 px ring in the secondary
  color. Controls are at least 44 px tall.
- **Layout.** M3 window size classes: compact under 600, medium 600 to 839, expanded 840 to 1199,
  large from 1200. Sections do not share a template: the hero bleeds its screenshot off the edge,
  the first feature is a wide container with a bleeding image, the second puts the image first, the
  third is two cards of unequal width with mirrored corners, the program list has a sticky heading,
  privacy is one statement, install is a panel beside the steps.
- **Content.** Only real screenshots of the app (they are from Zefaro 1.1.0, so the interface is
  older than the current release), no invented numbers, no testimonials, no logo bar, no
  decorative icons or shapes. Every nav link goes to a section that exists.
- **Themes.** Light and dark both ship, switchable, following Windows by default. The app
  screenshots exist as dark only for Home, so other screenshots stay light on the dark theme.
