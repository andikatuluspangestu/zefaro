# Zefaro website

The landing page for Zefaro, published at [zefaro.pages.dev](https://zefaro.pages.dev). React 19
and Vite, in English and Bahasa Indonesia, with a light and a dark theme.

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # writes the finished site to dist/
```

## Publish

The site is plain static files with relative paths, hosted on Cloudflare Pages as the project `zefaro`
(https://zefaro.pages.dev). `npm run deploy` builds the site and uploads `dist/` with Wrangler, using
`wrangler.jsonc`. The first time on a machine, log in with `npx wrangler login`.

- `public/_headers` sets the cache and security headers. `public/404.html` is the page for unknown addresses.
- This Wrangler version redirects `pages` commands to Cloudflare Workers unless the project already
  exists as a Pages project. The `zefaro` Pages project was created once with
  `npx wrangler pages project create zefaro --production-branch main --force`; after that no flag is needed.
- If the site moves to its own domain, change the address in `index.html` (canonical and Open Graph),
  `public/sitemap.xml`, `public/robots.txt` and `../video/src/components/OgImage.tsx`, then run
  `npm run og` in `../video` to redraw `public/og.png`.

**Any other host**: upload the **contents** of `dist/` (not the folder itself) to the web root.
`dist/.htaccess` turns on compression and caching on Apache and is ignored elsewhere.

The download buttons point to
`https://github.com/andikatuluspangestu/zefaro/releases/latest`. They work once that
release exists. Links and the version number live in `src/copy.ts` and `index.html`; change
both when a new version ships.

## Where things are

| File | What it holds |
|---|---|
| `src/copy.ts` | Every word, English and Indonesian. The Indonesian object must match the English one, or the build fails. |
| `src/prefs.tsx` | Language and theme. Both are remembered, and the theme follows Windows until the visitor picks one. |
| `src/tokens.css` | The Material 3 colour roles, light and dark, generated from the brand (indigo primary, coral accent) with Google's `@material/material-color-utilities`. |
| `src/styles.css` | Material 3 type scale, shapes, state layers and window size classes, the sections, and the guide pages. |
| `DESIGN.md` | The direction (Material 3 on Zefaro's brand, filtered by antislop) and the reason for each decision. |
| `src/components/` | One file per section of the home page: `Hero`, `Features`, `Included`, `Privacy`, `Install`, `Faq`, with `Header` and `Footer`. `Guide` renders the Indonesian guide pages. |
| `public/screenshots/` | The app screenshots; the hero shows the light and dark Home page. |
| `public/og.png` | The link preview. Redraw it with `npm run og` in `../video`. |

The page is static: only hover and focus transitions, nothing moves on scroll. Font: Geist.
