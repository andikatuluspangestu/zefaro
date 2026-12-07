import { useCallback, useEffect, useState } from "react";
import { api } from "@/api";
import type { AppInfo } from "@/types";
import { AppSidebar } from "@/components/app-sidebar";
import { Icon } from "@/components/icon";
import { StatusDot } from "@/components/status-dot";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import { CloseDialog } from "@/components/close-dialog";
import { UpdateHost, useStartupUpdateCheck } from "@/components/update-check";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { HomePage } from "@/pages/HomePage";
import { SitesPage } from "@/pages/SitesPage";
import type { SiteTab } from "@/pages/site/SitePage";
import { ServicesPage } from "@/pages/ServicesPage";
import { TerminalPage } from "@/pages/TerminalPage";
import { cn } from "@/lib/utils";
import { MailPage } from "@/pages/MailPage";
import { LogsPage } from "@/pages/LogsPage";
import { DumpsPage } from "@/pages/DumpsPage";
import { DatabasesPage } from "@/pages/DatabasesPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { AboutPage } from "@/pages/AboutPage";
import { DocsPage } from "@/pages/docs/DocsPage";
import { DoctorPage } from "@/pages/DoctorPage";
import { ThemeProvider } from "@/theme";
import { LANG_SETTINGS, LangProvider, cacheSetting, cachedSetting, resolveLang, useT, type LangSetting } from "@/i18n";
import { common } from "@/i18n/common";
import { toast } from "sonner";
import { onTerminalRequest, type TerminalRequest } from "@/lib/terminal-request";
import { DockHandle, cachedDockHeight, clampDock, dockMessages } from "@/components/terminal-dock";

export type PageId =
  | "home"
  | "sites"
  | "services"
  | "databases"
  | "terminal"
  | "mail"
  | "logs"
  | "dumps"
  | "settings"
  | "docs"
  | "doctor"
  | "about";

/** What a page should do when another page sends the user to it. */
export type Intent =
  | { type: "new-site" }
  | { type: "open-site"; name: string; tab?: SiteTab; logView?: "app" | "requests" }
  | { type: "import" };

/** Holds the interface language: the saved setting, and what it resolves to. */
export default function App() {
  const [setting, setSetting] = useState<LangSetting>(cachedSetting);
  // Don't report a language to the backend until its saved setting has loaded,
  // or a stale cached value could overwrite it.
  const [loaded, setLoaded] = useState(false);
  const lang = resolveLang(setting);

  useEffect(() => {
    api
      .appInfo()
      .then((i) => LANG_SETTINGS.includes(i.language as LangSetting) && setSetting(i.language as LangSetting))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    cacheSetting(setting);
    if (loaded) api.setLanguage(setting, lang).catch(() => {});
  }, [setting, lang, loaded]);

  return (
    <LangProvider value={{ lang, setting, setSetting }}>
      <ThemeProvider>
        <Shell />
      </ThemeProvider>
    </LangProvider>
  );
}

function Shell() {
  const t = useT(common);
  const [page, setPage] = useState<PageId>("home");
  const d = useT(dockMessages);
  const [terminalOpened, setTerminalOpened] = useState(false);
  /** The terminal as a panel along the bottom of any page other than Terminal. */
  const [dockOpen, setDockOpen] = useState(false);
  const [dockHeight, setDockHeight] = useState(cachedDockHeight);
  useEffect(() => {
    if (page === "terminal" || dockOpen) setTerminalOpened(true);
  }, [page, dockOpen]);
  /** The last "open in Terminal" from a site page or the Artisan tab. */
  const [terminalRequest, setTerminalRequest] = useState<TerminalRequest | null>(null);
  // "Open in Terminal" opens the dock, so the page you are on stays in front.
  useEffect(
    () =>
      onTerminalRequest((r) => {
        setTerminalRequest(r);
        setDockOpen(true);
      }),
    [],
  );
  // Ctrl+` shows or hides the dock, also while a terminal has the focus (so in the capture phase).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey && e.key === "`") {
        e.preventDefault();
        e.stopPropagation();
        setDockOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);
  // A window made smaller keeps the dock inside it.
  useEffect(() => {
    const onResize = () => setDockHeight((h) => clampDock(h));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const [intent, setIntent] = useState<Intent | null>(null);
  const go = useCallback((id: PageId, next?: Intent) => {
    setIntent(next ?? null);
    setPage(id);
  }, []);
  const clearIntent = useCallback(() => setIntent(null), []);
  const [info, setInfo] = useState<AppInfo | null>(null);

  // Errors on a site (and other notices) while Zefaro is in front; behind other
  // windows or in the tray they come as Windows notifications instead.
  useEffect(() => {
    const off = api.onNotice((n) => {
      const site = n.site;
      const open = site
        ? { label: t.openLog, onClick: () => go("sites", { type: "open-site", name: site, tab: "logs", logView: n.view ?? "app" }) }
        : undefined;
      (n.tone === "error" ? toast.error : toast)(n.title, { description: n.body, action: open, duration: 10000 });
    });
    return () => {
      off.then((stop) => stop());
    };
  }, [go, t]);

  const [summary, setSummary] = useState({ sites: 0, running: 0, total: 0 });
  const [unreadMail, setUnreadMail] = useState(0);
  /** Sites shared on the internet right now, for the warning chip in the top bar. */
  const [shared, setShared] = useState<string[]>([]);

  useEffect(() => {
    const check = () =>
      api
        .tunnelList()
        .then((list) => setShared(list.filter((s) => s.state !== "failed").map((s) => s.site)))
        .catch(() => {});
    check();
    const timer = window.setInterval(check, 3000);
    window.addEventListener("zefaro:tunnels", check);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("zefaro:tunnels", check);
    };
  }, []);

  // Unread mail for the sidebar badge (0 while Mailpit isn't running), and
  // whether settings are waiting for config.json to be free.
  useEffect(() => {
    const check = () => {
      api
        .mailList("", 0, 1)
        .then((p) => setUnreadMail(p.unread))
        .catch(() => setUnreadMail(0));
      api
        .configPending()
        .then((pending) =>
          pending
            ? toast.warning(t.configPending.title, { id: "config-pending", description: t.configPending.body, duration: Infinity })
            : toast.dismiss("config-pending"),
        )
        .catch(() => {});
    };
    check();
    const timer = window.setInterval(check, 5000);
    window.addEventListener("zefaro:refresh", check);
    window.addEventListener("zefaro:mail", check);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("zefaro:refresh", check);
      window.removeEventListener("zefaro:mail", check);
    };
  }, [t]);

  const loadSummary = useCallback(async () => {
    try {
      const [sites, services] = await Promise.all([api.listSites(), api.listServices()]);
      const usable = services.filter((s) => s.available && !s.tool);
      setSummary({
        sites: sites.length,
        running: usable.filter((s) => s.status === "running").length,
        total: usable.length,
      });
    } catch {
      /* ignore — backend may still be starting */
    }
  }, []);

  useEffect(() => {
    api.appInfo().then(setInfo).catch(() => {});
    loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    const h = () => loadSummary();
    window.addEventListener("zefaro:refresh", h);
    return () => window.removeEventListener("zefaro:refresh", h);
  }, [loadSummary]);

  const update = useStartupUpdateCheck(info);

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar
          active={page}
          onSelect={go}
          version={info?.version}
          update={update?.newer ? update : undefined}
          badges={{ mail: unreadMail }}
        />
        <SidebarInset className="h-svh overflow-hidden">
          <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-4" />
            <span className="text-sm font-medium">{t.nav[page]}</span>
            <div className="ml-auto flex items-center gap-2">
              {shared.length > 0 && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" onClick={() => go("sites", { type: "open-site", name: shared[0] })}>
                      <Badge variant="outline" className="border-warning/50 text-warning">
                        <Icon name="share-nodes" className="w-3" />
                        {t.header.shared(shared.length)}
                      </Badge>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>{t.header.sharedSites(shared.join(", "))}</TooltipContent>
                </Tooltip>
              )}
              <Badge variant="outline">
                <Icon name="globe" className="w-3" />
                {t.header.sites(summary.sites)}
              </Badge>
              <Badge variant="outline">
                <StatusDot status={summary.running ? "running" : "stopped"} />
                {t.header.running(summary.running, summary.total)}
              </Badge>
              <Badge variant="secondary" className="font-mono">
                *.{info?.tld ?? "test"}
              </Badge>
              {page !== "terminal" && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant={dockOpen ? "secondary" : "ghost"}
                      size="icon-sm"
                      aria-label={dockOpen ? d.hide : d.show}
                      aria-pressed={dockOpen}
                      onClick={() => setDockOpen((open) => !open)}
                    >
                      <Icon name="terminal" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{dockOpen ? d.hide : d.show}</TooltipContent>
                </Tooltip>
              )}
            </div>
          </header>
          {/* SidebarInset is already the page's <main>; this is just its scroll area. */}
          <div data-scroll-root className={cn("flex-1 overflow-y-auto", page === "terminal" && "hidden")}>
            <div className="mx-auto w-full max-w-5xl p-6">
              {page === "home" && <HomePage onNavigate={go} />}
              {page === "sites" && <SitesPage intent={intent} onIntentDone={clearIntent} />}
              {page === "services" && <ServicesPage />}
              {page === "databases" && <DatabasesPage />}
              {page === "mail" && <MailPage />}
              {page === "logs" && <LogsPage />}
              {page === "dumps" && <DumpsPage />}
              {page === "settings" && <SettingsPage info={info} update={update} />}
              {page === "docs" && <DocsPage onNavigate={go} />}
              {page === "doctor" && <DoctorPage onNavigate={go} />}
              {page === "about" && <AboutPage info={info} onNavigate={go} />}
            </div>
          </div>
          {/* The Terminal fills the area on its own page; on any other page it is the dock along the
              bottom, or hidden. Once opened it stays mounted in the same place in the tree, so each
              terminal keeps its screen and scrollback whichever way it is shown. */}
          {terminalOpened && (
            <div
              className={cn(
                page === "terminal" ? "min-h-0 flex-1" : dockOpen ? "relative shrink-0 border-t bg-background" : "hidden"
              )}
              style={page !== "terminal" && dockOpen ? { height: dockHeight } : undefined}
            >
              {page !== "terminal" && dockOpen && <DockHandle height={dockHeight} onChange={setDockHeight} label={d.resize} />}
              <TerminalPage
                visible={page === "terminal" || dockOpen}
                request={terminalRequest}
                onExpand={page !== "terminal" && dockOpen ? () => { setDockOpen(false); setPage("terminal"); } : undefined}
                onClose={page !== "terminal" && dockOpen ? () => setDockOpen(false) : undefined}
              />
            </div>
          )}
        </SidebarInset>
      </SidebarProvider>
      <UpdateHost />
      <Toaster position="bottom-right" />
      <CloseDialog />
    </TooltipProvider>
  );
}
