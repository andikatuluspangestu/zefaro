// What search engines and AI crawlers read about the page: title, description, canonical, Open
// Graph, and schema.org data. The prerender script (scripts/prerender.mjs) writes these into the
// page's static HTML. The site is one page, in English.

import { copy, LINKS, REPO } from "./copy";

export const SITE = "https://zefaro.pages.dev";
export const VERSION = "1.10.0";
export const FILE_SIZE = "3.6 MB";

/** App screenshots in public/screenshots (sample data), for schema.org and directory listings. */
const SCREENSHOTS = ["01-home", "02-site", "03-services", "04-new-site", "05-mail", "06-dark-home"];

export type Route = { path: string };
export const routes: Route[] = [{ path: "/" }];

/** The page for a URL path. There is only one. */
export function routeFor(_pathname: string): Route {
  return routes[0];
}

const TITLE = "Zefaro: free local PHP and Laravel environment for Windows";
const DESCRIPTION =
  "Free, open-source local PHP and Laravel environment for Windows, an alternative to XAMPP and Laragon. Open projects at name.test with PHP, HTTPS and databases.";
const APP_DESCRIPTION =
  "A free, open-source local PHP development environment for Windows: PHP 7.4 to 8.5 side by side, nginx, sites at name.test with one-click HTTPS, MariaDB, PostgreSQL, Redis, phpMyAdmin, Mailpit, and tools for Laravel apps.";
const FEATURES = [
  "PHP 7.4 to 8.5 side by side, chosen per site",
  "Sites at name.test with one-click HTTPS",
  "MariaDB, PostgreSQL, Redis and phpMyAdmin",
  "Mailpit catches every email apps send",
  "Laravel site tools: Tinker, Artisan, data browser, logs, workers",
  "New site wizard for Laravel, WordPress, plain PHP and dev servers",
  "Import projects and databases from XAMPP or Laragon",
  "dump() viewer and one-click Xdebug",
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

function schema(r: Route) {
  const url = SITE + r.path;
  const app = {
    "@type": "SoftwareApplication",
    "@id": `${SITE}/#app`,
    name: "Zefaro",
    alternateName: "Yet Another Local Laravel Tools",
    description: APP_DESCRIPTION,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Local web development environment",
    operatingSystem: "Windows 10, Windows 11",
    softwareVersion: VERSION,
    fileSize: FILE_SIZE,
    license: "https://opensource.org/license/mit",
    isAccessibleForFree: true,
    url: `${SITE}/`,
    downloadUrl: LINKS.download,
    installUrl: LINKS.download,
    releaseNotes: LINKS.changelog,
    codeRepository: REPO,
    screenshot: SCREENSHOTS.map((s) => `${SITE}/screenshots/zefaro-${s}.png`),
    image: `${SITE}/og.png`,
    featureList: FEATURES,
    keywords: "XAMPP alternative, Laragon alternative, local PHP, Laravel, Windows development environment",
    author: { "@type": "Organization", name: "Zefaro contributors", url: REPO },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  const page = {
    "@type": "WebPage",
    "@id": `${url}#page`,
    url,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#app` },
    primaryImageOfPage: `${SITE}/og.png`,
  };
  const faq = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: copy.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const website = { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Zefaro", inLanguage: "en" };
  return { "@context": "https://schema.org", "@graph": [website, app, page, faq] };
}

/** Everything that goes in <head> for one page. */
export function headFor(r: Route): string {
  const url = SITE + r.path;
  return [
    `<title>${esc(TITLE)}</title>`,
    `<meta name="description" content="${esc(DESCRIPTION)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Zefaro" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${esc(TITLE)}" />`,
    `<meta property="og:description" content="${esc(DESCRIPTION)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Zefaro" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(TITLE)}" />`,
    `<meta name="twitter:description" content="${esc(DESCRIPTION)}" />`,
    `<meta name="twitter:image" content="${SITE}/og.png" />`,
    `<script type="application/ld+json">${json(schema(r))}</script>`,
  ].join("\n    ");
}

/** sitemap.xml: the one page. */
export function sitemap(today: string): string {
  const urls = routes.map((r) => `  <url>\n    <loc>${SITE}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** llms-full.txt: the site's text as Markdown, for language models that read it whole. */
export function llmsFull(): string {
  const faq = copy.faq.items.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
  return (
    [
      `# Zefaro\n\n> ${APP_DESCRIPTION}\n\nWebsite: ${SITE}/\nDownload: ${LINKS.download}\nSource: ${REPO} (MIT License)\nVersion: ${VERSION}, installer ${FILE_SIZE}, Windows 10 and 11 (64-bit)\n\nZefaro has no accounts, no analytics, no AI features and no cloud features. Every service listens on 127.0.0.1 only. It is an independent project, not affiliated with Laravel.`,
      `## Features\n\n${FEATURES.map((f) => `- ${f}`).join("\n")}`,
      `## FAQ\n\n${faq}`,
    ].join("\n\n") + "\n"
  );
}
