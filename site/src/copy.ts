// Every word on the page. The site is English only.

export const REPO = "https://github.com/andikatuluspangestu/zefaro";
export const LINKS = {
  repo: REPO,
  download: `${REPO}/releases/latest`,
  changelog: `${REPO}/blob/main/CHANGELOG.md`,
  issues: `${REPO}/issues`,
  license: `${REPO}/blob/main/LICENSE`,
};

export const copy = {
  nav: {
    features: "Features",
    inside: "Included",
    how: "Install",
    faq: "FAQ",
    download: "Download",
    skip: "Skip to content",
    menu: "Menu",
    copy: "Copy",
    copied: "Copied",
    theme: "Switch between light and dark",
  },
  hero: {
    title: "Yet Another Local Laravel Tools",
    lead: "Zefaro is a free, open-source local PHP development environment for Windows. Link a project folder and open it at name.test, with PHP, HTTPS, databases and a mail catcher already set up.",
    cta: "Download for Windows",
    source: "View the source",
    meta: "Version 1.10.0 · Windows 10 and 11 · 3.6 MB",
    more: "Other ways to install",
    menu: { installer: "Download the installer", npx: "Copy the npx command", scoop: "Copy the Scoop commands", notes: "SHA-256 and release notes" },
    shotAlt: "Zefaro's Home page: five sites, the services that are running, and anything that needs attention.",
  },
  flow: {
    title: "From a folder to https://toko-online.test",
    address: "toko-online.test",
    steps: [
      { name: "Your browser", text: "Asks for toko-online.test." },
      { name: "Zefaro DNS", text: "Answers 127.0.0.1 for every .test name." },
      { name: "nginx", text: "Serves port 443 with a certificate Zefaro issued." },
      { name: "PHP 8.4", text: "Runs the version you chose for this site." },
    ],
    done: "Page served",
    replay: "Replay",
  },
  stack: {
    title: "What you get",
    items: [
      {
        label: "Sites",
        title: "A folder becomes https://toko-online.test",
        text: ["Link a project folder and open it at its own .test address. Zefaro answers every .test name itself, so there is no hosts file to edit.", "HTTPS is one switch. The certificate comes from Zefaro's own local authority, which can only sign for .test names, and your browser trusts it once.", "Laravel apps get a page with Overview, Data, Configuration, Logs, Tinker, Artisan and Workers tabs, so the usual jobs do not need a terminal."],
        alt: "The page of the site toko-online: its address, PHP 8.4, Laravel 12.38.1, and an Overview tab with one thing to check.",
        img: "/screenshots/zefaro-02-site.png",
      },
      {
        label: "New site",
        title: "Start a project without a terminal",
        text: ["New site makes a Laravel app with the starter kit you pick (React, Vue, Livewire or Svelte), a WordPress site, a plain PHP folder, or a .test name for a dev server such as Vite."],
        alt: "The New site page: a choice of Laravel, WordPress, PHP or dev server, then the project's name, folder and PHP version.",
        img: "/screenshots/zefaro-04-new-site.png",
      },
      {
        label: "Services",
        title: "Start and stop what your sites need",
        text: ["nginx, a PHP listener for each version, the .test DNS, MariaDB, PostgreSQL and Redis, each with its port and a Start or Stop button."],
        alt: "The Services page: nginx, PHP 8.4 and 8.3, Node.js and DNS running, with MariaDB, Redis, PostgreSQL and phpMyAdmin below.",
        img: "/screenshots/zefaro-03-services.png",
      },
      {
        label: "Mail",
        title: "Every email lands in Mailpit",
        text: ["Mail your apps send is caught and shown in the app, as HTML, text, headers and source. Nothing leaves your computer."],
        alt: "The Mail page: a list of four messages, with the Reset Password email open beside it.",
        img: "/screenshots/zefaro-05-mail.png",
      },
    ],
  },
  included: {
    title: "What Zefaro runs for you",
    text: "Each program is downloaded from its project's official source the first time you use it, and checked against a hash.",
    groups: [
      {
        name: "Serve",
        blurb: "Answers the browser and runs your code.",
        items: [
          { name: "nginx", tag: "ports 80 and 443", text: "Serves your sites with HTTP/2 and gzip. Ports, workers and timeouts are settings." },
          { name: "PHP", tag: "7.4 to 8.5", text: "Versions side by side, from the official Windows builds. Each site picks its own, and each version keeps its own limits." },
          { name: "DNS", tag: "built in", text: "Answers every *.test name, so there is no hosts file to edit. It needs one Windows rule, set up once." },
        ],
      },
      {
        name: "Store",
        blurb: "Where your data and queues live.",
        items: [
          { name: "MariaDB", tag: "11.8 LTS", text: "Create, drop, export and import databases in the app. Dumps stream to and from disk, so size is not a limit." },
          { name: "PostgreSQL", tag: "18", text: "Starts and stops with the rest of your services." },
          { name: "Redis", tag: "8.10", text: "For cache, queues and sessions." },
        ],
      },
      {
        name: "Build",
        blurb: "The tools around the code.",
        items: [
          { name: "Mailpit", tag: "1.32", text: "Catches every email your apps send. PHP's mail() points at it too." },
          { name: "phpMyAdmin", tag: "5.2", text: "Opens at phpmyadmin.test for MariaDB and MySQL. Runs best on PHP 8.3 or older. Adminer at adminer.test opens MySQL and PostgreSQL too." },
          { name: "Node.js", tag: "Current and LTS", text: "Pick the active version for node, npm, npx and corepack." },
          { name: "Composer", tag: "and the Laravel installer", text: "Kept in Zefaro's own folder, so they do not touch any other install." },
        ],
      },
    ],
  },
  privacy: {
    title: "It stays on your computer.",
    lead: "Zefaro is a tool for your machine. It uses the internet to download the programs it runs, and for nothing else.",
    items: [
      { title: "Free and open source", text: "MIT License. There is no account to create." },
      { title: "No analytics", text: "Zefaro does not report how you use it." },
      { title: "No AI features, no cloud features", text: "By design, not a gap in a roadmap." },
      { title: "Local only", text: "Every service listens on 127.0.0.1, so other computers cannot reach your sites. Opening a site on your phone serves that one site to your Wi-Fi, for a time you pick." },
      { title: "Downloads are checked", text: "Hashes for nginx, MariaDB, MySQL, PostgreSQL, Redis, phpMyAdmin, Adminer, Mailpit, Meilisearch and RustFS are built into Zefaro. For PHP, Node.js and Composer it checks the hash each project publishes." },
    ],
    struck: ["accounts", "analytics", "AI features", "cloud"],
    final: "Just Zefaro, on your computer.",
  },
  get: {
    title: "Install Zefaro",
    brandLine: "Yet Another Local Laravel Tools",
    facts: [
      ["Version", "1.10.0"],
      ["Size", "3.6 MB"],
      ["System", "Windows 10 or 11, 64-bit"],
      ["License", "MIT"],
    ],
    cta: "Download Zefaro 1.10.0",
    verify: "SHA-256 and release notes",
    note: 'The installer is not code-signed yet. Windows SmartScreen may say "Windows protected your PC": choose More info, then Run anyway.',
    steps: [
      { title: "Run the installer", text: "It installs for your Windows account and needs no administrator rights." },
      { title: "Install PHP", text: "On the Services page, pick a version. The first one you install becomes the active one." },
      { title: "Start all, then set up the DNS rule", text: "Zefaro downloads nginx the first time. Windows asks for administrator approval once, for the .test rule." },
      { title: "Link a folder", text: "On the Sites page. Then open name.test in your browser. New site can also create a Laravel app for you." },
    ],
    altTitle: "Or from a terminal",
    alt: [
      { label: "npm", cmd: "npx zefaro" },
      { label: "Scoop", cmd: "scoop bucket add zefaro https://github.com/andikatuluspangestu/scoop-zefaro\nscoop install zefaro/zefaro" },
    ],
    reqsTitle: "Good to know",
    reqs: [
      "Ports 80 and 443 must be free, or choose other ports in nginx's settings. Quit XAMPP, Laragon or IIS first.",
      "Zefaro needs the Microsoft Edge WebView2 Runtime. The installer downloads it if it is missing.",
      "You need internet while Zefaro downloads programs. It works offline afterwards.",
    ],
  },
  faq: {
    title: "Questions",
    text: "Something missing? Open an issue on GitHub.",
    items: [
      { q: "Is Zefaro free?", a: "Yes. It is open source under the MIT License, and there is no account to create." },
      { q: "Which systems does it run on?", a: "Windows 10 and 11, 64-bit. Windows only for now." },
      { q: "Is it only for Laravel?", a: "No. Zefaro serves any PHP folder and shows what each one holds: Laravel, Symfony, WordPress, Drupal, Craft CMS, Magento and others. Laravel apps also get the site tools and the New site wizard." },
      { q: "Why does Windows SmartScreen warn me?", a: "The installer is not code-signed yet. Choose More info, then Run anyway. To check the file first, compare its SHA-256 with the one on the release page." },
      { q: "Does it need administrator rights?", a: "Not to install. Windows asks for them once, when you set up the DNS rule for .test." },
      { q: "Where does Zefaro keep its data?", a: "In %USERPROFILE%\\.config\\zefaro: settings, the programs it downloaded, and your databases." },
      { q: "Ports 80 or 443 are busy. What now?", a: "Another program has them: XAMPP, Laragon, IIS, or something like Skype or VMware. Quit it, or choose other ports in nginx's settings." },
      { q: "Is it affiliated with Laravel?", a: "No. Zefaro is an independent project." },
    ],
  },
  footer: {
    line: "Yet Another Local Laravel Tools",
    legal: "Zefaro is an independent project, not affiliated with Laravel. Released under the MIT License.",
    links: { github: "GitHub", releases: "Releases", changelog: "Changelog", issues: "Issues", license: "License" },
  },
};

export type Copy = typeof copy;
