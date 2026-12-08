import { openUrl } from "@tauri-apps/plugin-opener";
import type { AppInfo } from "@/types";
import type { PageId } from "@/App";
import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { ServiceLogo } from "@/components/service-logo";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CONTRIBUTING_URL, REPO_URL } from "@/lib/links";
import { defineMessages, useT } from "@/i18n";

// Reference page, so it reads like one: one column of text, no cards, no icon tiles.
// Dials: ENERGY 1 / RHYTHM 2 / MOTION 1 (DESIGN.md). The accent shows once, on "Documentation".

const messages = defineMessages({
  en: {
    tagline: "Yet Another Local Laravel Tools",
    summary: "A free, open-source local PHP development environment for Windows.",
    version: (v: string) => `Version ${v}`,
    readDocs: "Documentation",
    viewSource: "Source code",
    principles: {
      title: "What it does on your computer",
      free: { name: "Free", text: "Every feature is free. There is no paid tier." },
      local: { name: "Local only", text: "Every service listens on 127.0.0.1, so other machines on your network can't reach it." },
      verified: {
        name: "Checked downloads",
        text: "Zefaro downloads official builds only and checks each one against a pinned or published SHA-256.",
      },
      private: { name: "No accounts, no analytics", text: "Zefaro goes online only to check for new versions and to download software." },
    },
    installs: {
      title: "Software Zefaro installs",
      description: "Each one comes from its project's official source, the first time you need it.",
    },
    builtWith: {
      title: "Libraries inside the app",
      fontAwesome: "Icons CC BY 4.0, fonts SIL OFL 1.1, code MIT",
      dashboardIcons: "Apache-2.0 (service logos; each logo is its project's trademark)",
      ring: "Apache-2.0 and ISC",
    },
    contributing: {
      title: "Contributing",
      text: "Read the contribution guide before you open a pull request. Zefaro accepts no AI features of any kind, and no cloud features.",
      readGuide: "Contribution guide",
    },
    footer: {
      licence:
        "Zefaro is open source under the MIT License, © 2026 Zefaro contributors. Icons by Font Awesome (fontawesome.com) are used under the CC BY 4.0 licence.",
      trademarks:
        "Zefaro is an independent project and is not affiliated with, endorsed by or connected to Laravel. PHP, MariaDB, PostgreSQL, Redis, nginx, phpMyAdmin, Mailpit, Node.js, Python and Composer are trademarks of their respective owners.",
    },
  },
  id: {
    tagline: "Yet Another Local Laravel Tools",
    summary: "Lingkungan pengembangan PHP lokal untuk Windows yang gratis dan open source.",
    version: (v: string) => `Versi ${v}`,
    readDocs: "Dokumentasi",
    viewSource: "Kode sumber",
    principles: {
      title: "Yang dilakukannya di komputer Anda",
      free: { name: "Gratis", text: "Semua fitur gratis. Tidak ada paket berbayar." },
      local: { name: "Hanya lokal", text: "Setiap layanan hanya mendengarkan di 127.0.0.1, jadi komputer lain di jaringan Anda tidak bisa mengaksesnya." },
      verified: {
        name: "Unduhan diperiksa",
        text: "Zefaro hanya mengunduh build resmi dan memeriksa masing-masing dengan SHA-256 yang disematkan atau dipublikasikan.",
      },
      private: { name: "Tanpa akun, tanpa analitik", text: "Zefaro hanya terhubung ke internet untuk memeriksa versi baru dan mengunduh software." },
    },
    installs: {
      title: "Software yang dipasang Zefaro",
      description: "Masing-masing berasal dari sumber resmi proyeknya, saat pertama kali Anda membutuhkannya.",
    },
    builtWith: {
      title: "Library di dalam aplikasi",
      fontAwesome: "Ikon CC BY 4.0, font SIL OFL 1.1, kode MIT",
      dashboardIcons: "Apache-2.0 (logo layanan; setiap logo adalah merek dagang proyeknya)",
      ring: "Apache-2.0 dan ISC",
    },
    contributing: {
      title: "Berkontribusi",
      text: "Baca panduan kontribusi sebelum Anda membuka pull request. Zefaro tidak menerima fitur AI dalam bentuk apa pun, dan tidak menerima fitur cloud.",
      readGuide: "Panduan kontribusi",
    },
    footer: {
      licence:
        "Zefaro adalah open source dengan MIT License, © 2026 kontributor Zefaro. Ikon dari Font Awesome (fontawesome.com) dipakai dengan lisensi CC BY 4.0.",
      trademarks:
        "Zefaro adalah proyek independen dan tidak berafiliasi dengan, didukung oleh, atau terhubung dengan Laravel. PHP, MariaDB, PostgreSQL, Redis, nginx, phpMyAdmin, Mailpit, Node.js, Python, dan Composer adalah merek dagang milik pemiliknya masing-masing.",
    },
  },
});

type Messages = (typeof messages)["en"];

/** Libraries the app itself is built with. */
function builtWith(t: Messages["builtWith"]) {
  return [
    { name: "Tauri", license: "MIT / Apache-2.0" },
    { name: "React", license: "MIT" },
    { name: "shadcn/ui", license: "MIT" },
    { name: "Tailwind CSS", license: "MIT" },
    { name: "Font Awesome Free", license: t.fontAwesome },
    { name: "Geist", license: "SIL OFL 1.1" },
    { name: "xterm.js", license: "MIT" },
    { name: "Dashboard Icons", license: t.dashboardIcons },
    { name: "rcgen", license: "MIT / Apache-2.0" },
    { name: "ring", license: t.ring },
  ];
}

/** Component name → service logo id, for the components that have one. */
const LOGO_IDS: Record<string, string> = {
  nginx: "nginx",
  php: "php",
  "node.js": "node",
  python: "python",
  mariadb: "mariadb",
  postgresql: "postgresql",
  redis: "redis",
  phpmyadmin: "phpmyadmin",
  mailpit: "mailpit",
};

/** The logo of a component, or an empty slot of the same size so the names line up. */
function ComponentLogo({ name }: { name: string }) {
  const id = LOGO_IDS[name.toLowerCase()];
  if (id) return <ServiceLogo id={id} status="running" className="size-7 rounded-md" />;
  return <span aria-hidden="true" className="size-7 shrink-0" />;
}

export function AboutPage({
  info,
  onNavigate,
}: {
  info: AppInfo | null;
  onNavigate: (page: PageId) => void;
}) {
  const t = useT(messages);
  const principles = [t.principles.free, t.principles.local, t.principles.verified, t.principles.private];

  return (
    <div className="max-w-3xl space-y-10">
      <header className="flex flex-wrap items-center gap-x-5 gap-y-4">
        <Logo className="size-14" />
        <div className="min-w-56 flex-1">
          <h2 className="text-2xl font-semibold tracking-tight">Zefaro</h2>
          <p className="text-sm text-muted-foreground">
            {t.tagline}
            {info && <span className="font-mono"> · {t.version(info.version)}</span>}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => onNavigate("docs")}>
            <Icon name="book" />
            {t.readDocs}
          </Button>
          <Button size="sm" variant="outline" onClick={() => openUrl(REPO_URL)}>
            <Icon name="github" variant="brands" />
            {t.viewSource}
          </Button>
        </div>
        <p className="basis-full text-sm">{t.summary}</p>
      </header>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold">{t.principles.title}</h3>
        <dl className="divide-y border-y">
          {principles.map((p) => (
            <div key={p.name} className="grid gap-x-6 gap-y-0.5 py-3 text-sm sm:grid-cols-[11rem_minmax(0,1fr)]">
              <dt className="font-medium">{p.name}</dt>
              <dd className="text-muted-foreground">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold">{t.installs.title}</h3>
          <p className="text-xs text-muted-foreground">{t.installs.description}</p>
        </div>
        {info === null ? (
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <ul className="divide-y border-y">
            {info.components.map((c) => (
              <li key={c.name} className="flex items-start gap-3 py-2.5">
                <ComponentLogo name={c.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                    <span className="font-medium">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.version}</span>
                  </div>
                  <p className="text-xs break-words text-muted-foreground">
                    {c.license} · <span className="font-mono">{c.source}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Reference only, so it starts closed. A native element: keyboard and screen reader ready. */}
      <details className="group border-y py-3">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          {t.builtWith.title}
          <Icon name="chevron-down" className="w-3 text-muted-foreground transition-transform group-open:rotate-180" />
        </summary>
        <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {builtWith(t.builtWith).map((b) => (
            <li key={b.name}>
              <span className="font-medium">{b.name}</span>
              <span className="block text-xs text-muted-foreground">{b.license}</span>
            </li>
          ))}
        </ul>
      </details>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold">{t.contributing.title}</h3>
        <p className="text-sm text-muted-foreground">{t.contributing.text}</p>
        <Button size="sm" variant="outline" onClick={() => openUrl(CONTRIBUTING_URL)}>
          <Icon name="github" variant="brands" />
          {t.contributing.readGuide}
        </Button>
      </section>

      <footer className="space-y-2 border-t pt-6 text-xs leading-relaxed text-muted-foreground">
        <p>{t.footer.licence}</p>
        <p>{t.footer.trademarks}</p>
      </footer>
    </div>
  );
}
