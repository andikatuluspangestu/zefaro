# Zefaro: design direction

Transcribed from decisions the project owner made while building Zefaro. It is the
direction the UI follows; `antislop` is the filter applied on top.

The interface follows [Material 3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)
at a compact density, on the brand palette. Material Web (`@material/web`) is not used: it is in
maintenance mode and does not implement Expressive. The shadcn/Radix components stay and are styled
with Material's colour roles, corner scale, state layers and spring motion.

## Identity

- **Product:** Zefaro, "Yet Another Local Laravel Tools": a free, open-source local PHP development
  environment for Windows. Desktop app (Tauri). Audience: PHP and Laravel developers.
- **Personality:** a dependable workbench. Direct, calm, practical. It tells you
  what is running and what to do next; it does not sell.
- **Logo:** a white "Z" drawn as one rounded stroke (top bar, diagonal, bottom bar)
  with a soft shadow, on a rounded square with the brand gradient (coral `#FF6082`,
  violet `#B26CFF`, indigo `#705EFF`) and a light highlight top left. The name comes
  from zephyr, the light west wind. Source: `src-tauri/icons/app-icon.svg`.

## Palette

The four brand colours, set by the project owner:

| Colour | Hex | Role |
| --- | --- | --- |
| Coral | `#FF6082` | Start of the gradient. Never body text on white. |
| Pink | `#FFE4F6` | Light-theme tint: backgrounds, selected rows. On the dark theme, text and borders. |
| Violet | `#B26CFF` | Middle of the gradient. Accent text and focus ring on the dark theme. |
| Indigo | `#705EFF` | End of the gradient. The primary button fill. |

- **Themes:** light and dark. Zefaro follows Windows by default; Settings lets you pick
  either. The choice is saved in `localStorage` (`zefaro.theme`) and applied from
  `index.html` before the first paint, so the window never flashes the wrong theme.
- **Roles:** Material 3 colour roles generated from the brand with Google's
  `@material/material-color-utilities` (vibrant scheme: primary from indigo, secondary from violet,
  tertiary from coral, neutrals tinted towards pink), in `src/m3-tokens.css`. The shadcn token names
  stay and point at roles in `src/styles.css`: background is surface, card the lowest container on
  light and the low container on dark, muted the container, muted-foreground on-surface-variant,
  secondary and accent the secondary container, border outline-variant, input outline, popover a high
  container. The extra roles (`surface-container-*`, `*-container`, `outline`, `inverse-*`) are
  Tailwind colours too.
- **Primary action:** indigo fill with near-white text (5.0:1 on light, 4.7:1 on dark).
  Used for the main action on a screen, the unread badge and the selected state.
- **Brand gradient** (coral, violet, indigo at 135 degrees): the logo, progress bars, the short rule above each page title and the wordmark. It is
  decoration and never sits behind body text. Utilities: `bg-brand-gradient`,
  `text-brand-gradient`.
- **Accent text:** on the dark theme indigo is a fill only. Accent text is violet
  (5.9:1) or coral (6.6:1). White on coral is 2.9:1, so coral never carries white text.
- **Status colours:** semantic tokens `success`, `warning`, `info` and `destructive`, each
  with a shade that reads on its own theme. Components use the tokens, never fixed
  Tailwind colours such as `text-amber-500`.
- **Service logos:** each stack's own logo (Dashboard Icons, Apache-2.0) on a
  neutral tile.

## Typography

- **Sans:** Geist Variable for text (kept for its compact, even rhythm in dense settings screens).
- **Headings:** Roboto Flex (width axis) for page, card and dialog titles, set a little wider and
  heavier than text; the emphasized styles are for the selected nav item, a hero moment's title and
  the open item of a list.
- **Mono:** system monospace for paths, ports, commands and config.
- No uppercase-with-wide-tracking labels except table column headers.

## Components and icons

- shadcn/ui (`radix-nova`) built-in components, Tailwind v4.
- Font Awesome 7 icons (solid, regular, brands).
- Cards are tonal and flat: a container colour with a hairline ring, 16 px corners, never a shadow,
  glow or glass. Shadows belong only to layers that float above the page (menus, popovers,
  dialogs, the "jump to newest" button in Logs). Toasts are Material snackbars (inverse surface).
- Shape is the Material corner scale, 4 to 28 px: buttons and fields 8 px, cards 16 px, dialogs
  28 px. Nothing is a pill except switches and status dots. Controls change shape on press (a
  button drops to 4 px) and a selected item squares its corner.
- Every control has a state layer (8% on hover, 10% on focus and press, in its own colour) through
  the `state` utility, plus the violet focus ring. Controls keep the compact sizes (24 to 36 px).
- Motion is Material's springs as the web curves it publishes: spatial springs for things that move
  or change shape (shape morph, dialogs, menus, the switch thumb), effects springs for colour and
  opacity. Every `transition-*` utility defaults to the fast effects spring. Nothing animates on
  scroll. A global `prefers-reduced-motion` rule turns all transitions and animations off.
- Anything that is on or off is a switch: settings, a service or worker running, HTTPS for
  a site, following a log. A switch sits at the end of its row with the row's title as its
  name. Checkboxes are kept for picking items from a list (projects or databases to
  import). A first start that downloads something stays a named button
  ("Install and start"), so a switch never starts a download.
- Sidebar: white in the light theme, beside the tinted page. Its header (logo, name,
  version) is as tall as the top bar, so the two borders run as one line. The pages you
  work in sit at the top (Develop, Tools); Diagnostics, Documentation, About and Settings
  sit at the bottom, with a card offering a new version above them only when one is out.
  Items are muted until hovered (a state layer). The open page takes the secondary container
  with its own text colour (7.2:1) and icon, the emphasized weight and a squarer corner. No
  coloured stripe.
- Settings pages share one layout: back link, title, grouped rows (a segmented list: rows are
  separate containers 2 px apart, round at the ends of the group, 4 px inside), sticky save
  bar, generated-file viewer. A row has its name and at most one short line on what it
  does; when the name says it all, no line.
- The app's Settings page is split into three tabs (General, Updates and backup, HTTPS and
  system) so each fits the default 1000 x 680 window without scrolling. A tab that hides
  something needing attention (an update, an untrusted certificate authority) carries a
  small warning dot.

## Layout

- Sidebar (collapsible to icons) + one scrolling content column, max width 5xl. The
  Terminal page is the exception: it fills the whole area and stays mounted while other
  pages are open, so each terminal keeps its screen. Its colours come from the tokens
  (card background, foreground text, primary cursor); every ANSI colour reads at 4.5:1
  on that background, except black on the dark theme, which programs use as a fill.
- Home is the first page: what is running, your sites, and what needs attention. While a
  fresh install has no PHP or no site, a four-step "Get started" list leads the page, in the primary
  container with an emphasized title: the one hero moment on Home. Hero moments are limited to one
  or two in the whole app.
- Minimum window 820 x 560; every page must fit without horizontal scroll.

## Voice

- International (British) English: colour, licence (noun), behaviour, centre,
  organise, initialise.
- Plain and specific. Name the actor ("Zefaro writes php.ini", "Windows asks for
  admin"). Short sentences. Second person for instructions.
- No marketing claims, no buzzwords, no em or en dashes.

## Dials

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

Calm surfaces with expressive accents: motion only on press, select and open; dense screens (logs,
mail, terminal, tables) get the colours, shape and state layers but no extra padding or taller rows.

## Website

The landing page (`site/`, zefaro.pages.dev) uses the same palette and the same Material 3
Expressive language, with higher dials (ENERGY 3 / RHYTHM 3 / MOTION 3) and its own direction in
`site/DESIGN.md`. It is English only; the app stays in English and Bahasa Indonesia.
