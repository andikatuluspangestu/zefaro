# Changelog

All notable changes to Zefaro are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and Zefaro uses
[Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-12-08

Zefaro 2.0 is a simpler Zefaro: fewer services, fewer decisions, and every main page redrawn around what you do
there. It removes things (see Removed), which is why it is a major version.

### Added

- **Python.** A new card under Services, Tools installs Python 3.11 to 3.15 (python-build-standalone builds with pip
  and venv, no installer or administrator prompt), checks each against a pinned SHA-256, and lets you pick the
  active version for `python`, `python3`, `pip` and `pip3`. Zefaro's terminal has it on the path.
- **Start All.** On Services, one button starts nginx, PHP, DNS, MariaDB and phpMyAdmin in the right order, and
  stops them again.
- **Save memory mode** for old computers and 3 to 4 GB of RAM. It turns on by itself when Windows reports less
  than 5 GB, and you can force it On or Off in Settings. While it is on, MariaDB and PostgreSQL use
  buffers of at most 64 MB, and closing the window to the tray frees the interface (about 400 MB) instead of only
  hiding it; opening Zefaro from the tray builds it again. Services and terminals keep running.

### Changed

- **Simpler Home, Services, Sites and New site.** On a new install Home is one "Set up Zefaro" button that installs
  PHP, starts nginx and PHP and sets up the .test domain. After that Home is a web server switch and your sites.
  Services is a list grouped as Web server, Databases, Mail and Tools. In Sites, a row opens the site and "Open"
  is labelled; in New site only the name is needed, with folder, PHP version and Laravel options behind "Change"
  and "Customize".
- **Site detail.** A flat header, five places (Overview, Data, Logs, Develop, Manage) with Develop and Manage showing
  their pages as a second row, and an overview that leads with health and four facts; the application and driver
  tables are behind a toggle.
- **Settings.** General opens with one card for Zefaro's version and the one action for it, then Appearance and
  Behaviour. Rows are text only. Tabs are General, Backup and System.
- **About.** One column of text: who Zefaro is, four plain statements, the installed software as a list, and the
  app's own libraries behind a toggle.

### Removed

- **MySQL.** MariaDB is the one MySQL-compatible server, so the choice between two is gone: no MySQL card, no
  MySQL option in New site, no MySQL tab on the Databases page, and phpMyAdmin opens on MariaDB only. A backup that
  holds MySQL databases still opens, but those databases are not listed or restored. A `DB_CONNECTION=mysql` app
  works as before: it talks to MariaDB. Data already in the `mysql` folder under Zefaro's data directory is left
  alone.
- **Adminer, RustFS and Meilisearch.** Services lists fewer things. Adminer overlapped phpMyAdmin and the
  Databases page; RustFS (S3 storage) and Meilisearch (Laravel Scout) were needed by few projects. Their folders
  under Zefaro's data directory are left alone, and can be deleted by hand.
- **The DNS card on Services.** The local domain and its Windows rule are in Settings, on the "System"
  tab, under Domain settings.
- **Scoop.** The Scoop bucket is no longer maintained. Install with the installer from the release page, or with
  `npx zefaro`.

## [1.10.0] - 2026-12-08

### Added

- **Terminal panel.** Ctrl+` (or the terminal button in the top bar) shows the terminal as a panel along the
  bottom of any page, so you can keep using it while you work elsewhere in Zefaro. Drag its top edge to resize it,
  or open it as a page. The same terminals live in the panel and on the Terminal page, and "Open in Terminal"
  from a site now opens the panel instead of leaving the page.

### Changed

- **Reduced motion.** With Windows "Show animations" off, Zefaro plays no transitions or animations. Buttons
  and other clickable elements show the pointer cursor.

## [1.9.2] - 2026-12-07

### Changed

- **Laravel for Rust (BETA) is turned off.** A Laravel Rust site answered 502 and the cause is not found yet, so the
  Laravel command setting, the Laravel Rust choice in New site and the automatic App worker are hidden. The code
  stays behind one switch until it is known to work.

## [1.9.1] - 2026-12-04

### Fixed

- **Laravel Rust sites.** The site page said it wasn't a Laravel app and had no Workers tab, so the App worker
  (laravel dev) could not be started and the site answered 502. The page now lists the site's workers.

## [1.9.0] - 2026-12-04

### Added

- **Laravel CLI (BETA).** Settings → General → Laravel command downloads the new Laravel CLI 0.5.0, the program
  that makes Laravel for Rust apps (`laravel new app --rust`), from Laravel's GitHub releases when you click
  Install: checked against its SHA-256, kept in Zefaro's own folder, PATH untouched. (Laravel's own install
  script is behind a Cloudflare check PowerShell can't pass.) A switch decides whether `laravel` in Zefaro's bin
  folder and terminals is that CLI or the classic Composer-based installer, and the page shows whether Rust 1.99
  or later is found.
- **Laravel Rust sites (BETA).** New site has a Laravel Rust (beta) choice that runs `laravel new app --rust` and
  serves the app at `app.test` by forwarding to its own server (port 8000 by default). Linking an existing Rust
  app does the same and adds an App worker (`laravel dev`) to its Workers tab. Needs the CLI, Node.js and
  Rust 1.99+; Zefaro checks for them but doesn't install Rust.

## [1.8.0] - 2026-11-22

### Added

- **phpMyAdmin works with MySQL.** It signs in as root to MariaDB or MySQL, with a server drop-down to switch
  between them, so MySQL alone is enough. Starting phpMyAdmin uses whichever server is already running and only
  starts one when neither is (MariaDB, or MySQL when that's the only one installed). Open in phpMyAdmin on a site
  opens the server its database is on.

- **Automatic backups.** Settings → Updates and backup can make the same backup by itself, every day or every
  week at the hour you pick, into a folder you choose (Documents\Zefaro backups by default), with or without the
  databases. It keeps the newest 3, 7, 14 or 30 and deletes the older ones it made; other files in the folder are
  never touched. A backup missed while the computer was off is made the next time Zefaro runs, and one that fails
  comes as a notification.
- **Failed jobs and scheduled tasks.** Under a site's workers, Failed jobs lists the queue's failed jobs with their
  exception, to retry or delete one or all of them, and Scheduled tasks lists the app's schedule with when each
  task runs next and Run now (through `schedule:test`). Zefaro says when no queue worker or scheduler is running.
- **Error notifications.** When a site answers with a server error (500 and up) or its Laravel log gets an error,
  Zefaro tells you: inside the window when it's in front, with Open log, and as a Windows notification otherwise.
  One per site a minute at most. Settings → General → Notifications turns them off.
- **Requests in a site's logs.** The Logs tab of a site has Requests next to the app log: what nginx served for
  the site, newest first, with status, time taken and size, filtered to errors, server errors or slow requests.
  Sites that aren't Laravel apps show it on their page too.
- **QR code for Open on a phone.** The banner shows a QR code of the site's network address to scan with the
  phone's camera.

### Changed

- phpMyAdmin no longer shows "Needs MariaDB running" when MySQL is the server that's up.
- The built-in documentation now covers snapshots, the Tests tab, Open on a phone, PHP limits per site and the
  Requests panel while sharing.

## [1.7.0] - 2026-11-07

### Added

- **Database ports can be changed.** The settings page of MariaDB, MySQL and PostgreSQL has a Port field (3306,
  3307 and 5432 by default), for when another database already uses one. Zefaro refuses a port another of its
  services uses or another program is listening on. Its command line clients, phpMyAdmin, Adminer, backups and
  new sites follow the new port; after saving, Zefaro reminds you to change `DB_PORT` in the sites that use it.
- **Safer sharing.** Before sharing a site you pick how long it stays public (30 minutes, an hour, four hours,
  or until stopped), and a password is asked of visitors by default (user `zefaro`, a password Zefaro makes up
  and the banner shows). The dialog warns when the site's `.env` has `APP_DEBUG=true` and turns it off with one
  click.
- **pg_dumpall dumps.** The Databases page imports one database out of a whole-server `pg_dumpall` dump, picked
  from a list like a MySQL dump of several; its roles, tablespaces and other databases are left out.
- **Database snapshots.** The Data tab of a site takes a snapshot of its database (MariaDB, MySQL, PostgreSQL or
  SQLite) in one click, with an optional note, and restores it later. Snapshots are kept in Zefaro's own folder.
- **Tests tab.** A site's page runs its Pest or PHPUnit tests with the site's PHP, with live output and Stop,
  then lists every test from the runner's report: failures with their message and Open in editor (VS Code or
  PhpStorm at the failing line), a filter, and Run failed.
- **Requests panel while sharing.** Every request that reaches a shared site is listed with its headers, body
  and answer, and can be sent again: handy for payment webhooks. The share password is never shown.
- **Open on a phone.** A site can be opened from a phone or tablet on the same Wi-Fi for 15 minutes to two hours:
  nginx serves it on this computer's network address, to private networks only, and the app hears that address.
- **Meilisearch.** A Meilisearch service for Laravel Scout, on `127.0.0.1:7700` without a key or analytics,
  downloaded on first start and checked against its SHA-256.
- **RustFS (S3 storage).** An S3-compatible storage service for Laravel's `s3` disk without a cloud account: the
  API on `127.0.0.1:9000` and a web console for buckets and files on `127.0.0.1:9001`, with local keys
  (`zefaro` / `zefaro-secret`). Downloaded on first start and checked against its SHA-256. It takes MinIO's
  place, which stopped publishing free builds in 2025.
- **PHP limits per site.** The Configuration tab gives a site its own upload size, memory limit and input vars,
  written to its `.user.ini` (kept out of Git commits); other sites keep their PHP version's.

### Fixed

- **PostgreSQL starts when Zefaro runs as administrator.** PostgreSQL refuses administrator rights, so Zefaro
  now starts it without them, the way `pg_ctl` does.
- **Windows' curl and PowerShell trust secured sites without `--ssl-no-revoke`.** Site certificates name a
  revocation list (signed by Zefaro's CA, and empty) that nginx serves on `127.0.0.1`. Certificates made by
  older versions are issued again the next time nginx starts.

## [1.6.0] - 2026-11-07

### Added

- **Zefaro Terminal from a site.** A site's Open in menu starts with Zefaro Terminal, which opens a tab on the
  Terminal page in the site's folder with the site's PHP version. The Artisan tab has Run in Terminal next to Run:
  it types the command, with its arguments and options, into a new terminal, where a command that asks questions
  can ask them.
- **Adminer for MariaDB, MySQL and PostgreSQL.** A new Adminer card under Databases on the Services page serves
  Adminer 6.3.0 at `adminer.test`, downloaded on first start and checked against its SHA-256. Its start page lists
  Zefaro's three servers; each opens Adminer's login form filled in, and Login with the empty password signs in.
  It runs on the active PHP version when that is 7.4 or later. A site's Open in menu opens the site's database in
  Adminer, and a database server's settings page has Open in Adminer.

### Changed

- **Backups include MySQL and PostgreSQL.** Include databases now saves every database of each installed server,
  not just MariaDB's. The servers take turns: one that wasn't running starts for its databases and stops again. A
  restore puts each database back on the server it came from, still skipping one that exists, and installs a
  server the file needs that isn't there yet. The restore dialog lists the databases per server. A backup with
  MariaDB databases only can still be restored by older versions of Zefaro; one with MySQL or PostgreSQL databases
  is refused by them with a message to update.

## [1.5.0] - 2026-10-30

### Added

- **Settings for MariaDB, MySQL and PostgreSQL.** The gear on each database card now opens that server's
  settings instead of the Databases page: memory (InnoDB buffer pool, or shared_buffers and work_mem), max
  connections, max packet size, fast writes, the slow query log with its threshold, and extra `name = value` lines.
  Saving restarts a running server; if it won't start with the new settings, Zefaro restores the previous ones
  and shows the server's reason. Extra lines can't change the port, folders or bind address. The page shows the
  data folder and the generated config, and Manage databases opens the Databases page.
- **Release notes page.** Settings → Updates and backup has a Release notes row whose View button opens the notes of
  every Zefaro version, kept inside the app so they open without the internet. The installed version is marked and
  open; a newer version found by the last update check comes first, with its notes and Update now.

## [1.4.0] - 2026-10-30

### Added

- **Database in Tools.** The Databases page has its own place under Tools in the sidebar, so it opens without
  going through a service card's gear first.

- **Dumps by site, and search.** Each dump on the Dumps page is labelled with the site that sent it, from the
  page's address, or for `php artisan` and other scripts from the folder of the file that called `dump()`. A
  site picker shows one site's dumps, and a search box finds dumps by file, address, command or anything in the
  dumped value.

- **Xdebug with one switch per PHP version.** The PHP versions page has an Xdebug column with a switch in each
  installed version's row, and the Xdebug card in a version's settings has the same switch. Turning it on downloads
  Xdebug the first time (checked against its SHA-256), adds it to that version's php.ini with debugging on request
  and the editor on port 9003, and restarts that PHP. If PHP can't load it, Zefaro switches it off again and says
  why. Before, it took a download, a switch in the extension list and a save.

- **.env compared with .env.example.** On a site's Configuration tab, the .env editor lists the variables
  `.env.example` has that `.env` lacks, to add one at a time (its example value ready to change) or all at once.
  Variables only in `.env` are marked, empty values are labelled, and a site without `.env` can create it from
  the example. Secret-looking values stay hidden as before.

- **Packages tab: security and updates.** A site's Packages tab runs `composer audit` and `composer outdated`
  on its `composer.lock` and lists known vulnerabilities by package (severity, CVE, affected versions, a link to
  the advisory), abandoned packages with their replacements, and newer releases marked as safe updates or as
  needing a constraint change.
- **Share a site on the internet.** The share button on a site's page gives it a temporary
  `https://….trycloudflare.com` address through a Cloudflare Quick Tunnel, for webhooks or a client demo. Zefaro
  explains what sharing means and asks for a confirmation first, downloads `cloudflared` 2026.10.6 (53 MB,
  checked against its SHA-256) the first time, and shows the address with a Stop sharing button; the top bar
  shows how many sites are public. The site gets its own nginx listener that tells the app its public address
  over HTTPS, so links and assets work through the tunnel. Sharing ends on Stop, when nginx stops, or when
  Zefaro quits.

### Changed

- **Release notes open inside Zefaro.** *Release notes* in the update message and in Settings shows the new
  version's notes in Zefaro, read from the release Zefaro already checked, instead of opening GitHub. From there,
  *Update now* starts the update.

## [1.3.1] - 2026-10-30

### Added

- **Databases page for MySQL and PostgreSQL.** The gear on the MySQL and PostgreSQL cards now opens the
  Databases page too, with a tab for each of MariaDB, MySQL and PostgreSQL: list databases with their size and
  tables, create, drop, and export or import dumps of any size with progress and cancel. PostgreSQL exports
  with `pg_dump` (SQL, without ownership or grants) and imports pg_dump SQL through `psql` or the custom format
  (`pg_dump -Fc`) through `pg_restore`, leaving out `\connect`, `CREATE DATABASE`, `OWNER TO`, `GRANT` and
  `REVOKE`. A dump made by the other kind of server is refused before anything changes. Backups and
  phpMyAdmin stay MariaDB-only.

### Fixed

- MySQL couldn't be installed: Oracle's download link answered Zefaro with 403 Forbidden. Zefaro now downloads
  the same zip from Oracle's CDN, still checked against the pinned SHA-256.
- MySQL's database sizes on the Databases page are read from its data files, so they are current right after
  an import instead of lagging behind InnoDB's statistics.

## [1.3.0] - 2026-10-30

### Added

- **MySQL 9.7 LTS.** A MySQL card on the Services page, next to MariaDB. It listens on `127.0.0.1:3307` with
  user `root` and no password, so MariaDB keeps 3306 and both can run at once. The first start downloads
  Oracle's zip (328 MB, checked against a pinned SHA-256) and unpacks the server and its tools without the
  840 MB of debug symbols. The New site wizard can create a Laravel app on it (`DB_CONNECTION=mysql`,
  `DB_PORT=3307`), the site page offers to start it when the app can't connect, its log is on the Logs page,
  and it can start with Zefaro. The Databases page, backups and phpMyAdmin stay MariaDB-only.
- **Terminal.** A Terminal page under Tools runs PowerShell, Command Prompt or Git Bash inside Zefaro, on a
  Windows pseudo console, so colours, prompts and interactive programs (`php artisan tinker`, `mysql`,
  `npm run dev`) work as in Windows Terminal. Each terminal starts with Zefaro's PHP, Composer, Laravel
  installer, Node.js and database clients first on PATH, without *Add to PATH*; one opened for a site starts in
  its folder with its PHP version. Tabs, find, copy and paste, clickable links and text size are there.
  Terminals keep running when you switch pages or close the window to the tray, and quitting Zefaro or closing
  a tab ends everything started in them. Needs Windows 10 version 1809 or later.

### Changed

- In `zefaro.json`, the database driver `mysql` now means Zefaro's MySQL. Use `mariadb` for MariaDB; Zefaro
  writes `mysql` only for an app whose `.env` uses port 3307.

### Fixed

- The `mysql` and `mariadb` commands can sign in to MySQL 8 and later (`-P 3307` for Zefaro's own). They
  couldn't find MariaDB's `caching_sha2_password` plugin before.

## [1.2.0] - 2026-10-30

### Added

- **Start with Windows.** Settings has a switch that adds Zefaro to the programs Windows starts when you sign
  in. It opens hidden in the system tray. Below it, one switch starts your services whenever Zefaro opens
  (nginx, MariaDB, PostgreSQL, Redis, Mailpit and, with `.test`, DNS). Only services that are already installed
  start, so opening Zefaro never downloads anything, and one that fails to start shows why on its card. The
  entry is one value under the user's `Run` key, so no admin rights are needed, and the uninstaller removes it.
- **Back up and restore.** Settings can save your sites, settings and MariaDB databases into one zip file and
  load such a file again, on this computer or another. A restore shows what is inside first. Databases load into
  new databases and one that already exists is skipped, never overwritten; the previous `config.json` is kept
  next to the restored one. The HTTPS certificate authority is not included: its private key is encrypted for
  the Windows account and can't be opened anywhere else. PostgreSQL databases are not included yet.
- **Update now.** When a new version is out, the notification and Settings offer to download its installer from
  the project's GitHub release, check it against the SHA-256 published with the release (and the one GitHub
  reports for the file), then stop the services, close and run the installer, which opens Zefaro again. A file
  that doesn't match is deleted and never run. Nothing is downloaded until you click.
- **A local domain that needs no admin rights: `.localhost`.** Every other step of Zefaro works without admin
  rights except the one-time Windows DNS rule. With `.localhost` there is no rule and no DNS server: Chrome, Edge
  and Firefox send `*.localhost` names to your own computer. Zefaro offers it when the Windows account can't
  approve admin prompts. Windows 10 itself doesn't resolve these names, so `curl` and sites that call their own
  address can't find them; the DNS settings and Diagnostics say so.
- **Change a site's PHP version.** The PHP column of the Sites page and the site's own page have a picker
  with the installed versions. With nginx running, Zefaro starts the chosen PHP first and only then points
  the site at it, so the site never answers 502; if that PHP can't start, nothing changes. A version that
  isn't installed any more shows a warning sign.

### Changed

- **Settings in three tabs.** General, Updates and backup, and HTTPS and system, each short enough for the
  default window without scrolling, with one short line per setting at most. A tab shows a dot when it holds
  an update or a certificate authority that isn't trusted yet.
- **Switches for everything that is on or off:** running a service or a site's worker, HTTPS for a site,
  following a log, the DNS server, and the backup and restore options. Installing a service the first time is
  still a button, so a switch never starts a download.
- **A new sidebar.** The pages you work in at the top, help and Settings at the bottom, and the open page
  marked by a light indigo fill. When a new version is out, a card above Settings offers it. Cards are flat,
  without a shadow.
- The installer's uninstall step also removes the start-with-Windows entry.
- A failed admin step now says when the account can't approve admin prompts, and points to `.localhost`.

## [1.1.0] - 2026-10-29

### Added

- **Update check.** When Zefaro starts, it asks GitHub for its latest release and says when a
  new version is out, with a link to download it; the sidebar shows the new version too. It
  never downloads or installs anything by itself. Settings has a switch to turn it off and a
  *Check now* button.
- **Diagnostics page** (under Help). Checks the Visual C++ runtime, ports held by other programs
  (naming the program, with a hint when it is XAMPP or Laragon), the `.test` rule and whether
  names resolve, hosts file entries that override site names, the certificate authority, PATH,
  and site folders that have moved. Each finding links to the place that fixes it.
- **Import from XAMPP or Laragon** (Sites page). Lists the projects in XAMPP's `htdocs` or
  Laragon's `www`, or any folder you pick, and links the ones you choose where they are. Copies
  databases out of the old MySQL into compressed dumps and loads them into Zefaro's MariaDB.
- **New site: WordPress, PHP and dev servers.** Besides Laravel apps, the wizard makes a WordPress
  site (latest release from WordPress.org, checked against its SHA-1, with a MariaDB database and
  `wp-config.php`), a plain PHP folder with an `index.php`, or a `.test` address that forwards to
  a project's own dev server (Vite, Next.js), WebSocket included for hot reload.
- **zefaro.json.** A project file with the site's name, PHP version, HTTPS, dev server port,
  services, database and workers. Linking a folder that has one offers to apply it; the site
  page writes one from the site's current settings.
- **Dumps page** (under Tools). With *Catch dumps* on, `dump()` and `dd()` from sites that use
  Symfony's VarDumper (Laravel, Symfony) appear in Zefaro with their file and line, instead of
  in the page.
- **Xdebug.** A PHP version's settings page downloads Xdebug for that version (checked against
  its SHA-256) and adds it to the extension list; switching it on sets up step debugging that
  only starts when the editor or browser asks. A button copies a `launch.json` for VS Code.

### Changed

- **Site page.** A header card with the site's address (with a copy button), path and versions;
  *Open in browser* and an *Open in* menu for editors, terminals and database tools side by
  side; tabs with icons. The Overview starts with what needs attention, then four tiles
  (database, migrations, queue, mail) that open the matching tab, then two detail cards and the
  packages the app uses.
- **Home** no longer has *Start all* or the list of services; both live on the Services page.
  The setup step for services opens that page.
- **PHP versions** are activated with a switch instead of a button.

### Fixed

- **Home opens at once.** It waited for Composer, two network lookups and PowerShell before
  showing anything; now it shows what it has right away and checks PATH afterwards. Published
  versions of Composer and the Laravel installer are looked up at most every few hours, at the
  same time.
- **A site's Overview no longer takes four seconds when its database is stopped.** Windows takes
  that long to report a refused connection; Zefaro now checks the port quickly first. The last
  overview of each site shows at once when you come back to it.

## [1.0.1] - 2026-10-29

### Fixed

- **502 Bad Gateway on a site after starting nginx or phpMyAdmin.** Starting nginx, or
  phpMyAdmin (which starts nginx), now also starts the PHP version each linked site uses.
  Before, a site on PHP 8.4 answered 502 until you started PHP 8.4 yourself, because only
  phpMyAdmin's own PHP came up. If one of those PHP versions can't start, nginx still
  starts and the message names the version.

### Changed

- **phpMyAdmin on PHP 8.4 and 8.5.** phpMyAdmin 5.2.3 officially supports PHP 7.2 to 8.3.
  It still runs on the newest installed version in that range. When none is installed,
  Zefaro now runs it on PHP 8.4, then 8.5, as an experiment, and the Services card says
  "experimental". Deprecation notices from phpMyAdmin's own code are hidden through a
  `.user.ini` in its folder, so they don't affect your sites. Pages, SQL queries and exports
  worked on PHP 8.4; PHP 8.5 hasn't been tested yet.
- The documentation and the website describe the phpMyAdmin PHP versions accordingly.

## [1.0.0] - 2026-10-28

The first release under the name Zefaro, "Yet Another Local Laravel Tools": a free, open-source local PHP
development environment for Windows.

### Added

- **Home page.** The first page shows which services run (with a button to start them
  all), your sites with a button to open each in the browser, and what needs attention: a
  service that failed to start, the `.test` DNS rule, an untrusted certificate, or Zefaro's
  folder missing from PATH. A fresh install gets a four-step "Get started" list instead.
- **Light and dark themes** in the Zefaro palette (coral, pink, violet and indigo). Zefaro
  follows Windows by default; Settings, under Appearance, lets you pick either. Status
  colours (success, warning, information) change with the theme so they stay readable.
- **Sites.** Link a folder and Zefaro serves it at `name.test`, subdomains included, on
  the PHP version you choose. A `public/` folder becomes the document root. The Sites
  page shows what each folder holds: Laravel, Symfony, WordPress, Drupal, Craft CMS,
  Magento and others. Linking a site, or turning HTTPS on or off, updates `APP_URL` in
  its `.env` when that still holds `localhost` or a `.test` address.
- **New site wizard.** Makes a Laravel app with the Laravel installer: plain Laravel or
  the React, Vue, Livewire, Svelte or a community starter kit, SQLite, MariaDB or
  PostgreSQL (Zefaro creates the database), Pest or PHPUnit, an optional front end build,
  Git and HTTPS. Zefaro links the site and sets `APP_URL`, mail and database values in
  `.env`. Laravel Boost is never installed.
- **Site tools.** Each Laravel site has a page with seven tabs:
  - **Overview** shows versions, environment, drivers and state, and fixes common
    problems with a button: missing app key, unreachable database, pending migrations,
    mail not reaching Mailpit, wrong `APP_URL`, missing storage link, debug mode in
    production, cached config and a queue with no worker.
  - **Data** browses the app's tables with search, sort, filters and paging. It is
    read-only until you allow changes, and secrets show as dots. It can copy the query on
    screen as Eloquent code or open it in Tinker.
  - **Configuration** edits `.env` and lists the values the app sees through `config()`
    and every route.
  - **Logs** reads `storage/logs`: entries newest first, level filters, search, context
    and stack traces, following new entries, and clearing.
  - **Tinker** runs PHP in a session that keeps its variables between runs. Results appear
    as an expandable tree, with output, `dump()`, errors, SQL queries with timing, and an
    option to roll back database changes after each run.
  - **Artisan** lists the app's commands and builds a form from each one's arguments and
    options. Commands that delete data ask first.
  - **Workers** keeps queue workers, the scheduler, Vite or any command running for the
    site, restarts them if they crash, and can start them with Zefaro.
- **Open in.** Buttons open a site in the editors, terminals and database tools found on
  the computer: VS Code, PhpStorm, Cursor, Zed, Sublime Text, Notepad++, Windows Terminal,
  PowerShell 7, Git Bash, the command prompt, HeidiSQL, DB Browser for SQLite and
  phpMyAdmin. Terminals start with the site's PHP version first on the path.
- **HTTPS.** One click per site, from Zefaro's own local certificate authority, which can
  only sign for `.test` names. Its key is encrypted for your Windows account, and you
  trust it in Windows' own confirmation dialog. PHP trusts it too, so one local site can
  call another over HTTPS. Zefaro downloads Mozilla's list of trusted authorities again
  every 30 days; the PHP page shows when and can update it now.
- **PHP.** Versions 7.4 to 8.5 side by side, from the official Windows builds, each with
  its own limits and a switch for every extension it ships. Composer and the Laravel
  installer live in Zefaro's own Composer home.
- **Node.js.** The Current line and every maintained LTS line, with the active one behind
  `node`, `npm`, `npx` and `corepack`.
- **Services.** nginx, one php-cgi per PHP version, DNS for `.test`, MariaDB 11.8,
  PostgreSQL 18, Redis 8, phpMyAdmin and Mailpit start and stop from one page. A service
  that crashes is restarted. The first start of each shows a progress bar for the
  download, unpacking and setup.
- **Databases.** Create, drop, export and import MariaDB databases of any size, streamed
  to and from disk. Importing reads a dump first, lists the databases in it and loads only
  the one you choose, so a dump made with `--all-databases` can't write into MariaDB's own
  system database.
- **Mail.** Mailpit catches every email your apps send on `127.0.0.1:1025`, and PHP's
  `mail()` is pointed at it.
- **Logs.** A live viewer for the nginx, PHP, MariaDB, PostgreSQL, Redis, Mailpit and
  worker logs, with search and a level filter.
- **Command line.** Once Zefaro's folder is on PATH, `php`, `composer`, `laravel`, `node`,
  `npm`, `npx`, `mariadb`, `mysql`, `mariadb-dump`, `mysqldump`, `mariadb-admin`, `psql`,
  `pg_dump`, `pg_restore`, `createdb`, `dropdb` and `redis-cli` work in any terminal and
  connect to Zefaro's own servers.
- **System tray.** Closing the window keeps Zefaro and its services running in the system
  tray; quitting from the tray stops everything in order. A second launch shows the
  running window.
- **Languages.** English and Bahasa Indonesia, from Windows' language or a choice in
  Settings, in the interface, messages, documentation and installer.
- **Documentation.** Built in, with search on Ctrl+K.

### Notes

- Zefaro keeps its settings, programs and data in `%USERPROFILE%\.config\zefaro`.
- Every service listens on `127.0.0.1` only.
- The installer isn't code-signed yet, so Windows SmartScreen asks you to confirm it.

[1.10.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.10.0
[1.9.2]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.9.2
[1.9.1]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.9.1
[1.9.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.9.0
[1.8.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.8.0
[1.7.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.7.0
[1.6.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.6.0
[1.5.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.5.0
[1.4.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.4.0
[1.3.1]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.3.1
[1.3.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.3.0
[1.2.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.2.0
[1.1.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.1.0
[1.0.1]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.0.1
[1.0.0]: https://github.com/andikatuluspangestu/zefaro/releases/tag/v1.0.0
