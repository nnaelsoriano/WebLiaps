/* ============================================================
   Lia Private Server — app logic
   ============================================================ */
(function () {
  'use strict';

  var SITE = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------
     Bilingual strings
     ------------------------------------------------------------ */
  var TEXT = {
    id: {
      'nav.play': 'Cara Main',
      'nav.features': 'Fitur',
      'nav.community': 'Komunitas',
      'stat.online': 'Pemain online',
      'stat.online.s': 'Main sekarang juga',
      'stat.hours': 'Jam online',
      'stat.hours.s': 'Nyala terus 24/7',
      'stat.server': 'Server',
      'stat.server.s': 'Dipantau terus-menerus',
      'roles': ['Farming bareng teman', 'Trading sepuasnya', 'Event & giveaway', 'Item eksklusif'],
      'tagline': 'Private server Growtopia. Main gratis, bareng teman-teman.',
      'cta.play': 'Mulai Main',
      'cta.guide': 'Lihat Cara Main',
      'checking': 'Mengecek server…',
      'online': 'Server online',
      'offline': 'Server sedang offline',
      'unknown': 'Status tidak tersedia',
      'players': function (n) { return n + ' pemain online'; },
      'info.site': 'Website',
      'info.ip': 'Alamat server',
      'info.discord': 'Undangan Discord',
      'copy': 'Salin',
      'copied': 'Tersalin',
      'toast.site': 'Link website disalin',
      'toast.discord': 'Link Discord disalin',
      'toast.fail': 'Gagal menyalin, salin manual ya',
      'toast.hosts': 'Alamat hosts disalin',
      'toast.cmd': 'Perintah disalin',
      'play.eyebrow': 'Cara Main',
      'play.title': 'Pilih perangkatmu',
      'play.lead': 'Pakai Growtopia resmi, tanpa aplikasi tambahan di PC. Ikuti langkah sesuai perangkat, cuma beberapa menit.',
      'win.title': 'Cara masuk di Windows',
      'win.exe.t': 'Cara 1: Windows Installer (.exe)',
      'win.exe.d': 'Unduh dan jalankan installer untuk pasang otomatis tanpa ribet.',
      'win.bat.t': 'Cara 2: Pakai .bat (GT Resmi)',
      'win.bat.d': 'Pakai Growtopia resmi dari PC dan jalankan file .bat sesuai langkah di bawah.',
      'win.s2': 'Langkah pakai file .bat',
      'win.1': 'Pasang Growtopia resmi untuk PC dari <a href="https://growtopiagame.com" target="_blank" rel="noopener">growtopiagame.com</a> kalau belum punya.',
      'win.2': 'Unduh file .bat (kalau browser bertanya, pilih <b>Keep</b> / <b>Simpan</b>):',
      'win.3': 'Klik dua kali file .bat (atau klik kanan &rarr; <b>Run as administrator</b>), lalu pilih <b>Yes</b> saat Windows minta izin administrator.',
      'win.4': 'Tutup Growtopia kalau sedang terbuka, lalu buka lagi dan klik <b>Play Online</b>.',
      'win.5': 'Pilih <b>Masuk sebagai tamu / buat akun</b> untuk membuat GrowID baru, atau login dengan GrowID server-mu.',
      'win.smartscreen': 'Kalau muncul "Windows protected your PC", klik <b>More info</b> &rarr; <b>Run anyway</b>.',
      'win.leave': 'Mau main di Growtopia asli lagi? Jalankan file .bat lagi, ketik <b>H</b> lalu Enter.',
      'help.title': 'Muncul error "Access to the path ... hosts is denied"?',
      'help.1': 'Unduh ulang file .bat dari tombol di atas. Versi terbaru otomatis membuka kunci file hosts, jadi biasanya langsung beres.',
      'help.2': 'Klik kanan file .bat &rarr; <b>Run as administrator</b> &rarr; <b>Yes</b>.',
      'help.3': 'Masih gagal? Berarti antivirus mengunci file hosts. Matikan sementara perlindungannya, jalankan file .bat lagi, lalu <b>nyalakan lagi</b> antivirusnya.',
      'help.4': 'Pakai Windows Security? Buka <b>Windows Security</b> &rarr; <b>Virus &amp; threat protection</b> &rarr; <b>Protection history</b>. Kalau ada file dari server kami yang diblokir, pilih <b>Actions</b> &rarr; <b>Allow on device</b>.',
      'help.more': 'Masih belum bisa? Buka ticket di Discord dan kirim screenshot errornya, staff akan bantu.',
      'soon': 'Segera hadir',
      'android.short': 'APK / GT 5.58',
      'android.only': 'SEMUA VERSI ANDROID · APK / GROWTOPIA 5.58',
      'android.apk.t': 'Cara 1: APK Langsung Main',
      'android.apk.d': 'Unduh dan instal APK-nya, langsung masuk ke server tanpa setting hosts tambahan.',
      'android.p11.t': 'Cara 2: GT 5.58 + Aplikasi Hosts',
      'android.p11.d': 'Ikuti tutorial di bawah ini (Android 11 – 13+): pasang Growtopia 5.58, lalu pakai PowerTunnel, Hosts Go atau Virtual Host.',
      'android.p13.t': 'Android 13 ke atas?',
      'android.p13.d': 'Bisa pakai tutorial di bawah juga, atau pakai APK Custom di Discord kami.',
      'android.join': 'Gabung Discord',
      'android.s1': 'Langkah 1: Pasang Growtopia 5.58',
      'android.g1': 'Hapus dulu Growtopia yang sekarang (dari Play Store). Akun Growtopia asli kamu aman, tersimpan di server Growtopia.',
      'android.g2': 'Unduh Growtopia 5.58 asli dari sumber resmi di bawah:',
      'android.g3': 'File-nya berformat <b>XAPK</b>. Pasang lewat aplikasi APKPure (tombol Install di halaman tadi), lalu izinkan <b>Instal dari sumber ini</b> kalau diminta.',
      'android.g4': 'Matikan update otomatis: buka Growtopia di <b>Play Store &rarr; titik tiga &rarr; matikan Aktifkan update otomatis</b>. Kalau ter-update ke versi baru, ulangi langkah ini.',
      'android.s2': 'Langkah 2: Pilih salah satu aplikasi',
      'android.url': 'Ketiga aplikasi di bawah memakai alamat hosts server ini:',
      'android.pt.t': 'PowerTunnel (disarankan)',
      'android.pt.1': 'Pasang <b>PowerTunnel</b>:',
      'android.pt.2': 'Buka PowerTunnel &rarr; <b>Plugins</b> &rarr; <b>Hosts</b> &rarr; buka <b>Settings</b>.',
      'android.pt.3': 'Tempel alamat hosts di atas (tombol <b>Salin</b>), lalu kembali.',
      'android.pt.4': 'Tekan tombol <b>CONNECT</b>, lalu buka Growtopia 5.58.',
      'android.hg.t': 'Hosts Go',
      'android.hg.1': 'Pasang <b>Hosts Go</b> dari Play Store:',
      'android.hg.2': 'Buka Hosts Go &rarr; <b>Hosts Editor</b> &rarr; aktifkan &rarr; <b>Download Hosts File</b>.',
      'android.hg.3': 'Tempel alamat hosts di atas (tombol <b>Salin</b>), lalu <b>Apply</b>.',
      'android.hg.4': 'Tekan <b>START</b>, lalu buka Growtopia 5.58.',
      'android.vh.t': 'Virtual Host',
      'android.vh.1': 'Pasang <b>Virtual Hosts</b> (file APK di halaman GitHub resminya):',
      'android.vh.2': 'Unduh file hosts server kami:',
      'android.vh.3': 'Buka Virtual Hosts &rarr; <b>SELECT HOSTS FILE</b> &rarr; pilih file hosts dari folder Download.',
      'android.vh.4': 'Nyalakan tombolnya, lalu buka Growtopia 5.58.',
      'android.dns': 'Masih tidak bisa masuk? Matikan <b>Private DNS</b>: <b>Pengaturan &rarr; Koneksi &rarr; Private DNS &rarr; Nonaktif</b>.',
      'android.leave': 'Mau main di Growtopia asli lagi? Matikan aplikasi hosts-nya (DISCONNECT / STOP), lalu update Growtopia dari Play Store.',
      'ios.safari': 'Buka halaman ini di <b>Safari</b>. Browser lain tidak bisa memasang profil.',
      'ios.1': 'Unduh profil server, lalu pilih <b>Izinkan</b>:',
      'ios.2': 'Buka <b>Pengaturan &rarr; Umum &rarr; VPN &amp; Manajemen Perangkat</b> &rarr; profil server &rarr; <b>Instal</b>.',
      'ios.3': 'Masih di <b>VPN &amp; Manajemen Perangkat</b>, buka <b>DNS</b> dan pastikan DNS server yang terpilih.',
      'ios.4': 'Buka <b>Pengaturan &rarr; Umum &rarr; Mengenai &rarr; Pengaturan Kepercayaan Sertifikat</b>, lalu nyalakan sertifikat server.',
      'ios.5': 'Tutup Growtopia sepenuhnya (geser ke atas dari app switcher), buka lagi, login seperti biasa, dan kamu masuk ke server kami. Nggak perlu aplikasi tambahan.',
      'ios.surge': 'Dulu pakai Surge? Matikan Surge dan hapus profil lama dulu, baru pasang profil baru ini.',
      'ios.rgt.t': 'Cara balik ke Growtopia asli (RGT)',
      'ios.rgt.1': 'Buka <b>Pengaturan &rarr; Umum &rarr; VPN &amp; Manajemen Perangkat &rarr; DNS</b>.',
      'ios.rgt.2': 'Pilih <b>Otomatis</b>, jangan DNS server kami.',
      'ios.rgt.3': 'Tutup Growtopia sepenuhnya, lalu buka lagi. Sekarang kamu masuk ke Growtopia asli.',
      'mac.title': 'Cara masuk di Mac',
      'mac.1': 'Pasang Growtopia resmi untuk Mac dari <a href="https://growtopiagame.com" target="_blank" rel="noopener">growtopiagame.com</a> kalau belum punya.',
      'mac.2': 'Buka <b>Terminal</b>: tekan <b>Cmd + Spasi</b>, ketik <b>Terminal</b>, lalu Enter.',
      'mac.3': 'Salin perintah ini, tempel di Terminal, lalu tekan Enter:',
      'mac.4': 'Ketik <b>password Mac</b>-mu lalu Enter. Hurufnya memang tidak kelihatan saat diketik. Kalau muncul jendela minta izin, masukkan password lagi dan pilih <b>Update Settings</b> / <b>Izinkan</b>.',
      'mac.5': 'Tunggu sampai muncul <b>Berhasil!</b>, tutup Growtopia kalau sedang terbuka, lalu buka lagi dan klik <b>Play Online</b>.',
      'mac.note': 'Cara Mac ini masih baru. Kalau tidak bisa masuk, buka ticket di Discord ya.',
      'mac.leave': 'Mau main di Growtopia asli lagi? Jalankan perintah ini di Terminal:',
      'feat.eyebrow': 'Fitur',
      'feat.title': 'Yang cuma ada di server ini',
      'feat.lead': 'Item dan event buatan sendiri, dirancang supaya farming dan main bareng lebih seru.',
      'badge.exclusive': 'EKSKLUSIF',
      'feat.view': 'Lihat efek item',
      'topup.go': 'Buka Top Up',
      'comm.eyebrow': 'Komunitas',
      'comm.title': 'Main bareng, update duluan',
      'comm.lead': 'Info event, giveaway, bantuan staff dan pengumuman update ada di Discord dan grup WhatsApp.',
      'discord': 'Gabung Discord',
      'whatsapp': 'Gabung grup WhatsApp',
      'wachannel': 'Ikuti saluran WhatsApp',
      'tiktok': 'Follow TikTok',
      'items.eyebrow': 'Efek Item',
      'items.title': 'Efek item top up',
      'items.lead': 'Setiap item punya efek nyata di dalam game. Ini ringkasannya.',
      'items.back': 'Kembali ke beranda',
      'footer': 'Private server, tidak berafiliasi dengan Ubisoft atau Growtopia.'
    },
    en: {
      'nav.play': 'How to Play',
      'nav.features': 'Features',
      'nav.community': 'Community',
      'stat.online': 'Players online',
      'stat.online.s': 'Jump in right now',
      'stat.hours': 'Hours online',
      'stat.hours.s': 'Powered 24/7',
      'stat.server': 'Server',
      'stat.server.s': 'Watched around the clock',
      'roles': ['Farm with friends', 'Trade all you want', 'Events & giveaways', 'Exclusive items'],
      'tagline': 'A Growtopia private server. Free to play, with friends.',
      'cta.play': 'Start Playing',
      'cta.guide': 'See How to Play',
      'checking': 'Checking server…',
      'online': 'Server online',
      'offline': 'Server is offline',
      'unknown': 'Status unavailable',
      'players': function (n) { return n + (n === 1 ? ' player online' : ' players online'); },
      'info.site': 'Website',
      'info.ip': 'Server address',
      'info.discord': 'Discord invite',
      'copy': 'Copy',
      'copied': 'Copied',
      'toast.site': 'Website link copied',
      'toast.discord': 'Discord link copied',
      'toast.fail': 'Could not copy, please copy it by hand',
      'toast.hosts': 'Hosts address copied',
      'toast.cmd': 'Command copied',
      'play.eyebrow': 'How to Play',
      'play.title': 'Pick your device',
      'play.lead': 'Uses the official Growtopia, no extra app on PC. Follow the steps for your device; it only takes a few minutes.',
      'win.title': 'How to join on Windows',
      'win.exe.t': 'Option 1: Windows Installer (.exe)',
      'win.exe.d': 'Download and run the installer for an easy automatic setup.',
      'win.bat.t': 'Option 2: Use the .bat file (Official GT)',
      'win.bat.d': 'Use the official Growtopia for PC and run the .bat file following the steps below.',
      'win.s2': 'Steps Using the .bat file',
      'win.1': 'Install the official Growtopia for PC from <a href="https://growtopiagame.com" target="_blank" rel="noopener">growtopiagame.com</a> if you don\'t have it yet.',
      'win.2': 'Download the .bat file (if your browser asks, choose <b>Keep</b>):',
      'win.3': 'Double-click the .bat file (or right-click &rarr; <b>Run as administrator</b>), then choose <b>Yes</b> when Windows asks for administrator access.',
      'win.4': 'Close Growtopia if it is open, then start it again and click <b>Play Online</b>.',
      'win.5': 'Choose <b>Masuk sebagai tamu / buat akun</b> (guest / create account) to make a new GrowID, or log in with your GrowID.',
      'win.smartscreen': 'If you see "Windows protected your PC", click <b>More info</b> &rarr; <b>Run anyway</b>.',
      'win.leave': 'Want to play the official Growtopia again? Run the .bat file again, type <b>H</b> and press Enter.',
      'help.title': 'Getting "Access to the path ... hosts is denied"?',
      'help.1': 'Download the .bat file again with the button above. The latest version unlocks the hosts file by itself, which usually fixes it.',
      'help.2': 'Right-click the .bat file &rarr; <b>Run as administrator</b> &rarr; <b>Yes</b>.',
      'help.3': 'Still failing? Your antivirus is locking the hosts file. Pause its protection for a moment, run the .bat file again, then <b>turn the antivirus back on</b>.',
      'help.4': 'Using Windows Security? Open <b>Windows Security</b> &rarr; <b>Virus &amp; threat protection</b> &rarr; <b>Protection history</b>. If our file was blocked, choose <b>Actions</b> &rarr; <b>Allow on device</b>.',
      'help.more': 'Still stuck? Open a ticket in our Discord and send a screenshot of the error; staff will help.',
      'soon': 'Coming soon',
      'android.short': 'APK / GT 5.58',
      'android.only': 'EVERY ANDROID VERSION · APK / GROWTOPIA 5.58',
      'android.apk.t': 'Option 1: Direct-Play APK',
      'android.apk.d': 'Download and install the APK to join directly without extra hosts setup.',
      'android.p11.t': 'Option 2: GT 5.58 + Hosts App',
      'android.p11.d': 'Follow the guide below (Android 11 – 13+): install Growtopia 5.58, then use PowerTunnel, Hosts Go or Virtual Host.',
      'android.p13.t': 'Android 13 or newer?',
      'android.p13.d': 'The guide below works too, or use the Custom APK on our Discord.',
      'android.join': 'Join Discord',
      'android.s1': 'Step 1: Install Growtopia 5.58',
      'android.g1': 'Uninstall your current Growtopia (from the Play Store) first. Your official Growtopia account is safe; it is stored on Growtopia\'s servers.',
      'android.g2': 'Download the official Growtopia 5.58 from the source below:',
      'android.g3': 'The file is an <b>XAPK</b>. Install it with the APKPure app (the Install button on that page) and allow <b>Install from this source</b> if asked.',
      'android.g4': 'Turn off auto-update: open Growtopia in the <b>Play Store &rarr; three dots &rarr; untick Enable auto update</b>. If it updates anyway, repeat this step.',
      'android.s2': 'Step 2: Pick one app',
      'android.url': 'All three apps below use this hosts address:',
      'android.pt.t': 'PowerTunnel (recommended)',
      'android.pt.1': 'Install <b>PowerTunnel</b>:',
      'android.pt.2': 'Open PowerTunnel &rarr; <b>Plugins</b> &rarr; <b>Hosts</b> &rarr; open <b>Settings</b>.',
      'android.pt.3': 'Paste the hosts address above (the <b>Copy</b> button), then go back.',
      'android.pt.4': 'Tap <b>CONNECT</b>, then open Growtopia 5.58.',
      'android.hg.t': 'Hosts Go',
      'android.hg.1': 'Install <b>Hosts Go</b> from the Play Store:',
      'android.hg.2': 'Open Hosts Go &rarr; <b>Hosts Editor</b> &rarr; enable it &rarr; <b>Download Hosts File</b>.',
      'android.hg.3': 'Paste the hosts address above (the <b>Copy</b> button), then <b>Apply</b>.',
      'android.hg.4': 'Tap <b>START</b>, then open Growtopia 5.58.',
      'android.vh.t': 'Virtual Host',
      'android.vh.1': 'Install <b>Virtual Hosts</b> (the APK on its official GitHub page):',
      'android.vh.2': 'Download our hosts file:',
      'android.vh.3': 'Open Virtual Hosts &rarr; <b>SELECT HOSTS FILE</b> &rarr; pick the hosts file from Downloads.',
      'android.vh.4': 'Switch it on, then open Growtopia 5.58.',
      'android.dns': 'Still can\'t get in? Turn off <b>Private DNS</b>: <b>Settings &rarr; Connections &rarr; Private DNS &rarr; Off</b>.',
      'android.leave': 'Want to play the official Growtopia again? Turn the hosts app off (DISCONNECT / STOP) and update Growtopia from the Play Store.',
      'ios.safari': 'Open this page in <b>Safari</b>. Other browsers cannot install profiles.',
      'ios.1': 'Download the server profile, then tap <b>Allow</b>:',
      'ios.2': 'Open <b>Settings &rarr; General &rarr; VPN &amp; Device Management</b> &rarr; the profile &rarr; <b>Install</b>.',
      'ios.3': 'Still in <b>VPN &amp; Device Management</b>, open <b>DNS</b> and make sure the server DNS is selected.',
      'ios.4': 'Open <b>Settings &rarr; General &rarr; About &rarr; Certificate Trust Settings</b>, and turn on the server certificate.',
      'ios.5': 'Close Growtopia completely (swipe it away in the app switcher), open it again, log in as usual, and you are on our server. No extra app needed.',
      'ios.surge': 'Used Surge before? Turn Surge off and remove the old profile first, then install this new one.',
      'ios.rgt.t': 'How to go back to the official Growtopia (RGT)',
      'ios.rgt.1': 'Open <b>Settings &rarr; General &rarr; VPN &amp; Device Management &rarr; DNS</b>.',
      'ios.rgt.2': 'Choose <b>Automatic</b> instead of our server DNS.',
      'ios.rgt.3': 'Close Growtopia completely and open it again. Now you are on the official Growtopia.',
      'mac.title': 'How to join on Mac',
      'mac.1': 'Install the official Growtopia for Mac from <a href="https://growtopiagame.com" target="_blank" rel="noopener">growtopiagame.com</a> if you don\'t have it yet.',
      'mac.2': 'Open <b>Terminal</b>: press <b>Cmd + Space</b>, type <b>Terminal</b> and press Enter.',
      'mac.3': 'Copy this command, paste it into Terminal and press Enter:',
      'mac.4': 'Type your <b>Mac password</b> and press Enter. The letters stay hidden while you type. If a window asks for permission, enter your password again and choose <b>Update Settings</b> / <b>Allow</b>.',
      'mac.5': 'Wait until it shows <b>Berhasil!</b> (Done!), close Growtopia if it is open, then start it again and click <b>Play Online</b>.',
      'mac.note': 'The Mac method is still new. If you cannot get in, open a ticket on Discord.',
      'mac.leave': 'Want to play the official Growtopia again? Run this in Terminal:',
      'feat.eyebrow': 'Features',
      'feat.title': 'Only on this server',
      'feat.lead': 'Our own items and events, made to make farming and playing together more fun.',
      'badge.exclusive': 'EXCLUSIVE',
      'feat.view': 'See item effects',
      'topup.go': 'Open Top Up',
      'comm.eyebrow': 'Community',
      'comm.title': 'Play together, hear it first',
      'comm.lead': 'Events, giveaways, staff help and update announcements are on our Discord and WhatsApp group.',
      'discord': 'Join our Discord',
      'whatsapp': 'Join our WhatsApp group',
      'wachannel': 'Follow our WhatsApp channel',
      'tiktok': 'Follow us on TikTok',
      'items.eyebrow': 'Item Effects',
      'items.title': 'What each top up item does',
      'items.lead': 'Every item has a real effect in game. Here is the short version.',
      'items.back': 'Back to home',
      'footer': 'Private server, not affiliated with Ubisoft or Growtopia.'
    }
  };

  var lang = 'id';
  var statusKey = 'checking';
  var players = null;
  var refreshers = [];

  function statusText() {
    if (statusKey === 'online' && players !== null) return TEXT[lang].players(players);
    return TEXT[lang][statusKey] || TEXT[lang].unknown;
  }

  function applyLang() {
    var dict = TEXT[lang] || TEXT.id;
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (el) {
      var v = dict[el.dataset.i18n];
      if (v !== undefined) el.innerHTML = v;
    });
    $$('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });
    var st = $('#status-text');
    if (st) st.textContent = statusText();
    var chip = $('#status');
    if (chip) {
      chip.classList.toggle('on', statusKey === 'online');
      chip.classList.toggle('off', statusKey === 'offline');
    }
    try { localStorage.setItem('gtps-lang', lang); } catch (e) {}
  }

  function setLang(next) {
    lang = TEXT[next] ? next : 'id';
    applyLang();
    refreshers.forEach(function (fn) { fn(); });
  }

  var savedLang = null;
  try { savedLang = localStorage.getItem('gtps-lang'); } catch (e) {}
  setLang(savedLang || ((navigator.language || '').toLowerCase().indexOf('id') === 0 ? 'id' : 'en'));

  $$('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.dataset.lang); });
  });

  /* ------------------------------------------------------------
     Bind config values into the DOM
     ------------------------------------------------------------ */
  function resolve(path) {
    var parts = String(path).split('.');
    var val = SITE;
    for (var i = 0; i < parts.length; i++) {
      if (val === undefined || val === null) return undefined;
      val = val[parts[i]];
    }
    return val;
  }

  function bindConfig() {
    $$('[data-config]').forEach(function (el) {
      var val = resolve(el.dataset.config);
      if (val === undefined || val === null) return;
      if (el.dataset.configHref !== undefined) el.setAttribute('href', val);
      else el.textContent = val;
    });
    $$('[data-config-text]').forEach(function (el) {
      var val = resolve(el.dataset.configText);
      if (val === undefined || val === null) return;
      if (el.dataset.configHref !== undefined) el.setAttribute('href', val);
      else el.textContent = val;
    });
    $$('[data-config-href]').forEach(function (el) {
      var val = resolve(el.dataset.configHref);
      if (val === undefined || val === null || val === '') return;
      el.setAttribute('href', val);
    });
    $$('[data-config-src]').forEach(function (el) {
      var val = resolve(el.dataset.configSrc);
      if (val) el.setAttribute('src', val);
    });
    $$('[data-config-download]').forEach(function (el) {
      var val = resolve(el.dataset.configDownload);
      if (val) {
        el.setAttribute('href', val);
      } else {
        var holder = el.closest('p');
        if (holder) holder.style.display = 'none';
        var block = el.closest('[data-optional-block]');
        if (block) block.style.display = 'none';
      }
    });
  }
  bindConfig();

  /* ------------------------------------------------------------
     Toast
     ------------------------------------------------------------ */
  var toastEl = $('#toast');
  var toastTimer = null;

  function showToast(text, ok) {
    if (!toastEl) return;
    $('#toast-text').textContent = text;
    toastEl.classList.toggle('err', ok === false);
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {}
    var ta = Object.assign(document.createElement('textarea'), { value: text });
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }

  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      var target = btn.dataset.copy;
      var text;
      if (target.indexOf('data:') === 0) text = target.slice(5);
      else {
        var el = document.querySelector(target);
        if (!el) { showToast(TEXT[lang]['toast.fail'], false); return; }
        if (el.tagName === 'A' && el.getAttribute('href')) text = el.href;
        else text = el.getAttribute('data-copy-value') || el.textContent.trim();
      }
      var ok = await copyText(text);
      if (ok) {
        var old = btn.innerHTML;
        btn.classList.add('done');
        btn.innerHTML = (TEXT[lang].copied);
        showToast(btn.dataset.toastKey ? TEXT[lang][btn.dataset.toastKey] : TEXT[lang].copied);
        setTimeout(function () { btn.classList.remove('done'); btn.innerHTML = old; }, 1400);
      } else {
        showToast(TEXT[lang]['toast.fail'], false);
      }
    });
  });

  /* ------------------------------------------------------------
     Tabs (panduan per perangkat)
     ------------------------------------------------------------ */
  var tabs = $$('[role="tab"]');

  function showTab(id) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('aria-controls') === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { showTab(t.getAttribute('aria-controls')); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var i = tabs.indexOf(t);
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      showTab(next.getAttribute('aria-controls'));
      next.focus();
    });
  });

  var ua = navigator.userAgent;
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isMac = /Macintosh|Mac OS X/.test(ua) && !isIOS;
  if (/Android/i.test(ua)) showTab('tut-android');
  else if (isIOS) showTab('tut-ios');
  else if (isMac) showTab('tut-mac');
  else showTab('tut-windows');

  if (location.hash === '#bantuan') {
    showTab('tut-windows');
    var help = $('#bantuan');
    if (help) {
      help.open = true;
      requestAnimationFrame(function () { help.scrollIntoView({ block: 'start' }); });
    }
  }

  /* ------------------------------------------------------------
     Server status
     ------------------------------------------------------------ */
  function setStatus(state, count) {
    statusKey = state;
    players = (typeof count === 'number' && isFinite(count)) ? count : null;
    var chip = $('#status');
    if (chip) {
      chip.classList.toggle('on', state === 'online');
      chip.classList.toggle('off', state === 'offline');
    }
    var st = $('#status-text');
    if (st) st.textContent = statusText();
    var live = $('#stat-players');
    if (live) {
      live.textContent = players !== null ? String(players) : (state === 'online' ? '—' : '0');
    }
  }

  function parseStatus(raw) {
    if (!raw) return { state: 'unknown', players: null };
    if (typeof raw === 'object') {
      var on = raw.online !== undefined ? raw.online : raw.status;
      var pl = raw.players !== undefined ? raw.players : raw.count;
      if (typeof pl === 'string') pl = parseInt(pl.replace(/[^0-9]/g, ''), 10);
      var isOn = on === true || on === 'online' || on === 'up' || on === 1 || on === '1';
      var isOff = on === false || on === 'offline' || on === 'down' || on === 0 || on === '0';
      return {
        state: isOn ? 'online' : isOff ? 'offline' : 'unknown',
        players: typeof pl === 'number' && isFinite(pl) ? pl : null
      };
    }
    var text = String(raw).toLowerCase();
    var m = text.match(/(\d+)\s*(players|pemain|player|online)/);
    var players = m ? parseInt(m[1], 10) : null;
    if (/offline|down|maintenance|closed/.test(text)) return { state: 'offline', players: players };
    if (/online|up|running|active/.test(text)) return { state: 'online', players: players };
    return { state: 'unknown', players: players };
  }

  async function pollStatus() {
    var endpoint = SITE.statusEndpoint;
    if (!endpoint) {
      setStatus(SITE.statusFallbackOnline === false ? 'offline' : 'online', null);
      return;
    }
    try {
      var res = await fetch(endpoint, { cache: 'no-store' });
      var raw = await res.text();
      var parsed;
      try { parsed = parseStatus(JSON.parse(raw)); } catch (e) { parsed = parseStatus(raw); }
      setStatus(parsed.state, parsed.players);
    } catch (e) {
      setStatus('unknown', null);
    }
  }

  pollStatus();
  if (SITE.statusEndpoint && SITE.statusPollMs) {
    setInterval(pollStatus, SITE.statusPollMs);
  }

  /* ------------------------------------------------------------
     Count-up angka pada statistik
     ------------------------------------------------------------ */
  function countUp(el) {
    var target = parseFloat(el.dataset.count);
    if (!isFinite(target)) return;
    var suffix = el.dataset.suffix || '';
    var dur = 1200;
    var start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------
     Reveal on scroll + count-up
     ------------------------------------------------------------ */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        $$('[data-count]', entry.target).forEach(countUp);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('in');
      $$('[data-count]', el).forEach(countUp);
    });
  }

  /* ------------------------------------------------------------
     Typewriter untuk baris peran
     ------------------------------------------------------------ */
  (function typewriter() {
    var el = $('#role-word');
    if (!el) return;
    var ri = 0, ci = 0, deleting = false;

    function tick() {
      var list = TEXT[lang].roles;
      var word = list[ri % list.length];
      ci += deleting ? -1 : 1;
      el.textContent = word.slice(0, ci);
      var delay = deleting ? 45 : 85;
      if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri++; delay = 350; }
      setTimeout(tick, delay);
    }
    tick();
  })();

  /* ------------------------------------------------------------
     Starfield
     ------------------------------------------------------------ */
  (function starfield() {
    var canvas = $('#stars');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var stars = [];
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, visible = true, running = false;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build(w, h);
    }

    function build(w, h) {
      var count = Math.min(160, Math.floor((w * h) / 9000));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.3 + 0.3,
          a: Math.random(),
          s: Math.random() * 0.0006 + 0.0002,
          v: (Math.random() - 0.5) * 0.12
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        st.a += st.s;
        var alpha = 0.25 + Math.abs(Math.sin(st.a)) * 0.6;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(242, 120, 209, ' + alpha.toFixed(3) + ')';
        ctx.fill();
        st.x += st.v;
        if (st.x < -2) st.x = w + 2;
        if (st.x > w + 2) st.x = -2;
      }
      if (visible) { requestAnimationFrame(draw); } else { running = false; }
    }

    function start() {
      if (running) return;
      running = true;
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
      }).observe(canvas);
    }
    start();
  })();

  /* ------------------------------------------------------------
     Cursor ring + cahaya kuning yang menyebar
     ------------------------------------------------------------ */
  (function pointer() {
    var fine = window.matchMedia('(pointer: fine)').matches;
    var cursor = $('#cursor'), dot = $('#cursorDot'), spot = $('#spot');
    if (!spot && !cursor) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, sx = 0, sy = 0;
    var primed = false, running = false, idle = 0;

    function loop() {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      sx += (tx - sx) * 0.06;
      sy += (ty - sy) * 0.06;
      if (cursor) cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      if (spot) spot.style.transform = 'translate3d(' + sx + 'px,' + sy + 'px,0)';
      if (running) requestAnimationFrame(loop);
    }

    function aim(x, y) {
      tx = x; ty = y;
      if (!primed) { primed = true; cx = sx = x; cy = sy = y; }
      if (dot) { dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; dot.classList.add('on'); }
      if (cursor) cursor.classList.add('on');
      if (spot) spot.classList.add('on');
      if (!running) { running = true; requestAnimationFrame(loop); }
    }

    function ripple(x, y) {
      if (!spot) return;
      var r = document.createElement('span');
      r.className = 'ripple';
      r.style.setProperty('--x', x + 'px');
      r.style.setProperty('--y', y + 'px');
      r.addEventListener('animationend', function () { r.remove(); });
      document.body.appendChild(r);
    }

    function rest() {
      clearTimeout(idle);
      idle = setTimeout(function () {
        if (spot) spot.classList.remove('on');
        running = false;
      }, 900);
    }

    if (fine) {
      document.addEventListener('mousemove', function (e) {
        clearTimeout(idle);
        aim(e.clientX, e.clientY);
      });
      document.addEventListener('mousedown', function (e) { ripple(e.clientX, e.clientY); });
      document.addEventListener('mouseover', function (e) {
        var hot = e.target.closest('a, button, .card, summary, .tab');
        if (cursor) cursor.classList.toggle('hot', !!hot);
      });
      return;
    }

    document.addEventListener('touchstart', function (e) {
      var t = e.changedTouches[0];
      clearTimeout(idle);
      aim(t.clientX, t.clientY);
      ripple(t.clientX, t.clientY);
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      var t = e.changedTouches[0];
      tx = t.clientX; ty = t.clientY;
    }, { passive: true });
    document.addEventListener('touchend', rest, { passive: true });
    document.addEventListener('touchcancel', rest, { passive: true });
  })();

  /* ------------------------------------------------------------
     Tilt cards
     ------------------------------------------------------------ */
  if (window.matchMedia('(hover: hover)').matches) {
    $$('.tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
        var ry = (px - 0.5) * 5;
        var rx = (0.5 - py) * 5;
        card.style.transform = 'translate3d(0,-4px,0) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------ */
  var menuBtn = $('#menu-btn');
  var mnav = $('#mnav');
  if (menuBtn && mnav) {
    menuBtn.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', mnav).forEach(function (a) {
      a.addEventListener('click', function () {
        mnav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', function (e) {
      if (!mnav.classList.contains('open')) return;
      if (mnav.contains(e.target) || menuBtn.contains(e.target)) return;
      mnav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  }

  /* ------------------------------------------------------------
     Top bar solid saat scroll + parallax hero
     ------------------------------------------------------------ */
  (function scrollFx() {
    var top = $('#top');
    var heroBg = $('.hero-bg');
    var logoWrap = $('.logo-wrap');
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var y = window.scrollY || window.pageYOffset;
        if (top) top.classList.toggle('solid', y > 40);
        if (heroBg) heroBg.style.transform = 'translate3d(0,' + (y * 0.22) + 'px,0)';
        if (logoWrap) logoWrap.style.transform = 'translate3d(0,' + (y * 0.06) + 'px,0)';
      });
    }, { passive: true });
  })();

  /* ------------------------------------------------------------
     Nav aktif sesuai section
     ------------------------------------------------------------ */
  (function navSpy() {
    var links = $$('.nav a');
    var sections = links
      .map(function (a) {
        var id = a.getAttribute('href');
        return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
      })
      .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('cur', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  })();

  /* ------------------------------------------------------------
     Render fitur & item dari config
     ------------------------------------------------------------ */
  (function render() {
    var featWrap = $('#features');
    if (featWrap && Array.isArray(SITE.features)) {
      featWrap.innerHTML = SITE.features.map(function (f) {
        return '<article class="card feat tilt reveal">' +
          (f.exclusive ? '<span class="badge" data-i18n="badge.exclusive"></span>' : '') +
          '<div class="ico" aria-hidden="true">' + (f.icon || '★') + '</div>' +
          '<h3 data-f-title="' + f.id + '"></h3>' +
          '<p data-f-desc="' + f.id + '"></p>' +
          '</article>';
      }).join('');

      var fill = function () {
        SITE.features.forEach(function (f) {
          var t = document.querySelector('[data-f-title="' + f.id + '"]');
          var d = document.querySelector('[data-f-desc="' + f.id + '"]');
          if (t) t.textContent = (lang === 'en' ? (f.titleEn || f.title) : f.title);
          if (d) d.textContent = (lang === 'en' ? (f.descEn || f.desc) : f.desc);
        });
        $$('[data-i18n]', featWrap).forEach(function (el) {
          var v = TEXT[lang][el.dataset.i18n];
          if (v !== undefined) el.innerHTML = v;
        });
      };
      fill();
      refreshers.push(fill);
    }


    var itemWrap = $('#item-list');
    if (itemWrap && Array.isArray(SITE.shopItems)) {
      itemWrap.innerHTML = SITE.shopItems.map(function (it, i) {
        return '<article class="card item tilt reveal">' +
          '<div class="ico" aria-hidden="true">' + (it.icon || '★') + '</div>' +
          '<div><h3>' + it.name + '</h3><p data-i-desc="' + i + '">' + it.desc + '</p></div>' +
          '</article>';
      }).join('');

      var fillItems = function () {
        SITE.shopItems.forEach(function (it, i) {
          var p = document.querySelector('[data-i-desc="' + i + '"]');
          if (p) p.textContent = (lang === 'en' ? (it.descEn || it.desc) : it.desc);
        });
      };
      fillItems();
      refreshers.push(fillItems);

      var io2 = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          io2.unobserve(e.target);
        });
      }, { threshold: 0.12 }) : null;
      if (io2) $$('.reveal', itemWrap).forEach(function (el) { io2.observe(el); });
      else $$('.reveal', itemWrap).forEach(function (el) { el.classList.add('in'); });
    }
  })();

  /* ------------------------------------------------------------
     Tombol CTA utama -> scroll ke panduan / buka Discord
     ------------------------------------------------------------ */
  var cta = $('#cta-play');
  if (cta) {
    cta.addEventListener('click', function (e) {
      e.preventDefault();
      var panel = document.querySelector('#panduan .panel:not([hidden])');
      var anchor = panel || document.getElementById('panduan');
      if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();
