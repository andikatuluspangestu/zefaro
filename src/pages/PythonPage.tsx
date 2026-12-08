import { useCallback, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { api } from "@/api";
import type { InstallProgress, PythonVersion, PythonVersionsResponse } from "@/types";
import { Icon } from "@/components/icon";
import { IconAlert } from "@/components/icon-alert";
import { PageHeader } from "@/components/page-header";
import { PathCard } from "@/components/path-card";
import { BackButton } from "@/components/settings-layout";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Section } from "./php/section";
import { defineMessages, useT } from "@/i18n";
import { common } from "@/i18n/common";

const Code = ({ children }: { children: ReactNode }) => <code className="font-mono">{children}</code>;

const messages = defineMessages({
  en: {
    downloading: "Downloading…",
    downloadingPct: (pct: number) => `Downloading ${pct}%`,
    extracting: "Extracting…",
    checking: "Checking…",
    installed: (v: string) => `Python ${v} installed`,
    activated: (v: string) => `Python ${v} is now active`,
    removed: (v: string) => `Removed Python ${v}`,
    title: "Python versions",
    description: "Install Python versions and choose the one python and pip use.",
    versions: "Versions",
    offlineTitle: "Couldn't reach GitHub",
    offlineBody: "Only installed versions are listed. Check your connection, then reopen this page.",
    noVersions: "No versions to show.",
    colVersion: "Python version",
    colProvider: "Provider",
    colInstalled: "Installed",
    colActive: "Active",
    colOptions: "Options",
    providerTitle: "python-build-standalone by Astral: CPython with pip and venv (Windows x64)",
    official: "Standalone · x64",
    installedBadge: "Installed",
    update: "Update",
    updateTo: (v: string) => `Update to ${v}`,
    active: "Active",
    activate: "Activate",
    uninstallLabel: (v: string) => `Uninstall Python ${v}`,
    uninstallTitle: (v: string | null) => `Uninstall Python ${v}?`,
    uninstallBody: (active: boolean) => (
      <>
        Zefaro deletes its folder, with the packages you installed into it using <Code>pip</Code>. Your projects stay,
        and so do virtual environments inside them (<Code>.venv</Code>), though they stop working until you make
        them again with a Python you have installed.
        {active && " Zefaro makes the newest remaining version active."}
      </>
    ),
    uninstall: "Uninstall",
    commandLine: "Command line",
    commands: "python, python3, pip and pip3",
    commandHelp: (
      <>
        The active version answers <Code>python</Code>, <Code>python3</Code>, <Code>pip</Code> and{" "}
        <Code>pip3</Code>. For example, <Code>python -m venv .venv</Code> makes a virtual environment in a project.
      </>
    ),
  },
  id: {
    downloading: "Mengunduh…",
    downloadingPct: (pct: number) => `Mengunduh ${pct}%`,
    extracting: "Mengekstrak…",
    checking: "Memeriksa…",
    installed: (v: string) => `Python ${v} terpasang`,
    activated: (v: string) => `Python ${v} sekarang aktif`,
    removed: (v: string) => `Python ${v} dicopot`,
    title: "Versi Python",
    description: "Instal versi Python dan pilih versi yang dipakai python dan pip.",
    versions: "Versi",
    offlineTitle: "Tidak bisa menjangkau GitHub",
    offlineBody: "Hanya versi yang terpasang yang ditampilkan. Periksa koneksi Anda, lalu buka halaman ini lagi.",
    noVersions: "Tidak ada versi untuk ditampilkan.",
    colVersion: "Versi Python",
    colProvider: "Penyedia",
    colInstalled: "Terpasang",
    colActive: "Aktif",
    colOptions: "Opsi",
    providerTitle: "python-build-standalone oleh Astral: CPython dengan pip dan venv (Windows x64)",
    official: "Standalone · x64",
    installedBadge: "Terpasang",
    update: "Perbarui",
    updateTo: (v: string) => `Perbarui ke ${v}`,
    active: "Aktif",
    activate: "Aktifkan",
    uninstallLabel: (v: string) => `Copot Python ${v}`,
    uninstallTitle: (v: string | null) => `Copot Python ${v}?`,
    uninstallBody: (active: boolean) => (
      <>
        Zefaro menghapus foldernya, beserta paket yang Anda instal ke dalamnya dengan <Code>pip</Code>. Proyek Anda
        tetap ada, begitu juga virtual environment di dalamnya (<Code>.venv</Code>), tetapi tidak berfungsi sampai
        Anda membuatnya lagi dengan Python yang terpasang.
        {active && " Zefaro menjadikan versi terbaru yang tersisa sebagai versi aktif."}
      </>
    ),
    uninstall: "Copot",
    commandLine: "Command line",
    commands: "python, python3, pip, dan pip3",
    commandHelp: (
      <>
        Versi yang aktif menjalankan <Code>python</Code>, <Code>python3</Code>, <Code>pip</Code>, dan{" "}
        <Code>pip3</Code>. Misalnya, <Code>python -m venv .venv</Code> membuat virtual environment di sebuah proyek.
      </>
    ),
  },
});

function ProgressBar({ p }: { p?: InstallProgress }) {
  const t = useT(messages);
  const pct = p?.total ? Math.min(100, Math.round((p.downloaded / p.total) * 100)) : null;
  const label =
    !p || p.phase === "download"
      ? pct === null
        ? t.downloading
        : t.downloadingPct(pct)
      : p.phase === "extract"
        ? t.extracting
        : t.checking;
  return (
    <div className="flex w-40 items-center gap-2">
      <Progress value={!p || p.phase === "download" ? (pct ?? 0) : 100} className="h-1.5" />
      <span className="text-xs whitespace-nowrap text-muted-foreground">{label}</span>
    </div>
  );
}

/** Python versions, opened from the Python card on the Services page. */
export function PythonPage({ backLabel, onBack }: { backLabel: string; onBack: () => void }) {
  const t = useT(messages);
  const c = useT(common);
  const [data, setData] = useState<PythonVersionsResponse | null>(null);
  const [progress, setProgress] = useState<Record<string, InstallProgress>>({});
  const [busy, setBusy] = useState<Set<string>>(new Set());

  const load = useCallback(
    () => api.pythonVersions().then(setData).catch((e) => toast.error(String(e))),
    []
  );
  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const unlisten = api.onPythonInstallProgress((p) =>
      setProgress((prev) => ({ ...prev, [p.version]: p }))
    );
    return () => {
      unlisten.then((stop) => stop());
    };
  }, []);

  const withBusy = async (v: PythonVersion, fn: () => Promise<void>) => {
    setBusy((s) => new Set(s).add(v.line));
    try {
      await fn();
    } catch (e) {
      toast.error(`Python ${v.line}: ${e}`);
    } finally {
      setBusy((s) => {
        const next = new Set(s);
        next.delete(v.line);
        return next;
      });
      setProgress((prev) => {
        const next = { ...prev };
        delete next[v.line];
        return next;
      });
      load();
    }
  };

  const install = (v: PythonVersion) =>
    withBusy(v, async () => {
      await api.pythonInstall(v.line);
      toast.success(t.installed(v.latest ?? v.line));
    });
  const activate = (v: PythonVersion) =>
    withBusy(v, async () => {
      await api.pythonActivate(v.line);
      toast.success(t.activated(v.line));
    });
  const uninstall = (v: PythonVersion) =>
    withBusy(v, async () => {
      await api.pythonUninstall(v.line);
      toast(t.removed(v.installed ?? v.line));
    });

  return (
    <>
      <BackButton label={backLabel} onClick={onBack} />
      <PageHeader
        title={t.title}
        description={t.description}
      />
      <div className="space-y-8">
        <Section title={t.versions}>
          {data?.offline && (
            <IconAlert icon="wifi" title={t.offlineTitle}>
              {t.offlineBody}
            </IconAlert>
          )}
          {data === null ? (
            <Card className="gap-3 p-4">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-9 w-full" />
              ))}
            </Card>
          ) : data.versions.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t.noVersions}</p>
          ) : (
            <Card className="gap-0 overflow-hidden py-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4 text-xs tracking-wide uppercase">{t.colVersion}</TableHead>
                    <TableHead className="text-xs tracking-wide uppercase">{t.colProvider}</TableHead>
                    <TableHead className="text-xs tracking-wide uppercase">{t.colInstalled}</TableHead>
                    <TableHead className="text-xs tracking-wide uppercase">{t.colActive}</TableHead>
                    <TableHead className="w-16 pr-3 text-right text-xs tracking-wide uppercase">{t.colOptions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.versions.map((v) => {
                    const working = busy.has(v.line);
                    return (
                      <TableRow key={v.line} data-state={v.isActive ? "selected" : undefined}>
                        <TableCell className="h-12 pl-4">
                          <span className="flex items-center gap-1.5 font-semibold">
                            Python {v.line}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {v.installed ?? v.latest}
                          </span>
                        </TableCell>
                        <TableCell title={t.providerTitle}>
                          <span className="block text-sm">Python</span>
                          <span className="block text-xs text-muted-foreground">{t.official}</span>
                        </TableCell>
                        <TableCell>
                          {working && (progress[v.line] || !v.installed) ? (
                            <ProgressBar p={progress[v.line]} />
                          ) : v.installed ? (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <Badge variant="outline" className="gap-1.5">
                                <Icon name="circle-check" className="w-3 text-success" />
                                {t.installedBadge}
                              </Badge>
                              {v.updateAvailable && v.latest && (
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button size="xs" variant="outline" disabled={working} onClick={() => install(v)}>
                                      <Icon name="rotate" className="w-3" />
                                      {t.update}
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>{t.updateTo(v.latest)}</TooltipContent>
                                </Tooltip>
                              )}
                            </div>
                          ) : v.latest ? (
                            <Button size="sm" variant="secondary" disabled={working} onClick={() => install(v)}>
                              <Icon name="download" className="w-3" />
                              {c.install}
                            </Button>
                          ) : null}
                        </TableCell>
                        <TableCell>
                          {v.isActive ? (
                            <Badge>{t.active}</Badge>
                          ) : v.installed && !working ? (
                            <Button size="sm" variant="ghost" onClick={() => activate(v)}>
                              {t.activate}
                            </Button>
                          ) : null}
                        </TableCell>
                        <TableCell className="pr-3 text-right">
                          {v.installed && !working ? (
                            <AlertDialog>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <AlertDialogTrigger asChild>
                                    <Button
                                      size="icon-sm"
                                      variant="ghost"
                                      className="text-muted-foreground hover:text-destructive"
                                      aria-label={t.uninstallLabel(v.line)}
                                    >
                                      <Icon name="trash-can" />
                                    </Button>
                                  </AlertDialogTrigger>
                                </TooltipTrigger>
                                <TooltipContent>{t.uninstallLabel(v.line)}</TooltipContent>
                              </Tooltip>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>{t.uninstallTitle(v.installed)}</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    {t.uninstallBody(v.isActive)}
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>{c.cancel}</AlertDialogCancel>
                                  <AlertDialogAction variant="destructive" onClick={() => uninstall(v)}>
                                    {t.uninstall}
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          ) : null}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Card>
          )}
        </Section>

        <Section title={t.commandLine}>
          {data ? (
            <PathCard
              binDir={data.binDir}
              onPath={data.binOnPath}
              commands={t.commands}
              onChanged={load}
            />
          ) : (
            <Skeleton className="h-20 w-full rounded-xl" />
          )}
          <p className="text-xs text-muted-foreground">
            {t.commandHelp}
          </p>
        </Section>
      </div>
    </>
  );
}
