# Zefaro website

The landing page for Zefaro, published at [zefaro.pages.dev](https://zefaro.pages.dev). React 19
and Vite, in English, with a light and a dark theme.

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
| `src/copy.ts` | Every word on the page. English only. |
| `src/prefs.tsx` | The theme: remembered, and it follows Windows until the visitor picks one. |
| `src/tokens.css` | The colour tokens, the same values as the app (pink-tinted neutrals, indigo primary, the four brand colours), light and dark. |
| `src/styles.css` | The whole stylesheet: Geist type, small radii, hairline cards, the request-path animation and the sections. |
| `DESIGN.md` | The direction (simple and clean, like the app, filtered by antislop), the history of the redesigns and the reason for each decision. |
| `src/components/` | One file per section: `Hero` (with `FlowGraphic`, the animated request path), `Stack` (the four app views), `Included`, `Privacy`, `Install`, `Faq`, with `Header` and `Footer`. `Reveal` and `useInView` drive the scroll reveals. |
| `public/screenshots/` | The app screenshots shown in the feature cards, and listed in the schema.org data. |
| `public/_redirects` | Sends the old Indonesian addresses (`/id/*`) to the home page. |
| `public/og.png` | The link preview. Redraw it with `npm run og` in `../video`. |

Motion: the request path in the hero (typed address, a packet through DNS, nginx and PHP; once, and again on Replay) and scroll reveals that rise 12 px. All of it stops under reduced motion. Font: Geist.
