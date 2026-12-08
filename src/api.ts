// Typed wrappers around Tauri `invoke`. One place that knows command names,
// so pages stay clean and refactors are localized. Mutating calls emit a
// `zefaro:refresh` window event so the top-bar summary can stay in sync.

import { Channel, invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import type {
  MemoryStatus,
  AppInfo,
  BackupContents,
  BackupJob,
  BackupSchedule,
  BackupScheduleView,
  Notice,
  DumpEntry,
  DumpsStatus,
  DoctorCheck,
  ImportSource,
  ImportLinkResult,
  OldServer,
  ProjectPreview,
  ProjectReport,
  UpdateInfo,
  UpdateProgress,
  CaStatus,
  DbJob,
  DbEngine,
  DbServerView,
  DbTuning,
  TunnelInfo,
  TunnelRequest,
  LanRoute,
  SitePhpLimits,
  ShareOptions,
  TunnelSetup,
  DbOverview,
  DumpInfo,
  PhpExtension,
  DnsSettingsView,
  DnsTest,
  InstallProgress,
  LogSource,
  LogTail,
  MailMessage,
  MailPage,
  MailStatus,
  MailpitSettings,
  NodeVersionsResponse,
  PythonVersionsResponse,
  NginxSettings,
  NginxSettingsView,
  PhpLimits,
  PhpSettingsView,
  PhpVersionsResponse,
  PortStatus,
  Service,
  Site,
  TerminalInfo,
  TerminalShell,
  ToolsStatus,
  LaravelCliStatus,
} from "./types";
import type {
  AppLog,
  AppLogFile,
  ArtisanCommand,
  ExternalApp,
  ConfigResponse,
  FailedJobs,
  ScheduledTask,
  SiteRequests,
  EnvEntry,
  JobOutput,
  NewSite,
  NewSiteDefaults,
  NewSiteTarget,
  Overview,
  PackagesReport,
  RoutesResponse,
  RowsRequest,
  RowsResponse,
  SiteInfo,
  SiteJob,
  Snapshot,
  SnapshotsView,
  TablesResponse,
  TestsView,
  TinkerReply,
  Worker,
  WorkerStatus,
} from "./pages/site/types";

const notify = () => window.dispatchEvent(new Event("zefaro:refresh"));
async function mutate<T>(p: Promise<T>): Promise<T> {
  const r = await p;
  notify();
  return r;
}

export const api = {
  // sites
  listSites: () => invoke<Site[]>("list_sites"),
  /** The folder's zefaro.json and what linking with it would do; null when it has none. */
  projectRead: (path: string) => invoke<ProjectPreview | null>("project_read", { path }),
  /** Link a folder and apply its zefaro.json. */
  projectLink: (path: string) => mutate(invoke<ProjectReport>("project_link", { path })),
  /** Write zefaro.json into the site's folder; resolves to its path. */
  projectSave: (name: string) => invoke<string>("project_save", { name }),
  doctorRun: () => invoke<DoctorCheck[]>("doctor_run"),
  importScan: (extra: string | null) => invoke<ImportSource[]>("import_scan", { extra }),
  importLink: (paths: string[]) => mutate(invoke<ImportLinkResult[]>("import_link", { paths })),
  importDbStatus: () => invoke<OldServer>("import_db_status"),
  importDbDump: (names: string[]) => invoke<string[]>("import_db_dump", { names }),
  importDbLoad: () => mutate(invoke<string[]>("import_db_load")),
  phpXdebugVersion: (version: string) => invoke<string | null>("php_xdebug_version", { version }),
  /** Xdebug on (downloading it first if needed) or off for one line; restarts its php-cgi. */
  phpXdebugSet: (version: string, on: boolean) => invoke<PhpExtension[]>("php_xdebug_set", { version, on }),
  dumpsStatus: () => invoke<DumpsStatus>("dumps_status"),
  dumpsSetEnabled: (on: boolean) => mutate(invoke<DumpsStatus>("dumps_set_enabled", { on })),
  dumpsList: () => invoke<DumpEntry[]>("dumps_list"),
  dumpsClear: () => invoke<void>("dumps_clear"),
  linkSite: (path: string) => mutate(invoke<Site>("link_site", { path })),
  unlinkSite: (name: string) => mutate(invoke<void>("unlink_site", { name })),
  secureSite: (name: string) => mutate(invoke<Site>("secure_site", { name })),
  setSitePhp: (name: string, version: string) =>
    mutate(invoke<Site>("set_site_php", { name, version })),

  // new site wizard
  newSiteDefaults: () => invoke<NewSiteDefaults>("new_site_defaults"),
  /** Rejects with a readable reason when the name or folder can't be used. */
  newSiteCheck: (name: string, parent: string) => invoke<NewSiteTarget>("new_site_check", { name, parent }),
  /** Runs the Laravel installer, links the site and sets up .env, as one job. */
  newSiteCreate: (options: NewSite) => mutate(invoke<SiteJob>("new_site_create", { options })),

  // a site's Laravel app (site page)
  siteInfo: (name: string) => invoke<SiteInfo>("site_info", { name }),
  /** Editors, terminals and database tools found on this computer that fit the site. */
  siteOpenTargets: (name: string) => invoke<ExternalApp[]>("site_open_targets", { name }),
  siteOpen: (name: string, target: string) => invoke<void>("site_open", { name, target }),
  siteLogs: (name: string) => invoke<AppLogFile[]>("site_logs", { name }),
  siteLogRead: (name: string, file: string) => invoke<AppLog>("site_log_read", { name, file }),
  siteLogClear: (name: string, file: string) => invoke<void>("site_log_clear", { name, file }),
  siteOverview: (name: string) => invoke<Overview>("site_overview", { name }),
  siteTables: (name: string) => invoke<TablesResponse>("site_tables", { name }),
  siteRows: (name: string, request: RowsRequest) => invoke<RowsResponse>("site_rows", { name, request }),
  siteUpdateCell: (name: string, table: string, key: Record<string, unknown>, column: string, value: unknown) =>
    invoke<{ affected: number }>("site_update_cell", { name, table, key, column, value }),
  siteDeleteRow: (name: string, table: string, key: Record<string, unknown>) =>
    invoke<{ affected: number }>("site_delete_row", { name, table, key }),
  siteConfig: (name: string) => invoke<ConfigResponse>("site_config", { name }),
  siteRoutes: (name: string) => invoke<RoutesResponse>("site_routes", { name }),
  siteQueueFailed: (name: string) => invoke<FailedJobs>("site_queue_failed", { name }),
  siteRequests: (name: string) => invoke<SiteRequests>("site_requests", { name }),
  siteSchedule: (name: string) => invoke<{ tasks: ScheduledTask[] }>("site_schedule", { name }),
  siteEnv: (name: string) => invoke<EnvEntry[]>("site_env", { name }),
  tunnelSetup: () => invoke<TunnelSetup>("tunnel_setup"),
  tunnelList: () => invoke<TunnelInfo[]>("tunnel_list"),
  /** Share a site publicly; downloads cloudflared first when it isn't there. */
  tunnelStart: (site: string, options: ShareOptions) => invoke<TunnelInfo>("tunnel_start", { site, options }),
  tunnelStatus: (site: string) => invoke<TunnelInfo | null>("tunnel_status", { site }),
  sitePhpLimits: (name: string) => invoke<SitePhpLimits>("site_php_limits", { name }),
  sitePhpLimitsSave: (name: string, limits: PhpLimits | null) => invoke<SitePhpLimits>("site_php_limits_save", { name, limits }),
  lanStart: (site: string, minutes: number) => invoke<LanRoute>("lan_start", { site, minutes }),
  lanStatus: (site: string) => invoke<LanRoute | null>("lan_status", { site }),
  /** A QR code of `text`, as SVG (black on white). */
  qrSvg: (text: string) => invoke<string>("qr_svg", { text }),
  lanStop: (site: string) => invoke<void>("lan_stop", { site }),
  tunnelRequests: (site: string) => invoke<TunnelRequest[]>("tunnel_requests", { site }),
  tunnelRequest: (site: string, id: number) => invoke<TunnelRequest>("tunnel_request", { site, id }),
  tunnelReplay: (site: string, id: number) => invoke<number>("tunnel_replay", { site, id }),
  tunnelRequestsClear: (site: string) => invoke<void>("tunnel_requests_clear", { site }),
  tunnelStop: (site: string) => invoke<void>("tunnel_stop", { site }),
  /** composer audit and composer outdated for a site (asks packagist.org). */
  sitePackages: (name: string) => invoke<PackagesReport>("site_packages", { name }),
  /** The site's .env.example parsed, or null when it has none. */
  siteEnvExample: (name: string) => invoke<EnvEntry[] | null>("site_env_example", { name }),
  /** Ends the site's Tinker session and clears a cached config. */
  siteEnvSet: (name: string, values: [string, string][]) => invoke<EnvEntry[]>("site_env_set", { name, values }),
  siteTests: (name: string) => invoke<TestsView>("site_tests", { name }),
  siteTestsRun: (name: string, filter: string, failedOnly: boolean) => invoke<SiteJob>("site_tests_run", { name, filter, failedOnly }),
  siteOpenFile: (name: string, file: string, line: number) => invoke<void>("site_open_file", { name, file, line }),
  siteSnapshots: (name: string) => invoke<SnapshotsView>("site_snapshots", { name }),
  siteSnapshotTake: (name: string, label: string) => invoke<Snapshot>("site_snapshot_take", { name, label }),
  siteSnapshotRestore: (name: string, id: string) => invoke<void>("site_snapshot_restore", { name, id }),
  siteSnapshotDelete: (name: string, id: string) => invoke<void>("site_snapshot_delete", { name, id }),
  tinkerEval: (name: string, code: string, rollback: boolean) =>
    invoke<TinkerReply>("tinker_eval", { name, code, rollback }),
  tinkerReset: (name: string) => invoke<void>("tinker_reset", { name }),
  tinkerStop: (name: string) => invoke<void>("tinker_stop", { name }),
  artisanCommands: (name: string) => invoke<ArtisanCommand[]>("artisan_commands", { name }),
  /** `php artisan …` or `composer …` in the site's folder; arguments never pass through a shell. */
  siteJobRun: (name: string, tool: "artisan" | "composer", args: string[]) =>
    invoke<SiteJob>("site_job_run", { name, tool, args }),
  siteJobOutput: (id: number, since: number) => invoke<JobOutput | null>("site_job_output", { id, since }),
  siteJobs: (name: string) => invoke<SiteJob[]>("site_jobs", { name }),
  siteJobStop: (id: number) => invoke<void>("site_job_stop", { id }),
  workersList: (site: string) => invoke<WorkerStatus[]>("workers_list", { site }),
  /** An empty id adds a worker; a running worker restarts with the change. */
  workerSave: (worker: Worker) => invoke<WorkerStatus>("worker_save", { worker }),
  workerRemove: (id: string) => invoke<void>("worker_remove", { id }),
  workerStart: (id: string) => invoke<WorkerStatus>("worker_start", { id }),
  workerStop: (id: string) => invoke<WorkerStatus>("worker_stop", { id }),

  // php
  phpVersions: () => invoke<PhpVersionsResponse>("php_versions"),
  /** Installed PHP lines, newest first, e.g. ["8.4", "8.2"]. No network. */
  phpLines: () => invoke<string[]>("php_lines"),
  phpInstall: (version: string) => mutate(invoke<void>("php_install", { version })),
  phpActivate: (version: string) => mutate(invoke<void>("php_activate", { version })),
  /** Settings of one installed line (the active one when omitted). */
  phpSettings: (version?: string) => invoke<PhpSettingsView>("php_settings", { version }),
  /** Writes that line's php.ini only; resolves to the line, e.g. "8.5". */
  phpSaveLimits: (limits: PhpLimits, version?: string) =>
    invoke<string>("php_save_limits", { limits, version }),
  phpIniText: (version: string) => invoke<string>("php_ini_text", { version }),
  phpExtensions: (version: string) => invoke<PhpExtension[]>("php_extensions", { version }),
  phpSaveExtensions: (version: string, changes: Record<string, boolean>) =>
    invoke<PhpExtension[]>("php_save_extensions", { version, changes }),
  phpRevealIni: (version: string) => invoke<void>("php_reveal_ini", { version }),
  phpSaveBasePort: (port: number) => invoke<void>("php_save_base_port", { port }),
  /** The CA bundle php.ini points at: Mozilla's roots plus Zefaro's CA. */
  phpCaBundle: () => invoke<{ updatedMs: number | null; hasZefaroCa: boolean; path: string }>("php_ca_bundle"),
  /** Downloads Mozilla's list again. */
  phpCaBundleUpdate: () => invoke<{ updatedMs: number | null; hasZefaroCa: boolean; path: string }>("php_ca_bundle_update"),
  onPhpInstallProgress: (cb: (p: InstallProgress) => void) =>
    listen<InstallProgress>("php-install-progress", (e) => cb(e.payload)),

  // node.js
  nodeVersions: () => invoke<NodeVersionsResponse>("node_versions"),
  nodeInstall: (major: string) => mutate(invoke<void>("node_install", { major })),
  nodeActivate: (major: string) => mutate(invoke<void>("node_activate", { major })),
  nodeUninstall: (major: string) => mutate(invoke<void>("node_uninstall", { major })),

  // python
  pythonVersions: () => invoke<PythonVersionsResponse>("python_versions"),
  pythonInstall: (line: string) => mutate(invoke<void>("python_install", { line })),
  pythonActivate: (line: string) => mutate(invoke<void>("python_activate", { line })),
  pythonUninstall: (line: string) => mutate(invoke<void>("python_uninstall", { line })),
  onPythonInstallProgress: (cb: (p: InstallProgress) => void) =>
    listen<InstallProgress>("python-install-progress", (e) => cb(e.payload)),
  terminalShells: () => invoke<TerminalShell[]>("terminal_shells"),
  terminalList: () => invoke<TerminalInfo[]>("terminal_list"),
  /** In a site's folder with its PHP line, or in `cwd` (home when null) with the active one. */
  terminalOpen: (o: { shell: string | null; site: string | null; cwd: string | null; cols: number; rows: number }) =>
    invoke<TerminalInfo>("terminal_open", o),
  /** Output as raw bytes: what was kept first, then everything new. */
  terminalAttach: (id: number, onOutput: (bytes: Uint8Array) => void) => {
    const channel = new Channel<ArrayBuffer>();
    channel.onmessage = (data) => onOutput(new Uint8Array(data));
    return invoke<void>("terminal_attach", { id, onOutput: channel });
  },
  terminalDetach: (id: number) => invoke<void>("terminal_detach", { id }),
  terminalWrite: (id: number, data: string) => invoke<void>("terminal_write", { id, data }),
  terminalResize: (id: number, cols: number, rows: number) => invoke<void>("terminal_resize", { id, cols, rows }),
  terminalClose: (id: number) => invoke<void>("terminal_close", { id }),
  onTerminalExit: (cb: (e: { id: number; code: number | null }) => void) =>
    listen<{ id: number; code: number | null }>("terminal-exit", (e) => cb(e.payload)),
  onNodeInstallProgress: (cb: (p: InstallProgress) => void) =>
    listen<InstallProgress>("node-install-progress", (e) => cb(e.payload)),

  // tooling
  toolsStatus: () => invoke<ToolsStatus>("tools_status"),
  /** The active PHP line when installed; nothing to run, so it answers at once. */
  toolsActivePhp: () => invoke<string | null>("tools_active_php"),
  /** Is Zefaro's bin folder on the user PATH? Asks PowerShell, so it's slower. */
  toolsBinOnPath: () => invoke<boolean>("tools_bin_on_path"),
  installComposer: () => invoke<void>("tools_install_composer"),
  installLaravel: () => invoke<void>("tools_install_laravel"),
  laravelCliStatus: () => invoke<LaravelCliStatus>("laravel_cli_status"),
  /** Downloads the Laravel CLI release; returns its version. */
  installLaravelCli: () => invoke<string>("laravel_cli_install"),
  setLaravelCli: (on: boolean) => invoke<void>("set_laravel_cli", { on }),
  addBinToPath: () => invoke<void>("path_add_bin"),

  // services
  listServices: () => invoke<Service[]>("list_services"),
  startService: (id: string) => mutate(invoke<void>("start_service", { id })),
  stopService: (id: string) => mutate(invoke<void>("stop_service", { id })),
  /** Install progress of services being started, by id. */
  serviceProgress: () =>
    invoke<Record<string, { phase: "download" | "extract" | "setup"; done: number; total: number | null }>>("service_progress"),
  /** Adds the Windows *.test rule (UAC prompt) and starts DNS; resolves to
   *  whether Windows now resolves *.test to this machine. */
  dnsSetup: () => mutate(invoke<boolean>("dns_setup")),
  dnsRemove: () => mutate(invoke<void>("dns_remove")),
  dnsSettings: () => invoke<DnsSettingsView>("dns_settings"),
  dnsTest: () => invoke<DnsTest>("dns_test"),
  dnsFlushCache: () => invoke<void>("dns_flush_cache"),
  /** Moves the Windows rule (UAC prompt if it was set up), restarts DNS, regenerates nginx. */
  dnsSetTld: (tld: string) => mutate(invoke<DnsSettingsView>("dns_set_tld", { tld })),

  // nginx settings
  nginxSettings: () => invoke<NginxSettingsView>("nginx_settings"),
  nginxPortStatus: (port: number) => invoke<PortStatus>("nginx_port_status", { port }),
  /** Tested with `nginx -t` before it's kept; a running nginx reloads or restarts. */
  nginxSaveSettings: (settings: NginxSettings) =>
    mutate(invoke<NginxSettingsView>("nginx_save_settings", { settings })),
  nginxConfigText: () => invoke<string>("nginx_config_text"),
  nginxRevealConfig: () => invoke<void>("nginx_reveal_config"),

  // mail (Mailpit)
  mailStatus: () => invoke<MailStatus>("mail_status"),
  /** Newest first; `query` uses Mailpit's search syntax. */
  mailList: (query: string, start: number, limit: number) =>
    invoke<MailPage>("mail_list", { query, start, limit }),
  /** Opening a message marks it read. */
  mailGet: (id: string) => invoke<MailMessage>("mail_get", { id }),
  /** Inline images as data: URLs by Content-ID (the preview has no network). */
  mailInlineImages: (id: string) => invoke<Record<string, string>>("mail_inline_images", { id }),
  mailHeaders: (id: string) => invoke<Record<string, string[]>>("mail_headers", { id }),
  mailRaw: (id: string) => invoke<string>("mail_raw", { id }),
  /** No IDs = every message. */
  mailSetRead: (ids: string[], read: boolean) => invoke<void>("mail_set_read", { ids, read }),
  /** No IDs = every message. */
  mailDelete: (ids: string[]) => invoke<void>("mail_delete", { ids }),
  mailSaveSettings: (settings: MailpitSettings) =>
    mutate(invoke<MailStatus>("mail_save_settings", { settings })),
  mailStart: () => mutate(invoke<MailStatus>("mail_start")),

  // databases
  dbServerSettings: (engine: DbEngine) => invoke<DbServerView>("db_server_settings", { engine }),
  /** Saves, and restarts a running server (the old settings come back if it won't start). */
  dbServerSave: (engine: DbEngine, settings: DbTuning) => invoke<DbServerView>("db_server_save", { engine, settings }),
  dbServerConfigText: (engine: DbEngine) => invoke<string>("db_server_config_text", { engine }),
  dbServerReveal: (engine: DbEngine, what: "data" | "config" | "log" | "slow") =>
    invoke<void>("db_server_reveal", { engine, what }),
  dbOverview: (engine: DbEngine) => invoke<DbOverview>("db_overview", { engine }),
  dbCreate: (engine: DbEngine, name: string) => invoke<void>("db_create", { engine, name }),
  dbDrop: (engine: DbEngine, name: string) => invoke<void>("db_drop", { engine, name }),
  dbNameFromFile: (path: string) => invoke<string>("db_name_from_file", { path }),
  diskFree: (path: string) => invoke<number | null>("disk_free", { path }),
  dbJob: () => invoke<DbJob | null>("db_job"),
  dbJobCancel: () => invoke<void>("db_job_cancel"),
  dbJobDismiss: () => invoke<void>("db_job_dismiss"),
  dbExport: (engine: DbEngine, name: string, path: string, gzip: boolean) =>
    invoke<DbJob>("db_export", { engine, name, path, gzip }),
  dbScanDump: (engine: DbEngine, path: string) => invoke<DumpInfo>("db_scan_dump", { engine, path }),
  /** With `replace`, an existing database of that name is dropped first. */
  dbImport: (engine: DbEngine, path: string, name: string, replace: boolean, from: string | null) =>
    invoke<DbJob>("db_import", { engine, path, name, replace, from }),
  dbReveal: (path: string) => invoke<void>("db_reveal", { path }),
  dbDefaultDir: () => invoke<string>("db_default_dir"),

  // https
  caStatus: () => invoke<CaStatus>("ca_status"),
  /** Windows shows its own confirmation dialog; rejects if the user declines. */
  caTrust: () => mutate(invoke<CaStatus>("ca_trust")),
  caUntrust: () => mutate(invoke<CaStatus>("ca_untrust")),
  caReveal: () => invoke<void>("ca_reveal"),

  // logs
  listLogs: () => invoke<LogSource[]>("list_logs"),
  tailLog: (source: string, lines?: number) => invoke<LogTail>("tail_log", { source, lines }),
  clearLog: (source: string) => invoke<void>("clear_log", { source }),
  /** Show the logs folder, or one log file selected, in Explorer. */
  revealLog: (source?: string) => invoke<void>("reveal_log", { source }),

  // system
  appInfo: () => invoke<AppInfo>("app_info"),
  /** Saves the language setting and switches the backend's messages to `resolved`. */
  setLanguage: (setting: string, resolved: string) => invoke<void>("set_language", { setting, resolved }),
  /** What closing the window does: keep running in the tray (true) or quit. */
  /** Settings wait to be written because another program has config.json open. */
  configPending: () => invoke<boolean>("config_pending"),
  setCloseToTray: (on: boolean) => invoke<void>("set_close_to_tray", { on }),
  /** Save-memory mode: the saved choice (null = automatic), whether it is active now, and installed RAM. */
  memoryStatus: () => invoke<MemoryStatus>("memory_status"),
  setLowMemory: (setting: boolean | null) => invoke<void>("set_low_memory", { setting }),
  /** Ask GitHub whether a newer Zefaro exists. Nothing is downloaded. */
  backupInspect: (path: string) => invoke<BackupContents>("backup_inspect", { path }),
  backupStart: (path: string, databases: boolean) => invoke<void>("backup_start", { path, databases }),
  restoreStart: (path: string, settings: boolean, databases: boolean) =>
    invoke<void>("restore_start", { path, settings, databases }),
  backupJob: () => invoke<BackupJob | null>("backup_job"),
  backupCancel: () => invoke<void>("backup_cancel"),
  backupDismiss: () => invoke<void>("backup_dismiss"),
  backupSchedule: () => invoke<BackupScheduleView>("backup_schedule"),
  backupScheduleSave: (schedule: BackupSchedule) => invoke<BackupScheduleView>("backup_schedule_save", { schedule }),
  setStartWithWindows: (on: boolean) => invoke<void>("set_start_with_windows", { on }),
  setAutostart: (ids: string[]) => invoke<string[]>("set_autostart", { ids }),
  checkUpdate: () => invoke<UpdateInfo>("check_update"),
  updateInstall: () => invoke<void>("update_install"),
  updateProgress: () => invoke<UpdateProgress | null>("update_progress"),
  setCheckUpdates: (on: boolean) => invoke<void>("set_check_updates", { on }),
  setNotifyErrors: (on: boolean) => invoke<void>("set_notify_errors", { on }),
  /** A notice while Zefaro is in front (site errors, a failed scheduled backup). */
  onNotice: (cb: (n: Notice) => void) => listen<Notice>("zefaro://notice", (e) => cb(e.payload)),
  /** Answer to the first-close question: remember it, then hide or quit. */
  closeWindow: (keepRunning: boolean) => invoke<void>("close_window", { keepRunning }),
};
