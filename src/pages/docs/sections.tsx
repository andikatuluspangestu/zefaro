// The documentation's content. Keep it in step with what the app actually
// does: versions, paths, ports and limits here mirror the Rust engine.
// The Indonesian version is in sections.id.tsx; change both together.

import type { ReactNode } from "react";
import type { PageId } from "@/App";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { C, CodeBlock, H3, List, Note, P, Rows, Steps } from "./blocks";

export type DocSection = {
  id: string;
  title: string;
  icon: string;
  /** Heading in the table of contents this section sits under. */
  group: string;
  /** One line under the section title. */
  summary: string;
  body: (go: (page: PageId) => void) => ReactNode;
};

/** Button that opens another page of the app. */
export const GoTo = ({ page, label, go }: { page: PageId; label: string; go: (p: PageId) => void }) => (
  <Button size="xs" variant="outline" className="ml-2 align-middle" onClick={() => go(page)}>
    {label}
    <Icon name="arrow-right" className="w-3" />
  </Button>
);

export const LARAVEL_ENV = `DB_CONNECTION=mariadb
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=my_app
DB_USERNAME=root
DB_PASSWORD=

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379`;

/** Questions and answers. Answers stay in the page while closed so the documentation search can find them. */
export function FaqList({ items }: { items: [string, ReactNode][] }) {
  return (
    <Accordion type="single" collapsible className="rounded-lg border px-4">
      {items.map(([q, a], i) => (
        <AccordionItem key={i} value={`q${i}`} className="[&>[data-slot=accordion-content][data-state=closed]]:hidden">
          <AccordionTrigger>{q}</AccordionTrigger>
          <AccordionContent forceMount className="leading-relaxed text-foreground/85">
            {a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

const FAQ: [string, ReactNode][] = [
  [
    "Is Zefaro really free?",
    <>Yes, every feature: several PHP versions side by side, HTTPS, MariaDB, MySQL, PostgreSQL, Redis, phpMyAdmin,
    Adminer, Mailpit, Node.js, a log viewer and local DNS. There is no paid tier.</>,
  ],
  [
    "Does Zefaro include AI or cloud features?",
    <>No, by design. Zefaro is a local development environment and nothing more.</>,
  ],
  [
    "Does Zefaro send any data anywhere?",
    <>Zefaro has no accounts and sends no analytics. It goes online only to check for a new Zefaro
    release on GitHub when it starts (you can turn that off in Settings), to check versions of the
    software it installs, and to download that software from each project's official source:
    the tools on the About page, and WordPress or Xdebug when you ask for them.</>,
  ],
  [
    "Will Zefaro interfere with PHP or Composer I already have?",
    <>No. Everything lives in <C>%USERPROFILE%\.config\zefaro</C>, and Composer uses Zefaro's own
    <C>COMPOSER_HOME</C>. The only shared setting is your PATH, and Zefaro changes it only when you
    click <em>Add to PATH</em>. After that, Zefaro's folder comes first, so <C>php</C> runs Zefaro's
    active PHP.</>,
  ],
  [
    "Which PHP version does phpMyAdmin run on?",
    <>phpMyAdmin 5.2.3 officially supports PHP 7.2 to 8.3. Zefaro runs it on the newest installed
    version in that range, so you can still use PHP 8.4 or 8.5 for your own sites. If you only have
    PHP 8.4 or 8.5, Zefaro runs phpMyAdmin on it as an experiment (8.4 first) and marks it
    "experimental" on the Services page. Most pages work, but if something breaks, install PHP 8.3
    alongside and Zefaro switches to it.</>,
  ],
  [
    "Why does the DNS setup ask for administrator rights?",
    <>Sending <C>.test</C> lookups to Zefaro is a Windows system setting. You approve it once;
    after that, Zefaro's DNS server runs as a normal program.</>,
  ],
  [
    "Is trusting Zefaro's certificate a security risk?",
    <>The risk is small. Zefaro's certificate authority can only sign for <C>.test</C> names, and
    browsers enforce that, so nobody can use it to impersonate a real website. Its key is
    encrypted for your Windows account, and you can remove it in Settings, on the <em>HTTPS and system</em> tab.</>,
  ],
  [
    "Where are my databases stored?",
    <>In <C>%USERPROFILE%\.config\zefaro\data\mariadb</C>. To keep a copy, stop MariaDB and back
    up that folder, or export each database from the Databases page.</>,
  ],
  [
    "Can other computers on my network open my sites?",
    <>No. nginx, PHP, MariaDB, MySQL, PostgreSQL, Redis, Mailpit and the DNS server all listen on{" "}
    <C>127.0.0.1</C> only.</>,
  ],
];

export const SECTIONS: DocSection[] = [
  {
    id: "getting-started",
    title: "Getting started",
    icon: "rocket",
    group: "Start here",
    summary: "From a fresh install to a site running at name.test.",
    body: (go) => (
      <>
        <P>
          Zefaro serves PHP projects from folders on your computer at addresses such as{" "}
          <C>http://my-app.test</C>. Five steps take you from a fresh install to a running site.
        </P>
        <Steps
          items={[
            <>
              <strong>Install PHP.</strong> On the Services page, click <em>Install PHP</em>, pick
              a version and click <em>Install</em>. The first version you install becomes the
              active one.
              <GoTo page="services" label="Open Services" go={go} />
            </>,
            <>
              <strong>Start the core services</strong> with <em>Start all</em>: nginx (the web
              server), PHP and DNS. Zefaro downloads nginx the first time (about 3 MB).
            </>,
            <>
              <strong>Set up DNS once.</strong> Click <em>Start</em> on the DNS card. The first
              time, Zefaro opens the DNS settings instead: click <em>Set up rule</em> and approve
              the Windows prompt. From then on, every <C>*.test</C> name points to Zefaro.
            </>,
            <>
              <strong>Link a project folder</strong> on the Sites page.
              <GoTo page="sites" label="Open Sites" go={go} />
            </>,
            <>
              <strong>Open the site</strong> at <C>http://&lt;folder-name&gt;.test</C>.
            </>,
          ]}
        />
        <P>
          The Home page keeps count. While your first site isn't running yet, it lists these
          steps and ticks the ones that are done. Afterwards it shows what is running, your
          sites, and anything that needs attention, such as a service that failed to start.
          <GoTo page="home" label="Open Home" go={go} />
        </P>
        <H3>Light and dark</H3>
        <P>
          Zefaro follows the Windows theme by default and switches when Windows does. To pick
          one yourself, open <em>Settings</em>; <em>Theme</em> is on the <em>General</em> tab.
        </P>
        <H3>Requirements</H3>
        <List
          items={[
            "Windows 10 or 11, 64-bit.",
            "Microsoft Edge WebView2 Runtime (included with Windows 11 and Microsoft Edge).",
            <>
              Microsoft Visual C++ Redistributable (x64), which PHP needs. If it's missing, Zefaro
              tells you after installing PHP and links to the download.
            </>,
            "An internet connection while Zefaro downloads software. Everything runs offline afterwards.",
          ]}
        />
      </>
    ),
  },
  {
    id: "install",
    title: "Install and uninstall",
    icon: "download",
    group: "Start here",
    summary: "What the installer and uninstaller change on Windows.",
    body: () => (
      <>
        <H3>Installing</H3>
        <P>
          Run <C>Zefaro_&lt;version&gt;_x64-setup.exe</C>. Zefaro installs for your Windows account
          only, so it needs no administrator rights. The installer puts it in{" "}
          <C>%LOCALAPPDATA%\Zefaro</C> and adds a Start menu shortcut, plus a desktop shortcut if
          you leave that box ticked on the last page. If the Microsoft Edge WebView2 Runtime is
          missing, the installer downloads it.
        </P>
        <Note title="Windows protected your PC" warn>
          The installer isn't code-signed yet, so SmartScreen may warn about an unrecognised app.
          Click <em>More info</em>, then <em>Run anyway</em>.
        </Note>
        <H3>Updating</H3>
        <P>
          Run the newer installer over the old one, or click <em>Update now</em> when Zefaro says
          a new version is out. Your sites, settings, databases, PATH entry and DNS rule stay as
          they are.
        </P>
        <H3>Uninstalling</H3>
        <P>
          Open <em>Settings, Apps, Installed apps</em> in Windows, find Zefaro and choose{" "}
          <em>Uninstall</em>. Besides the app itself, the uninstaller removes what Zefaro added to
          Windows:
        </P>
        <List
          items={[
            <>Zefaro's <C>bin</C> folder from your PATH.</>,
            <>The entry that starts Zefaro when you sign in to Windows, if you turned it on.</>,
            <>
              The DNS rule for <C>.test</C>. Windows asks for administrator rights; if you decline,
              the rule stays and you can remove it later.
            </>,
            <>Zefaro's HTTPS certificate authority, if you trusted it. Windows asks you to confirm.</>,
          ]}
        />
        <P>
          The uninstaller keeps your sites, settings and databases in{" "}
          <C>%USERPROFILE%\.config\zefaro</C>, so a reinstall picks up where you left off. Delete
          that folder to remove everything, including your databases. The uninstaller's{" "}
          <em>Delete the application data</em> box only clears the app window's own browser
          data.
        </P>
      </>
    ),
  },
  {
    id: "sites",
    title: "Sites",
    icon: "globe",
    group: "Sites and runtimes",
    summary: "Linked folders, their addresses and HTTPS.",
    body: (go) => (
      <>
        <P>
          A site is a folder Zefaro serves at <C>&lt;name&gt;.test</C>. Click <em>Link folder</em>{" "}
          and choose your project. Zefaro recognises what the folder holds (Laravel, Symfony,
          WordPress, Drupal, Craft, Magento and others) and shows its icon next to the name. When
          a project's <C>APP_URL</C> still points at <C>localhost</C> or an old <C>.test</C>{" "}
          address, linking it or turning HTTPS on or off updates it; a real domain is left alone.
          <GoTo page="sites" label="Open Sites" go={go} />
        </P>
        <Rows
          rows={[
            [
              "Name",
              <>
                The folder name in lowercase, with anything other than letters and digits turned
                into hyphens: <C>My App_v2</C> becomes <C>my-app-v2.test</C>. Subdomains such as{" "}
                <C>api.my-app.test</C> reach the same site.
              </>,
            ],
            [
              "Document root",
              <>
                The folder's <C>public</C> subfolder if it has one (Laravel, Symfony and most
                frameworks), otherwise the folder itself.
              </>,
            ],
            [
              "Routing",
              <>
                Requests for files that don't exist go to <C>index.php</C>, so framework routes and
                pretty URLs work.
              </>,
            ],
            [
              "PHP version",
              <>
                The version that was active when you linked the site, or the one its{" "}
                <C>zefaro.json</C> names. Change it any time in the PHP column of the Sites page or
                under the site's name on its own page; each site keeps its own version, and several
                run side by side. When nginx is running, Zefaro starts the new version first, so the
                site never answers 502; if it can't start, the site stays as it was. A version that
                is no longer installed shows a warning sign, and the site uses the active version
                until you pick another.
              </>,
            ],
            ["Unlink", "Zefaro stops serving the site. Your files are never touched."],
          ]}
        />
        <H3>New site</H3>
        <P>
          <em>New site</em> makes a Laravel app with the Laravel installer and serves it right
          away. Choose a name (lowercase letters, digits and hyphens; it becomes the folder and{" "}
          <C>&lt;name&gt;.test</C>), the folder to make it in, and the PHP version.
        </P>
        <Rows
          rows={[
            [
              "Starter kit",
              <>
                Plain Laravel, or the official React, Vue, Livewire and Svelte kits, with or without
                login pages and teams. <em>Community</em> takes any kit's Composer package.
              </>,
            ],
            [
              "Database",
              <>
                SQLite (a file in the project) or Zefaro's MariaDB, where Zefaro creates a database
                named after the site (<C>my-app</C> becomes <C>my_app</C>) and migrates it.
              </>,
            ],
            [
              "Options",
              <>
                Pest or PHPUnit, building the front end with Zefaro's Node.js, a Git repository,
                HTTPS, and sending mail to Mailpit.
              </>,
            ],
          ]}
        />
        <P>
          Zefaro then links the folder with the chosen PHP version and sets <C>APP_URL</C>, and the
          mail and database values in <C>.env</C>. The installer needs Composer and the Laravel
          installer; the wizard offers to install both. Laravel Boost, which sets up AI coding
          tools, is never installed.
        </P>
        <H3>HTTPS</H3>
        <P>
          Click <em>Secure</em> on a site to serve it at <C>https://&lt;name&gt;.test</C>. Zefaro
          signs a certificate for the site and its subdomains, and plain <C>http://</C> then
          redirects to HTTPS. Click <em>Secured</em> to turn it off again.
        </P>
        <P>
          The certificates come from Zefaro's own certificate authority (CA), which Zefaro creates the
          first time you secure a site. Browsers accept them once you trust that CA, which you do
          once:
        </P>
        <Steps
          items={[
            <>
              Click <em>Trust certificate…</em> on the Sites page or in Settings, on the <em>HTTPS and system</em> tab.
            </>,
            <>
              Windows shows a security warning about installing a certificate. Check that it
              names <em>Zefaro Local CA (.test)</em> and that its thumbprint matches the one in
              Settings, then choose <em>Yes</em>.
            </>,
            <>Restart your browser if it was open.</>,
          ]}
        />
        <Note title="Why the CA is safe to trust">
          Zefaro's CA can only sign for <C>.test</C> names. Browsers reject anything it signs for a
          real website or an IP address, even if someone stole its key. The key is encrypted for
          your Windows account and never leaves this computer. Windows trusts the CA for your
          account only, and you can remove it at any time in Settings. Uninstalling Zefaro removes
          it too.
        </Note>
        <List
          items={[
            <>
              <strong>Firefox</strong> uses the certificates Windows trusts by default. If it
              still warns, set <C>security.enterprise_roots.enabled</C> to <C>true</C> in{" "}
              <C>about:config</C>.
            </>,
            <>
              <strong>curl</strong> built into Windows, and PowerShell, check whether a
              certificate was revoked. Each site certificate names Zefaro's revocation list (signed,
              and empty), which nginx serves on <C>127.0.0.1</C>, so they work without{" "}
              <C>--ssl-no-revoke</C>. Certificates made by older versions are issued again the next
              time nginx starts.
            </>,
            <>
              <strong>PHP calling another secured site</strong> (with Guzzle or Laravel's HTTP
              client, for example) works: the certificate list Zefaro gives PHP includes Zefaro's CA.
              It's the list Mozilla publishes, which Zefaro downloads again every 30 days; the PHP
              page shows when, and can update it now.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "site-tools",
    title: "Site tools",
    icon: "screwdriver-wrench",
    group: "Sites and runtimes",
    summary: "Look inside a Laravel app: data, config, Tinker, Artisan and workers.",
    body: (go) => (
      <>
        <P>
          Click a site's name on the Sites page, or the wrench next to it, to open its page. Under
          its name, <em>Open in</em> lists the editors, terminals and database tools Zefaro found on
          this computer (VS Code, PhpStorm, Cursor, Zed, Sublime Text, Windows Terminal, Git
          Bash, HeidiSQL, phpMyAdmin, Adminer and others) and opens the site's folder or database in them.
          Terminals start in the site's folder with its PHP version first on the path; <em>Zefaro Terminal</em>,
          always first in the list, opens a tab on the Terminal page instead of another window. The
          tools need a Laravel project (a folder with an <C>artisan</C> file) whose dependencies
          are installed. If <C>vendor</C> is missing, the page offers to run{" "}
          <C>composer install</C>. Everything runs with the site's PHP version, or the active one
          if the site's isn't installed.
          <GoTo page="sites" label="Open Sites" go={go} />
        </P>
        <Rows
          rows={[
            [
              "Overview",
              <>
                Laravel and PHP versions, environment, the drivers in use and the app's state. It
                warns about common problems and fixes each with a button: a missing app key, an
                unreachable database (with a button to start MariaDB), pending migrations, mail
                that doesn't reach Mailpit, a missing storage link, debug mode in production, a
                cached config, and a queue with no worker.
              </>,
            ],
            [
              "Data",
              <>
                Tables of the app's database. Browse, search, sort and filter them. The tab is
                read-only until you turn on <em>Allow changes</em>, which lets you double-click a
                cell to edit it and delete rows. Zefaro warns when the app runs in production or
                its database isn't on this computer. Columns the model hides, and anything named
                like a password or token, show as dots until you click the eye. <em>Same in code</em>{" "}
                copies the query on screen as Eloquent code, and <em>Open in Tinker</em> puts it
                in Tinker. <em>Snapshots</em> saves the app's database (MariaDB, MySQL, PostgreSQL or
                SQLite) in one click, with an optional note, and puts it back later: handy before a
                risky migration.
              </>,
            ],
            [
              "Configuration",
              <>
                The <C>.env</C> file as an editor, the values the app sees after merging its
                config files (click one to copy its <C>config()</C> call), and every route.
                Saving a value writes <C>.env</C>, ends the Tinker session so the next run reads
                it, and clears a cached config. Values of keys that look secret (keys, passwords,
                tokens) stay hidden until you show them. Compared with <C>.env.example</C>, variables
                it has that <C>.env</C> lacks are listed to add one by one or all at once, and variables
                only in <C>.env</C> are marked. A site without <C>.env</C> can create one from the example.{" "}
                <em>PHP limits</em> gives the site its own upload size, memory limit and input vars, written to
                a <C>.user.ini</C> in its public folder and kept out of Git; other sites keep their PHP version's.
              </>,
            ],
            [
              "Packages",
              <>
                <C>composer audit</C> and <C>composer outdated</C> on the site's{" "}
                <C>composer.lock</C>, run when you first open the tab and again with{" "}
                <em>Check again</em>. Known vulnerabilities are listed by package, most severe
                first, with the locked version, the CVE, the affected versions and a link to the
                advisory. Abandoned packages show what to use instead. Newer releases are marked as
                a safe update (allowed by <C>composer.json</C>) or as needing a constraint change.
                The checks ask packagist.org, so they need the internet.
              </>,
            ],
            [
              "Logs",
              <>
                The app's own logs in <C>storage/logs</C>, newest first. Filter by level, search,
                open an entry to see its context and stack trace, follow new entries as they're
                written, or clear the file. <em>Requests</em> lists what nginx served for the site,
                newest first, with the status, the time taken and the size; show only errors, server
                errors or slow requests (a second or more).
              </>,
            ],
            [
              "Tinker",
              <>
                Write PHP and press <em>Ctrl+Enter</em>. The last expression is shown as a tree
                you can expand: models, collections, dates and plain arrays. The session stays
                alive between runs, so variables you set are still there until you press{" "}
                <em>Reset session</em>. Each run also shows what it printed, <C>dump()</C> output,
                errors with file and line, the SQL queries it ran with their timing, and memory
                use. The up arrow brings back earlier code.
              </>,
            ],
            [
              "Artisan",
              <>
                Every command the app has, grouped by name. Zefaro builds a form from the
                command's arguments and options, shows the exact command it will run, and streams
                the output. Commands that delete data (<C>migrate:fresh</C>,{" "}
                <C>migrate:reset</C>, <C>db:wipe</C> and similar) and <C>key:generate</C> ask first,
                and in production so does every <C>migrate</C> and <C>db</C> command.
              </>,
            ],
            [
              "Tests",
              <>
                Runs the app's Pest or PHPUnit tests with the site's PHP, with live output and Stop, then
                lists every test from the runner's report. A failure shows its message and opens in VS Code
                or PhpStorm at the failing line; <em>Run failed</em> runs only those again. Tests use the
                settings in <C>phpunit.xml</C>, so a test that refreshes the database empties the one
                configured there.
              </>,
            ],
            [
              "Workers",
              <>
                Commands Zefaro keeps running for the site and restarts if they crash: a queue
                worker, the scheduler, Vite, Reverb or Horizon, or any command you write. Each can
                start when Zefaro starts. Their output goes to the Logs page, under Workers. Below
                them, <em>Failed jobs</em> lists the queue's failed jobs with their exception, to retry
                or delete one or all of them, and <em>Scheduled tasks</em> lists the app's schedule with
                when each task runs next; <em>Run now</em> runs one through <C>schedule:test</C>.
              </>,
            ],
          ]}
        />
        <H3>Share on the internet</H3>
        <P>
          The share button in a site's header gives it a temporary public{" "}
          <C>https://….trycloudflare.com</C> address through a Cloudflare Quick Tunnel, to test a
          webhook or show your work to a client. It needs no Cloudflare account and opens no port on
          your router. Zefaro asks first and explains what it means; the first time, it downloads{" "}
          <C>cloudflared</C> (53 MB) from Cloudflare's GitHub releases and checks it against its
          SHA-256. A banner shows the address with <em>Stop sharing</em>, and the top bar shows how
          many sites are public.
        </P>
        <P>
          Before sharing you choose how long: 30 minutes, an hour (the default), four hours, or until
          you stop it. <em>Ask for a password</em> is on by default: visitors sign in as{" "}
          <C>zefaro</C> with a password Zefaro makes up, which you can change and which the banner
          shows. Turn it off for webhooks, since the services that call your site can't sign in. If
          the site's <C>.env</C> has <C>APP_DEBUG=true</C>, the dialog says so and turns it off with
          one click. Sharing also ends when you stop nginx or quit Zefaro.
        </P>
        <P>
          Zefaro serves the shared site on a port of its own and tells the app the public address
          over HTTPS, so links, redirects and assets point at the tunnel instead of{" "}
          <C>.test</C>. Anyone with the link can open the site, so share only what a stranger may
          see, and turn off <C>APP_DEBUG</C> first: its error pages show your code and{" "}
          <C>.env</C>. Quick Tunnels are meant for testing, not for running a live site.
        </P>
        <P>
          While a site is shared, the <em>Requests</em> panel under the banner lists every request that
          reaches it, with its headers, body and answer, and sends one again with a click: handy for
          payment webhooks. The share password is never shown there.
        </P>
        <H3>Open on a phone</H3>
        <P>
          The phone button in a site's header serves the site on this computer's address on your
          network for 15 minutes to two hours, so a phone or tablet on the same Wi-Fi can open it.
          The banner shows a QR code to scan with the phone's camera, and the address to type. Only
          private networks get in, and anyone on that Wi-Fi who has the address can open the site while
          it lasts. The first time, Windows may ask whether nginx may accept connections: allow it on
          private networks.
        </P>
        <H3>Error notifications</H3>
        <P>
          When a site answers with a server error (500 and up) or its Laravel log gets an error,
          Zefaro tells you: inside the window when Zefaro is in front, with <em>Open log</em>, and as a
          Windows notification otherwise. Each site gets one a minute at most; more in between are
          counted in the next one. Settings, under <em>Notifications</em>, turns them off.
        </P>
        <H3>Good to know</H3>
        <List
          items={[
            <>
              <strong>Undo database changes after each run</strong> in Tinker wraps the run in a
              transaction and rolls it back, so you can try writes safely. It can't undo schema
              changes in MariaDB, which commits them as it goes.
            </>,
            <>
              <strong>exit() and dd()</strong> end the PHP process. Zefaro says so and starts a new
              session on the next run, so earlier variables are gone. Code that runs longer than
              ten minutes is stopped.
            </>,
            <>
              <strong>Artisan runs without prompts</strong> (<C>--no-interaction</C>), so a
              command that asks questions uses its defaults. <em>Run in Terminal</em> types the same
              command into a new tab on the Terminal page, in the site's folder with its PHP, where it
              can ask. Commands that never end, such as{" "}
              <C>serve</C> and <C>queue:work</C>, are left out of the list: use Workers for them.
            </>,
            <>
              <strong>A worker starting with <C>php</C></strong> uses the site's PHP. Anything
              else, such as <C>npm run dev</C>, runs in a Windows command prompt in the site's
              folder, with Zefaro's Node.js first on the path.
            </>,
          ]}
        />
        <Note title="These tools run the app's code">
          Tinker, Artisan and workers run PHP from the project with your Windows account's
          permissions, like running the commands in a terminal yourself. Open them only for
          projects you trust.
        </Note>
      </>
    ),
  },
  {
    id: "php",
    title: "PHP",
    icon: "php",
    group: "Sites and runtimes",
    summary: "Versions, per-version settings, Composer and the command line.",
    body: () => (
      <>
        <P>
          PHP lives on the Services page. The gear on any PHP card, or <em>Install PHP</em> while
          none is installed, opens the <strong>PHP versions</strong> list.
        </P>
        <H3>Versions</H3>
        <P>
          Zefaro installs the official Windows builds of PHP 7.4 to 8.5 from{" "}
          <C>downloads.php.net</C> and checks every download against its published SHA-256.
          Install as many versions as you like. <em>Activate</em> picks the version the command
          line and new sites use. <em>Update to x.y.z</em> appears when a newer patch release is
          out.
        </P>
        <H3>Settings</H3>
        <P>
          Each version has its own settings page: click the gear in its <em>Options</em> column.
          When you save, Zefaro rewrites that version's <C>php.ini</C> and restarts its PHP process,
          so the change applies at once. Other versions keep their own limits. The page also shows
          the version's <C>php.ini</C> and opens its folder.
        </P>
        <Rows
          rows={[
            ["Max file upload size", <>1 to 4096 MB. Zefaro sets <C>post_max_size</C> to match (never below 8 MB).</>],
            ["Memory limit", <>16 to 16384 MB, or <C>-1</C> for no limit.</>],
            ["Max input vars", "100 to 1,000,000 form fields and query parameters per request."],
          ]}
        />
        <H3>Your own php.ini changes</H3>
        <P>
          Each version's settings live in{" "}
          <C>%USERPROFILE%\.config\zefaro\bin\php\&lt;version&gt;\php.ini</C>. Zefaro only rewrites
          the part below the line <C>; ---- Managed by Zefaro …</C>, so anything you edit above it
          survives updates.
        </P>
        <H3>Extensions</H3>
        <P>
          A version's settings page lists every extension its build ships, each with a switch.
          These are on by default: bz2, curl, exif, fileinfo, gd, gettext, intl, mbstring,
          mysqli, openssl, pdo_mysql, pdo_pgsql, pdo_sqlite, pgsql, sodium, sqlite3, xsl, zip
          and OPcache. Turn others on as your project needs them, then click{" "}
          <em>Save changes</em>: Zefaro writes them to that version's <C>php.ini</C> and restarts
          its PHP.
        </P>
        <List
          items={[
            <>
              After saving, Zefaro runs PHP to check each extension loads. One that can't shows the
              reason, often a DLL from another product that isn't installed (Oracle Instant
              Client for <C>oci8</C>, for example).
            </>,
            <>
              An extension your own lines above the marker load stays as you set it; change it in{" "}
              <C>php.ini</C>.
            </>,
            <>
              To add an extension the build doesn't ship (such as Xdebug), put its DLL in the
              version's <C>ext</C> folder. It then appears in the list.
            </>,
          ]}
        />
        <H3>Base port</H3>
        <P>
          Every installed version runs its own FastCGI listener on <em>base port + version</em>.
          With the default base of 9000, PHP 8.3 uses 9083 and PHP 8.5 uses 9085. The base port
          appears on every version's settings page, but all versions share it. Change it only if
          those ports clash with another program (allowed range 1024 to 65000).
        </P>
        <H3>Composer and the Laravel installer</H3>
        <P>
          Install both from the PHP versions list. They run with the active PHP version and keep
          their files in Zefaro's own Composer folder, separate from any Composer you already have.
          The Laravel installer needs PHP 8.2 or newer.
        </P>
        <H3>Laravel CLI (BETA)</H3>
        <P>
          Laravel for Rust is made with a newer program, the Laravel CLI (<C>laravel new app --rust</C>),
          which isn't the Composer installer above. Settings → General → Laravel command downloads it
          from Laravel's GitHub releases when you click Install (a pinned version, checked against its
          SHA-256, kept in Zefaro's own folder; your PATH isn't changed), and a switch chooses which
          one <C>laravel</C> runs in Zefaro's bin folder and its terminals. Laravel's own install script
          sits behind a Cloudflare check that PowerShell can't pass, which is why Zefaro doesn't use it.
          Laravel for Rust needs Rust 1.99 or later, which Zefaro only checks for. This is a BETA: Laravel for Rust
          itself is in beta. New site has a Laravel Rust (beta) choice that runs <C>laravel new app --rust</C> and
          serves the app at its .test address by forwarding to the app's own server (port 8000 by default). A Rust
          app you link yourself gets the same: its Workers tab has an App worker running <C>laravel dev</C>, which
          you start there. It needs the CLI, Node.js and Rust; Zefaro checks for them but doesn't install Rust.
        </P>
        <H3>php, composer and laravel in a terminal</H3>
        <P>
          Click <em>Add to PATH</em> on the <em>Command line (PATH)</em> card in the PHP versions
          list, then open a new terminal:
        </P>
        <CodeBlock label="Terminal" code={"php -v\ncomposer --version\nlaravel new my-app"} />
      </>
    ),
  },
  {
    id: "node",
    title: "Node.js",
    icon: "node-js",
    group: "Sites and runtimes",
    summary: "Install Node.js versions and pick the active one.",
    body: () => (
      <>
        <P>
          Node.js has a card under <em>Services, Core</em>. It isn't a background service, so
          there is nothing to start. <em>Manage versions</em> (or the gear) opens the{" "}
          <strong>Node.js versions</strong> list.
        </P>
        <List
          items={[
            <>
              Zefaro offers the <strong>Current</strong> line and every <strong>LTS</strong> line
              that still gets updates, as official Windows builds from <C>nodejs.org</C>. Zefaro
              checks each download against the SHA-256 that nodejs.org publishes.
            </>,
            <>
              Install as many as you like. <em>Activate</em> picks the version that <C>node</C>,{" "}
              <C>npm</C>, <C>npx</C> and <C>corepack</C> run, and the first one you install
              becomes active. <em>Update</em> appears when a line has a newer release.
            </>,
            <>
              The bin icon uninstalls a version. Packages you installed with{" "}
              <C>npm install -g</C> live in <C>%APPDATA%\npm</C> and stay.
            </>,
          ]}
        />
        <P>
          After <em>Add to PATH</em> (the same folder as PHP's commands), use them in a terminal:
        </P>
        <CodeBlock label="Terminal" code={"node -v\nnpm install\nnpm run dev"} />
      </>
    ),
  },
  {
    id: "terminal",
    title: "Terminal",
    icon: "terminal",
    group: "Sites and runtimes",
    summary: "Shells inside Zefaro, with its PHP, Composer and Node.js ready.",
    body: (go) => (
      <>
        <P>
          The <strong>Terminal</strong> page, under <em>Tools</em>, runs PowerShell, Command Prompt or
          Git Bash inside Zefaro. Each terminal starts with Zefaro's tools first on PATH: the PHP
          version, Composer, the Laravel installer, Node.js, and the <C>mysql</C>, <C>psql</C> and{" "}
          <C>redis-cli</C> clients. You don't need <em>Add to PATH</em> for it.
          <GoTo page="terminal" label="Open Terminal" go={go} />
        </P>
        <List
          items={[
            <>
              <strong>+</strong> opens a terminal in your home folder with the default shell (PowerShell 7
              when it is installed, otherwise Windows PowerShell). The arrow beside it picks another shell,
              or a site: the terminal then opens in the site's folder with the site's PHP version. A site's{" "}
              <em>Open in</em> menu and the Artisan tab's <em>Run in Terminal</em> open one here too.
            </>,
            <>
              Terminals keep running when you switch pages or close the window to the tray, and each tab
              keeps its output. Quitting Zefaro, or closing a tab, ends the shell and everything started
              in it, such as <C>npm run dev</C>.
            </>,
            <>
              When a shell ends, press Enter in its tab to start it again in the same folder.
            </>,
          ]}
        />
        <Rows
          rows={[
            ["Ctrl+C", "Copies the selection. With nothing selected, it stops the running command."],
            ["Ctrl+V, right-click", "Pastes. Right-click copies instead when text is selected."],
            ["Ctrl+F", "Finds text in the output. Enter goes to the next match, Shift+Enter to the previous one."],
            ["Links", "Ctrl+click an http or https address to open it in your browser."],
          ]}
        />
        <P>
          PowerShell starts with the execution policy <C>RemoteSigned</C> for that terminal only, so
          scripts such as <C>npm.ps1</C> run without changing the setting for Windows. The Terminal needs
          Windows 10 version 1809 or later.
        </P>
      </>
    ),
  },
  {
    id: "services",
    title: "Services",
    icon: "server",
    group: "Services",
    summary: "The background programs Zefaro runs, and nginx's settings.",
    body: (go) => (
      <>
        <P>
          Zefaro runs these programs in the background. All of them listen on 127.0.0.1 only.
          <GoTo page="services" label="Open Services" go={go} />
        </P>
        <Rows
          rows={[
            ["nginx  ·  port 80", "The web server in front of every site."],
            ["PHP x.y  ·  9000 + version", "One FastCGI listener per installed PHP version."],
            ["DNS  ·  port 53 (UDP)", <>Answers <C>*.test</C> lookups with this computer.</>],
            ["MariaDB  ·  port 3306", "MySQL-compatible database server."],
            ["Redis  ·  port 6379", "Cache, queues and sessions."],
            ["Meilisearch  ·  port 7700", "Search engine for Laravel Scout."],
            ["RustFS  ·  ports 9000, 9001", "S3-compatible storage for the s3 disk, with a web console."],
            ["phpMyAdmin", <>Database GUI for MariaDB and MySQL at <C>http://phpmyadmin.test</C>.</>],
            ["Adminer", <>Database GUI for MariaDB, MySQL and PostgreSQL at <C>http://adminer.test</C>.</>],
            ["Mailpit  ·  1025 and 8025", "Catches outgoing mail (SMTP on 1025, web UI on 8025)."],
          ]}
        />
        <H3>Status</H3>
        <Rows
          rows={[
            ["Running", "The service answers on its port."],
            ["Starting", "The process is up but not answering yet."],
            ["Error", <>The service failed and the card shows why. Click <em>Try again</em>.</>],
            ["Stopped", "The service isn't running."],
          ]}
        />
        <P>
          If a service crashes, Zefaro restarts it. After three crashes within a minute, Zefaro leaves
          it stopped and shows the error.
        </P>
        <H3>Closing the window</H3>
        <P>
          The close button hides Zefaro in the system tray, and your services keep running. Click
          Zefaro's tray icon to open it again. To stop everything, right-click the icon and choose{" "}
          <em>Quit Zefaro and stop services</em>: Zefaro stops every service in order, the web server
          first and databases last. The first time you close the window, Zefaro asks which you
          prefer; change it later with <em>Keep running when closed</em> on the <em>General</em> tab of Settings.
        </P>
        <P>
          Only one Zefaro runs at a time. Opening it again from the Start menu shows the window
          that's already running.
        </P>
        <H3>nginx settings</H3>
        <P>
          The gear on the nginx card opens its settings. When you save, Zefaro checks the new
          configuration with nginx first and discards anything that fails. A running nginx
          reloads, or restarts if a port changed.
        </P>
        <List
          items={[
            <>
              <strong>HTTP and HTTPS ports</strong> (80 and 443). Each field shows whether the port
              is free or which program holds it. With other ports, sites open at addresses such as{" "}
              <C>http://name.test:8080</C> and <C>https://name.test:8443</C>.
            </>,
            <>
              <strong>PHP timeout</strong> (300 s). Raise it while you step through code with
              Xdebug.
            </>,
            <>
              <strong>Max request size</strong> (no limit by default; PHP's upload limit still
              applies).
            </>,
            <>
              <strong>Workers</strong>, <strong>keep-alive</strong>, <strong>gzip</strong>,{" "}
              <strong>HTTP/2</strong>, the <strong>access log</strong> and the{" "}
              <strong>error log level</strong>.
            </>,
            <>
              <strong>Extra directives</strong> for nginx's <C>http {"{ }"}</C> block, and a
              read-only view of the generated <C>nginx.conf</C>.
            </>,
          ]}
        />
        <P>
          In a terminal, <C>nginx -t</C> checks Zefaro's generated configuration, <C>nginx -T</C>{" "}
          prints it, <C>nginx -v</C> shows the version and <C>nginx -s reload</C> reloads it. You
          start and stop nginx on the Services page, so a second copy can't take its ports.
        </P>
        <P>When a service misbehaves, its log usually says why. Open the Logs page to read it.</P>
        <H3>Starting with Windows</H3>
        <P>
          On the <em>General</em> tab of Settings, <em>Start with Windows</em> adds Zefaro to the
          programs Windows starts for you. It opens hidden in the system tray, with no window. Below it,
          <em>Start services with Zefaro</em> starts your services whenever Zefaro opens: nginx (which starts each site's PHP), MariaDB, MySQL,
          PostgreSQL, Redis, Mailpit and, with <C>.test</C>, DNS. Databases start first and nginx last.
        </P>
        <P>
          Only services that are already installed start, so opening Zefaro never downloads anything; one you install
          later starts too, and the line under the switch names the ones that will. If a service can't start (a port is
          taken, say), its card shows why, and the others still start. Turning the switch off, or uninstalling Zefaro,
          removes the entry.
        </P>
      </>
    ),
  },
  {
    id: "dns",
    title: "DNS (.test)",
    icon: "shield-halved",
    group: "Services",
    summary: "How .test names reach Zefaro, and what to check when they don't.",
    body: () => (
      <>
        <P>
          Zefaro runs a small DNS server that answers every name ending in <C>.test</C> with{" "}
          <C>127.0.0.1</C>. A Windows rule sends only <C>.test</C> lookups to it, so every other
          website resolves as before. New sites and subdomains work straight away, with no hosts
          file to edit.
        </P>
        <Steps
          items={[
            <>
              On the Services page, click <em>Start</em> on the <strong>DNS</strong> card. Until
              Windows sends <C>.test</C> lookups to Zefaro, this opens the DNS settings.
            </>,
            <>Click <em>Set up rule</em> and approve the Windows prompt.</>,
            <>Zefaro starts DNS and tells you when Windows resolves <C>.test</C> names through it.</>,
          ]}
        />
        <P>
          <em>Remove rule</em> in the DNS settings deletes the Windows rule again. Windows asks for
          administrator rights for that too.
        </P>
        <H3>DNS settings</H3>
        <P>The gear on the DNS card opens its settings:</P>
        <Rows
          rows={[
            ["Status", <>The DNS server and the Windows rule, with <em>Set up</em> and <em>Remove rule</em>.</>],
            ["Resolution test", "Looks up a name through Zefaro's server and through Windows, and says which part isn't working."],
            ["Flush cache", "Empties the Windows DNS cache. No administrator rights needed."],
            [
              "Local domain",
              <>
                <C>.test</C> (default), <C>.internal</C> or <C>.localhost</C>. All three are
                reserved, so none hides a real website. Switching renames every site (for example
                to <C>my-app.internal</C>), moves the Windows rule (one admin prompt) and gives
                secured sites certificates from a new authority, which you trust again.
              </>,
            ],
          ]}
        />
        <H3>Without admin rights: .localhost</H3>
        <P>
          The Windows rule is the only step in Zefaro that needs administrator rights (installing Zefaro, running
          services and trusting the HTTPS authority don't). On a computer where you can't approve an admin prompt, such
          as a shared lab PC, choose <C>.localhost</C> as the local domain. Sites then open at{" "}
          <C>my-app.localhost</C> with no rule and no DNS server: Chrome, Edge and Firefox send every{" "}
          <C>*.localhost</C> name to your own computer. Zefaro offers this itself when it notices the account can't
          approve admin prompts.
        </P>
        <Note title="What .localhost can't do" warn>
          Only browsers know these names. Windows 10 itself doesn't resolve <C>*.localhost</C>, so <C>curl</C>, or a
          site that calls its own address (a queue worker that fetches <C>APP_URL</C>, say), can't find them. Use{" "}
          <C>.test</C> when you need that and can approve the prompt once.
        </Note>
        <Note title="If .test names don't open" warn>
          A VPN can take over DNS, and a browser's own secure DNS with a custom provider bypasses
          Windows. Disconnect the VPN or set the browser's secure DNS to use your current
          provider, then try again.
        </Note>
        <CodeBlock label="PowerShell: check resolution" code={"Resolve-DnsName my-app.test"} />
      </>
    ),
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    group: "Services",
    summary: "MariaDB, MySQL, PostgreSQL, Redis, phpMyAdmin, Adminer, and export and import of large dumps.",
    body: () => (
      <>
        <H3>MariaDB</H3>
        <P>
          MariaDB 11.8 LTS listens on <C>127.0.0.1:3306</C> with user <C>root</C> and no
          password, which is what a new Laravel app expects. The first start downloads it (93 MB)
          and creates the data folder. Zefaro shuts it down cleanly when you stop it or quit Zefaro.
        </P>
        <H3>MySQL</H3>
        <P>
          MySQL 9.7 LTS listens on <C>127.0.0.1:3307</C> with user <C>root</C> and no password. Port
          3306 stays MariaDB's, so both can run at once. Set <C>DB_CONNECTION=mysql</C> and{" "}
          <C>DB_PORT=3307</C>. The first start downloads it (328 MB, of which Zefaro keeps the server
          and its tools, without debug files) and creates the data folder. In a terminal,{" "}
          <C>mysql -P 3307</C> connects to it. The <strong>New site</strong> wizard can create an app
          on it, and the Databases page, backups and Adminer work with it, and so does phpMyAdmin.
        </P>
        <H3>PostgreSQL</H3>
        <P>
          PostgreSQL 18 listens on <C>127.0.0.1:5432</C> with user <C>root</C> and no password,
          the login a Laravel <C>.env</C> starts with. Set <C>DB_CONNECTION=pgsql</C> and{" "}
          <C>DB_PORT=5432</C>. The first start downloads it (328 MB, of which Zefaro keeps the server
          and its tools, without pgAdmin) and creates the data folder, in UTF-8 with the C locale.
          Zefaro stops it with a fast shutdown, so the next start needs no recovery. In a terminal,{" "}
          <C>psql</C>, <C>pg_dump</C>, <C>pg_restore</C>, <C>createdb</C> and <C>dropdb</C> connect to
          it without options. The <strong>New site</strong> wizard can create an app on it, and the
          site page's Data tab, Tinker and the Databases page work with it as with MariaDB.
          PostgreSQL refuses to run with administrator rights, so when Zefaro itself runs as
          administrator it starts PostgreSQL without them.
        </P>
        <H3>Server settings</H3>
        <P>
          The gear on the MariaDB, MySQL and PostgreSQL cards opens that server's settings: the memory it
          caches data in (InnoDB's buffer pool, or <C>shared_buffers</C> and <C>work_mem</C>), the most
          connections, the largest packet, <em>Fast writes</em> (flush the log about once a second instead of
          at every commit; on by default for MariaDB and MySQL), the slow query log with its threshold, and
          extra <C>name = value</C> lines. The address stays <C>127.0.0.1</C>; the port (3306, 3307 and 5432 by
          default) can be changed there when another database already uses it. Zefaro's command line
          clients, phpMyAdmin, Adminer, backups and new sites follow it; existing sites need{" "}
          <C>DB_PORT</C> changed in their <C>.env</C>. Extra lines that would change the port, the folders or
          the bind address are refused. Saving restarts a
          running server, and if it won't start with the new settings Zefaro puts the old ones back and shows
          the server's reason. The page also shows the data folder and the generated <C>my.ini</C>, and{" "}
          <em>Manage databases</em> opens the Databases page.
        </P>
        <H3>Redis</H3>
        <P>
          Redis 8 listens on <C>127.0.0.1:6379</C> without a password and saves its data to disk,
          so the data survives restarts.
        </P>
        <H3>phpMyAdmin</H3>
        <P>
          Open <C>http://phpmyadmin.test</C>. phpMyAdmin signs you in as root, to MariaDB or MySQL: the
          server drop-down switches between them. Starting phpMyAdmin also starts PHP and nginx, and a
          database server only if neither is running yet: MariaDB, or MySQL when that's the only one installed.
          It opens on the server that is running. Stopping it only takes the phpMyAdmin
          site offline.
        </P>
        <H3>Meilisearch</H3>
        <P>
          Meilisearch {"1.56"} is the search engine Laravel Scout talks to. It listens on{" "}
          <C>127.0.0.1:7700</C> in development mode, without a key and without usage analytics, and keeps
          its index in Zefaro's data folder. The first start downloads it (337 MB) and checks it against
          its SHA-256. Set <C>SCOUT_DRIVER=meilisearch</C>, <C>MEILISEARCH_HOST=http://127.0.0.1:7700</C>{" "}
          and an empty <C>MEILISEARCH_KEY</C>.
        </P>
        <H3>RustFS (S3 storage)</H3>
        <P>
          RustFS {"1.0"} gives Laravel's <C>s3</C> disk somewhere to put files without a cloud account. The
          S3 API listens on <C>127.0.0.1:9000</C> and its web console, for buckets and files, is at{" "}
          <C>http://127.0.0.1:9001/rustfs/console/</C> (the Open button on its card); both take access key <C>zefaro</C> and secret <C>zefaro-secret</C>. Create a
          bucket in the console, then point the app at it:
        </P>
        <CodeBlock
          label=".env"
          code={"FILESYSTEM_DISK=s3\nAWS_ACCESS_KEY_ID=zefaro\nAWS_SECRET_ACCESS_KEY=zefaro-secret\nAWS_DEFAULT_REGION=us-east-1\nAWS_BUCKET=local\nAWS_ENDPOINT=http://127.0.0.1:9000\nAWS_URL=http://127.0.0.1:9000/local\nAWS_USE_PATH_STYLE_ENDPOINT=true"}
        />
        <P>
          Laravel needs the <C>league/flysystem-aws-s3-v3</C> package for the <C>s3</C> disk. RustFS takes
          MinIO's place: MinIO stopped publishing its free builds in 2025.
        </P>
        <H3>Adminer</H3>
        <P>
          Adminer 6.3 is one PHP file that browses MariaDB, MySQL and PostgreSQL alike. It is off until you turn it
          on with its switch on the Services page; the first start downloads it (571 KB, checked against its SHA-256).
          Open <C>http://adminer.test</C> and pick a server: Adminer's login form opens with the server and user filled
          in, and <em>Login</em> with an empty password signs you in. Zefaro's copy accepts the empty password, which
          Adminer refuses by default; the servers only listen on <C>127.0.0.1</C>. A site's <em>Open in</em> menu and
          the <em>Open in Adminer</em> button on a server's settings go straight to the right server and database. It
          runs on the active PHP version if it is 7.4 or later, otherwise on the newest installed one.
        </P>
        <H3>Export and import of any size</H3>
        <P>
          <strong>Databases</strong> under Tools in the sidebar, or <em>Manage databases</em> on a database
          server's settings, opens the Databases page, with a tab for each of the three servers. It lists every database with its size,
          with <em>New database</em>, <em>Export</em>, <em>Import dump…</em> and <em>Drop</em>.
          Zefaro streams data between the server and the file, so dumps of 5 GB or more work without
          running out of memory. Uploading them to phpMyAdmin doesn't. One export or import runs at
          a time, whichever server it is for.
        </P>
        <List
          items={[
            <>
              <strong>Export</strong> writes <C>.sql.gz</C> (recommended, usually much smaller) or
              plain <C>.sql</C>, including views, routines, triggers and events. Zefaro reads a
              consistent snapshot, so your app can keep using the database while it runs.
            </>,
            <>
              <strong>Import</strong> into MariaDB or MySQL takes <C>.sql</C> or gzipped dumps
              from Zefaro, mariadb-dump, mysqldump or phpMyAdmin. It loads them into a new
              database, or replaces an existing one after Zefaro asks you. Zefaro skips foreign-key
              and unique checks while loading, which makes big imports much faster.
            </>,
            <>
              <strong>Dumps of several databases</strong> (made with{" "}
              <C>mysqldump --all-databases</C> or <C>--databases</C>, as Laragon's backups are)
              hold one section per database. Zefaro reads the file first and lists them; you pick
              one, and only that section loads, into the database you named. Zefaro never imports
              MariaDB's own system databases such as <C>mysql</C>.
            </>,
            <>
              Zefaro never runs a dump's <C>CREATE DATABASE</C>, <C>USE</C> or{" "}
              <C>SET GLOBAL</C> lines, so an import can't write outside the database you chose or
              change server-wide settings.
            </>,
            <>
              Dumps from MySQL 8 import as they are: Zefaro's MariaDB 11.8 knows MySQL 8's
              collations, such as <C>utf8mb4_0900_ai_ci</C>.
            </>,
            <>
              <strong>PostgreSQL</strong> exports with <C>pg_dump</C> as SQL, without ownership
              and grants, so the file loads on any server. Import takes pg_dump SQL{" "}
              (<C>.sql</C> or <C>.sql.gz</C>), loaded with <C>psql</C>, and pg_dump's custom
              format (<C>pg_dump -Fc</C>), loaded with <C>pg_restore</C>. Zefaro leaves out a
              dump's <C>\connect</C>, <C>CREATE DATABASE</C>, <C>OWNER TO</C>, <C>GRANT</C> and{" "}
              <C>REVOKE</C> lines, which name the database and roles of the server the dump came
              from. From a <C>pg_dumpall</C> dump of a whole server you pick one database, as
              with a MySQL dump of several; its roles, tablespaces and the other databases are
              left out.
            </>,
            <>
              Zefaro checks which kind of server made a dump, and refuses a MySQL or MariaDB dump
              on the PostgreSQL tab, or a PostgreSQL dump on the others, before it changes anything.
            </>,
            <>
              A progress bar shows size, speed and time left. You can leave the page and come
              back, or click <em>Cancel</em>; a cancelled export leaves no half-written file. If
              the server rejects a statement, Zefaro shows its own message with the line number.
            </>,
            <>
              The time depends mostly on your disk: an SSD imports several times faster than a
              hard drive. A database usually takes more disk space than its dump because of its
              indexes.
            </>,
          ]}
        />
        <Note title="Tuned for big dumps">
          Zefaro's MariaDB accepts packets up to 1 GB (large rows and long INSERTs) and flushes its
          log to disk about once a second instead of at every commit. Imports run much faster as
          a result. A power cut could lose the last second of writes: fine for local development,
          not a setting for a production server.
        </Note>
        <H3>From a terminal</H3>
        <P>
          With Zefaro's folder on PATH (<em>Add to PATH</em>), the MariaDB tools <C>mariadb</C>,{" "}
          <C>mysql</C>, <C>mariadb-dump</C>, <C>mysqldump</C> and <C>mariadb-admin</C> connect to
          Zefaro's MariaDB as root by default, and <C>redis-cli</C> connects to Zefaro's Redis.
          Options you add yourself (such as <C>-u</C> or <C>-h</C>) take precedence.
        </P>
        <CodeBlock
          label="Terminal"
          code={"mariadb -e \"CREATE DATABASE my_app\"\nmariadb-dump my_app > my_app.sql\nredis-cli ping"}
        />
        <H3>Laravel .env</H3>
        <CodeBlock label=".env" code={LARAVEL_ENV} />
        <P>
          On Laravel 10 or older, use <C>DB_CONNECTION=mysql</C>.
        </P>
        <Note title="Local development only">
          A root account without a password is fine here because MariaDB only accepts connections
          from this computer. Never copy this setup to a server.
        </Note>
      </>
    ),
  },
  {
    id: "mail",
    title: "Mail",
    icon: "envelope",
    group: "Services",
    summary: "Catch outgoing email with Mailpit and read it in Zefaro.",
    body: (go) => (
      <>
        <P>
          Zefaro runs <strong>Mailpit</strong>, a mail catcher. Every email your apps send lands on
          Zefaro's Mail page instead of a real inbox, so password resets, invoices and newsletters
          never reach real people while you develop.
          <GoTo page="mail" label="Open Mail" go={go} />
        </P>
        <Steps
          items={[
            <>
              Start <strong>Mailpit</strong> on the Services page, or click{" "}
              <em>Install and start Mailpit</em> on the Mail page. Zefaro downloads Mailpit the
              first time (about 11 MB).
            </>,
            <>
              Point your app at SMTP host <C>127.0.0.1</C>, port <C>1025</C>. Mailpit accepts any
              username and password, without encryption.
            </>,
            <>Send an email. It shows up on the Mail page within a few seconds.</>,
          ]}
        />
        <CodeBlock
          label="Laravel .env"
          code={"MAIL_MAILER=smtp\nMAIL_HOST=127.0.0.1\nMAIL_PORT=1025\nMAIL_USERNAME=null\nMAIL_PASSWORD=null\nMAIL_ENCRYPTION=null"}
        />
        <P>
          PHP's own <C>mail()</C> works without any setup: Zefaro points <C>SMTP</C> and{" "}
          <C>smtp_port</C> in every version's <C>php.ini</C> at Mailpit.
        </P>
        <H3>The Mail page</H3>
        <List
          items={[
            <>
              The inbox sits on the left (unread messages in bold) and the selected message on the
              right. New mail appears without a refresh, and the sidebar shows the unread count.
            </>,
            <>
              Search with Mailpit's syntax, for example <C>from:shop</C>, <C>subject:"order"</C>,{" "}
              <C>is:unread</C> or <C>has:attachment</C>.
            </>,
            <>
              Tabs show the HTML, plain text, headers and full source. The HTML preview runs no
              scripts. Zefaro lists the email's links above it and opens them in your browser, which
              helps with password-reset and verification links. Attachments open or save with one
              click.
            </>,
            <>
              <em>Mark as unread</em>, <em>Delete message</em>, <em>Mark all read</em> and{" "}
              <em>Delete all</em> manage the inbox. <em>Open Mailpit</em> shows Mailpit's own
              interface (also at <C>http://mailpit.test</C>), with HTML compatibility, link and
              spam checks.
            </>,
          ]}
        />
        <H3>Settings</H3>
        <P>
          The gear on the Mailpit card, or on the Mail page, sets the SMTP port (1025), the web UI
          port (8025), how many messages to keep (1,000) and an optional maximum age. Mailpit
          stores mail in <C>%USERPROFILE%\.config\zefaro\data\mailpit</C>, so it survives restarts.
          Both ports listen on <C>127.0.0.1</C> only, and Mailpit never delivers mail anywhere.
        </P>
      </>
    ),
  },
  {
    id: "logs",
    title: "Logs",
    icon: "file-lines",
    group: "Reference",
    summary: "Read, filter and search each service's log.",
    body: (go) => (
      <>
        <P>
          The Logs page shows what each service writes, read straight from its log file in{" "}
          <C>%USERPROFILE%\.config\zefaro\logs</C>.
          <GoTo page="logs" label="Open Logs" go={go} />
        </P>
        <Rows
          rows={[
            ["Web server errors", <>nginx errors, plus PHP errors and warnings from your sites (<C>nginx-error.log</C>).</>],
            ["Requests", <>Every request with its method, path, status, site, size and time (<C>nginx-access.log</C>).</>],
            ["PHP <version>", <>What php-cgi itself prints, such as startup problems (<C>php-&lt;version&gt;.log</C>).</>],
            ["MariaDB, MySQL, PostgreSQL, Redis", <>The database servers (<C>mariadb.log</C>, <C>mysql.log</C>, <C>postgresql.log</C>, <C>redis.log</C>).</>],
            ["DNS, nginx output", <>Zefaro's <C>.test</C> name server and nginx's console (<C>dns.log</C>, <C>nginx-stdout.log</C>).</>],
          ]}
        />
        <List
          items={[
            <>
              <strong>Live</strong> follows the file as it grows and keeps the newest line in
              view. Scroll up to read, then click <em>Scroll to newest</em> to come back.{" "}
              <em>Paused</em> stops the updates.
            </>,
            <>
              Filter by <em>Warnings</em> or <em>Errors</em>, or search. Click a line to see it
              exactly as the service wrote it, and copy it.
            </>,
            <>
              The page shows the last 1,000 lines. <em>Open logs folder</em> shows every file in
              File Explorer. The bin icon empties the selected log, and the service keeps writing
              to it.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "files",
    title: "Files and folders",
    icon: "folder-tree",
    group: "Reference",
    summary: "Where Zefaro keeps programs, settings and data.",
    body: () => (
      <>
        <P>
          Everything Zefaro installs or creates lives under <C>%USERPROFILE%\.config\zefaro</C>:
        </P>
        <Rows
          rows={[
            ["config.json", <>Your sites and settings. If another program has it open, Zefaro saves once it's closed. A file that isn't valid JSON is kept as <C>config.broken-*.json</C> before Zefaro starts over with defaults.</>],
            ["ca-bundle.pem", "The certificates PHP trusts for HTTPS: Mozilla's list plus Zefaro's CA."],
            ["bin\\", <>Command shims such as <C>php.bat</C>, <C>composer.bat</C> and <C>laravel.bat</C>. <em>Add to PATH</em> adds this folder.</>],
            ["bin\\php\\<version>\\", "One folder per PHP version, with its php.ini."],
            ["bin\\nginx, mariadb, redis", "The downloaded programs."],
            ["nginx\\", "Generated web server configuration: nginx.conf and one file per site."],
            ["data\\mariadb\\", "Your databases."],
            ["data\\mailpit\\", "Mail that Mailpit caught."],
            ["redis\\", "Redis configuration and its saved data."],
            ["apps\\phpmyadmin\\", "phpMyAdmin."],
            ["apps\\adminer\\", <>Adminer, with Zefaro's <C>index.php</C> in front of it.</>],
            ["composer\\", "Zefaro's Composer home, with global packages such as the Laravel installer."],
            ["certs\\", "Zefaro's certificate authority (its key encrypted for your Windows account) and one certificate per secured site."],
            ["runtime\\", "Zefaro's PHP helper for the site tools."],
            ["logs\\", "Service logs, shown on the Logs page."],
            ["downloads\\", "Temporary downloads, which Zefaro removes after installing."],
          ]}
        />
      </>
    ),
  },
  {
    id: "site-kinds",
    title: "WordPress, PHP and dev servers",
    icon: "shapes",
    group: "Sites and runtimes",
    summary: "New sites that aren't Laravel apps.",
    body: (go) => (
      <>
        <P>
          <em>New site</em> on the Sites page makes more than Laravel apps. Pick what to make at the top.
          <GoTo page="sites" label="Open Sites" go={go} />
        </P>
        <Rows
          rows={[
            ["WordPress", <>Downloads the latest release from WordPress.org, checks it against WordPress.org's checksum, creates a MariaDB database and writes <C>wp-config.php</C>. MariaDB must be running. Open the site to choose its title and make the admin account.</>],
            ["PHP", <>A folder with one <C>index.php</C>, served with the PHP version you pick.</>],
            ["Dev server", <>A <C>.test</C> address for a project that runs its own dev server, such as Vite (port 5173) or Next.js (port 3000). nginx forwards the address to that port, WebSocket included, so hot reload works. Start the dev server yourself, as usual.</>],
          ]}
        />
        <Note title="Why localhost">
          Dev servers often only answer to <C>localhost</C>, so Zefaro forwards with that Host header and passes the
          address you typed in <C>X-Forwarded-Host</C>.
        </Note>
      </>
    ),
  },
  {
    id: "project-file",
    title: "zefaro.json",
    icon: "file-code",
    group: "Sites and runtimes",
    summary: "Keep a project's Zefaro settings in the project.",
    body: () => (
      <>
        <P>
          A <C>zefaro.json</C> in a project's folder says how Zefaro should set the site up, so everyone on a team gets
          the same setup. Commit it with the project.
        </P>
        <List
          items={[
            <>
              <strong>Write one:</strong> on a site's page, click the file button next to <em>Open in</em>. Zefaro writes
              the site's PHP version, HTTPS, workers, and the services and database its <C>.env</C> points at on this
              computer.
            </>,
            <>
              <strong>Use one:</strong> link the folder (<em>Link folder</em>). Zefaro shows what the file asks for and
              offers <em>Link and apply</em>. A PHP version that isn't installed, or a service that won't start, is
              reported and the rest still happens.
            </>,
          ]}
        />
        <CodeBlock
          label="zefaro.json"
          code={`{
  "name": "shop",
  "php": "8.4",
  "https": true,
  "services": ["mariadb", "redis", "mailpit"],
  "database": { "driver": "mariadb", "name": "shop" },
  "workers": [
    { "label": "Queue", "command": "php artisan queue:work" }
  ]
}`}
        />
        <Rows
          rows={[
            ["name", "The site name; the folder's name when missing."],
            ["php", <>A PHP line such as <C>8.4</C>.</>],
            ["https", "Serve the site over HTTPS."],
            ["proxy", "A dev server's port, for a site that forwards instead of running PHP."],
            ["services", <><C>mariadb</C>, <C>mysql</C>, <C>postgresql</C>, <C>redis</C> or <C>mailpit</C>, started when the folder is linked.</>],
            ["database", <>A database to create when it doesn't exist (<C>mariadb</C>, <C>mysql</C> or <C>pgsql</C>). Written from a <C>.env</C>, <C>mysql</C> means a <C>DB_PORT</C> of 3307.</>],
            ["workers", "Commands Zefaro keeps running for the site, as on the Workers tab."],
          ]}
        />
      </>
    ),
  },
  {
    id: "debugging",
    title: "Dumps and Xdebug",
    icon: "bug",
    group: "Sites and runtimes",
    summary: "See dump() output in Zefaro, and step through code.",
    body: (go) => (
      <>
        <H3>Dumps</H3>
        <P>
          Turn on <em>Catch dumps</em> on the Dumps page and <C>dump()</C> and <C>dd()</C> from your sites appear there,
          newest first, with the file and line they came from, instead of in the page. Each dump is labelled with the
          site that sent it, found from the page's address (or, for <C>php artisan</C>, from the folder of the file).
          Pick a site to see only its dumps, and type in the search box to find dumps by file, address, command, or
          anything inside the dumped value.
          <GoTo page="dumps" label="Open Dumps" go={go} />
        </P>
        <P>
          Zefaro sets <C>VAR_DUMPER_FORMAT=tcp://127.0.0.1:9912</C> for every site and runs a small receiver on that port
          with the active PHP version. This works for apps that use Symfony's VarDumper: Laravel, Symfony and most Composer
          projects. Plain <C>var_dump()</C> still prints into the page, and so does everything when catching is off.
        </P>
        <H3>Xdebug</H3>
        <Steps
          items={[
            <>On the PHP versions page, turn on the <em>Xdebug</em> switch in that version's row (or on the Xdebug card in its settings). The first time, Zefaro downloads Xdebug and checks it against its SHA-256. It then adds the settings below to that version's php.ini and restarts its PHP. Each version has its own switch.</>,
            <>In VS Code, install the PHP Debug extension, paste the launch.json Zefaro copies for you, and start <em>Listen for Xdebug</em>.</>,
            <>Start a request with the <C>XDEBUG_TRIGGER</C> cookie or query parameter (a browser extension such as Xdebug Helper sets it).</>,
          ]}
        />
        <CodeBlock label="php.ini" code={"xdebug.mode = debug\nxdebug.start_with_request = trigger\nxdebug.client_host = 127.0.0.1\nxdebug.client_port = 9003"} />
        <Note title="Fast pages">Xdebug only starts when asked, so pages stay fast while it is on.</Note>
      </>
    ),
  },
  {
    id: "moving",
    title: "Diagnostics, importing and updates",
    icon: "stethoscope",
    group: "Reference",
    summary: "Find what's wrong, move from XAMPP or Laragon, and stay up to date.",
    body: (go) => (
      <>
        <H3>Diagnostics</H3>
        <P>
          The Diagnostics page checks what most often stops a local PHP setup on Windows: a missing Visual C++ runtime,
          ports held by another program (it names the program), the <C>.test</C> rule, the hosts file, an untrusted
          certificate, PATH, and site folders that have moved. Each finding has a button to the place that fixes it.
          <GoTo page="doctor" label="Open Diagnostics" go={go} />
        </P>
        <H3>Importing from XAMPP or Laragon</H3>
        <P>
          On the Sites page, <em>Import from XAMPP or Laragon</em> lists the projects in XAMPP's <C>htdocs</C> or
          Laragon's <C>www</C> (or any folder you pick). The ones you choose are linked where they are; nothing is moved
          or copied, and the old tool can stay installed.
        </P>
        <Steps
          items={[
            <>Stop Zefaro's MariaDB and start MySQL in XAMPP or Laragon.</>,
            <>Pick databases and click <em>Copy out</em>. Zefaro dumps them (as root without a password, both tools' default) into compressed files.</>,
            <>Stop the old MySQL, start Zefaro's MariaDB, and click <em>Load into Zefaro</em>.</>,
          ]}
        />
        <H3>Back up and restore</H3>
        <P>
          The <em>Updates and backup</em> tab of Settings saves your sites and settings, and your MariaDB, MySQL and PostgreSQL databases, into
          one zip file, and loads such a file again, on this computer or another one. A restore shows what is in the
          file first, and you choose what to load.
        </P>
        <Rows
          rows={[
            ["In the backup", <>Your sites and settings (the same <C>config.json</C> Zefaro keeps), and one SQL dump per database of each installed server: MariaDB, MySQL and PostgreSQL.</>],
            ["Left out", "The HTTPS certificate authority (its private key is encrypted for your Windows account and can't be opened elsewhere, so Zefaro makes a new one and you trust it again), downloaded programs, mail and your project folders."],
            ["Databases on restore", "Each goes back to the server it came from, into a new database. One that already exists there is skipped and never overwritten; drop it on the Databases page first if you want the backup's copy."],
            ["Sites and settings on restore", <>Replace what you have now. A copy of the current <C>config.json</C> is kept next to it as <C>config.before-restore-…json</C>. Open Diagnostics afterwards: site folders and the local domain may differ on another computer.</>],
          ]}
        />
        <P>
          The servers take turns: one that isn't running starts for its databases and stops again, so a backup never
          leaves more running than it found. Restoring installs a server first if the file has databases for it and it
          isn't there yet. Both can be cancelled, and a cancelled or failed backup leaves no half-written file. Zefaro
          versions from before MySQL and PostgreSQL backups refuse a file that has them, and say why.
        </P>
        <P>
          <em>Automatic backups</em>, on the same tab, makes the same backup by itself every day or every week at
          the hour you pick, into a folder you choose (<C>Documents\Zefaro backups</C> unless you change it). It
          keeps the newest 3, 7, 14 or 30 and deletes older ones it made; other files in that folder are never
          touched. A backup missed while the computer was off is made the next time Zefaro runs, and one that
          fails comes as a notification. Zefaro has to be running, in the window or in the tray.
        </P>
        <H3>Updates</H3>
        <P>
          When Zefaro starts, it asks GitHub for its latest release and tells you when a new one is out. Click{" "}
          <em>Update now</em> in that message, or on the <em>Updates and backup</em> tab of Settings, and Zefaro downloads the installer from the
          project's GitHub release and checks it against the SHA-256 published with the release. A file that doesn't
          match is deleted and never run. Then Zefaro stops your services, closes, and the installer replaces it and
          opens it again; your sites, settings, databases, the DNS rule and the HTTPS certificate stay.
        </P>
        <P>
          <em>Release notes</em>, in the same message and on the same tab, shows what the new version changes inside
          Zefaro, from the notes published with the release. <em>Release notes</em> → <em>View</em> on that tab
          opens the notes of every version, kept inside Zefaro so they open without the internet, with the installed
          one marked and a newer one first when a check has found it.
        </P>
        <P>
          Nothing is downloaded until you click, and you can still take the installer from the release page yourself.
          The checksum guards against a damaged or swapped download; it comes from the same GitHub release, so it can't
          vouch for the release itself. Turn it off with <em>Check on startup</em> on the same tab.
        </P>
      </>
    ),
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    icon: "triangle-exclamation",
    group: "Reference",
    summary: "Common errors and how to fix them.",
    body: () => (
      <>
        <H3>Port 80 is held by Windows (PID 4)</H3>
        <P>
          IIS or another Windows web service is using port 80. Stop the{" "}
          <em>World Wide Web Publishing Service</em> in <C>services.msc</C>, or run the command
          below in an administrator terminal, then start nginx again.
        </P>
        <CodeBlock label="Administrator terminal" code={"net stop w3svc"} />
        <H3>Port … is already in use by …</H3>
        <P>
          Another program holds the port, often Apache (<C>httpd</C>), XAMPP, Laragon, Skype or a
          second database server. The message names it: stop it and click <em>Try again</em>. You can
          also move Zefaro instead. For nginx, open its settings with the gear and pick a free port
          such as 8080; for PHP, change the base port.
        </P>
        <H3>nginx won't start because port 443 is in use</H3>
        <P>
          Secured sites need port 443 as well as 80. Another local web server (XAMPP,
          Laragon, IIS) or a program such as Skype or VMware may hold it. Quit that program
          and click <em>Try again</em>, or set another HTTPS port (such as 8443) in nginx's settings.
        </P>
        <H3>The browser says the connection isn't private</H3>
        <P>
          Trust Zefaro's certificate authority (<em>Trust certificate…</em> on the <em>HTTPS and system</em>
          tab of Settings), then restart the browser. If it still warns, check that the address is the{" "}
          <C>.test</C> name shown on the Sites page.
        </P>
        <H3>PHP installs but won't start</H3>
        <P>
          Install the Microsoft Visual C++ Redistributable (x64) from{" "}
          <C>aka.ms/vs/17/release/vc_redist.x64.exe</C>.
        </P>
        <H3>The site shows 502 Bad Gateway</H3>
        <P>
          The site's PHP version isn't running. Start it on the Services page, or click{" "}
          <em>Start all</em>.
        </P>
        <H3>The site shows Zefaro's default page</H3>
        <P>
          nginx doesn't know that name. Compare the spelling with the Sites page: names are
          lowercase with hyphens.
        </P>
        <H3>Starting over</H3>
        <Steps
          items={[
            <>
              Uninstall Zefaro. The uninstaller also removes its PATH entry, the start-with-Windows
              entry, the DNS rule and the trusted certificate. To do this without uninstalling, stop all services, click{" "}
              <em>Remove rule</em> in the DNS settings, click <em>Remove trust…</em> in Settings, and
              remove <C>…\.config\zefaro\bin</C> in <em>Edit environment variables for your
              account</em>.
            </>,
            <>
              Delete <C>%USERPROFILE%\.config\zefaro</C>. <strong>This deletes your databases
              too.</strong>
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "faq",
    title: "FAQ",
    icon: "circle-question",
    group: "Reference",
    summary: "Short answers to common questions.",
    body: () => (
      <FaqList items={FAQ} />
    ),
  },
];
