import { useCallback, useEffect, useState } from "react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { toast } from "sonner";
import { api } from "@/api";
import type { Intent, PageId } from "@/App";
import type { DnsSettingsView, Service, Site } from "@/types";
import { Icon } from "@/components/icon";
import { PageHeader } from "@/components/page-header";
import { SetupCard } from "@/components/home-setup";
import { StatusDot } from "@/components/status-dot";
import { useCaStatus } from "@/components/https-trust";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { frameworkInfo } from "@/lib/frameworks";
import { defineMessages, useT } from "@/i18n";
import { common } from "@/i18n/common";

const messages = defineMessages({
  en: {
    description: "Your sites, ready to open.",
    newSite: "New Laravel site",
    status: {
      on: (php: string) => `Web server running, PHP ${php}`,
      off: (php: string) => `Web server stopped, PHP ${php}`,
      hint: "nginx and PHP. Turn it off to free the ports.",
      label: "Web server",
    },
    sites: {
      title: "Your sites",
      all: "All sites",
      emptyTitle: "Your first site starts here",
      emptyText: "Create a Laravel app, or link a project folder you already have.",
      open: "Open in browser",
      link: "Link folder",
    },
    attention: {
      failed: (name: string) => `${name} failed to start`,
      failedText: "Open Services to see why.",
      trust: "Your browser doesn't trust Zefaro's certificate yet",
      trustText: "HTTPS sites show a warning until you trust it.",
      trustAction: "Open Sites",
      path: "php and composer don't work in a terminal yet",
      pathText: "Zefaro's folder isn't on your PATH.",
      pathAction: "Add to PATH",
      services: "Open Services",
    },
  },
  id: {
    description: "Situs Anda, siap dibuka.",
    newSite: "Situs Laravel baru",
    status: {
      on: (php: string) => `Server web berjalan, PHP ${php}`,
      off: (php: string) => `Server web berhenti, PHP ${php}`,
      hint: "nginx dan PHP. Matikan untuk membebaskan port.",
      label: "Server web",
    },
    sites: {
      title: "Situs Anda",
      all: "Semua situs",
      emptyTitle: "Situs pertama Anda dimulai di sini",
      emptyText: "Buat aplikasi Laravel, atau tautkan folder proyek yang sudah ada.",
      open: "Buka di browser",
      link: "Tautkan folder",
    },
    attention: {
      failed: (name: string) => `${name} gagal dimulai`,
      failedText: "Buka Layanan untuk melihat penyebabnya.",
      trust: "Browser Anda belum mempercayai sertifikat Zefaro",
      trustText: "Situs HTTPS menampilkan peringatan sampai sertifikatnya dipercaya.",
      trustAction: "Buka Situs",
      path: "php dan composer belum bisa dipakai di terminal",
      pathText: "Folder Zefaro belum ada di PATH.",
      pathAction: "Tambahkan ke PATH",
      services: "Buka Layanan",
    },
  },
});

type Snapshot = {
  sites: Site[];
  services: Service[];
  activePhp: string | null;
  /** Null until the PATH check, which asks PowerShell, has answered. */
  binOnPath: boolean | null;
  dns: DnsSettingsView | null;
};

type Attention = { key: string; title: string; text: string; action: string; go: () => void };

export function HomePage({ onNavigate }: { onNavigate: (page: PageId, intent?: Intent) => void }) {
  const t = useT(messages);
  const c = useT(common);
  const ca = useCaStatus();
  const [data, setData] = useState<Snapshot | null>(null);
  const [toggling, setToggling] = useState(false);

  const load = useCallback(async () => {
    try {
      // All four answer quickly, so the page doesn't wait on one after another.
      const [sites, services, activePhp, dns] = await Promise.all([
        api.listSites(),
        api.listServices(),
        api.toolsActivePhp().catch(() => null),
        api.dnsSettings().catch(() => null),
      ]);
      setData((prev) => ({ sites, services, activePhp, dns, binOnPath: prev?.binOnPath ?? null }));
    } catch (e) {
      toast.error(String(e));
      setData((prev) => prev ?? { sites: [], services: [], activePhp: null, binOnPath: null, dns: null });
    }
    // The PATH check starts PowerShell; it fills in once the page is already up.
    api
      .toolsBinOnPath()
      .then((binOnPath) => setData((prev) => (prev ? { ...prev, binOnPath } : prev)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    load();
    window.addEventListener("zefaro:refresh", load);
    // Services start and stop in the background; keep their state current.
    const timer = window.setInterval(() => {
      api
        .listServices()
        .then((services) => setData((prev) => (prev ? { ...prev, services } : prev)))
        .catch(() => {});
    }, 4000);
    return () => {
      window.removeEventListener("zefaro:refresh", load);
      window.clearInterval(timer);
    };
  }, [load]);

  if (!data) {
    return (
      <>
        <PageHeader title={c.nav.home} description={t.description} />
        <Skeleton className="h-14 rounded-xl" />
        <Skeleton className="mt-4 h-64 rounded-xl" />
      </>
    );
  }

  const { sites, services, activePhp, binOnPath, dns } = data;
  const tld = dns?.tld ?? "test";
  const nginx = services.find((s) => s.id === "nginx");
  const php = activePhp ? services.find((s) => s.id === `php-${activePhp}`) : undefined;
  // What "the web server" means for the switch: nginx, the active PHP, and DNS when Windows needs it.
  const stack = [nginx, php, services.find((s) => s.id === "dns" && !s.tool)].filter((s): s is Service => !!s);
  const webOn = nginx?.status === "running";
  const done = {
    php: !!activePhp,
    web: webOn && php?.status === "running",
    dns: dns?.ruleInstalled !== false,
  };
  // PHP missing or the Windows rule absent: nothing else works, so this leads the page.
  const needsSetup = !done.php || !done.dns;

  const toggleWeb = async (on: boolean) => {
    setToggling(true);
    try {
      for (const s of on ? stack : [...stack].reverse()) {
        if ((s.status === "running") !== on) await (on ? api.startService(s.id) : api.stopService(s.id));
      }
    } catch (e) {
      toast.error(String(e));
    } finally {
      setToggling(false);
      load();
    }
  };

  const attention: Attention[] = [];
  for (const s of services.filter((s) => s.available && !s.tool && s.status === "error")) {
    attention.push({
      key: `failed-${s.id}`,
      title: t.attention.failed(s.name),
      text: s.error ?? t.attention.failedText,
      action: t.attention.services,
      go: () => onNavigate("services"),
    });
  }
  if (sites.some((s) => s.secured) && ca?.created && !ca.trusted) {
    attention.push({
      key: "trust",
      title: t.attention.trust,
      text: t.attention.trustText,
      action: t.attention.trustAction,
      go: () => onNavigate("sites"),
    });
  }
  if (activePhp && binOnPath === false) {
    attention.push({
      key: "path",
      title: t.attention.path,
      text: t.attention.pathText,
      action: t.attention.pathAction,
      go: () => {
        api
          .addBinToPath()
          .then(load)
          .catch((e) => toast.error(String(e)));
      },
    });
  }

  const newSite = () => onNavigate("sites", { type: "new-site" });

  return (
    <>
      <PageHeader
        title={c.nav.home}
        description={t.description}
        actions={
          !needsSetup &&
          sites.length > 0 && (
            <Button onClick={newSite}>
              <Icon name="plus" />
              {t.newSite}
            </Button>
          )
        }
      />

      {needsSetup && <SetupCard tld={tld} done={done} />}

      {!needsSetup && activePhp && (
        <Card size="sm" className="flex-row items-center gap-3 px-(--card-spacing)">
          <StatusDot status={webOn ? "running" : nginx?.status ?? "stopped"} />
          <div className="min-w-0 flex-1">
            <div className="truncate font-medium">{webOn ? t.status.on(activePhp) : t.status.off(activePhp)}</div>
            <div className="truncate text-sm text-muted-foreground">{t.status.hint}</div>
          </div>
          <Switch checked={webOn} disabled={toggling} onCheckedChange={toggleWeb} aria-label={t.status.label} />
        </Card>
      )}

      {attention.length > 0 && (
        <ul className="mt-4 space-y-2">
          {attention.map((a) => (
            <li key={a.key} className="flex items-center gap-3 rounded-lg border border-warning/40 bg-warning/[0.07] px-3 py-2.5">
              <Icon name="triangle-exclamation" className="text-warning" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium">{a.title}</div>
                <div className="truncate text-sm text-muted-foreground">{a.text}</div>
              </div>
              <Button size="sm" variant="outline" onClick={a.go}>
                {a.action}
              </Button>
            </li>
          ))}
        </ul>
      )}

      {sites.length === 0 && !needsSetup && (
        <Card className="mt-4">
          <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
            <div>
              <div className="text-base font-medium">{t.sites.emptyTitle}</div>
              <div className="text-sm text-muted-foreground">{t.sites.emptyText}</div>
            </div>
            <div className="flex gap-2">
              <Button onClick={newSite}>
                <Icon name="plus" />
                {t.newSite}
              </Button>
              <Button variant="outline" onClick={() => onNavigate("sites")}>
                <Icon name="folder-plus" />
                {t.sites.link}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {sites.length > 0 && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>{t.sites.title}</CardTitle>
            <CardAction>
              <Button size="sm" variant="ghost" onClick={() => onNavigate("sites")}>
                {t.sites.all}
                <Icon name="arrow-right" />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="-my-1.5">
              {sites.slice(0, 6).map((s) => {
                const fw = frameworkInfo(s.framework);
                return (
                  <li key={s.name} className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onNavigate("sites", { type: "open-site", name: s.name })}
                      className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-muted"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground" title={fw?.name}>
                        <Icon name={fw?.icon ?? "globe"} variant={fw?.brand ? "brands" : "solid"} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{s.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{s.url}</span>
                      </span>
                    </button>
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label={t.sites.open}
                      title={t.sites.open}
                      onClick={() => openUrl(s.url).catch((e) => toast.error(String(e)))}
                    >
                      <Icon name="up-right-from-square" />
                    </Button>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      )}
    </>
  );
}
