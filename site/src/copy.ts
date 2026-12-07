// Every word on the page, in English and Bahasa Indonesia. The Indonesian object must
// match the English one, so a missing key fails the build.

export const REPO = "https://github.com/andikatuluspangestu/zefaro";
export const LINKS = {
  repo: REPO,
  download: `${REPO}/releases/latest`,
  changelog: `${REPO}/blob/main/CHANGELOG.md`,
  issues: `${REPO}/issues`,
  license: `${REPO}/blob/main/LICENSE`,
};

const en = {
  nav: {
    features: "Features",
    inside: "What's inside",
    how: "Install",
    faq: "FAQ",
    download: "Download",
    downloadShort: "Get",
    skip: "Skip to content",
    menu: "Menu",
    copy: "Copy",
    copied: "Copied",
    theme: "Switch between light and dark",
    lang: "Bahasa Indonesia",
    langShort: "ID",
  },
  hero: {
    title: "Yet Another Local Laravel Tools",
    lead: "Zefaro is a free, open-source local PHP development environment for Windows. Link a project folder and open it at name.test, with PHP, HTTPS, databases and a mail catcher already set up.",
    cta: "Download for Windows",
    source: "View the source",
    meta: "Version 1.9.2 · Windows 10 and 11 · 3.6 MB",
    shotAlt: "Zefaro's Home page: five sites, the services that are running, and anything that needs attention.",
  },
  features: {
    title: "What you get",
    sites: {
      title: "A folder becomes https://toko-online.test",
      text: "Link a project folder and open it at its own .test address. Zefaro answers every .test name itself, so there is no hosts file to edit.",
      https: "HTTPS is one switch. The certificate comes from Zefaro's own local authority, which can only sign for .test names, and your browser trusts it once.",
      tools: "Laravel apps get a page with Overview, Data, Configuration, Logs, Tinker, Artisan and Workers tabs, so the usual jobs do not need a terminal.",
      alt: "The page of the site toko-online: its address, PHP 8.4, Laravel 12.38.1, and an Overview tab with one thing to check.",
    },
    newSite: {
      title: "Start a project without a terminal",
      text: "New site makes a Laravel app with the starter kit you pick (React, Vue, Livewire or Svelte), a WordPress site, a plain PHP folder, or a .test name for a dev server such as Vite.",
      alt: "The New site page: a choice of Laravel, WordPress, PHP or dev server, then the project's name, folder and PHP version.",
    },
    services: {
      title: "Start and stop what your sites need",
      text: "nginx, a PHP listener for each version, the .test DNS, MariaDB, PostgreSQL and Redis, each with its port and a Start or Stop button.",
      alt: "The Services page: nginx, PHP 8.4 and 8.3, Node.js and DNS running, with MariaDB, Redis, PostgreSQL and phpMyAdmin below.",
    },
    mail: {
      title: "Every email lands in Mailpit",
      text: "Mail your apps send is caught and shown in the app, as HTML, text, headers and source. Nothing leaves your computer.",
      alt: "The Mail page: a list of four messages, with the Reset Password email open beside it.",
    },
  },
  inside: {
    title: "What Zefaro runs for you",
    text: "Each program is downloaded from its project's official source the first time you use it, and checked against a hash.",
    rows: [
      { name: "nginx", tag: "ports 80 and 443", text: "Serves your sites with HTTP/2 and gzip. Ports, workers and timeouts are settings." },
      { name: "PHP", tag: "7.4 to 8.5", text: "Versions side by side, from the official Windows builds. Each site picks its own, and each version keeps its own limits." },
      { name: "DNS", tag: "built in", text: "Answers every *.test name, so there is no hosts file to edit. It needs one Windows rule, set up once." },
      { name: "MariaDB", tag: "11.8 LTS", text: "Create, drop, export and import databases in the app. Dumps stream to and from disk, so size is not a limit." },
      { name: "PostgreSQL", tag: "18", text: "Starts and stops with the rest of your services." },
      { name: "Redis", tag: "8.10", text: "For cache, queues and sessions." },
      { name: "Mailpit", tag: "1.32", text: "Catches every email your apps send. PHP's mail() points at it too." },
      { name: "phpMyAdmin", tag: "5.2", text: "Opens at phpmyadmin.test for MariaDB and MySQL. Runs best on PHP 8.3 or older. Adminer at adminer.test opens MySQL and PostgreSQL too." },
      { name: "Node.js", tag: "Current and LTS", text: "Pick the active version for node, npm, npx and corepack." },
      { name: "Composer", tag: "and the Laravel installer", text: "Kept in Zefaro's own folder, so they do not touch any other install." },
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
  },
  get: {
    title: "Install Zefaro",
    brandLine: "Yet Another Local Laravel Tools",
    facts: [
      ["Version", "1.9.2"],
      ["Size", "3.6 MB"],
      ["System", "Windows 10 or 11, 64-bit"],
      ["License", "MIT"],
    ],
    cta: "Download Zefaro 1.9.2",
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
    guides: "Guides in Bahasa Indonesia",
  },
};

export type Copy = typeof en;

const id: Copy = {
  nav: {
    features: "Fitur",
    inside: "Isinya",
    how: "Instal",
    faq: "Tanya jawab",
    download: "Unduh",
    downloadShort: "Unduh",
    skip: "Lompat ke konten",
    menu: "Menu",
    copy: "Salin",
    copied: "Tersalin",
    theme: "Ganti antara terang dan gelap",
    lang: "English",
    langShort: "EN",
  },
  hero: {
    title: "Yet Another Local Laravel Tools",
    lead: "Zefaro adalah alternatif XAMPP dan Laragon yang gratis dan open source untuk Windows, cocok untuk mahasiswa IT yang belajar PHP dan Laravel. Tautkan folder proyek lalu buka di nama.test, dengan PHP, HTTPS, database, dan penangkap email yang sudah siap.",
    cta: "Unduh untuk Windows",
    source: "Lihat kode sumber",
    meta: "Versi 1.9.2 · Windows 10 dan 11 · 3,6 MB",
    shotAlt: "Halaman Beranda Zefaro: lima situs, layanan yang berjalan, dan hal yang perlu diperhatikan.",
  },
  features: {
    title: "Yang Anda dapatkan",
    sites: {
      title: "Satu folder menjadi https://toko-online.test",
      text: "Tautkan folder proyek dan buka di alamat .test-nya sendiri. Zefaro menjawab setiap nama .test sendiri, jadi tidak ada file hosts yang perlu diubah.",
      https: "HTTPS cukup satu switch. Sertifikatnya berasal dari otoritas lokal milik Zefaro, yang hanya bisa menandatangani nama .test, dan browser Anda mempercayainya sekali.",
      tools: "Aplikasi Laravel mendapat halaman dengan tab Overview, Data, Configuration, Logs, Tinker, Artisan, dan Workers, jadi pekerjaan umum tidak butuh terminal.",
      alt: "Halaman situs toko-online: alamatnya, PHP 8.4, Laravel 12.38.1, dan tab Overview dengan satu hal yang perlu diperiksa.",
    },
    newSite: {
      title: "Mulai proyek tanpa terminal",
      text: "Situs baru membuat aplikasi Laravel dengan starter kit pilihan Anda (React, Vue, Livewire, atau Svelte), situs WordPress, folder PHP biasa, atau nama .test untuk dev server seperti Vite.",
      alt: "Halaman Situs baru: pilihan Laravel, WordPress, PHP, atau dev server, lalu nama, folder, dan versi PHP proyek.",
    },
    services: {
      title: "Mulai dan hentikan yang dibutuhkan situs Anda",
      text: "nginx, satu listener PHP untuk tiap versi, DNS .test, MariaDB, PostgreSQL, dan Redis, masing-masing dengan port dan tombol Mulai atau Hentikan.",
      alt: "Halaman Layanan: nginx, PHP 8.4 dan 8.3, Node.js, dan DNS berjalan, dengan MariaDB, Redis, PostgreSQL, dan phpMyAdmin di bawahnya.",
    },
    mail: {
      title: "Setiap email masuk ke Mailpit",
      text: "Email yang dikirim aplikasi Anda ditangkap dan ditampilkan di aplikasi, sebagai HTML, teks, header, dan sumber. Tidak ada yang keluar dari komputer Anda.",
      alt: "Halaman Email: daftar empat pesan, dengan email Reset Password terbuka di sebelahnya.",
    },
  },
  inside: {
    title: "Yang dijalankan Zefaro untuk Anda",
    text: "Setiap program diunduh dari sumber resmi proyeknya saat pertama kali dipakai, lalu dicek dengan hash.",
    rows: [
      { name: "nginx", tag: "port 80 dan 443", text: "Menyajikan situs Anda dengan HTTP/2 dan gzip. Port, worker, dan batas waktu bisa diatur." },
      { name: "PHP", tag: "7.4 sampai 8.5", text: "Beberapa versi berdampingan, dari build Windows resmi. Tiap situs memilih versinya sendiri, dan tiap versi punya batasnya sendiri." },
      { name: "DNS", tag: "bawaan", text: "Menjawab setiap nama *.test, jadi tidak ada file hosts yang perlu diedit. Hanya butuh satu aturan Windows, dipasang sekali." },
      { name: "MariaDB", tag: "11.8 LTS", text: "Buat, hapus, ekspor, dan impor database di aplikasi. Dump dialirkan dari dan ke disk, jadi ukuran bukan batas." },
      { name: "PostgreSQL", tag: "18", text: "Mulai dan berhenti bersama layanan lainnya." },
      { name: "Redis", tag: "8.10", text: "Untuk cache, antrean, dan sesi." },
      { name: "Mailpit", tag: "1.32", text: "Menangkap setiap email yang dikirim aplikasi Anda. mail() PHP juga diarahkan ke sana." },
      { name: "phpMyAdmin", tag: "5.2", text: "Terbuka di phpmyadmin.test untuk MariaDB dan MySQL. Paling stabil di PHP 8.3 atau lebih lama. Adminer di adminer.test juga membuka MySQL dan PostgreSQL." },
      { name: "Node.js", tag: "Current dan LTS", text: "Pilih versi aktif untuk node, npm, npx, dan corepack." },
      { name: "Composer", tag: "dan installer Laravel", text: "Disimpan di folder Zefaro sendiri, jadi tidak menyentuh instalasi lain." },
    ],
  },
  privacy: {
    title: "Tetap di komputer Anda.",
    lead: "Zefaro adalah alat untuk mesin Anda. Ia memakai internet untuk mengunduh program yang dijalankannya, dan tidak untuk yang lain.",
    items: [
      { title: "Gratis dan open source", text: "Lisensi MIT. Tidak ada akun yang perlu dibuat." },
      { title: "Tanpa analitik", text: "Zefaro tidak melaporkan cara Anda memakainya." },
      { title: "Tanpa fitur AI, tanpa fitur cloud", text: "Sengaja, bukan kekurangan di peta jalan." },
      { title: "Hanya lokal", text: "Setiap layanan mendengarkan di 127.0.0.1, jadi komputer lain tidak bisa menjangkau situs Anda. Membuka situs di ponsel menyajikan situs itu saja ke Wi-Fi Anda, selama waktu yang Anda pilih." },
      { title: "Unduhan diperiksa", text: "Hash nginx, MariaDB, MySQL, PostgreSQL, Redis, phpMyAdmin, Adminer, Mailpit, Meilisearch, dan RustFS tertanam di Zefaro. Untuk PHP, Node.js, dan Composer, Zefaro memeriksa hash yang dipublikasikan tiap proyek." },
    ],
  },
  get: {
    title: "Instal Zefaro",
    brandLine: "Yet Another Local Laravel Tools",
    facts: [
      ["Versi", "1.9.2"],
      ["Ukuran", "3,6 MB"],
      ["Sistem", "Windows 10 atau 11, 64-bit"],
      ["Lisensi", "MIT"],
    ],
    cta: "Unduh Zefaro 1.9.2",
    verify: "SHA-256 dan catatan rilis",
    note: 'Installer belum ditandatangani kode. Windows SmartScreen mungkin menampilkan "Windows protected your PC": pilih More info, lalu Run anyway.',
    steps: [
      { title: "Jalankan installer", text: "Terpasang untuk akun Windows Anda dan tidak butuh hak administrator." },
      { title: "Instal PHP", text: "Di halaman Layanan, pilih versi. Versi pertama yang Anda instal menjadi versi aktif." },
      { title: "Mulai semua, lalu pasang aturan DNS", text: "Zefaro mengunduh nginx saat pertama kali. Windows meminta persetujuan administrator sekali, untuk aturan .test." },
      { title: "Tautkan folder", text: "Di halaman Situs. Lalu buka nama.test di browser. Situs baru juga bisa membuatkan aplikasi Laravel." },
    ],
    altTitle: "Atau dari terminal",
    alt: [
      { label: "npm", cmd: "npx zefaro" },
      { label: "Scoop", cmd: "scoop bucket add zefaro https://github.com/andikatuluspangestu/scoop-zefaro\nscoop install zefaro/zefaro" },
    ],
    reqsTitle: "Perlu diketahui",
    reqs: [
      "Port 80 dan 443 harus kosong, atau pilih port lain di pengaturan nginx. Tutup XAMPP, Laragon, atau IIS dulu.",
      "Zefaro membutuhkan Microsoft Edge WebView2 Runtime. Installer mengunduhnya jika belum ada.",
      "Anda butuh internet saat Zefaro mengunduh program. Setelah itu bisa dipakai offline.",
    ],
  },
  faq: {
    title: "Pertanyaan",
    text: "Ada yang belum terjawab? Buka issue di GitHub.",
    items: [
      { q: "Apakah Zefaro gratis?", a: "Ya. Zefaro open source dengan Lisensi MIT, dan tidak ada akun yang perlu dibuat." },
      { q: "Berjalan di sistem apa?", a: "Windows 10 dan 11, 64-bit. Untuk sementara hanya Windows." },
      { q: "Apakah hanya untuk Laravel?", a: "Tidak. Zefaro menyajikan folder PHP apa pun dan menunjukkan isi tiap folder: Laravel, Symfony, WordPress, Drupal, Craft CMS, Magento, dan lainnya. Aplikasi Laravel juga mendapat alat situs dan wizard Situs baru." },
      { q: "Kenapa Windows SmartScreen memberi peringatan?", a: "Installer belum ditandatangani kode. Pilih More info, lalu Run anyway. Untuk memeriksa filenya dulu, cocokkan SHA-256-nya dengan yang ada di halaman rilis." },
      { q: "Apakah butuh hak administrator?", a: "Tidak untuk instalasi. Windows memintanya sekali, saat Anda memasang aturan DNS untuk .test." },
      { q: "Di mana Zefaro menyimpan datanya?", a: "Di %USERPROFILE%\\.config\\zefaro: pengaturan, program yang diunduh, dan database Anda." },
      { q: "Port 80 atau 443 dipakai. Bagaimana?", a: "Ada program lain yang memakainya: XAMPP, Laragon, IIS, atau semacam Skype dan VMware. Tutup programnya, atau pilih port lain di pengaturan nginx." },
      { q: "Apakah berafiliasi dengan Laravel?", a: "Tidak. Zefaro adalah proyek independen." },
    ],
  },
  footer: {
    line: "Yet Another Local Laravel Tools",
    legal: "Zefaro adalah proyek independen, tidak berafiliasi dengan Laravel. Dirilis dengan Lisensi MIT.",
    links: { github: "GitHub", releases: "Rilis", changelog: "Catatan perubahan", issues: "Issue", license: "Lisensi" },
    guides: "Panduan",
  },
};

export const copy: Record<"en" | "id", Copy> = { en, id };
