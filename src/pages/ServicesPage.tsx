import { useCallback, useEffect, useState, type ReactNode } from "react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { toast } from "sonner";
import { api } from "@/api";
import type { DbEngine, Service } from "@/types";
import { Icon } from "@/components/icon";
import { PageHeader } from "@/components/page-header";
import { NginxSettingsPage } from "@/pages/NginxSettingsPage";
import { PhpPage } from "@/pages/PhpPage";
import { NodePage } from "@/pages/NodePage";
import { PythonPage } from "@/pages/PythonPage";
import { DB_ENGINES, DatabasesPage } from "@/pages/DatabasesPage";
import { DbServerSettingsPage } from "@/pages/DbServerSettingsPage";
import { MailpitSettingsPage } from "@/pages/MailpitSettingsPage";
import { ServiceLogo } from "@/components/service-logo";
import { StatusDot } from "@/components/status-dot";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from "@/components/ui/item";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { defineMessages, localeOf, useLang, useT } from "@/i18n";
import { common } from "@/i18n/common";

const messages = defineMessages({
  en: {
    groups: {
      web: { label: "Web server", hint: "What opens your sites in the browser." },
      database: { label: "Databases", hint: "Where your apps keep their data. Start only the ones you use." },
      mail: { label: "Mail", hint: "Shows the email your apps send, instead of delivering it." },
      tools: { label: "Tools", hint: "Programs you run from a terminal. They have nothing to start." },
    },
    installName: (name: string) => `Install ${name}`,
    manageVersions: "Manage versions",
    comingSoon: "Coming soon",
    notAvailable: "Not available yet",
    stopping: "Stopping…",
    installing: "Installing…",
    starting: "Starting…",
    progress: {
      connecting: "Connecting…",
      download: (done: string, total: string | null) => (total ? `Downloading ${done} of ${total} MB` : `Downloading ${done} MB`),
      extract: (done: string, total: string | null) => (total ? `Unpacking files: ${done} of ${total}` : `Unpacking files: ${done}`),
      setup: "Setting up",
    },
    open: "Open",
    runName: (name: string) => `Run ${name}`,
    installAndStart: "Install and start",
    settingsFor: (name: string) => `${name} settings`,
    changePort: "Change port",
    ruleActive: "Windows rule active",
    removeRuleTitle: "Remove the Windows rule that sends *.test lookups to Zefaro",
    remove: "Remove",
    runningOn: (name: string, port: number | null | undefined) => `${name} is running on :${port}`,
    stopped: (name: string) => `${name} stopped`,
    dnsRemoved: "Removed the *.test rule from Windows.",
    coreRunning: "Everything is running",
    coreStopped: "Everything stopped",
    description: "Start and stop what your sites need in the background.",
    startWeb: "Start All",
    stopWeb: "Stop All",
    noPhp: "No PHP version is installed yet.",
    installPhp: "Install PHP",
    phpVersions: "PHP versions",
    dnsSettings: "DNS settings",
    nodeVersions: "Node.js versions",
    pythonVersions: "Python versions",
    mailpitSettings: "Mailpit settings",
  },
  id: {
    groups: {
      web: { label: "Server web", hint: "Yang membuka situs Anda di browser." },
      database: { label: "Database", hint: "Tempat aplikasi Anda menyimpan data. Jalankan hanya yang Anda pakai." },
      mail: { label: "Email", hint: "Menampilkan email yang dikirim aplikasi Anda, bukan mengirimkannya." },
      tools: { label: "Alat", hint: "Program yang dijalankan dari terminal. Tidak ada yang perlu dijalankan." },
    },
    installName: (name: string) => `Instal ${name}`,
    manageVersions: "Kelola versi",
    comingSoon: "Segera hadir",
    notAvailable: "Belum tersedia",
    stopping: "Menghentikan…",
    installing: "Menginstal…",
    starting: "Memulai…",
    progress: {
      connecting: "Menghubungkan…",
      download: (done: string, total: string | null) => (total ? `Mengunduh ${done} dari ${total} MB` : `Mengunduh ${done} MB`),
      extract: (done: string, total: string | null) => (total ? `Membuka file: ${done} dari ${total}` : `Membuka file: ${done}`),
      setup: "Menyiapkan",
    },
    open: "Buka",
    runName: (name: string) => `Jalankan ${name}`,
    installAndStart: "Instal dan mulai",
    settingsFor: (name: string) => `Pengaturan ${name}`,
    changePort: "Ganti port",
    ruleActive: "Aturan Windows aktif",
    removeRuleTitle: "Hapus aturan Windows yang mengirim pencarian *.test ke Zefaro",
    remove: "Hapus",
    runningOn: (name: string, port: number | null | undefined) => `${name} berjalan di :${port}`,
    stopped: (name: string) => `${name} dihentikan`,
    dnsRemoved: "Aturan *.test sudah dihapus dari Windows.",
    coreRunning: "Semuanya berjalan",
    coreStopped: "Semuanya dihentikan",
    description: "Mulai dan hentikan yang dibutuhkan situs Anda di latar belakang.",
    startWeb: "Mulai Semua",
    stopWeb: "Hentikan Semua",
    noPhp: "Belum ada versi PHP yang terpasang.",
    installPhp: "Instal PHP",
    phpVersions: "Versi PHP",
    dnsSettings: "Pengaturan DNS",
    nodeVersions: "Versi Node.js",
    pythonVersions: "Versi Python",
    mailpitSettings: "Pengaturan Mailpit",
  },
});

/** Poll so crashes, automatic restarts and slow starts show up on their own. */
const POLL_MS = 3000;

const isPhp = (s: Service) => s.id.startsWith("php-");
/** Node.js: a program, not a service. (DNS stays with the web server, even when it has nothing to start.) */
const isTool = (s: Service) => s.tool && s.id !== "dns";

type InstallProgress = Awaited<ReturnType<typeof api.serviceProgress>>[string];

const mb = (bytes: number) => (bytes / 1048576).toFixed(bytes < 10 * 1048576 ? 1 : 0);

/** Download, unpack and setup of a service's first start, as a bar with a line of text. */
function InstallBar({ progress }: { progress: InstallProgress | undefined }) {
  const t = useT(messages);
  const lang = useLang();
  const fmt = (n: number) => n.toLocaleString(localeOf(lang.lang));
  const pct = progress?.total ? Math.min(100, Math.round((progress.done / progress.total) * 100)) : null;
  const label = !progress
    ? t.progress.connecting
    : progress.phase === "download"
      ? t.progress.download(mb(progress.done), progress.total ? mb(progress.total) : null)
      : progress.phase === "extract"
        ? t.progress.extract(fmt(progress.done), progress.total ? fmt(progress.total) : null)
        : t.progress.setup;
  const determinate = pct !== null && progress?.phase !== "setup";
  return (
    <div className="w-full space-y-1.5" role="status" aria-live="polite">
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="truncate">{label}</span>
        {determinate && <span className="shrink-0 tabular-nums">{pct}%</span>}
      </div>
      {determinate ? (
        <Progress value={pct} aria-label={label} />
      ) : (
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-label={label}>
          <div className="zefaro-indeterminate absolute inset-y-0 w-1/3 rounded-full bg-brand-gradient" />
        </div>
      )}
    </div>
  );
}

/** One service as a row: logo, name and state, then what you can do with it. */
function ServiceRow({
  s,
  busy,
  progress,
  onStart,
  onStop,
  onRemoveSetup,
  onSettings,
  settingsLabel,
}: {
  s: Service;
  busy: boolean;
  /** Present while the service's first start downloads and installs it. */
  progress?: InstallProgress;
  onStart: () => void;
  onStop: () => void;
  onRemoveSetup: () => void;
  /** Shows a gear that opens this service's settings. */
  onSettings?: () => void;
  /** Tooltip for the gear; defaults to "<name> settings". */
  settingsLabel?: string;
}) {
  const t = useT(messages);
  const c = useT(common);
  const on = s.status === "running" || s.status === "starting";
  const where = s.url ? s.url.replace(/^https?:\/\//, "") : s.port ? `localhost:${s.port}` : null;
  const line = [s.detail, s.available && !s.tool && on ? where : null].filter(Boolean).join(" · ");
  const installing = !!progress || (busy && s.needsInstall);

  let action: ReactNode;
  if (s.tool && s.id === "dns") {
    // `.localhost` has nothing to start: only the settings, where the domain can change.
    action = (
      <Button size="sm" variant="outline" onClick={onSettings}>
        <Icon name="globe" />
        {t.dnsSettings}
      </Button>
    );
  } else if (s.tool) {
    // Nothing to start or stop: manage versions instead.
    action = (
      <Button size="sm" variant={s.needsInstall ? "default" : "outline"} onClick={onSettings}>
        <Icon name={s.needsInstall ? "download" : "layer-group"} />
        {s.needsInstall ? t.installName(s.name) : t.manageVersions}
      </Button>
    );
  } else if (!s.available) {
    action = (
      <Badge variant="outline" className="text-muted-foreground">
        {s.detail?.startsWith("Coming") ? t.comingSoon : t.notAvailable}
      </Badge>
    );
  } else if (installing) {
    action = (
      <Button size="sm" variant="outline" disabled>
        <Spinner />
        {t.installing}
      </Button>
    );
  } else if (s.needsInstall && !busy) {
    // The first start downloads the service, so it stays a named button rather than a switch.
    action = (
      <Button size="sm" onClick={onStart}>
        <Icon name={s.status === "error" ? "rotate" : "download"} />
        {s.status === "error" ? c.tryAgain : t.installAndStart}
      </Button>
    );
  } else {
    const pending = busy || s.status === "starting";
    action = (
      <>
        {pending && (
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Spinner className="size-3" />
            {busy && on ? t.stopping : t.starting}
          </span>
        )}
        {!pending && on && s.url && (
          <Button size="sm" variant="outline" onClick={() => openUrl(s.url!)}>
            <Icon name="arrow-up-right-from-square" />
            {t.open}
          </Button>
        )}
        <Switch
          checked={on}
          disabled={pending}
          onCheckedChange={(v) => (v ? onStart() : onStop())}
          aria-label={t.runName(s.name)}
        />
      </>
    );
  }

  const below = (installing || s.error || s.setupDone) && (
    <div className="basis-full space-y-2 pl-12">
      {installing && <InstallBar progress={progress} />}
      {s.error && (
        <div className="space-y-1.5 rounded-md bg-destructive/10 px-2 py-1 text-xs text-destructive">
          <p className="line-clamp-3" title={s.error}>
            {s.error}
          </p>
          {onSettings && /Port \d+ /.test(s.error) && (
            <Button size="xs" variant="outline" onClick={onSettings}>
              <Icon name="gear" className="w-3" />
              {t.changePort}
            </Button>
          )}
        </div>
      )}
      {s.setupDone && (
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <Icon name="circle-check" className="w-3 text-success" />
            {t.ruleActive}
          </span>
          <Button size="xs" variant="ghost" className="shrink-0" disabled={busy} onClick={onRemoveSetup} title={t.removeRuleTitle}>
            {t.remove}
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <Item size="sm" className={`flex-wrap rounded-none px-4 py-3 ${!s.available ? "opacity-60" : ""}`}>
      <ItemMedia>
        <ServiceLogo id={s.id} status={s.status} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          {!s.tool && s.available && <StatusDot status={s.status} />}
          {s.name}
        </ItemTitle>
        {line && <ItemDescription className="line-clamp-none">{line}</ItemDescription>}
      </ItemContent>
      <ItemActions>
        {onSettings && !s.tool && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon-xs"
                variant="ghost"
                className="text-muted-foreground"
                onClick={onSettings}
                aria-label={settingsLabel ?? t.settingsFor(s.name)}
              >
                <Icon name="gear" className="w-3" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{settingsLabel ?? t.settingsFor(s.name)}</TooltipContent>
          </Tooltip>
        )}
        {action}
      </ItemActions>
      {below}
    </Item>
  );
}

const isDbEngine = (id: string) => DB_ENGINES.some((e) => e.id === id);

export function ServicesPage() {
  /** The service list, or the page a row's gear opened. */
  const t = useT(messages);
  const cm = useT(common);
  const [view, setView] = useState<"list" | "nginx" | "php" | "node" | "python" | "db" | "dbserver" | "mail">("list");
  /** The server the Databases page opens on. */
  const [dbEngine, setDbEngine] = useState<DbEngine>("mariadb");
  const [services, setServices] = useState<Service[] | null>(null);
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [bulk, setBulk] = useState(false);
  const [progress, setProgress] = useState<Record<string, InstallProgress>>({});
  const installing = busy.size > 0 || Object.keys(progress).length > 0;

  // Install progress: checked once on open (an install may have started on an
  // earlier visit), then often while something is starting.
  useEffect(() => {
    const check = () => api.serviceProgress().then(setProgress).catch(() => {});
    check();
    if (!installing) return;
    const timer = setInterval(check, 400);
    return () => clearInterval(timer);
  }, [installing]);

  const refresh = useCallback(
    () =>
      api
        .listServices()
        .then(setServices)
        .catch((e) => {
          toast.error(String(e));
          setServices((prev) => prev ?? []);
        }),
    []
  );

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, POLL_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  const mark = (id: string, on: boolean) =>
    setBusy((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  /** Run one start/stop; returns false (after a toast) on failure. */
  const act = async (s: Service, start: boolean, quiet = false) => {
    mark(s.id, true);
    try {
      if (start) await api.startService(s.id);
      else await api.stopService(s.id);
      if (!quiet) toast.success(start ? t.runningOn(s.name, s.port) : t.stopped(s.name));
      return true;
    } catch (e) {
      toast.error(`${s.name}: ${e}`);
      return false;
    } finally {
      mark(s.id, false);
      refresh();
    }
  };

  const removeDns = async (s: Service) => {
    mark(s.id, true);
    try {
      await api.dnsRemove();
      toast.success(t.dnsRemoved);
    } catch (e) {
      toast.error(`DNS: ${e}`);
    } finally {
      mark(s.id, false);
      refresh();
    }
  };

  // The web server as one unit: background processes only, not programs like Node.js.
  // Start All: nginx, PHP, DNS, MariaDB and phpMyAdmin. Other databases, Redis and Mailpit start on their own switches.
  const core =
    services?.filter(
      (s) =>
        s.available && !s.tool && (s.category === "core" || s.id === "mariadb" || s.id === "phpmyadmin"),
    ) ?? [];
  const webRunning = core.some((s) => s.status === "running");
  // Dependencies first: PHP and MariaDB, then nginx, then phpMyAdmin (a site served through nginx).
  const rank = (s: Service) => (isPhp(s) ? 0 : s.id === "dns" ? 1 : s.id === "mariadb" ? 2 : s.id === "nginx" ? 3 : 4);

  const startAll = async () => {
    setBulk(true);
    // PHP listeners first, so nginx never proxies to a port nobody serves.
    const order = [...core].sort((a, b) => rank(a) - rank(b));
    let ok = 0;
    for (const s of order) {
      if (s.status === "running") ok++;
      else if (await act(s, true, true)) ok++;
    }
    if (ok === order.length) toast.success(t.coreRunning);
    setBulk(false);
  };

  const stopAll = async () => {
    setBulk(true);
    const order = [...core].sort((a, b) => rank(b) - rank(a));
    for (const s of order) {
      if (s.status !== "stopped") await act(s, false, true);
    }
    toast.success(t.coreStopped);
    setBulk(false);
  };

  const back = () => {
    setView("list");
    refresh();
  };
  const backLabel = cm.nav.services;
  if (view === "nginx") return <NginxSettingsPage backLabel={backLabel} onBack={back} />;
  if (view === "php") return <PhpPage backLabel={backLabel} onBack={back} />;
  if (view === "node") return <NodePage backLabel={backLabel} onBack={back} />;
  if (view === "python") return <PythonPage backLabel={backLabel} onBack={back} />;
  if (view === "db") return <DatabasesPage engine={dbEngine} backLabel={backLabel} onBack={back} />;
  if (view === "dbserver") {
    return <DbServerSettingsPage engine={dbEngine} backLabel={backLabel} onBack={back} onManage={() => setView("db")} />;
  }
  if (view === "mail") return <MailpitSettingsPage backLabel={backLabel} onBack={back} />;

  const row = (s: Service) => (
    <ServiceRow
      key={s.id}
      s={s}
      busy={busy.has(s.id)}
      progress={progress[s.id]}
      onStart={() => act(s, true)}
      onStop={() => act(s, false)}
      onRemoveSetup={() => removeDns(s)}
      onSettings={
        s.id === "nginx"
          ? () => setView("nginx")
          : isPhp(s)
            ? () => setView("php")
            : s.id === "node"
                ? () => setView("node")
                : s.id === "python"
                  ? () => setView("python")
                : isDbEngine(s.id)
                  ? () => {
                      setDbEngine(s.id as DbEngine);
                      setView("dbserver");
                    }
                  : s.id === "mailpit"
                    ? () => setView("mail")
                    : undefined
      }
      settingsLabel={
        isPhp(s) ? t.phpVersions : s.id === "node" ? t.nodeVersions : s.id === "python" ? t.pythonVersions : s.id === "mailpit" ? t.mailpitSettings : undefined
      }
    />
  );

  const groups = services
    ? [
        {
          id: "web" as const,
          rows: services.filter((s) => s.category === "core" && !isTool(s) && s.id !== "dns"),
          noPhp: !services.some(isPhp),
        },
        { id: "database" as const, rows: services.filter((s) => s.category === "database"), noPhp: false },
        { id: "mail" as const, rows: services.filter((s) => s.category === "mail"), noPhp: false },
        { id: "tools" as const, rows: services.filter(isTool), noPhp: false },
      ].filter((g) => g.rows.length > 0)
    : [];

  return (
    <>
      <PageHeader
        title={cm.nav.services}
        description={t.description}
        actions={
          core.length > 0 && (
            <Button
              variant={webRunning ? "outline" : "default"}
              disabled={bulk}
              onClick={webRunning ? stopAll : startAll}
            >
              {bulk ? <Spinner /> : <Icon name={webRunning ? "stop" : "play"} />}
              {webRunning ? t.stopWeb : t.startWeb}
            </Button>
          )
        }
      />

      {services === null ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {groups.map((g) => (
            <section key={g.id} className="space-y-2">
              <div>
                <h3 className="text-sm font-semibold">{t.groups[g.id].label}</h3>
                <p className="text-xs text-muted-foreground">{t.groups[g.id].hint}</p>
              </div>
              <Card className="gap-0 overflow-hidden py-0">
                <ItemGroup>
                  {g.noPhp && (
                    <Item size="sm" className="rounded-none px-4 py-3">
                      <ItemMedia variant="icon">
                        <Icon name="php" variant="brands" />
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle>{t.noPhp}</ItemTitle>
                      </ItemContent>
                      <ItemActions>
                        <Button size="sm" onClick={() => setView("php")}>
                          <Icon name="download" />
                          {t.installPhp}
                        </Button>
                      </ItemActions>
                    </Item>
                  )}
                  {g.rows.map((s, i) => (
                    <div key={s.id}>
                      {(i > 0 || g.noPhp) && <ItemSeparator className="my-0" />}
                      {row(s)}
                    </div>
                  ))}
                </ItemGroup>
              </Card>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
