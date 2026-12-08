import { useEffect, useState } from "react";
import { api } from "@/api";
import type { InstallProgress, PhpVersion } from "@/types";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { defineMessages, useT } from "@/i18n";

const messages = defineMessages({
  en: {
    title: "Set up Zefaro",
    description: (tld: string) => `One button installs PHP, starts the web server and sets up your .${tld} addresses.`,
    start: "Set up Zefaro",
    again: "Try again",
    working: "Setting up",
    php: { title: "Install PHP", hint: "Zefaro downloads the newest PHP version." },
    web: { title: "Start the web server", hint: "nginx and PHP serve your sites." },
    dns: { title: (tld: string) => `Set up .${tld} addresses`, hint: "Windows asks for administrator permission once." },
    downloading: (pct: number | null) => (pct === null ? "Downloading PHP" : `Downloading PHP, ${pct}%`),
    unpacking: "Unpacking PHP",
    noPhp: "Zefaro couldn't find a PHP version to download. Check your internet connection and try again.",
  },
  id: {
    title: "Siapkan Zefaro",
    description: (tld: string) => `Satu tombol memasang PHP, menjalankan server web, dan menyiapkan alamat .${tld} Anda.`,
    start: "Siapkan Zefaro",
    again: "Coba lagi",
    working: "Menyiapkan",
    php: { title: "Pasang PHP", hint: "Zefaro mengunduh versi PHP terbaru." },
    web: { title: "Jalankan server web", hint: "nginx dan PHP yang menyajikan situs Anda." },
    dns: { title: (tld: string) => `Siapkan alamat .${tld}`, hint: "Windows meminta izin administrator satu kali." },
    downloading: (pct: number | null) => (pct === null ? "Mengunduh PHP" : `Mengunduh PHP, ${pct}%`),
    unpacking: "Mengekstrak PHP",
    noPhp: "Zefaro tidak menemukan versi PHP untuk diunduh. Periksa koneksi internet Anda, lalu coba lagi.",
  },
});

type StepId = "php" | "web" | "dns";

/** "8.4" before "8.3": the newest line that has a release to download. */
function newest(versions: PhpVersion[]): PhpVersion | undefined {
  const key = (v: string) => v.split(".").reduce((n, p) => n * 100 + Number(p), 0);
  return versions.filter((v) => v.latest).sort((a, b) => key(b.version) - key(a.version))[0];
}

/**
 * What a new install needs, as one button: PHP, the web server, then the
 * Windows rule for `.test` (the only step that asks for administrator rights).
 * Each step is skipped when it is already done, so "Try again" resumes.
 */
export function SetupCard({
  tld,
  done,
}: {
  tld: string;
  /** What is already in place, from the page's own data. */
  done: Record<StepId, boolean>;
}) {
  const t = useT(messages);
  const [current, setCurrent] = useState<StepId | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tried, setTried] = useState(false);
  const [progress, setProgress] = useState<InstallProgress | null>(null);

  useEffect(() => {
    const unlisten = api.onPhpInstallProgress(setProgress);
    return () => {
      unlisten.then((stop) => stop());
    };
  }, []);

  const run = async () => {
    setError(null);
    setTried(true);
    try {
      let active = await api.toolsActivePhp();
      if (!active) {
        setCurrent("php");
        const pick = newest((await api.phpVersions()).versions);
        if (!pick) throw new Error(t.noPhp);
        await api.phpInstall(pick.version);
        active = await api.toolsActivePhp();
      }
      setCurrent("web");
      const services = await api.listServices();
      for (const id of ["nginx", `php-${active}`]) {
        if (services.find((s) => s.id === id)?.status !== "running") await api.startService(id);
      }
      const dns = await api.dnsSettings().catch(() => null);
      if (dns?.ruleInstalled === false) {
        setCurrent("dns");
        await api.dnsSetup();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setCurrent(null);
      setProgress(null);
    }
  };

  const steps: { id: StepId; title: string; hint: string }[] = [
    { id: "php", ...t.php },
    { id: "web", ...t.web },
    { id: "dns", title: t.dns.title(tld), hint: t.dns.hint },
  ];
  const line = (id: StepId, hint: string) => {
    if (id !== "php" || current !== "php" || !progress) return hint;
    if (progress.phase === "download") {
      return t.downloading(progress.total ? Math.floor((progress.downloaded / progress.total) * 100) : null);
    }
    return t.unpacking;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description(tld)}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ol className="divide-y">
          {steps.map((s, i) => (
            <li key={s.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <span
                className={
                  done[s.id]
                    ? "grid size-7 shrink-0 place-items-center rounded-full bg-success/15 text-success"
                    : "grid size-7 shrink-0 place-items-center rounded-full bg-muted text-sm font-medium text-muted-foreground"
                }
              >
                {done[s.id] ? <Icon name="check" /> : current === s.id ? <Spinner /> : i + 1}
              </span>
              <div className="min-w-0">
                <div className={done[s.id] ? "font-medium text-muted-foreground" : "font-medium"}>{s.title}</div>
                <div className="text-sm text-muted-foreground">{line(s.id, s.hint)}</div>
              </div>
            </li>
          ))}
        </ol>
        {error && (
          <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/[0.07] px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
        <Button onClick={run} disabled={current !== null}>
          {current !== null ? <Spinner /> : <Icon name="play" />}
          {current !== null ? t.working : error || tried ? t.again : t.start}
        </Button>
      </CardContent>
    </Card>
  );
}
