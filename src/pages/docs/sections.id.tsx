// Isi dokumentasi dalam Bahasa Indonesia. Bagian, id, ikon, urutan, dan fakta
// (versi, path, port, batas) sama persis dengan sections.tsx; ubah keduanya bersamaan.
// Nama tombol dan halaman mengikuti teks antarmuka Indonesia.

import type { ReactNode } from "react";
import { C, CodeBlock, H3, List, Note, P, Rows, Steps } from "./blocks";
import { FaqList, GoTo, LARAVEL_ENV, type DocSection } from "./sections";

const FAQ: [string, ReactNode][] = [
  [
    "Apakah Zefaro benar-benar gratis?",
    <>Ya, semua fiturnya: beberapa versi PHP berdampingan, HTTPS, MariaDB, MySQL, PostgreSQL, Redis, phpMyAdmin,
    Adminer, Mailpit, Node.js, penampil log, dan DNS lokal. Tidak ada versi berbayar.</>,
  ],
  [
    "Apakah Zefaro punya fitur AI atau cloud?",
    <>Tidak, dan itu disengaja. Zefaro adalah lingkungan pengembangan lokal, tidak lebih.</>,
  ],
  [
    "Apakah Zefaro mengirim data ke mana pun?",
    <>Zefaro tidak memakai akun dan tidak mengirim analitik. Zefaro hanya terhubung ke internet untuk
    menanyakan rilis Zefaro terbaru ke GitHub saat dimulai (bisa dimatikan di Pengaturan), memeriksa
    versi software yang dipasangnya, dan mengunduh software itu dari sumber resmi setiap proyek:
    alat di halaman Tentang, serta WordPress atau Xdebug saat Anda memintanya.</>,
  ],
  [
    "Apakah Zefaro akan mengganggu PHP atau Composer yang sudah saya punya?",
    <>Tidak. Semuanya ada di <C>%USERPROFILE%\.config\zefaro</C>, dan Composer memakai{" "}
    <C>COMPOSER_HOME</C> milik Zefaro sendiri. Satu-satunya pengaturan bersama adalah PATH Anda, dan
    Zefaro hanya mengubahnya saat Anda mengklik <em>Tambahkan ke PATH</em>. Setelah itu folder Zefaro
    ada di urutan pertama, jadi <C>php</C> menjalankan PHP aktif milik Zefaro.</>,
  ],
  [
    "phpMyAdmin berjalan di versi PHP yang mana?",
    <>phpMyAdmin 5.2.3 secara resmi mendukung PHP 7.2 sampai 8.3. Zefaro menjalankannya dengan versi
    terbaru yang terpasang dalam rentang itu, jadi Anda tetap bisa memakai PHP 8.4 atau 8.5 untuk
    situs Anda sendiri. Kalau yang terpasang hanya PHP 8.4 atau 8.5, Zefaro menjalankan phpMyAdmin
    di versi itu sebagai percobaan (8.4 lebih dulu) dan menandainya "eksperimental" di halaman
    Layanan. Sebagian besar halaman berjalan, tetapi kalau ada yang rusak, instal PHP 8.3 di
    sampingnya dan Zefaro akan beralih ke sana.</>,
  ],
  [
    "Mengapa pemasangan DNS meminta hak admin?",
    <>Mengarahkan pencarian <C>.test</C> ke Zefaro adalah pengaturan sistem Windows. Anda cukup
    menyetujuinya sekali; setelah itu server DNS Zefaro berjalan sebagai program biasa.</>,
  ],
  [
    "Apakah memercayai sertifikat Zefaro berisiko?",
    <>Risikonya kecil. Otoritas sertifikat Zefaro hanya bisa menandatangani nama <C>.test</C>, dan
    browser menegakkan batasan itu, jadi tidak ada yang bisa memakainya untuk menyamar sebagai situs
    web sungguhan. Kuncinya dienkripsi untuk akun Windows Anda, dan Anda bisa menghapusnya di
    Pengaturan, tab <em>HTTPS dan sistem</em>.</>,
  ],
  [
    "Di mana database saya disimpan?",
    <>Di <C>%USERPROFILE%\.config\zefaro\data\mariadb</C>. Untuk menyimpan salinannya, hentikan
    MariaDB lalu cadangkan folder itu, atau ekspor setiap database dari halaman Database.</>,
  ],
  [
    "Bisakah komputer lain di jaringan saya membuka situs saya?",
    <>Tidak. nginx, PHP, MariaDB, MySQL, PostgreSQL, Redis, Mailpit, dan server DNS hanya mendengarkan di{" "}
    <C>127.0.0.1</C>.</>,
  ],
];

export const SECTIONS_ID: DocSection[] = [
  {
    id: "getting-started",
    title: "Memulai",
    icon: "rocket",
    group: "Mulai di sini",
    summary: "Dari instalasi baru sampai situs berjalan di nama.test.",
    body: (go) => (
      <>
        <P>
          Zefaro menyajikan proyek PHP dari folder di komputer Anda di alamat seperti{" "}
          <C>http://my-app.test</C>. Lima langkah membawa Anda dari instalasi baru ke situs yang
          berjalan.
        </P>
        <Steps
          items={[
            <>
              <strong>Instal PHP.</strong> Di halaman Layanan, klik <em>Instal PHP</em>, pilih
              versi, lalu klik <em>Instal</em>. Versi pertama yang Anda instal menjadi versi aktif.
              <GoTo page="services" label="Buka Layanan" go={go} />
            </>,
            <>
              <strong>Mulai layanan inti</strong> dengan <em>Mulai semua</em>: nginx (server web),
              PHP, dan DNS. Zefaro mengunduh nginx saat pertama kali (sekitar 3 MB).
            </>,
            <>
              <strong>Pasang DNS sekali saja.</strong> Klik <em>Mulai</em> di kartu DNS. Pada kali
              pertama, Zefaro justru membuka pengaturan DNS: klik <em>Pasang aturan</em> dan setujui
              permintaan Windows. Sejak itu, setiap nama <C>*.test</C> mengarah ke Zefaro.
            </>,
            <>
              <strong>Tautkan folder proyek</strong> di halaman Situs.
              <GoTo page="sites" label="Buka Situs" go={go} />
            </>,
            <>
              <strong>Buka situsnya</strong> di <C>http://&lt;nama-folder&gt;.test</C>.
            </>,
          ]}
        />
        <P>
          Halaman Beranda ikut menghitung. Selama situs pertama Anda belum berjalan, halaman itu
          menampilkan langkah-langkah ini dan mencentang yang sudah selesai. Setelah itu, Beranda
          menampilkan apa yang berjalan, situs Anda, dan hal yang perlu perhatian, misalnya
          layanan yang gagal dimulai.
          <GoTo page="home" label="Buka Beranda" go={go} />
        </P>
        <H3>Terang dan gelap</H3>
        <P>
          Zefaro mengikuti tema Windows secara bawaan dan berganti saat Windows berganti. Untuk
          memilih sendiri, buka <em>Pengaturan</em>; <em>Tema</em> ada di tab <em>Umum</em>.
        </P>
        <H3>Kebutuhan sistem</H3>
        <List
          items={[
            "Windows 10 atau 11, 64-bit.",
            "Microsoft Edge WebView2 Runtime (sudah ada di Windows 11 dan Microsoft Edge).",
            <>
              Microsoft Visual C++ Redistributable (x64), yang dibutuhkan PHP. Jika belum ada, Zefaro
              memberi tahu Anda setelah PHP terinstal dan memberi tautan ke unduhannya.
            </>,
            "Koneksi internet saat Zefaro mengunduh software. Setelah itu semuanya berjalan offline.",
          ]}
        />
      </>
    ),
  },
  {
    id: "install",
    title: "Instal dan copot",
    icon: "download",
    group: "Mulai di sini",
    summary: "Apa yang diubah installer dan uninstaller di Windows.",
    body: () => (
      <>
        <H3>Menginstal</H3>
        <P>
          Jalankan <C>Zefaro_&lt;versi&gt;_x64-setup.exe</C>. Zefaro terinstal untuk akun Windows Anda
          saja, jadi tidak perlu hak admin. Installer menaruhnya di <C>%LOCALAPPDATA%\Zefaro</C> dan
          menambahkan pintasan di menu Start, ditambah pintasan desktop jika kotaknya tetap Anda
          centang di halaman terakhir. Jika Microsoft Edge WebView2 Runtime belum ada, installer
          mengunduhnya.
        </P>
        <Note title="Windows melindungi PC Anda" warn>
          Installer ini belum memiliki tanda tangan kode, jadi SmartScreen mungkin memperingatkan
          tentang aplikasi yang tidak dikenal. Klik <em>Info selengkapnya</em>, lalu{" "}
          <em>Tetap jalankan</em>.
        </Note>
        <H3>Memperbarui</H3>
        <P>
          Jalankan installer yang lebih baru di atas yang lama. Situs, pengaturan, database, entri
          PATH, dan aturan DNS Anda tetap seperti semula.
        </P>
        <H3>Mencopot</H3>
        <P>
          Buka <em>Pengaturan, Aplikasi, Aplikasi terinstal</em> di Windows, cari Zefaro, lalu pilih{" "}
          <em>Hapus instalan</em>. Selain aplikasinya sendiri, uninstaller menghapus apa yang
          ditambahkan Zefaro ke Windows:
        </P>
        <List
          items={[
            <>Folder <C>bin</C> milik Zefaro dari PATH Anda.</>,
            <>Entri yang memulai Zefaro saat Anda masuk ke Windows, jika Anda mengaktifkannya.</>,
            <>
              Aturan DNS untuk <C>.test</C>. Windows meminta hak admin; jika Anda menolak, aturan
              itu tetap ada dan bisa Anda hapus nanti.
            </>,
            <>Otoritas sertifikat HTTPS milik Zefaro, jika Anda memercayainya. Windows meminta konfirmasi Anda.</>,
          ]}
        />
        <P>
          Uninstaller tetap menyimpan situs, pengaturan, dan database Anda di{" "}
          <C>%USERPROFILE%\.config\zefaro</C>, jadi instalasi ulang melanjutkan dari kondisi
          terakhir. Hapus folder itu untuk menghapus semuanya, termasuk database Anda. Kotak{" "}
          <em>Hapus data aplikasi</em> di uninstaller hanya membersihkan data browser milik jendela
          aplikasi.
        </P>
      </>
    ),
  },
  {
    id: "sites",
    title: "Situs",
    icon: "globe",
    group: "Situs dan runtime",
    summary: "Folder yang ditautkan, alamatnya, dan HTTPS.",
    body: (go) => (
      <>
        <P>
          Situs adalah folder yang disajikan Zefaro di <C>&lt;nama&gt;.test</C>. Klik{" "}
          <em>Tautkan folder</em> lalu pilih proyek Anda. Zefaro mengenali isi folder (Laravel, Symfony,
          WordPress, Drupal, Craft, Magento, dan lainnya) dan menampilkan ikonnya di samping nama.
          Jika <C>APP_URL</C> proyek masih mengarah ke <C>localhost</C> atau alamat <C>.test</C>{" "}
          lama, menautkannya atau menyalakan dan mematikan HTTPS memperbaruinya; domain sungguhan
          dibiarkan.
          <GoTo page="sites" label="Buka Situs" go={go} />
        </P>
        <Rows
          rows={[
            [
              "Nama",
              <>
                Nama folder dalam huruf kecil, dengan semua karakter selain huruf dan angka diganti
                tanda hubung: <C>My App_v2</C> menjadi <C>my-app-v2.test</C>. Subdomain seperti{" "}
                <C>api.my-app.test</C> mengarah ke situs yang sama.
              </>,
            ],
            [
              "Document root",
              <>
                Subfolder <C>public</C> jika ada (Laravel, Symfony, dan sebagian besar framework),
                selain itu folder itu sendiri.
              </>,
            ],
            [
              "Routing",
              <>
                Permintaan untuk file yang tidak ada diteruskan ke <C>index.php</C>, jadi route
                framework dan URL yang rapi tetap berfungsi.
              </>,
            ],
            [
              "Versi PHP",
              <>
                Versi yang aktif saat Anda menautkan situs, atau versi yang disebut{" "}
                <C>zefaro.json</C>-nya. Ganti kapan saja di kolom PHP halaman Situs atau di bawah nama
                situs pada halamannya sendiri; setiap situs menyimpan versinya sendiri, dan beberapa
                versi berjalan berdampingan. Saat nginx berjalan, Zefaro menyalakan versi baru lebih
                dulu, jadi situs tidak pernah menjawab 502; jika versi itu gagal dimulai, situs tetap
                seperti semula. Versi yang sudah tidak terpasang ditandai segitiga peringatan, dan situs
                memakai versi aktif sampai Anda memilih versi lain.
              </>,
            ],
            ["Lepas tautan", "Zefaro berhenti menyajikan situs itu. File Anda tidak pernah disentuh."],
          ]}
        />
        <H3>Situs baru</H3>
        <P>
          <em>Situs baru</em> membuat aplikasi Laravel dengan installer Laravel dan langsung
          menyajikannya. Pilih nama (huruf kecil, angka, dan tanda hubung; menjadi nama folder dan{" "}
          <C>&lt;nama&gt;.test</C>), folder tempat membuatnya, dan versi PHP.
        </P>
        <Rows
          rows={[
            [
              "Starter kit",
              <>
                Laravel polos, atau kit resmi React, Vue, Livewire, dan Svelte, dengan atau tanpa
                halaman login dan tim. <em>Komunitas</em> menerima paket Composer kit apa pun.
              </>,
            ],
            [
              "Database",
              <>
                SQLite (satu file di proyek) atau MariaDB milik Zefaro, tempat Zefaro membuat database
                bernama sesuai situs (<C>my-app</C> menjadi <C>my_app</C>) lalu memigrasikannya.
              </>,
            ],
            [
              "Opsi",
              <>
                Pest atau PHPUnit, build front end dengan Node.js milik Zefaro, repositori Git,
                HTTPS, dan mengirim email ke Mailpit.
              </>,
            ],
          ]}
        />
        <P>
          Setelah itu Zefaro menautkan folder dengan versi PHP pilihan dan mengisi <C>APP_URL</C>,
          serta nilai email dan database di <C>.env</C>. Installer butuh Composer dan installer
          Laravel; wizard menawarkan memasang keduanya. Laravel Boost, yang memasang alat koding
          AI, tidak pernah dipasang.
        </P>
        <H3>HTTPS</H3>
        <P>
          Klik <em>Amankan</em> pada sebuah situs untuk menyajikannya di{" "}
          <C>https://&lt;nama&gt;.test</C>. Zefaro menandatangani sertifikat untuk situs itu beserta
          subdomainnya, lalu <C>http://</C> biasa dialihkan ke HTTPS. Klik <em>Aman</em> untuk
          mematikannya lagi.
        </P>
        <P>
          Sertifikat itu berasal dari otoritas sertifikat (CA) milik Zefaro sendiri, yang dibuat Zefaro
          saat Anda pertama kali mengamankan situs. Browser menerimanya setelah Anda memercayai CA
          tersebut, cukup sekali:
        </P>
        <Steps
          items={[
            <>
              Klik <em>Percayai sertifikat…</em> di halaman Situs atau di Pengaturan, tab <em>HTTPS dan sistem</em>.
            </>,
            <>
              Windows menampilkan peringatan keamanan tentang pemasangan sertifikat. Pastikan
              namanya <em>Zefaro Local CA (.test)</em> dan thumbprint-nya sama dengan yang ada di
              Pengaturan, lalu pilih <em>Ya</em>.
            </>,
            <>Mulai ulang browser jika sedang terbuka.</>,
          ]}
        />
        <Note title="Mengapa CA ini aman dipercaya">
          CA milik Zefaro hanya bisa menandatangani nama <C>.test</C>. Browser menolak apa pun yang
          ditandatanganinya untuk situs web sungguhan atau alamat IP, bahkan jika kuncinya dicuri.
          Kunci itu dienkripsi untuk akun Windows Anda dan tidak pernah keluar dari komputer ini.
          Windows memercayai CA ini untuk akun Anda saja, dan Anda bisa menghapusnya kapan saja di
          Pengaturan. Mencopot Zefaro juga menghapusnya.
        </Note>
        <List
          items={[
            <>
              <strong>Firefox</strong> secara default memakai sertifikat yang dipercaya Windows.
              Jika masih muncul peringatan, setel <C>security.enterprise_roots.enabled</C> ke{" "}
              <C>true</C> di <C>about:config</C>.
            </>,
            <>
              <strong>curl</strong> bawaan Windows, juga PowerShell, memeriksa apakah sertifikat
              sudah dicabut. Setiap sertifikat situs menyebut daftar pencabutan milik Zefaro
              (ditandatangani, dan kosong) yang disajikan nginx di <C>127.0.0.1</C>, jadi keduanya
              berjalan tanpa <C>--ssl-no-revoke</C>. Sertifikat dari versi lama diterbitkan ulang saat
              nginx dimulai berikutnya.
            </>,
            <>
              <strong>PHP yang memanggil situs aman lain</strong> (misalnya dengan Guzzle atau HTTP
              client Laravel) berjalan: daftar sertifikat yang diberikan Zefaro ke PHP memuat CA Zefaro.
              Daftar itu terbitan Mozilla, yang diunduh ulang Zefaro setiap 30 hari; halaman PHP
              menampilkan kapan, dan bisa memperbaruinya sekarang.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "site-tools",
    title: "Alat situs",
    icon: "screwdriver-wrench",
    group: "Situs dan runtime",
    summary: "Lihat isi aplikasi Laravel: data, config, Tinker, Artisan, dan worker.",
    body: (go) => (
      <>
        <P>
          Klik nama situs di halaman Situs, atau ikon kunci di sebelahnya, untuk membuka
          halamannya. Di bawah namanya, <em>Buka di</em> mendaftar editor, terminal, dan alat
          database yang ditemukan Zefaro di komputer ini (VS Code, PhpStorm, Cursor, Zed, Sublime
          Text, Windows Terminal, Git Bash, HeidiSQL, phpMyAdmin, Adminer, dan lainnya) lalu membuka folder
          atau database situs di sana. Terminal mulai di folder situs dengan versi PHP situs di
          urutan pertama path; <em>Terminal Zefaro</em>, selalu paling atas di daftar, membuka tab di
          halaman Terminal alih-alih jendela lain. Alat ini butuh proyek Laravel (folder dengan file <C>artisan</C>) yang
          dependensinya sudah terpasang. Jika <C>vendor</C> tidak ada, halaman menawarkan
          menjalankan <C>composer install</C>. Semuanya berjalan dengan versi PHP situs, atau
          versi aktif jika versi situs belum terpasang.
          <GoTo page="sites" label="Buka Situs" go={go} />
        </P>
        <Rows
          rows={[
            [
              "Ringkasan",
              <>
                Versi Laravel dan PHP, environment, driver yang dipakai, dan kondisi aplikasi.
                Halaman memperingatkan masalah umum dan memperbaiki tiap masalah dengan satu
                tombol: app key kosong, database tidak terjangkau (dengan tombol memulai MariaDB),
                migrasi yang belum jalan, email yang tidak sampai ke Mailpit, tautan storage yang
                belum ada, mode debug di production, config yang di-cache, dan antrean tanpa
                worker.
              </>,
            ],
            [
              "Data",
              <>
                Tabel database aplikasi. Telusuri, cari, urutkan, dan filter. Tab ini hanya baca
                sampai Anda menyalakan <em>Izinkan mengubah data</em>, yang memungkinkan klik dua
                kali sel untuk mengubahnya dan menghapus baris. Zefaro memperingatkan jika aplikasi
                berjalan di production atau databasenya tidak ada di komputer ini. Kolom yang
                disembunyikan model, dan apa pun yang namanya mirip password atau token, tampil
                sebagai titik sampai Anda mengklik ikon mata. <em>Setara dengan kode</em> menyalin
                query di layar sebagai kode Eloquent, dan <em>Buka di Tinker</em> memasukkannya ke
                Tinker. <em>Snapshot</em> menyimpan database aplikasi (MariaDB, MySQL, PostgreSQL, atau
                SQLite) dengan sekali klik, dengan catatan bila perlu, lalu mengembalikannya nanti: berguna
                sebelum migrasi yang berisiko.
              </>,
            ],
            [
              "Konfigurasi",
              <>
                File <C>.env</C> sebagai editor, nilai yang dilihat aplikasi setelah file
                config-nya digabung (klik satu untuk menyalin pemanggilan <C>config()</C>-nya),
                dan semua route. Menyimpan nilai menulis <C>.env</C>, mengakhiri sesi Tinker agar
                proses berikutnya membacanya, dan membersihkan config yang di-cache. Nilai kunci yang
                tampak rahasia (key, password, token) tetap tersembunyi sampai Anda menampilkannya.
                Dibandingkan dengan <C>.env.example</C>, variabel yang ada di sana tetapi belum ada di
                <C>.env</C> ditampilkan untuk ditambahkan satu per satu atau sekaligus, dan variabel yang
                hanya ada di <C>.env</C> ditandai. Situs tanpa <C>.env</C> bisa membuatnya dari contoh.{" "}
                <em>Batas PHP</em> memberi situs ukuran upload, batas memori, dan input vars sendiri, ditulis ke{" "}
                <C>.user.ini</C> di folder publiknya dan tidak ikut ke Git; situs lain tetap memakai batas versi PHP-nya.
              </>,
            ],
            [
              "Paket",
              <>
                <C>composer audit</C> dan <C>composer outdated</C> pada <C>composer.lock</C> situs,
                dijalankan saat tab pertama dibuka dan lagi lewat <em>Periksa lagi</em>. Kerentanan
                yang diketahui ditampilkan per paket, yang paling parah lebih dulu, dengan versi
                terkunci, CVE, versi terdampak, dan link ke peringatannya. Paket yang ditinggalkan
                menampilkan penggantinya. Rilis yang lebih baru ditandai sebagai pembaruan aman
                (diizinkan <C>composer.json</C>) atau yang perlu mengubah batas versi. Pemeriksaan
                ini bertanya ke packagist.org, jadi butuh internet.
              </>,
            ],
            [
              "Log",
              <>
                Log milik aplikasi di <C>storage/logs</C>, yang terbaru di atas. Saring per level,
                cari, buka entri untuk melihat konteks dan stack trace-nya, ikuti entri baru saat
                ditulis, atau kosongkan file. <em>Request</em> menampilkan apa yang disajikan nginx untuk
                situs ini, yang terbaru di atas, dengan status, durasi, dan ukurannya; tampilkan hanya error,
                error server, atau request yang lambat (satu detik atau lebih).
              </>,
            ],
            [
              "Tinker",
              <>
                Tulis PHP lalu tekan <em>Ctrl+Enter</em>. Ekspresi terakhir ditampilkan sebagai
                pohon yang bisa dibuka: model, collection, tanggal, dan array biasa. Sesi tetap
                hidup di antara proses, jadi variabel yang Anda isi tetap ada sampai Anda menekan{" "}
                <em>Reset sesi</em>. Setiap proses juga menampilkan yang dicetaknya, keluaran{" "}
                <C>dump()</C>, error dengan file dan baris, query SQL yang dijalankan beserta
                waktunya, dan pemakaian memori. Tombol panah atas memanggil kode sebelumnya.
              </>,
            ],
            [
              "Artisan",
              <>
                Semua perintah yang dimiliki aplikasi, dikelompokkan menurut nama. Zefaro membuat
                formulir dari argumen dan opsi perintah, menampilkan perintah persis yang akan
                dijalankan, dan menampilkan outputnya langsung. Perintah yang menghapus data{" "}
                (<C>migrate:fresh</C>, <C>migrate:reset</C>, <C>db:wipe</C>, dan sejenisnya) serta{" "}
                <C>key:generate</C> bertanya dulu, dan di production semua perintah <C>migrate</C>{" "}
                dan <C>db</C> juga bertanya.
              </>,
            ],
            [
              "Test",
              <>
                Menjalankan test Pest atau PHPUnit aplikasi dengan PHP situs, dengan output langsung dan
                tombol Hentikan, lalu menampilkan setiap test dari laporan runner. Test yang gagal
                menampilkan pesannya dan terbuka di VS Code atau PhpStorm pada baris yang gagal;{" "}
                <em>Jalankan yang gagal</em> mengulang hanya yang itu. Test memakai pengaturan di{" "}
                <C>phpunit.xml</C>, jadi test yang me-refresh database akan mengosongkan database yang diatur di sana.
              </>,
            ],
            [
              "Worker",
              <>
                Perintah yang dijaga Zefaro tetap berjalan untuk situs dan dijalankan ulang jika
                crash: queue worker, scheduler, Vite, Reverb atau Horizon, atau perintah apa pun
                yang Anda tulis. Masing-masing bisa mulai saat Zefaro mulai. Outputnya masuk ke
                halaman Log, di grup Worker. Di bawahnya, <em>Job gagal</em> menampilkan job antrean yang
                gagal beserta exception-nya, untuk dicoba lagi atau dihapus satu per satu atau sekaligus, dan{" "}
                <em>Tugas terjadwal</em> menampilkan jadwal aplikasi beserta kapan tiap tugas berjalan
                berikutnya; <em>Jalankan sekarang</em> menjalankan satu tugas lewat <C>schedule:test</C>.
              </>,
            ],
          ]}
        />
        <H3>Bagikan ke internet</H3>
        <P>
          Tombol bagikan di header situs memberi situs alamat publik sementara{" "}
          <C>https://….trycloudflare.com</C> lewat Cloudflare Quick Tunnel, untuk menguji webhook
          atau menunjukkan hasil ke klien. Tidak perlu akun Cloudflare dan tidak membuka port di
          router. Zefaro bertanya dulu dan menjelaskan artinya; saat pertama kali, Zefaro mengunduh{" "}
          <C>cloudflared</C> (53 MB) dari rilis Cloudflare di GitHub dan memeriksanya dengan
          SHA-256-nya. Banner menampilkan alamatnya beserta <em>Berhenti berbagi</em>, dan bilah atas
          menunjukkan berapa situs yang sedang publik.
        </P>
        <P>
          Sebelum berbagi, Anda memilih lamanya: 30 menit, 1 jam (bawaan), 4 jam, atau sampai Anda
          menghentikannya. <em>Minta password</em> aktif secara bawaan: pengunjung masuk sebagai{" "}
          <C>zefaro</C> dengan password buatan Zefaro, yang bisa Anda ubah dan ditampilkan di banner.
          Matikan untuk webhook, karena layanan yang memanggil situs Anda tidak bisa login. Bila{" "}
          <C>.env</C> situs berisi <C>APP_DEBUG=true</C>, dialog memberi tahu dan mematikannya dengan
          satu klik. Berbagi juga berakhir saat Anda menghentikan nginx atau menutup Zefaro.
        </P>
        <P>
          Zefaro menyajikan situs yang dibagikan di port tersendiri dan memberi tahu aplikasi alamat
          publiknya lewat HTTPS, jadi link, redirect, dan aset mengarah ke tunnel, bukan ke{" "}
          <C>.test</C>. Siapa pun yang punya link bisa membuka situsnya, jadi bagikan hanya yang
          boleh dilihat orang asing, dan matikan <C>APP_DEBUG</C> dulu: halaman error-nya
          menampilkan kode dan <C>.env</C> Anda. Quick Tunnel dibuat untuk pengujian, bukan untuk
          menjalankan situs produksi.
        </P>
        <P>
          Selama situs dibagikan, panel <em>Request</em> di bawah banner menampilkan setiap request yang
          masuk, dengan header, body, dan jawabannya, dan bisa mengirim ulang satu request dengan sekali
          klik: berguna untuk webhook pembayaran. Password berbagi tidak pernah ditampilkan di sana.
        </P>
        <H3>Buka di HP</H3>
        <P>
          Tombol HP di header situs menyajikan situs di alamat komputer ini pada jaringan Anda selama
          15 menit sampai dua jam, jadi HP atau tablet di Wi-Fi yang sama bisa membukanya. Banner
          menampilkan kode QR untuk dipindai dengan kamera HP, dan alamat untuk diketik. Hanya jaringan
          privat yang bisa masuk, dan siapa pun di Wi-Fi itu yang tahu alamatnya bisa membuka situs
          selama masih aktif. Pertama kali, Windows mungkin bertanya apakah nginx boleh menerima koneksi:
          izinkan untuk jaringan privat.
        </P>
        <H3>Notifikasi error</H3>
        <P>
          Saat situs menjawab dengan error server (500 ke atas) atau log Laravel-nya mendapat error,
          Zefaro memberi tahu Anda: di dalam jendela saat Zefaro di depan, dengan <em>Buka log</em>, dan
          sebagai notifikasi Windows selain itu. Tiap situs mendapat paling banyak satu per menit; yang
          muncul di antaranya dihitung di notifikasi berikutnya. Matikan di Pengaturan, bagian{" "}
          <em>Notifikasi</em>.
        </P>
        <H3>Perlu diketahui</H3>
        <List
          items={[
            <>
              <strong>Batalkan perubahan database setelah tiap jalan</strong> di Tinker
              membungkus proses dalam transaksi lalu me-rollback-nya, jadi Anda bisa mencoba
              penulisan dengan aman. Perubahan skema tidak bisa dibatalkan di MariaDB, yang
              langsung meng-commit-nya.
            </>,
            <>
              <strong>exit() dan dd()</strong> mengakhiri proses PHP. Zefaro memberi tahu dan
              memulai sesi baru pada proses berikutnya, jadi variabel sebelumnya hilang. Kode yang
              berjalan lebih dari sepuluh menit dihentikan.
            </>,
            <>
              <strong>Artisan berjalan tanpa pertanyaan</strong> (<C>--no-interaction</C>), jadi
              perintah yang bertanya memakai nilai bawaannya. <em>Jalankan di Terminal</em> mengetik
              perintah yang sama di tab baru halaman Terminal, di folder situs dengan PHP-nya, tempat
              perintah itu boleh bertanya. Perintah yang tidak pernah selesai,
              seperti <C>serve</C> dan <C>queue:work</C>, tidak ada di daftar: pakai Worker untuk
              itu.
            </>,
            <>
              <strong>Worker yang diawali <C>php</C></strong> memakai PHP situs. Selain itu,
              seperti <C>npm run dev</C>, berjalan di command prompt Windows di folder situs,
              dengan Node.js milik Zefaro di urutan pertama path.
            </>,
          ]}
        />
        <Note title="Alat ini menjalankan kode aplikasi">
          Tinker, Artisan, dan worker menjalankan PHP dari proyek dengan izin akun Windows Anda,
          sama seperti menjalankan perintahnya sendiri di terminal. Buka hanya untuk proyek yang
          Anda percayai.
        </Note>
      </>
    ),
  },
  {
    id: "php",
    title: "PHP",
    icon: "php",
    group: "Situs dan runtime",
    summary: "Versi, pengaturan per versi, Composer, dan baris perintah.",
    body: () => (
      <>
        <P>
          PHP ada di halaman Layanan. Ikon roda gigi di kartu PHP mana pun, atau{" "}
          <em>Instal PHP</em> selama belum ada yang terpasang, membuka daftar{" "}
          <strong>Versi PHP</strong>.
        </P>
        <H3>Versi</H3>
        <P>
          Zefaro menginstal build Windows resmi PHP 7.4 sampai 8.5 dari <C>downloads.php.net</C> dan
          memeriksa setiap unduhan dengan SHA-256 yang diterbitkan. Instal versi sebanyak yang Anda
          mau. <em>Aktifkan</em> memilih versi yang dipakai baris perintah dan situs baru.{" "}
          <em>Perbarui ke x.y.z</em> muncul saat ada rilis patch yang lebih baru.
        </P>
        <H3>Pengaturan</H3>
        <P>
          Setiap versi punya halaman pengaturan sendiri: klik roda gigi di kolom <em>Opsi</em>.
          Saat Anda menyimpan, Zefaro menulis ulang <C>php.ini</C> versi itu dan memulai ulang proses
          PHP-nya, jadi perubahan langsung berlaku. Versi lain tetap memakai batasnya sendiri.
          Halaman ini juga menampilkan <C>php.ini</C> versi tersebut dan bisa membuka foldernya.
        </P>
        <Rows
          rows={[
            ["Ukuran unggahan maksimum", <>1 sampai 4096 MB. Zefaro menyetel <C>post_max_size</C> agar sesuai (tidak pernah di bawah 8 MB).</>],
            ["Batas memori", <>16 sampai 16384 MB, atau <C>-1</C> tanpa batas.</>],
            ["Batas variabel input", "100 sampai 1.000.000 field formulir dan parameter query per permintaan."],
          ]}
        />
        <H3>Perubahan php.ini Anda sendiri</H3>
        <P>
          Pengaturan setiap versi ada di{" "}
          <C>%USERPROFILE%\.config\zefaro\bin\php\&lt;versi&gt;\php.ini</C>. Zefaro hanya menulis ulang
          bagian di bawah baris <C>; ---- Managed by Zefaro …</C>, jadi apa pun yang Anda ubah di
          atasnya tetap bertahan saat pembaruan.
        </P>
        <H3>Ekstensi</H3>
        <P>
          Halaman pengaturan setiap versi menampilkan semua ekstensi yang dibawa build-nya,
          masing-masing dengan sakelar. Ekstensi berikut aktif secara bawaan: bz2, curl, exif,
          fileinfo, gd, gettext, intl, mbstring, mysqli, openssl, pdo_mysql, pdo_pgsql, pdo_sqlite,
          pgsql, sodium, sqlite3, xsl, zip, dan OPcache. Aktifkan yang lain sesuai kebutuhan
          proyek Anda, lalu klik <em>Simpan perubahan</em>: Zefaro menuliskannya ke{" "}
          <C>php.ini</C> versi itu dan memulai ulang PHP-nya.
        </P>
        <List
          items={[
            <>
              Setelah menyimpan, Zefaro menjalankan PHP untuk memeriksa apakah setiap ekstensi bisa
              dimuat. Ekstensi yang gagal menampilkan alasannya, sering kali DLL dari produk lain
              yang belum terpasang (misalnya Oracle Instant Client untuk <C>oci8</C>).
            </>,
            <>
              Ekstensi yang dimuat oleh baris Anda sendiri di atas penanda tetap seperti yang Anda
              atur; ubah di <C>php.ini</C>.
            </>,
            <>
              Untuk menambah ekstensi yang tidak dibawa build-nya (misalnya Xdebug), taruh DLL-nya di
              folder <C>ext</C> versi itu. Ekstensi itu lalu muncul di daftar.
            </>,
          ]}
        />
        <H3>Port dasar</H3>
        <P>
          Setiap versi yang terpasang menjalankan listener FastCGI sendiri di{" "}
          <em>port dasar + versi</em>. Dengan port dasar bawaan 9000, PHP 8.3 memakai 9083 dan PHP
          8.5 memakai 9085. Port dasar tampil di halaman pengaturan setiap versi, tetapi semua versi
          memakai nilai yang sama. Ubah hanya jika port tersebut bentrok dengan program lain
          (rentang yang diizinkan 1024 sampai 65000).
        </P>
        <H3>Composer dan Laravel installer</H3>
        <P>
          Instal keduanya dari daftar Versi PHP. Keduanya berjalan dengan versi PHP aktif dan
          menyimpan filenya di folder Composer milik Zefaro, terpisah dari Composer yang mungkin sudah
          Anda punya. Laravel installer butuh PHP 8.2 atau yang lebih baru.
        </P>
        <H3>Laravel CLI (BETA)</H3>
        <P>
          Laravel for Rust dibuat dengan program yang lebih baru, Laravel CLI (<C>laravel new app --rust</C>),
          yang bukan installer Composer di atas. Pengaturan → Umum → Perintah Laravel mengunduhnya dari
          rilis GitHub Laravel saat Anda menekan Pasang (versi yang dipatok, dicek dengan SHA-256, disimpan
          di folder Zefaro sendiri; PATH Anda tidak diubah), dan sebuah switch memilih program yang
          dijalankan <C>laravel</C> di folder bin Zefaro dan terminalnya. Skrip instalasi resmi Laravel
          berada di balik pemeriksaan Cloudflare yang tidak bisa dilewati PowerShell, itulah sebabnya Zefaro
          tidak memakainya. Laravel for Rust butuh Rust 1.99 atau lebih baru, yang hanya diperiksa Zefaro.
          Ini BETA: Laravel for Rust sendiri masih beta. Situs baru punya pilihan Laravel Rust (beta) yang
          menjalankan <C>laravel new app --rust</C> dan menyajikan aplikasi di alamat .test dengan meneruskan ke
          server aplikasinya sendiri (port 8000 secara bawaan). Aplikasi Rust yang Anda tautkan sendiri juga
          begitu: tab Worker-nya punya worker App yang menjalankan <C>laravel dev</C>, dan Anda memulainya di
          sana. Butuh CLI, Node.js, dan Rust; Zefaro memeriksanya tetapi tidak memasang Rust.
        </P>
        <H3>php, composer, dan laravel di terminal</H3>
        <P>
          Klik <em>Tambahkan ke PATH</em> di kartu <em>Command line (PATH)</em> pada daftar Versi
          PHP, lalu buka terminal baru:
        </P>
        <CodeBlock label="Terminal" code={"php -v\ncomposer --version\nlaravel new my-app"} />
      </>
    ),
  },
  {
    id: "node",
    title: "Node.js",
    icon: "node-js",
    group: "Situs dan runtime",
    summary: "Instal versi Node.js dan pilih yang aktif.",
    body: () => (
      <>
        <P>
          Node.js punya kartu di <em>Layanan, Inti</em>. Node.js bukan layanan latar belakang, jadi
          tidak ada yang perlu dimulai. <em>Kelola versi</em> (atau roda gigi) membuka daftar{" "}
          <strong>Versi Node.js</strong>.
        </P>
        <List
          items={[
            <>
              Zefaro menawarkan jalur <strong>Current</strong> dan setiap jalur <strong>LTS</strong>{" "}
              yang masih mendapat pembaruan, berupa build Windows resmi dari <C>nodejs.org</C>. Zefaro
              memeriksa setiap unduhan dengan SHA-256 yang diterbitkan nodejs.org.
            </>,
            <>
              Instal sebanyak yang Anda mau. <em>Aktifkan</em> memilih versi yang dijalankan{" "}
              <C>node</C>, <C>npm</C>, <C>npx</C>, dan <C>corepack</C>, dan versi pertama yang Anda
              instal menjadi aktif. <em>Perbarui</em> muncul saat sebuah jalur punya rilis yang
              lebih baru.
            </>,
            <>
              Ikon tempat sampah mencopot sebuah versi. Paket yang Anda instal dengan{" "}
              <C>npm install -g</C> ada di <C>%APPDATA%\npm</C> dan tetap tersimpan.
            </>,
          ]}
        />
        <P>
          Setelah <em>Tambahkan ke PATH</em> (folder yang sama dengan perintah PHP), pakai
          perintahnya di terminal:
        </P>
        <CodeBlock label="Terminal" code={"node -v\nnpm install\nnpm run dev"} />
      </>
    ),
  },
  {
    id: "terminal",
    title: "Terminal",
    icon: "terminal",
    group: "Situs dan runtime",
    summary: "Shell di dalam Zefaro, dengan PHP, Composer, dan Node.js yang siap dipakai.",
    body: (go) => (
      <>
        <P>
          Halaman <strong>Terminal</strong>, di bawah <em>Alat</em>, menjalankan PowerShell, Command
          Prompt, atau Git Bash di dalam Zefaro. Setiap terminal dimulai dengan alat Zefaro di urutan
          pertama PATH: versi PHP, Composer, Laravel installer, Node.js, serta klien <C>mysql</C>,{" "}
          <C>psql</C>, dan <C>redis-cli</C>. Anda tidak perlu <em>Tambahkan ke PATH</em> untuk ini.
          <GoTo page="terminal" label="Buka Terminal" go={go} />
        </P>
        <List
          items={[
            <>
              <strong>+</strong> membuka terminal di folder home Anda dengan shell bawaan (PowerShell 7
              bila terpasang, selain itu Windows PowerShell). Panah di sebelahnya memilih shell lain, atau
              sebuah situs: terminal lalu terbuka di folder situs itu dengan versi PHP situs tersebut. Menu{" "}
              <em>Buka di</em> sebuah situs dan <em>Jalankan di Terminal</em> di tab Artisan juga membukanya di sini.
            </>,
            <>
              Terminal tetap berjalan saat Anda pindah halaman atau menutup jendela ke tray, dan setiap tab
              menyimpan output-nya. Keluar dari Zefaro, atau menutup tab, menghentikan shell beserta semua
              yang dijalankan di dalamnya, misalnya <C>npm run dev</C>.
            </>,
            <>
              Saat sebuah shell berakhir, tekan Enter di tabnya untuk memulainya lagi di folder yang sama.
            </>,
          ]}
        />
        <Rows
          rows={[
            ["Ctrl+C", "Menyalin teks yang dipilih. Tanpa pilihan, menghentikan perintah yang sedang berjalan."],
            ["Ctrl+V, klik kanan", "Menempel. Klik kanan menyalin bila ada teks yang dipilih."],
            ["Ctrl+F", "Mencari teks di output. Enter ke hasil berikutnya, Shift+Enter ke hasil sebelumnya."],
            ["Tautan", "Ctrl+klik alamat http atau https untuk membukanya di browser."],
          ]}
        />
        <P>
          PowerShell dimulai dengan execution policy <C>RemoteSigned</C> khusus untuk terminal itu,
          jadi skrip seperti <C>npm.ps1</C> bisa berjalan tanpa mengubah setelan Windows. Terminal
          memerlukan Windows 10 versi 1809 atau yang lebih baru.
        </P>
      </>
    ),
  },
  {
    id: "services",
    title: "Layanan",
    icon: "server",
    group: "Layanan",
    summary: "Program latar belakang yang dijalankan Zefaro, dan pengaturan nginx.",
    body: (go) => (
      <>
        <P>
          Zefaro menjalankan program-program ini di latar belakang. Semuanya hanya mendengarkan di
          127.0.0.1.
          <GoTo page="services" label="Buka Layanan" go={go} />
        </P>
        <Rows
          rows={[
            ["nginx  ·  port 80", "Server web di depan setiap situs."],
            ["PHP x.y  ·  9000 + versi", "Satu listener FastCGI untuk setiap versi PHP yang terpasang."],
            ["DNS  ·  port 53 (UDP)", <>Menjawab pencarian <C>*.test</C> dengan alamat komputer ini.</>],
            ["MariaDB  ·  port 3306", "Server database yang kompatibel dengan MySQL."],
            ["Redis  ·  port 6379", "Cache, antrean, dan sesi."],
            ["Meilisearch  ·  port 7700", "Mesin pencari untuk Laravel Scout."],
            ["RustFS  ·  port 9000, 9001", "Penyimpanan S3-compatible untuk disk s3, dengan konsol web."],
            ["phpMyAdmin", <>GUI database untuk MariaDB dan MySQL di <C>http://phpmyadmin.test</C>.</>],
            ["Adminer", <>GUI database untuk MariaDB, MySQL, dan PostgreSQL di <C>http://adminer.test</C>.</>],
            ["Mailpit  ·  1025 dan 8025", "Menangkap email keluar (SMTP di 1025, antarmuka web di 8025)."],
          ]}
        />
        <H3>Status</H3>
        <Rows
          rows={[
            ["Berjalan", "Layanan menjawab di port-nya."],
            ["Memulai", "Prosesnya sudah jalan tetapi belum menjawab."],
            ["Gagal", <>Layanan gagal dan kartunya menunjukkan alasannya. Klik <em>Coba lagi</em>.</>],
            ["Berhenti", "Layanan tidak berjalan."],
          ]}
        />
        <P>
          Jika sebuah layanan crash, Zefaro memulainya ulang. Setelah tiga kali crash dalam satu
          menit, Zefaro membiarkannya berhenti dan menampilkan error-nya.
        </P>
        <H3>Menutup jendela</H3>
        <P>
          Tombol tutup menyembunyikan Zefaro di system tray, dan layanan Anda tetap berjalan. Klik
          ikon Zefaro di tray untuk membukanya lagi. Untuk menghentikan semuanya, klik kanan ikon itu
          lalu pilih <em>Keluar dari Zefaro dan hentikan layanan</em>: Zefaro menghentikan setiap
          layanan secara berurutan, server web lebih dulu dan database terakhir. Saat pertama kali
          Anda menutup jendela, Zefaro menanyakan pilihan Anda; ubah kemudian lewat{" "}
          <em>Tetap berjalan saat ditutup</em> di tab <em>Umum</em> Pengaturan.
        </P>
        <P>
          Zefaro hanya berjalan satu salinan. Membukanya lagi dari menu Start akan menampilkan
          jendela yang sudah berjalan.
        </P>
        <H3>Pengaturan nginx</H3>
        <P>
          Roda gigi di kartu nginx membuka pengaturannya. Saat Anda menyimpan, Zefaro lebih dulu
          memeriksa konfigurasi baru dengan nginx dan membuang apa pun yang gagal. nginx yang sedang
          berjalan memuat ulang konfigurasinya, atau dimulai ulang jika ada port yang berubah.
        </P>
        <List
          items={[
            <>
              <strong>Port HTTP dan HTTPS</strong> (80 dan 443). Setiap kolom menunjukkan apakah
              port itu bebas atau program mana yang memakainya. Dengan port lain, situs terbuka di
              alamat seperti <C>http://name.test:8080</C> dan <C>https://name.test:8443</C>.
            </>,
            <>
              <strong>Batas waktu PHP</strong> (300 detik). Naikkan saat Anda menelusuri kode
              langkah demi langkah dengan Xdebug.
            </>,
            <>
              <strong>Ukuran permintaan maksimum</strong> (tanpa batas secara default; batas
              unggahan PHP tetap berlaku).
            </>,
            <>
              <strong>Worker</strong>, <strong>keep-alive</strong>, <strong>gzip</strong>,{" "}
              <strong>HTTP/2</strong>, <strong>log akses</strong>, dan{" "}
              <strong>level log error</strong>.
            </>,
            <>
              <strong>Direktif tambahan</strong> untuk blok <C>http {"{ }"}</C> milik nginx, dan
              tampilan baca-saja dari <C>nginx.conf</C> yang dihasilkan.
            </>,
          ]}
        />
        <P>
          Di terminal, <C>nginx -t</C> memeriksa konfigurasi yang dihasilkan Zefaro, <C>nginx -T</C>{" "}
          mencetaknya, <C>nginx -v</C> menampilkan versinya, dan <C>nginx -s reload</C> memuat
          ulang konfigurasinya. Anda memulai dan menghentikan nginx di halaman Layanan, jadi salinan
          kedua tidak bisa merebut port-nya.
        </P>
        <P>
          Saat sebuah layanan bermasalah, log-nya biasanya menjelaskan sebabnya. Buka halaman Log
          untuk membacanya.
        </P>
        <H3>Memulai bersama Windows</H3>
        <P>
          Di tab <em>Umum</em> Pengaturan, <em>Mulai bersama Windows</em> menambahkan
          Zefaro ke program yang dijalankan Windows untuk Anda. Zefaro terbuka tersembunyi di system tray, tanpa jendela.
          Di bawahnya, <em>Mulai layanan bersama Zefaro</em> memulai layanan Anda setiap kali Zefaro terbuka: nginx (yang menyalakan PHP tiap
          situs), MariaDB, MySQL, PostgreSQL, Redis, Mailpit, dan, dengan <C>.test</C>, DNS. Database dimulai lebih dulu dan
          nginx terakhir.
        </P>
        <P>
          Hanya layanan yang sudah terpasang yang dimulai, jadi membuka Zefaro tidak pernah mengunduh apa pun; layanan
          yang Anda pasang kemudian ikut dimulai, dan baris di bawah sakelar menyebut layanan mana saja. Jika sebuah layanan tidak bisa
          dimulai (misalnya port dipakai), kartunya menunjukkan sebabnya, dan layanan lain tetap dimulai. Mematikan
          sakelar, atau menghapus Zefaro, menghapus entrinya.
        </P>
      </>
    ),
  },
  {
    id: "dns",
    title: "DNS (.test)",
    icon: "shield-halved",
    group: "Layanan",
    summary: "Cara nama .test sampai ke Zefaro, dan apa yang perlu dicek saat tidak berhasil.",
    body: () => (
      <>
        <P>
          Zefaro menjalankan server DNS kecil yang menjawab setiap nama berakhiran <C>.test</C> dengan{" "}
          <C>127.0.0.1</C>. Sebuah aturan Windows hanya mengirim pencarian <C>.test</C> ke server
          itu, jadi situs web lain tetap di-resolve seperti biasa. Situs dan subdomain baru langsung
          berfungsi, tanpa perlu mengedit file hosts.
        </P>
        <Steps
          items={[
            <>
              Di halaman Layanan, klik <em>Mulai</em> pada kartu <strong>DNS</strong>. Selama
              Windows belum mengirim pencarian <C>.test</C> ke Zefaro, tombol ini membuka pengaturan
              DNS.
            </>,
            <>Klik <em>Pasang aturan</em> dan setujui permintaan Windows.</>,
            <>Zefaro memulai DNS dan memberi tahu Anda saat Windows sudah me-resolve nama <C>.test</C> melaluinya.</>,
          ]}
        />
        <P>
          <em>Hapus aturan</em> di pengaturan DNS menghapus aturan Windows itu lagi. Untuk itu pun
          Windows meminta hak admin.
        </P>
        <H3>Pengaturan DNS</H3>
        <P>Roda gigi di kartu DNS membuka pengaturannya:</P>
        <Rows
          rows={[
            ["Status", <>Server DNS dan aturan Windows, dengan <em>Pasang aturan</em> dan <em>Hapus aturan</em>.</>],
            ["Uji resolusi", "Mencari sebuah nama lewat server Zefaro dan lewat Windows, lalu memberi tahu bagian mana yang tidak berfungsi."],
            ["Kosongkan cache", "Mengosongkan cache DNS Windows. Tidak perlu hak admin."],
            [
              "Domain lokal",
              <>
                <C>.test</C> (bawaan), <C>.internal</C>, atau <C>.localhost</C>. Ketiganya
                dicadangkan, jadi tidak ada yang menutupi situs web sungguhan. Mengganti domain akan
                mengganti nama setiap situs (misalnya menjadi <C>my-app.internal</C>), memindahkan
                aturan Windows (satu permintaan hak admin), dan memberi situs yang diamankan
                sertifikat dari otoritas baru, yang perlu Anda percayai lagi.
              </>,
            ],
          ]}
        />
        <H3>Tanpa hak admin: .localhost</H3>
        <P>
          Aturan Windows adalah satu-satunya langkah di Zefaro yang butuh hak administrator (memasang Zefaro,
          menjalankan layanan, dan mempercayai otoritas HTTPS tidak butuh). Di komputer yang tidak bisa menyetujui
          permintaan admin, seperti PC lab bersama, pilih <C>.localhost</C> sebagai domain lokal. Situs lalu terbuka di{" "}
          <C>my-app.localhost</C> tanpa aturan dan tanpa server DNS: Chrome, Edge, dan Firefox mengirim setiap nama{" "}
          <C>*.localhost</C> ke komputer Anda sendiri. Zefaro menawarkannya sendiri saat tahu akun ini tidak bisa
          menyetujui permintaan admin.
        </P>
        <Note title="Yang tidak bisa dilakukan .localhost" warn>
          Hanya browser yang mengenal nama ini. Windows 10 sendiri tidak me-resolve <C>*.localhost</C>, jadi{" "}
          <C>curl</C>, atau situs yang memanggil alamatnya sendiri (misalnya worker antrean yang mengambil{" "}
          <C>APP_URL</C>), tidak bisa menemukannya. Pakai <C>.test</C> bila Anda butuh itu dan bisa menyetujui
          permintaannya sekali.
        </Note>
        <Note title="Jika nama .test tidak bisa dibuka" warn>
          VPN bisa mengambil alih DNS, dan secure DNS milik browser dengan penyedia khusus melewati
          Windows. Putuskan VPN atau setel secure DNS browser agar memakai penyedia Anda saat ini,
          lalu coba lagi.
        </Note>
        <CodeBlock label="PowerShell: cek resolusi" code={"Resolve-DnsName my-app.test"} />
      </>
    ),
  },
  {
    id: "databases",
    title: "Database",
    icon: "database",
    group: "Layanan",
    summary: "MariaDB, MySQL, PostgreSQL, Redis, phpMyAdmin, Adminer, serta ekspor dan impor dump besar.",
    body: () => (
      <>
        <H3>MariaDB</H3>
        <P>
          MariaDB 11.8 LTS mendengarkan di <C>127.0.0.1:3306</C> dengan user <C>root</C> tanpa
          password, sesuai yang diharapkan aplikasi Laravel baru. Saat pertama dimulai, Zefaro
          mengunduhnya (93 MB) dan membuat folder data. Zefaro mematikannya dengan rapi saat Anda
          menghentikannya atau keluar dari Zefaro.
        </P>
        <H3>MySQL</H3>
        <P>
          MySQL 9.7 LTS mendengarkan di <C>127.0.0.1:3307</C> dengan pengguna <C>root</C> tanpa
          kata sandi. Port 3306 tetap milik MariaDB, jadi keduanya bisa berjalan bersamaan. Isi{" "}
          <C>DB_CONNECTION=mysql</C> dan <C>DB_PORT=3307</C>. Saat pertama dimulai, Zefaro
          mengunduhnya (328 MB, Zefaro hanya menyimpan server dan alatnya, tanpa file debug) lalu
          membuat folder data. Di terminal, <C>mysql -P 3307</C> terhubung ke MySQL. Wizard{" "}
          <strong>Situs baru</strong> bisa membuat aplikasi di atasnya, dan halaman Database
          mengelola database-nya. Cadangan, Adminer, dan phpMyAdmin juga bekerja dengannya.
        </P>
        <H3>PostgreSQL</H3>
        <P>
          PostgreSQL 18 mendengarkan di <C>127.0.0.1:5432</C> dengan pengguna <C>root</C> tanpa
          kata sandi, login yang dipakai <C>.env</C> Laravel sejak awal. Isi{" "}
          <C>DB_CONNECTION=pgsql</C> dan <C>DB_PORT=5432</C>. Saat pertama dimulai, Zefaro
          mengunduhnya (328 MB; yang disimpan hanya server dan alatnya, tanpa pgAdmin) lalu
          membuat folder data, dalam UTF-8 dengan locale C. Zefaro menghentikannya dengan fast
          shutdown, jadi mulai berikutnya tidak perlu pemulihan. Di terminal, <C>psql</C>,{" "}
          <C>pg_dump</C>, <C>pg_restore</C>, <C>createdb</C>, dan <C>dropdb</C> langsung
          tersambung tanpa opsi. Wizard <strong>Situs baru</strong> bisa membuat aplikasi di atasnya,
          dan tab Data, Tinker, serta halaman Database bekerja dengannya seperti dengan MariaDB.
          PostgreSQL menolak berjalan dengan hak administrator, jadi saat Zefaro sendiri berjalan
          sebagai administrator, Zefaro memulai PostgreSQL tanpa hak itu.
        </P>
        <H3>Pengaturan server</H3>
        <P>
          Roda gigi di kartu MariaDB, MySQL, dan PostgreSQL membuka pengaturan server itu: memori untuk cache
          data (buffer pool InnoDB, atau <C>shared_buffers</C> dan <C>work_mem</C>), batas koneksi, paket
          terbesar, <em>Tulis cepat</em> (menyimpan log ke disk sekitar sekali per detik, bukan di setiap
          commit; aktif secara bawaan untuk MariaDB dan MySQL), log query lambat beserta ambangnya, dan baris
          tambahan <C>nama = nilai</C>. Alamatnya tetap <C>127.0.0.1</C>; port-nya (bawaan 3306, 3307, dan
          5432) bisa diubah di sana bila sudah dipakai database lain. Klien command line, phpMyAdmin,
          Adminer, pencadangan, dan situs baru milik Zefaro ikut port itu; situs yang sudah ada perlu
          diubah <C>DB_PORT</C>-nya di <C>.env</C>. Baris tambahan yang mengubah port, folder, atau bind
          address ditolak. Menyimpan me-restart server yang
          sedang berjalan, dan bila server tidak mau berjalan dengan pengaturan baru, Zefaro mengembalikan
          pengaturan lama dan menampilkan alasan dari server. Halaman ini juga menampilkan folder data dan{" "}
          <C>my.ini</C> yang dibuat, dan <em>Kelola database</em> membuka halaman Database.
        </P>
        <H3>Redis</H3>
        <P>
          Redis 8 mendengarkan di <C>127.0.0.1:6379</C> tanpa password dan menyimpan datanya ke
          disk, jadi data tetap ada setelah dimulai ulang.
        </P>
        <H3>phpMyAdmin</H3>
        <P>
          Buka <C>http://phpmyadmin.test</C>. phpMyAdmin langsung memasukkan Anda sebagai root.
          phpMyAdmin masuk ke MariaDB atau MySQL; pilih lewat dropdown server. Memulai phpMyAdmin juga
          memulai PHP dan nginx, serta server database hanya jika belum ada yang berjalan: MariaDB, atau MySQL
          bila hanya itu yang terpasang. phpMyAdmin terbuka di server yang sedang berjalan. Menghentikannya
          hanya membuat situs phpMyAdmin offline.
        </P>
        <H3>Meilisearch</H3>
        <P>
          Meilisearch {"1.56"} adalah mesin pencari yang dipakai Laravel Scout. Mendengarkan di{" "}
          <C>127.0.0.1:7700</C> dalam mode development, tanpa key dan tanpa analitik pemakaian, dan
          menyimpan indeksnya di folder data Zefaro. Saat pertama dimulai, Zefaro mengunduhnya (337 MB)
          dan memeriksanya dengan SHA-256-nya. Isi <C>SCOUT_DRIVER=meilisearch</C>,{" "}
          <C>MEILISEARCH_HOST=http://127.0.0.1:7700</C>, dan <C>MEILISEARCH_KEY</C> kosong.
        </P>
        <H3>RustFS (penyimpanan S3)</H3>
        <P>
          RustFS {"1.0"} memberi disk <C>s3</C> Laravel tempat menyimpan file tanpa akun cloud. API S3
          mendengarkan di <C>127.0.0.1:9000</C> dan konsol webnya, untuk bucket dan file, ada di{" "}
          <C>http://127.0.0.1:9001/rustfs/console/</C> (tombol Buka di kartunya); keduanya memakai access key <C>zefaro</C> dan secret{" "}
          <C>zefaro-secret</C>. Buat bucket di konsol, lalu arahkan aplikasi ke sana:
        </P>
        <CodeBlock
          label=".env"
          code={"FILESYSTEM_DISK=s3\nAWS_ACCESS_KEY_ID=zefaro\nAWS_SECRET_ACCESS_KEY=zefaro-secret\nAWS_DEFAULT_REGION=us-east-1\nAWS_BUCKET=local\nAWS_ENDPOINT=http://127.0.0.1:9000\nAWS_URL=http://127.0.0.1:9000/local\nAWS_USE_PATH_STYLE_ENDPOINT=true"}
        />
        <P>
          Laravel butuh paket <C>league/flysystem-aws-s3-v3</C> untuk disk <C>s3</C>. RustFS menggantikan
          MinIO, yang berhenti merilis build gratisnya pada 2025.
        </P>
        <H3>Adminer</H3>
        <P>
          Adminer 6.3 adalah satu file PHP untuk menjelajah MariaDB, MySQL, dan PostgreSQL sekaligus. Adminer mati
          sampai Anda menyalakannya lewat sakelarnya di halaman Layanan; saat pertama dimulai, Zefaro mengunduhnya
          (571 KB, dicek dengan SHA-256-nya). Buka <C>http://adminer.test</C> lalu pilih server: form login Adminer
          terbuka dengan server dan pengguna sudah terisi, dan <em>Login</em> dengan kata sandi kosong langsung masuk.
          Salinan Zefaro menerima kata sandi kosong, yang secara bawaan ditolak Adminer; server hanya mendengarkan di{" "}
          <C>127.0.0.1</C>. Menu <em>Buka di</em> sebuah situs dan tombol <em>Buka di Adminer</em> di pengaturan
          server langsung menuju server dan database yang tepat. Adminer berjalan di versi PHP aktif bila 7.4 atau
          lebih baru, selain itu di versi terbaru yang terpasang.
        </P>
        <H3>Ekspor dan impor berukuran berapa pun</H3>
        <P>
          <strong>Database</strong> di bagian Alat pada sidebar, atau <em>Kelola database</em> di pengaturan
          server database, membuka halaman Database, dengan satu tab untuk tiap server. Halaman ini mencantumkan
          setiap database beserta ukurannya, dengan <em>Database baru</em>, <em>Ekspor</em>,{" "}
          <em>Impor dump…</em>, dan <em>Hapus</em>. Zefaro mengalirkan data antara server dan file,
          jadi dump 5 GB atau lebih tetap bisa diproses tanpa kehabisan memori. Lewat unggahan ke
          phpMyAdmin, dump sebesar itu tidak bisa. Hanya satu ekspor atau impor yang berjalan dalam
          satu waktu, untuk server mana pun.
        </P>
        <List
          items={[
            <>
              <strong>Ekspor</strong> menulis <C>.sql.gz</C> (disarankan, biasanya jauh lebih
              kecil) atau <C>.sql</C> biasa, termasuk view, routine, trigger, dan event. Zefaro membaca
              snapshot yang konsisten, jadi aplikasi Anda tetap bisa memakai database selama ekspor
              berjalan.
            </>,
            <>
              <strong>Impor</strong> ke MariaDB atau MySQL menerima dump <C>.sql</C> atau dump ber-gzip dari Zefaro,
              mariadb-dump, mysqldump, atau phpMyAdmin. Dump dimuat ke database baru, atau
              menggantikan database yang sudah ada setelah Zefaro meminta konfirmasi Anda. Zefaro
              melewati pemeriksaan foreign key dan unique selama pemuatan, sehingga impor besar jauh
              lebih cepat.
            </>,
            <>
              <strong>Dump berisi beberapa database</strong> (dibuat dengan{" "}
              <C>mysqldump --all-databases</C> atau <C>--databases</C>, seperti cadangan Laragon)
              memuat satu bagian per database. Zefaro membaca file itu lebih dulu dan menampilkan
              daftarnya; Anda memilih satu, dan hanya bagian itu yang dimuat, ke database yang Anda
              namai. Zefaro tidak pernah mengimpor database sistem milik MariaDB seperti <C>mysql</C>.
            </>,
            <>
              Zefaro tidak pernah menjalankan baris <C>CREATE DATABASE</C>, <C>USE</C>, atau{" "}
              <C>SET GLOBAL</C> dari sebuah dump, jadi impor tidak bisa menulis di luar database
              yang Anda pilih atau mengubah pengaturan seluruh server.
            </>,
            <>
              Dump dari MySQL 8 bisa diimpor apa adanya: MariaDB 11.8 milik Zefaro mengenali
              collation MySQL 8, seperti <C>utf8mb4_0900_ai_ci</C>.
            </>,
            <>
              <strong>PostgreSQL</strong> diekspor dengan <C>pg_dump</C> sebagai SQL, tanpa
              kepemilikan dan hak akses, jadi file-nya bisa dimuat di server mana pun. Impor menerima
              SQL dari pg_dump (<C>.sql</C> atau <C>.sql.gz</C>), yang dimuat dengan <C>psql</C>,
              dan format custom pg_dump (<C>pg_dump -Fc</C>), yang dimuat dengan{" "}
              <C>pg_restore</C>. Zefaro melewati baris <C>\connect</C>, <C>CREATE DATABASE</C>,{" "}
              <C>OWNER TO</C>, <C>GRANT</C>, dan <C>REVOKE</C> dari dump, karena baris itu menyebut
              database dan role milik server asal dump. Dari dump <C>pg_dumpall</C> berisi seluruh
              server, Anda memilih satu database, sama seperti dump MySQL berisi beberapa database;
              role, tablespace, dan database lainnya tidak ikut diimpor.
            </>,
            <>
              Zefaro memeriksa jenis server yang membuat dump, lalu menolak dump MySQL atau MariaDB
              di tab PostgreSQL, atau dump PostgreSQL di tab lain, sebelum mengubah apa pun.
            </>,
            <>
              Bilah progres menunjukkan ukuran, kecepatan, dan sisa waktu. Anda bisa meninggalkan
              halaman lalu kembali, atau klik <em>Batal</em>; ekspor yang dibatalkan tidak
              meninggalkan file setengah jadi. Jika server menolak sebuah statement, Zefaro
              menampilkan pesan server itu sendiri beserta nomor barisnya.
            </>,
            <>
              Lamanya terutama bergantung pada disk Anda: SSD mengimpor beberapa kali lebih cepat
              daripada hard disk. Database biasanya memakan ruang disk lebih besar daripada dump-nya
              karena indeks.
            </>,
          ]}
        />
        <Note title="Disetel untuk dump besar">
          MariaDB milik Zefaro menerima paket hingga 1 GB (baris besar dan INSERT panjang) dan
          menulis log-nya ke disk sekitar sekali per detik, bukan pada setiap commit. Hasilnya,
          impor berjalan jauh lebih cepat. Jika listrik padam, tulisan dari detik terakhir bisa
          hilang: tidak masalah untuk pengembangan lokal, tetapi bukan pengaturan untuk server
          produksi.
        </Note>
        <H3>Dari terminal</H3>
        <P>
          Dengan folder Zefaro di PATH (<em>Tambahkan ke PATH</em>), tool MariaDB <C>mariadb</C>,{" "}
          <C>mysql</C>, <C>mariadb-dump</C>, <C>mysqldump</C>, dan <C>mariadb-admin</C> terhubung
          ke MariaDB milik Zefaro sebagai root secara default, dan <C>redis-cli</C> terhubung ke
          Redis milik Zefaro. Opsi yang Anda tambahkan sendiri (seperti <C>-u</C> atau <C>-h</C>)
          lebih diutamakan.
        </P>
        <CodeBlock
          label="Terminal"
          code={"mariadb -e \"CREATE DATABASE my_app\"\nmariadb-dump my_app > my_app.sql\nredis-cli ping"}
        />
        <H3>Laravel .env</H3>
        <CodeBlock label=".env" code={LARAVEL_ENV} />
        <P>
          Di Laravel 10 atau yang lebih lama, pakai <C>DB_CONNECTION=mysql</C>.
        </P>
        <Note title="Hanya untuk pengembangan lokal">
          Akun root tanpa password tidak masalah di sini karena MariaDB hanya menerima koneksi dari
          komputer ini. Jangan pernah menyalin pengaturan ini ke server.
        </Note>
      </>
    ),
  },
  {
    id: "mail",
    title: "Email",
    icon: "envelope",
    group: "Layanan",
    summary: "Tangkap email keluar dengan Mailpit dan baca di Zefaro.",
    body: (go) => (
      <>
        <P>
          Zefaro menjalankan <strong>Mailpit</strong>, penangkap email. Setiap email yang dikirim
          aplikasi Anda masuk ke halaman Email di Zefaro, bukan ke kotak masuk sungguhan, jadi email
          reset password, invoice, dan newsletter tidak pernah sampai ke orang sungguhan selama Anda
          mengembangkan aplikasi.
          <GoTo page="mail" label="Buka Email" go={go} />
        </P>
        <Steps
          items={[
            <>
              Mulai <strong>Mailpit</strong> di halaman Layanan, atau klik{" "}
              <em>Instal dan mulai Mailpit</em> di halaman Email. Zefaro mengunduh Mailpit saat
              pertama kali (sekitar 11 MB).
            </>,
            <>
              Arahkan aplikasi Anda ke host SMTP <C>127.0.0.1</C>, port <C>1025</C>. Mailpit
              menerima username dan password apa pun, tanpa enkripsi.
            </>,
            <>Kirim email. Email itu muncul di halaman Email dalam beberapa detik.</>,
          ]}
        />
        <CodeBlock
          label="Laravel .env"
          code={"MAIL_MAILER=smtp\nMAIL_HOST=127.0.0.1\nMAIL_PORT=1025\nMAIL_USERNAME=null\nMAIL_PASSWORD=null\nMAIL_ENCRYPTION=null"}
        />
        <P>
          Fungsi <C>mail()</C> bawaan PHP langsung berfungsi tanpa pengaturan: Zefaro mengarahkan{" "}
          <C>SMTP</C> dan <C>smtp_port</C> di <C>php.ini</C> setiap versi ke Mailpit.
        </P>
        <H3>Halaman Email</H3>
        <List
          items={[
            <>
              Kotak masuk ada di kiri (pesan yang belum dibaca dicetak tebal) dan pesan yang dipilih
              di kanan. Email baru muncul tanpa perlu dimuat ulang, dan sidebar menampilkan jumlah
              pesan yang belum dibaca.
            </>,
            <>
              Cari dengan sintaks Mailpit, misalnya <C>from:shop</C>, <C>subject:"order"</C>,{" "}
              <C>is:unread</C>, atau <C>has:attachment</C>.
            </>,
            <>
              Tab menampilkan HTML, teks biasa, header, dan source lengkap. Pratinjau HTML tidak
              menjalankan skrip. Zefaro mencantumkan tautan dalam email di atasnya dan membukanya di
              browser Anda, yang berguna untuk tautan reset password dan verifikasi. Lampiran bisa
              dibuka atau disimpan dengan satu klik.
            </>,
            <>
              <em>Tandai belum dibaca</em>, <em>Hapus pesan</em>, <em>Tandai semua dibaca</em>,{" "}
              dan <em>Hapus semua</em> mengelola kotak masuk. <em>Buka Mailpit</em> menampilkan
              antarmuka Mailpit sendiri (juga di <C>http://mailpit.test</C>), dengan pemeriksaan
              kompatibilitas HTML, tautan, dan spam.
            </>,
          ]}
        />
        <H3>Pengaturan</H3>
        <P>
          Roda gigi di kartu Mailpit, atau di halaman Email, mengatur port SMTP (1025), port
          antarmuka web (8025), jumlah pesan yang disimpan (1.000), dan usia maksimum yang opsional.
          Mailpit menyimpan email di <C>%USERPROFILE%\.config\zefaro\data\mailpit</C>, jadi email
          tetap ada setelah dimulai ulang. Kedua port hanya mendengarkan di <C>127.0.0.1</C>, dan
          Mailpit tidak pernah mengirim email ke mana pun.
        </P>
      </>
    ),
  },
  {
    id: "logs",
    title: "Log",
    icon: "file-lines",
    group: "Referensi",
    summary: "Baca, saring, dan cari log setiap layanan.",
    body: (go) => (
      <>
        <P>
          Halaman Log menampilkan apa yang ditulis setiap layanan, dibaca langsung dari file log-nya
          di <C>%USERPROFILE%\.config\zefaro\logs</C>.
          <GoTo page="logs" label="Buka Log" go={go} />
        </P>
        <Rows
          rows={[
            ["Error server web", <>Error nginx, ditambah error dan peringatan PHP dari situs Anda (<C>nginx-error.log</C>).</>],
            ["Permintaan", <>Setiap permintaan dengan metode, path, status, situs, ukuran, dan waktunya (<C>nginx-access.log</C>).</>],
            ["PHP <versi>", <>Apa yang dicetak php-cgi sendiri, seperti masalah saat dimulai (<C>php-&lt;versi&gt;.log</C>).</>],
            ["MariaDB, MySQL, PostgreSQL, Redis", <>Server database (<C>mariadb.log</C>, <C>mysql.log</C>, <C>postgresql.log</C>, <C>redis.log</C>).</>],
            ["DNS, output nginx", <>Name server <C>.test</C> milik Zefaro dan konsol nginx (<C>dns.log</C>, <C>nginx-stdout.log</C>).</>],
          ]}
        />
        <List
          items={[
            <>
              <strong>Live</strong> mengikuti file saat bertambah dan menjaga baris terbaru tetap
              terlihat. Gulir ke atas untuk membaca, lalu klik <em>Gulir ke yang terbaru</em> untuk
              kembali. <em>Dijeda</em> menghentikan pembaruan.
            </>,
            <>
              Saring dengan <em>Peringatan</em> atau <em>Error</em>, atau cari. Klik sebuah baris
              untuk melihatnya persis seperti yang ditulis layanan, lalu salin.
            </>,
            <>
              Halaman ini menampilkan 1.000 baris terakhir. <em>Buka folder log</em> menampilkan
              semua file di File Explorer. Ikon tempat sampah mengosongkan log yang dipilih, dan
              layanan tetap menulis ke file itu.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "files",
    title: "File dan folder",
    icon: "folder-tree",
    group: "Referensi",
    summary: "Tempat Zefaro menyimpan program, pengaturan, dan data.",
    body: () => (
      <>
        <P>
          Semua yang diinstal atau dibuat Zefaro ada di bawah <C>%USERPROFILE%\.config\zefaro</C>:
        </P>
        <Rows
          rows={[
            ["config.json", <>Situs dan pengaturan Anda. Jika program lain sedang membukanya, Zefaro menyimpan begitu file itu ditutup. File yang bukan JSON valid disimpan sebagai <C>config.broken-*.json</C> sebelum Zefaro mulai lagi dengan pengaturan bawaan.</>],
            ["ca-bundle.pem", "Sertifikat yang dipercaya PHP untuk HTTPS: daftar Mozilla ditambah CA Zefaro."],
            ["bin\\", <>Shim perintah seperti <C>php.bat</C>, <C>composer.bat</C>, dan <C>laravel.bat</C>. <em>Tambahkan ke PATH</em> menambahkan folder ini.</>],
            ["bin\\php\\<versi>\\", "Satu folder per versi PHP, beserta php.ini-nya."],
            ["bin\\nginx, mariadb, redis", "Program yang sudah diunduh."],
            ["nginx\\", "Konfigurasi server web yang dihasilkan: nginx.conf dan satu file per situs."],
            ["data\\mariadb\\", "Database Anda."],
            ["data\\mailpit\\", "Email yang ditangkap Mailpit."],
            ["redis\\", "Konfigurasi Redis dan data yang disimpannya."],
            ["apps\\phpmyadmin\\", "phpMyAdmin."],
            ["apps\\adminer\\", <>Adminer, dengan <C>index.php</C> buatan Zefaro di depannya.</>],
            ["composer\\", "Folder home Composer milik Zefaro, dengan paket global seperti Laravel installer."],
            ["certs\\", "Otoritas sertifikat Zefaro (kuncinya dienkripsi untuk akun Windows Anda) dan satu sertifikat per situs yang diamankan."],
            ["runtime\\", "Skrip bantu PHP milik Zefaro untuk alat situs."],
            ["logs\\", "Log layanan, yang ditampilkan di halaman Log."],
            ["downloads\\", "Unduhan sementara, yang dihapus Zefaro setelah instalasi selesai."],
          ]}
        />
      </>
    ),
  },
  {
    id: "site-kinds",
    title: "WordPress, PHP, dan dev server",
    icon: "shapes",
    group: "Situs dan runtime",
    summary: "Situs baru yang bukan aplikasi Laravel.",
    body: (go) => (
      <>
        <P>
          <em>Situs baru</em> di halaman Situs bisa membuat lebih dari aplikasi Laravel. Pilih yang ingin dibuat di bagian atas.
          <GoTo page="sites" label="Buka Situs" go={go} />
        </P>
        <Rows
          rows={[
            ["WordPress", <>Mengunduh rilis terbaru dari WordPress.org, memeriksanya dengan checksum WordPress.org, membuat database MariaDB, dan menulis <C>wp-config.php</C>. MariaDB harus berjalan. Buka situsnya untuk memilih judul dan membuat akun admin.</>],
            ["PHP", <>Folder berisi satu <C>index.php</C>, disajikan dengan versi PHP yang Anda pilih.</>],
            ["Dev server", <>Alamat <C>.test</C> untuk proyek yang menjalankan dev server sendiri, misalnya Vite (port 5173) atau Next.js (port 3000). nginx meneruskan alamat itu ke port tersebut, termasuk WebSocket, jadi hot reload tetap jalan. Jalankan dev server-nya sendiri seperti biasa.</>],
          ]}
        />
        <Note title="Kenapa localhost">
          Dev server sering hanya menjawab <C>localhost</C>, jadi Zefaro meneruskan dengan header Host itu dan mengirim
          alamat yang Anda ketik di <C>X-Forwarded-Host</C>.
        </Note>
      </>
    ),
  },
  {
    id: "project-file",
    title: "zefaro.json",
    icon: "file-code",
    group: "Situs dan runtime",
    summary: "Simpan pengaturan Zefaro sebuah proyek di dalam proyeknya.",
    body: () => (
      <>
        <P>
          <C>zefaro.json</C> di folder proyek memberi tahu Zefaro cara menyiapkan situsnya, jadi semua orang di tim
          mendapat pengaturan yang sama. Commit bersama proyeknya.
        </P>
        <List
          items={[
            <>
              <strong>Menulis:</strong> di halaman situs, klik tombol file di samping <em>Buka di</em>. Zefaro menulis
              versi PHP, HTTPS, worker, serta layanan dan database yang ditunjuk <C>.env</C> situs itu di komputer ini.
            </>,
            <>
              <strong>Memakai:</strong> tautkan foldernya (<em>Tautkan folder</em>). Zefaro menampilkan isi file itu dan
              menawarkan <em>Tautkan dan terapkan</em>. Versi PHP yang belum terpasang atau layanan yang gagal dimulai
              dilaporkan, dan sisanya tetap dijalankan.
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
            ["name", "Nama situs; nama folder bila kosong."],
            ["php", <>Versi PHP, misalnya <C>8.4</C>.</>],
            ["https", "Sajikan situs lewat HTTPS."],
            ["proxy", "Port dev server, untuk situs yang meneruskan alih-alih menjalankan PHP."],
            ["services", <><C>mariadb</C>, <C>mysql</C>, <C>postgresql</C>, <C>redis</C>, atau <C>mailpit</C>, dimulai saat folder ditautkan.</>],
            ["database", <>Database yang dibuat bila belum ada (<C>mariadb</C>, <C>mysql</C>, atau <C>pgsql</C>). Bila ditulis dari <C>.env</C>, <C>mysql</C> berarti <C>DB_PORT</C> 3307.</>],
            ["workers", "Perintah yang dijaga tetap berjalan oleh Zefaro, seperti di tab Worker."],
          ]}
        />
      </>
    ),
  },
  {
    id: "debugging",
    title: "Dump dan Xdebug",
    icon: "bug",
    group: "Situs dan runtime",
    summary: "Lihat hasil dump() di Zefaro, dan jalankan kode langkah demi langkah.",
    body: (go) => (
      <>
        <H3>Dump</H3>
        <P>
          Nyalakan <em>Tangkap dump</em> di halaman Dump, lalu <C>dump()</C> dan <C>dd()</C> dari situs Anda muncul di sana,
          yang terbaru di atas, lengkap dengan file dan barisnya, bukan di halaman. Setiap dump diberi label situs
          pengirimnya, yang dikenali dari alamat halaman (atau, untuk <C>php artisan</C>, dari folder file-nya). Pilih
          satu situs untuk melihat dump-nya saja, dan ketik di kotak cari untuk menemukan dump berdasarkan file, alamat,
          perintah, atau isi nilai yang di-dump.
          <GoTo page="dumps" label="Buka Dump" go={go} />
        </P>
        <P>
          Zefaro mengisi <C>VAR_DUMPER_FORMAT=tcp://127.0.0.1:9912</C> untuk setiap situs dan menjalankan penerima kecil di
          port itu dengan versi PHP aktif. Ini bekerja untuk aplikasi yang memakai VarDumper dari Symfony: Laravel,
          Symfony, dan kebanyakan proyek Composer. <C>var_dump()</C> biasa tetap tampil di halaman, begitu pula semua dump
          saat penangkapan dimatikan.
        </P>
        <H3>Xdebug</H3>
        <Steps
          items={[
            <>Di halaman versi PHP, nyalakan switch <em>Xdebug</em> di baris versi itu (atau di kartu Xdebug pada pengaturannya). Saat pertama kali, Zefaro mengunduh Xdebug dan memeriksanya dengan SHA-256-nya. Lalu Zefaro menambahkan pengaturan di bawah ke php.ini versi itu dan me-restart PHP-nya. Setiap versi punya switch sendiri.</>,
            <>Di VS Code, pasang ekstensi PHP Debug, tempel launch.json yang disalin Zefaro, lalu jalankan <em>Listen for Xdebug</em>.</>,
            <>Mulai request dengan cookie atau parameter <C>XDEBUG_TRIGGER</C> (ekstensi browser seperti Xdebug Helper mengisinya).</>,
          ]}
        />
        <CodeBlock label="php.ini" code={"xdebug.mode = debug\nxdebug.start_with_request = trigger\nxdebug.client_host = 127.0.0.1\nxdebug.client_port = 9003"} />
        <Note title="Halaman tetap cepat">Xdebug hanya mulai saat diminta, jadi halaman tetap cepat selama Xdebug aktif.</Note>
      </>
    ),
  },
  {
    id: "moving",
    title: "Pemeriksa, impor, dan pembaruan",
    icon: "stethoscope",
    group: "Referensi",
    summary: "Temukan masalah, pindah dari XAMPP atau Laragon, dan tetap mutakhir.",
    body: (go) => (
      <>
        <H3>Pemeriksa</H3>
        <P>
          Halaman Pemeriksa mengecek hal yang paling sering membuat PHP lokal di Windows tidak jalan: runtime Visual C++
          yang tidak ada, port yang dipakai program lain (lengkap dengan nama programnya), aturan <C>.test</C>, file hosts,
          sertifikat yang belum dipercaya, PATH, dan folder situs yang sudah pindah. Setiap temuan punya tombol ke tempat
          perbaikannya.
          <GoTo page="doctor" label="Buka Pemeriksa" go={go} />
        </P>
        <H3>Impor dari XAMPP atau Laragon</H3>
        <P>
          Di halaman Situs, <em>Impor dari XAMPP atau Laragon</em> menampilkan proyek di <C>htdocs</C> milik XAMPP atau{" "}
          <C>www</C> milik Laragon (atau folder lain yang Anda pilih). Proyek yang dipilih ditautkan di tempatnya; tidak
          ada yang dipindah atau disalin, dan alat lama boleh tetap terpasang.
        </P>
        <Steps
          items={[
            <>Hentikan MariaDB milik Zefaro dan jalankan MySQL di XAMPP atau Laragon.</>,
            <>Pilih database lalu klik <em>Salin keluar</em>. Zefaro membuat dump-nya (sebagai root tanpa password, bawaan kedua alat) menjadi file terkompresi.</>,
            <>Hentikan MySQL lama, mulai MariaDB milik Zefaro, lalu klik <em>Muat ke Zefaro</em>.</>,
          ]}
        />
        <H3>Cadangan dan pemulihan</H3>
        <P>
          Tab <em>Pembaruan dan cadangan</em> di Pengaturan menyimpan situs dan pengaturan Anda, serta database
          MariaDB, MySQL, dan PostgreSQL, ke satu berkas zip, dan memuat berkas seperti itu lagi, di komputer ini atau komputer lain.
          Pemulihan menampilkan isi berkas lebih dulu, dan Anda memilih apa yang dimuat.
        </P>
        <Rows
          rows={[
            ["Isi cadangan", <>Situs dan pengaturan Anda (<C>config.json</C> yang sama dengan yang disimpan Zefaro), dan satu dump SQL per database dari tiap server yang terpasang: MariaDB, MySQL, dan PostgreSQL.</>],
            ["Yang tidak ikut", "Otoritas sertifikat HTTPS (kunci pribadinya dienkripsi untuk akun Windows Anda dan tidak bisa dibuka di tempat lain, jadi Zefaro membuat yang baru dan Anda mempercayainya lagi), program unduhan, email, dan folder proyek Anda."],
            ["Database saat pemulihan", "Tiap database kembali ke server asalnya, ke database baru. Database yang sudah ada di sana dilewati dan tidak pernah ditimpa; hapus dulu di halaman Database jika Anda ingin salinan dari cadangan."],
            ["Situs dan pengaturan saat pemulihan", <>Menggantikan yang Anda punya sekarang. Salinan <C>config.json</C> saat ini disimpan di sebelahnya sebagai <C>config.before-restore-…json</C>. Buka Pemeriksa sesudahnya: folder situs dan domain lokal bisa berbeda di komputer lain.</>],
          ]}
        />
        <P>
          Server dipakai bergiliran: server yang belum berjalan dinyalakan untuk database-nya lalu dimatikan lagi, jadi
          pencadangan tidak pernah meninggalkan lebih banyak server berjalan daripada sebelumnya. Pemulihan memasang
          server lebih dulu bila berkas berisi database untuknya dan server itu belum ada. Keduanya bisa dibatalkan, dan
          pencadangan yang dibatalkan atau gagal tidak meninggalkan berkas setengah jadi. Zefaro versi sebelum cadangan
          MySQL dan PostgreSQL menolak berkas yang berisi database tersebut, dan menyebutkan alasannya.
        </P>
        <P>
          <em>Pencadangan otomatis</em>, di tab yang sama, membuat cadangan yang sama dengan sendirinya setiap hari
          atau setiap minggu pada jam yang Anda pilih, ke folder pilihan Anda (<C>Documents\Zefaro backups</C>
          kecuali Anda menggantinya). Zefaro menyimpan 3, 7, 14, atau 30 yang terbaru dan menghapus cadangan lama
          buatannya; file lain di folder itu tidak pernah disentuh. Pencadangan yang terlewat saat komputer mati
          dibuat begitu Zefaro berjalan lagi, dan yang gagal muncul sebagai notifikasi. Zefaro harus berjalan, di
          jendela atau di tray.
        </P>
        <H3>Pembaruan</H3>
        <P>
          Saat dimulai, Zefaro menanyakan rilis terbarunya ke GitHub dan memberi tahu bila ada versi baru. Klik{" "}
          <em>Perbarui sekarang</em> di pesan itu, atau di tab <em>Pembaruan dan cadangan</em> Pengaturan, dan Zefaro mengunduh installer
          dari rilis GitHub proyek ini lalu mencocokkannya dengan SHA-256 yang diterbitkan bersama rilis. Berkas yang
          tidak cocok dihapus dan tidak pernah dijalankan. Setelah itu Zefaro menghentikan layanan Anda, menutup diri,
          dan installer menggantikannya lalu membukanya lagi; situs, pengaturan, database, aturan DNS, dan sertifikat
          HTTPS Anda tetap.
        </P>
        <P>
          <em>Catatan rilis</em>, di pesan yang sama dan di tab yang sama, menampilkan perubahan versi baru di dalam
          Zefaro, dari catatan yang diterbitkan bersama rilis. <em>Catatan rilis</em> → <em>Lihat</em> di tab itu
          membuka catatan setiap versi, yang tersimpan di dalam Zefaro sehingga bisa dibuka tanpa internet, dengan
          versi terpasang ditandai dan versi yang lebih baru di paling atas bila pengecekan sudah menemukannya.
        </P>
        <P>
          Tidak ada yang diunduh sebelum Anda mengklik, dan Anda tetap bisa mengambil installer dari halaman rilis
          sendiri. Checksum melindungi dari unduhan yang rusak atau tertukar; checksum itu berasal dari rilis GitHub yang
          sama, jadi tidak bisa menjamin rilisnya sendiri. Matikan lewat <em>Periksa saat dimulai</em> di tab yang sama.
        </P>
      </>
    ),
  },
  {
    id: "troubleshooting",
    title: "Pemecahan masalah",
    icon: "triangle-exclamation",
    group: "Referensi",
    summary: "Error yang umum dan cara memperbaikinya.",
    body: () => (
      <>
        <H3>Port 80 dipakai Windows (PID 4)</H3>
        <P>
          IIS atau layanan web Windows lain memakai port 80. Hentikan{" "}
          <em>World Wide Web Publishing Service</em> di <C>services.msc</C>, atau jalankan perintah
          di bawah ini di terminal administrator, lalu mulai nginx lagi.
        </P>
        <CodeBlock label="Terminal administrator" code={"net stop w3svc"} />
        <H3>Port … sudah dipakai oleh …</H3>
        <P>
          Program lain memakai port itu, sering kali Apache (<C>httpd</C>), XAMPP, Laragon, Skype,
          atau server database kedua. Pesannya menyebut nama program itu: hentikan program tersebut
          lalu klik <em>Coba lagi</em>. Anda juga bisa memindahkan Zefaro. Untuk nginx, buka
          pengaturannya lewat roda gigi dan pilih port yang bebas seperti 8080; untuk PHP, ganti
          port dasar.
        </P>
        <H3>nginx tidak bisa dimulai karena port 443 sedang dipakai</H3>
        <P>
          Situs yang diamankan butuh port 443 selain port 80. Server web lokal lain (XAMPP,
          Laragon, IIS) atau program seperti Skype atau VMware mungkin memakainya. Tutup
          program itu lalu klik <em>Coba lagi</em>, atau setel port HTTPS lain (seperti 8443) di
          pengaturan nginx.
        </P>
        <H3>Browser menyebut koneksi tidak bersifat pribadi</H3>
        <P>
          Percayai otoritas sertifikat Zefaro (<em>Percayai sertifikat…</em> di Pengaturan, tab
          <em>HTTPS dan sistem</em>), lalu mulai ulang browser. Jika masih muncul peringatan, pastikan alamatnya adalah
          nama <C>.test</C> yang tampil di halaman Situs.
        </P>
        <H3>PHP terinstal tetapi tidak mau berjalan</H3>
        <P>
          Instal Microsoft Visual C++ Redistributable (x64) dari{" "}
          <C>aka.ms/vs/17/release/vc_redist.x64.exe</C>.
        </P>
        <H3>Situs menampilkan 502 Bad Gateway</H3>
        <P>
          Versi PHP situs itu tidak berjalan. Mulai versi itu di halaman Layanan, atau klik{" "}
          <em>Mulai semua</em>.
        </P>
        <H3>Situs menampilkan halaman bawaan Zefaro</H3>
        <P>
          nginx tidak mengenal nama itu. Bandingkan ejaannya dengan halaman Situs: nama ditulis
          dengan huruf kecil dan tanda hubung.
        </P>
        <H3>Mulai dari awal</H3>
        <Steps
          items={[
            <>
              Copot Zefaro. Uninstaller juga menghapus entri PATH-nya, entri mulai-bersama-Windows, aturan
              DNS, dan sertifikat yang dipercaya. Untuk melakukannya tanpa mencopot, hentikan semua layanan, klik{" "}
              <em>Hapus aturan</em> di pengaturan DNS, klik <em>Hapus kepercayaan…</em> di
              Pengaturan, lalu hapus <C>…\.config\zefaro\bin</C> di{" "}
              <em>Edit variabel lingkungan untuk akun Anda</em>.
            </>,
            <>
              Hapus <C>%USERPROFILE%\.config\zefaro</C>. <strong>Ini juga menghapus database
              Anda.</strong>
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "faq",
    title: "Tanya jawab",
    icon: "circle-question",
    group: "Referensi",
    summary: "Jawaban singkat untuk pertanyaan umum.",
    body: () => <FaqList items={FAQ} />,
  },
];
