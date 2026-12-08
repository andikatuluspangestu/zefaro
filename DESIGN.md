# Zefaro: design direction

Transcribed from decisions the project owner made while building Zefaro. It is the
direction the UI follows; `antislop` is the filter applied on top.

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
- **Neutrals:** tinted towards violet (hue 280 to 340) so the brand colours sit on them
  naturally. Tokens are OKLCH values in `src/styles.css` (`:root` and `.dark`).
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

- **Sans:** Geist Variable (shipped with shadcn's setup; kept for its compact,
  even rhythm in dense settings screens).
- **Mono:** system monospace for paths, ports, commands and config.
- No uppercase-with-wide-tracking labels except table column headers.

## Components and icons

- shadcn/ui (`radix-nova`) built-in components, Tailwind v4.
- Font Awesome 7 icons (solid, regular, brands).
- Cards are flat: a single hairline ring and radius `--radius` (0.75rem), never a shadow,
  glow or glass. Shadows belong only to layers that float above the page (menus, popovers,
  dialogs, the "jump to newest" button in Logs).
- Anything that is on or off is a switch: settings, a service or worker running, HTTPS for
  a site, following a log. A switch sits at the end of its row with the row's title as its
  name. Checkboxes are kept for picking items from a list (projects or databases to
  import). A first start that downloads something stays a named button
  ("Install and start"), so a switch never starts a download.
- Sidebar: white in the light theme, beside the tinted page. Its header (logo, name,
  version) is as tall as the top bar, so the two borders run as one line. The pages you
  work in sit at the top (Develop, Tools); Diagnostics, Documentation, About and Settings
  sit at the bottom, with a card offering a new version above them only when one is out.
  Items are muted until hovered. The open page gets a light indigo fill and an indigo icon;
  its text stays the foreground colour, because indigo text on that fill is 4.4:1. No
  coloured stripe.
- Settings pages share one layout: back link, title, grouped rows, sticky save
  bar, generated-file viewer. A row has its name and at most one short line on what it
  does; when the name says it all, no line.
- The app's Settings page is split into three tabs (General, Backup, System) so each fits the default
  1000 x 680 window without scrolling. General opens with one card for Zefaro's own version (what the last check
  found, the one action for it, and check on startup), then Appearance and Behaviour. Settings rows are text
  only, without icons; status rows (a backup's result) keep one. A tab that hides something needing attention
  (an update, an untrusted certificate authority) carries a small warning dot.

## Layout

- Sidebar (collapsible to icons) + one scrolling content column, max width 5xl. The
  Terminal page is the exception: it fills the whole area and stays mounted while other
  pages are open, so each terminal keeps its screen. Its colours come from the tokens
  (card background, foreground text, primary cursor); every ANSI colour reads at 4.5:1
  on that background, except black on the dark theme, which programs use as a fill.
- Home is the first page and has one focal point per state. Without PHP or the Windows rule for the
  local domain, a single "Set up Zefaro" button leads the page: it installs PHP, starts nginx and PHP, then
  sets up the domain (the one step that asks for admin rights), and "Try again" resumes where it stopped.
  After that Home is a web server switch, a warning row only when something needs attention, and the list of
  sites; with no site yet, "New Laravel site" is the one primary button.
- Minimum window 820 x 560; every page must fit without horizontal scroll.

## Voice

- International (British) English: colour, licence (noun), behaviour, centre,
  organise, initialise.
- Plain and specific. Name the actor ("Zefaro writes php.ini", "Windows asks for
  admin"). Short sentences. Second person for instructions.
- No marketing claims, no buzzwords, no em or en dashes.

## Dials

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

The app is meant to stay simple and clean: flat tonal surfaces, one indigo accent, compact controls and
no decoration. Material 3 Expressive was tried on it (colour containers, shape morph, spring motion) and
removed: it added colour and movement to a tool that should stay out of the way.

## Website

The landing page (`site/`, zefaro.pages.dev) shares this palette, type and component feel, with its own
direction in `site/DESIGN.md`. It is English only; the app stays in English and Bahasa Indonesia.
