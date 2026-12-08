/* ============================================================
   Lia Private Server — app logic
   ============================================================ */
(function () {
  'use strict';

  var SITE = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------
     Bilingual strings (ID & EN)
     ------------------------------------------------------------ */
  var TEXT = {
    id: {
      'nav.play': 'Cara Main',
      'nav.features': 'Fitur',
      'nav.community': 'Komunitas',
      'nav.back': 'Kembali',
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
      'info.community': 'Grup Komunitas',
      'info.discord': 'Undangan Discord',
      'copy': 'Salin',
      'copy.url': 'Copy URL',
      'copy.hosts': 'Copy Hosts',
      'copied': 'Tersalin',
      'toast.site': 'Link website disalin',
      'toast.community': 'Link komunitas disalin',
      'toast.discord': 'Link Discord disalin',
      'toast.fail': 'Gagal menyalin, salin manual ya',
      'toast.hosts': 'Baris hosts disalin',
      'toast.url': 'URL disalin',
      'toast.cmd': 'Perintah disalin',

      'play.eyebrow': 'Cara Main',
      'play.title': 'Pilih perangkatmu',
      'play.lead': 'Ikuti panduan sesuai perangkatmu untuk memasang sertifikat & menghubungkan Growtopia ke Lia Private Server.',

      /* Sertifikat Umum (Windows, iOS Surge, macOS) */
      'cert.badge': 'Sertifikat Wajib · Growtopia V5.59+',
      'cert.title': 'Certificate Required (Growtopia V5.59+)',
      'cert.desc': 'Versi Growtopia terbaru mewajibkan sertifikat GTPS Hosting dipercaya sebelum terhubung ke server ini.',
      'cert.note': 'Hanya instal sertifikat yang diunduh langsung dari GTPS Hosting. Jangan pernah menginstal sertifikat yang dikirim pemain lain atau situs tidak dikenal.',
      'cert.btn': 'Download Certificate',

      /* WINDOWS */
      'win.title': 'Cara masuk di Windows',
      'win.cert.1': '<b>Download the Certificate</b> — Unduh root certificate GTPS Hosting menggunakan tombol di atas.',
      'win.cert.2': '<b>Install Certificate</b> — Klik dua kali sertifikat yang sudah diunduh &rarr; <b>Install Certificate</b> &rarr; pilih <b>Local Machine</b>.',
      'win.cert.3': '<b>Choose Trusted Root Store</b> — Pilih <b>"Place all certificates in the following store"</b> &rarr; <b>Browse</b> &rarr; <b>Trusted Root Certification Authorities</b> &rarr; <b>Finish</b>.',
      'win.cert.4': '<b>Continue Setup</b> — Lanjutkan dengan pengaturan file hosts Windows di bawah ini.',
      'win.hosts.badge': 'Pengaturan File Hosts Windows',
      'win.hosts.1': '<b>Run Notepad as Administrator</b> — Klik kanan Notepad lalu pilih <b>"Run as Administrator"</b>.',
      'win.hosts.2': '<b>Open hosts file</b> — Buka menu <b>File &rarr; Open</b> lalu arahkan ke lokasi berikut:',
      'win.hosts.3': '<b>Add entries</b> — Klik tombol <b>Copy Hosts</b> di bawah, tempelkan kedua baris tersebut di bagian paling bawah file, lalu simpan (<b>Ctrl + S</b>):',
      'win.hosts.4': '<b>Launch Growtopia</b> — Buka Growtopia dan klik <b>Play</b>.',

      /* ANDROID */
      'android.title': 'Cara masuk di Android',
      'android.apk.badge': 'Aplikasi Langsung Main',
      'android.apk.t': 'Aplikasi LiaPS (APK)',
      'android.apk.d': 'Unduh dan instal Aplikasi LiaPS langsung di perangkat Android kamu untuk masuk ke server.',
      'android.apk.btn': 'Aplikasi LiaPS',
      'android.pt.badge': 'Tutorial PowerTunnel',
      'android.pt.btn': 'Download PowerTunnel',
      'android.pt.1': '<b>Install PowerTunnel</b> — Unduh dari rilis resmi dan instal APK-nya di perangkatmu.',
      'android.pt.2': '<b>Configure Host Settings</b> — Buka PowerTunnel &rarr; <b>☰</b> &rarr; <b>Host Settings</b> &rarr; <b>Host list URL</b>. Klik <b>Copy URL</b> lalu tempel ke PowerTunnel:',
      'android.pt.3': '<b>Start</b> — Atur <b>Update period</b> ke <b>On start</b>, lalu tekan <b>Start</b>.',
      'android.pt.4': '<b>Launch Growtopia</b> — Buka Growtopia dan klik <b>Play</b>.',

      /* iOS */
      'ios.title': 'Cara masuk di iOS',
      'ios.prof.badge': 'Cara 1 · Tanpa Aplikasi',
      'ios.prof.t': 'iOS Profile (no app)',
      'ios.prof.btn': 'Download Profile',
      'ios.prof.1': '<b>Download the profile</b> — Buka halaman ini di <b>Safari</b> (bukan Chrome), tekan <b>Download Profile</b>, lalu pilih <b>Allow</b>.',
      'ios.prof.2': '<b>Install the profile</b> — Buka <b>Settings</b>, ketuk <b>Profile Downloaded</b> di bagian atas, lalu ketuk <b>Install</b> dan masukkan passcode kamu.',
      'ios.prof.3': '<b>Trust the certificate</b> — Buka <b>Settings &rarr; General &rarr; About &rarr; Certificate Trust Settings</b> dan aktifkan <b>GTPS Hosting CA</b>.',
      'ios.prof.4': '<b>Check the DNS setting</b> — Buka <b>Settings &rarr; General &rarr; VPN &amp; Device Management &rarr; DNS</b> dan pastikan <b>GTPS DNS</b> sudah terpilih.',
      'ios.prof.5': '<b>Launch Growtopia</b> — Matikan Surge atau aplikasi VPN lainnya, buka Growtopia dan klik <b>Play</b>.',

      'ios.surge.badge': 'Cara 2 · Menggunakan Surge 6',
      'ios.surge.t': 'Surge 6 Tutorial',
      'ios.cert.1': '<b>Download the Certificate</b> — Buka link sertifikat di atas lewat <b>Safari</b>. iOS akan menampilkan notifikasi profil telah diunduh.',
      'ios.cert.2': '<b>Install the Profile</b> — Buka <b>Settings &rarr; General &rarr; VPN &amp; Device Management</b> &rarr; pilih profil <b>GTPS Hosting CA</b> yang diunduh &rarr; <b>Install</b>.',
      'ios.cert.3': '<b>Enable Full Trust</b> — Buka <b>Settings &rarr; General &rarr; About &rarr; Certificate Trust Settings</b>. Aktifkan <b>"Full Trust"</b> untuk <b>GTPS Hosting CA</b>. Menginstal profil saja belum cukup.',
      'ios.cert.4': '<b>Continue Setup</b> — Setelah Full Trust aktif, lanjutkan ke pengaturan Surge di bawah ini.',
      'ios.surge.step2': 'Langkah Kedua · Setup Surge 6',
      'ios.surge.1': '<b>Install Surge 6</b> — Unduh Surge dari App Store (membutuhkan iOS 17 atau lebih baru).',
      'ios.surge.2': '<b>Import the profile</b> — Tekan <b>Open in Surge</b> dan biarkan Surge memasang profilnya. Atau di Surge buka <b>Profile &rarr; Download Profile from URL</b> lalu tempel URL yang disalin:',
      'ios.surge.open': 'Open in Surge',
      'ios.surge.3': '<b>Start Surge</b> — Nyalakan Surge dan tekan <b>Allow</b> saat iOS meminta izin menambahkan konfigurasi VPN.',
      'ios.surge.4': '<b>Launch Growtopia</b> — Buka Growtopia dan klik <b>Play</b>.',

      /* MAC */
      'mac.title': 'Cara masuk di macOS',
      'mac.cert.1': '<b>Download the Certificate</b> — Unduh root certificate GTPS Hosting menggunakan tombol di atas.',
      'mac.cert.2': '<b>Add it to Keychain</b> — Buka sertifikat dengan <b>Keychain Access</b> dan tambahkan ke keychain <b>System</b>.',
      'mac.cert.3': '<b>Enable Trust</b> — Buka sertifikat <b>GTPS Hosting CA</b> &rarr; perluas bagian <b>Trust</b> &rarr; ubah <b>"When using this certificate"</b> menjadi <b>Always Trust</b>.',
      'mac.cert.4': '<b>Continue Setup</b> — Lanjutkan dengan pengaturan file hosts di bawah ini.',
      'mac.hosts.badge': 'Pengaturan File Hosts macOS',
      'mac.hosts.1': '<b>Open Terminal</b> — Buka Terminal lewat Spotlight &rarr; ketik <b>"Terminal"</b> dan tekan Enter.',
      'mac.hosts.2': '<b>Edit hosts file</b> — Jalankan perintah berikut di Terminal:',
      'mac.hosts.3': '<b>Add entries</b> — Klik <b>Copy Hosts</b>, tempelkan kedua baris berikut di bagian paling bawah file, lalu simpan dengan <b>Ctrl + X</b> lalu <b>Y</b>:',
      'mac.hosts.4': '<b>Launch Growtopia</b> — Buka Growtopia dan klik <b>Play</b>.',

      /* FITUR & KOMUNITAS */
      'feat.eyebrow': 'Fitur',
      'feat.title': 'Yang cuma ada di server ini',
      'feat.lead': 'Item dan event buatan sendiri, dirancang supaya farming dan main bareng lebih seru.',
      'badge.exclusive': 'EKSKLUSIF',
      'feat.view': 'Lihat efek item',
      'topup.go': 'Buka Top Up',
      'comm.eyebrow': 'Komunitas',
      'comm.title': 'Main bareng, update duluan',
      'comm.lead': 'Info event, giveaway, bantuan staff dan pengumuman update ada di Discord dan grup WhatsApp.',
      'comm.discord.d': 'Ticket bantuan, pengumuman update, giveaway, dan channel khusus tiap event. Staff fast response 24/7.',
      'comm.wa.d': 'Pengumuman cepat, info event, dan kabar terbaru yang sering dipakai pemain.',
      'comm.channel.d': 'Saluran broadcast resmi: info maintenance, event mingguan, dan update server.',
      'comm.tiktok.d': 'Video gameplay, daftar item eksklusif, dan giveaway singkat tiap minggu.',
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
      'nav.back': 'Back',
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
      'info.community': 'Community Group',
      'info.discord': 'Discord invite',
      'copy': 'Copy',
      'copy.url': 'Copy URL',
      'copy.hosts': 'Copy Hosts',
      'copied': 'Copied',
      'toast.site': 'Website link copied',
      'toast.community': 'Community link copied',
      'toast.discord': 'Discord link copied',
      'toast.fail': 'Could not copy, please copy it by hand',
      'toast.hosts': 'Hosts entries copied',
      'toast.url': 'URL copied',
      'toast.cmd': 'Command copied',

      'play.eyebrow': 'How to Play',
      'play.title': 'Pick your device',
      'play.lead': 'Follow the guide for your device to install the certificate and connect Growtopia to Lia Private Server.',

      /* Common Certificate (Windows, iOS Surge, macOS) */
      'cert.badge': 'Certificate Required · Growtopia V5.59+',
      'cert.title': 'Certificate Required (Growtopia V5.59+)',
      'cert.desc': 'Newer Growtopia versions require the GTPS Hosting certificate to be trusted before connecting on this platform.',
      'cert.note': 'Only install the certificate downloaded directly from GTPS Hosting. Never install a certificate sent to you by another player or an unknown website.',
      'cert.btn': 'Download Certificate',

      /* WINDOWS */
      'win.title': 'How to join on Windows',
      'win.cert.1': '<b>Download the Certificate</b> — Download the GTPS Hosting root certificate using the button above.',
      'win.cert.2': '<b>Install Certificate</b> — Double-click the downloaded certificate &rarr; <b>Install Certificate</b> &rarr; select <b>Local Machine</b>.',
      'win.cert.3': '<b>Choose Trusted Root Store</b> — Select <b>"Place all certificates in the following store"</b> &rarr; <b>Browse</b> &rarr; <b>Trusted Root Certification Authorities</b> &rarr; <b>Finish</b>.',
      'win.cert.4': '<b>Continue Setup</b> — Continue with the Windows hosts file setup below.',
      'win.hosts.badge': 'Windows Hosts File Setup',
      'win.hosts.1': '<b>Run Notepad as Administrator</b> — Right-click Notepad and choose <b>"Run as Administrator"</b>.',
      'win.hosts.2': '<b>Open hosts file</b> — Go to <b>File &rarr; Open</b> and navigate to:',
      'win.hosts.3': '<b>Add entries</b> — Click <b>Copy Hosts</b>, paste the two lines at the bottom of the file, then Save (<b>Ctrl + S</b>):',
      'win.hosts.4': '<b>Launch Growtopia</b> — Open Growtopia and click <b>Play</b>.',

      /* ANDROID */
      'android.title': 'How to join on Android',
      'android.apk.badge': 'Direct-Play App',
      'android.apk.t': 'Aplikasi LiaPS (APK)',
      'android.apk.d': 'Download and install Aplikasi LiaPS directly on your Android device to connect.',
      'android.apk.btn': 'Aplikasi LiaPS',
      'android.pt.badge': 'PowerTunnel Tutorial',
      'android.pt.btn': 'Download PowerTunnel',
      'android.pt.1': '<b>Install PowerTunnel</b> — Download from official releases and install the APK on your device.',
      'android.pt.2': '<b>Configure Host Settings</b> — Open PowerTunnel &rarr; <b>☰</b> &rarr; <b>Host Settings</b> &rarr; <b>Host list URL</b>. Click <b>Copy URL</b> and paste it into PowerTunnel:',
      'android.pt.3': '<b>Start</b> — Set <b>Update period</b> to <b>On start</b>, then press <b>Start</b>.',
      'android.pt.4': '<b>Launch Growtopia</b> — Open Growtopia and click <b>Play</b>.',

      /* iOS */
      'ios.title': 'How to join on iOS',
      'ios.prof.badge': 'Option 1 · No App Needed',
      'ios.prof.t': 'iOS Profile (no app)',
      'ios.prof.btn': 'Download Profile',
      'ios.prof.1': '<b>Download the profile</b> — Open this page in <b>Safari</b> (not Chrome), tap <b>Download Profile</b>, then tap <b>Allow</b>.',
      'ios.prof.2': '<b>Install the profile</b> — Open <b>Settings</b>, tap <b>Profile Downloaded</b> at the top, then tap <b>Install</b> and enter your passcode.',
      'ios.prof.3': '<b>Trust the certificate</b> — Go to <b>Settings &rarr; General &rarr; About &rarr; Certificate Trust Settings</b> and turn on <b>GTPS Hosting CA</b>.',
      'ios.prof.4': '<b>Check the DNS setting</b> — Go to <b>Settings &rarr; General &rarr; VPN &amp; Device Management &rarr; DNS</b> and make sure <b>GTPS DNS</b> is selected.',
      'ios.prof.5': '<b>Launch Growtopia</b> — Turn off Surge or any other VPN app, open Growtopia and click <b>Play</b>.',

      'ios.surge.badge': 'Option 2 · Using Surge 6',
      'ios.surge.t': 'Surge 6 Tutorial',
      'ios.cert.1': '<b>Download the Certificate</b> — Open the certificate link in <b>Safari</b>. iOS should show that a profile has been downloaded.',
      'ios.cert.2': '<b>Install the Profile</b> — Open <b>Settings &rarr; General &rarr; VPN &amp; Device Management</b> &rarr; select the downloaded <b>GTPS Hosting CA</b> profile &rarr; <b>Install</b>.',
      'ios.cert.3': '<b>Enable Full Trust</b> — Open <b>Settings &rarr; General &rarr; About &rarr; Certificate Trust Settings</b>. Enable <b>"Full Trust"</b> for <b>GTPS Hosting CA</b>. Installing the profile alone is not enough.',
      'ios.cert.4': '<b>Continue Setup</b> — Once Full Trust is enabled, continue with the Surge setup below.',
      'ios.surge.step2': 'Second Step · Surge 6 Setup',
      'ios.surge.1': '<b>Install Surge 6</b> — Download Surge from the App Store. It needs iOS 17 or newer.',
      'ios.surge.2': '<b>Import the profile</b> — Tap <b>Open in Surge</b> and let Surge install the profile. Or in Surge go to <b>Profile &rarr; Download Profile from URL</b> and paste the copied URL:',
      'ios.surge.open': 'Open in Surge',
      'ios.surge.3': '<b>Start Surge</b> — Turn Surge on and tap <b>Allow</b> when iOS asks to add the VPN configuration.',
      'ios.surge.4': '<b>Launch Growtopia</b> — Open Growtopia and click <b>Play</b>.',

      /* MAC */
      'mac.title': 'How to join on macOS',
      'mac.cert.1': '<b>Download the Certificate</b> — Download the GTPS Hosting root certificate using the button above.',
      'mac.cert.2': '<b>Add it to Keychain</b> — Open the certificate with <b>Keychain Access</b> and add it to the <b>System</b> keychain.',
      'mac.cert.3': '<b>Enable Trust</b> — Open the <b>GTPS Hosting CA</b> certificate &rarr; expand <b>Trust</b> &rarr; set <b>"When using this certificate"</b> to <b>Always Trust</b>.',
      'mac.cert.4': '<b>Continue Setup</b> — Continue with the hosts setup below.',
      'mac.hosts.badge': 'macOS Hosts File Setup',
      'mac.hosts.1': '<b>Open Terminal</b> — Open Terminal via Spotlight &rarr; type <b>"Terminal"</b> and press Enter.',
      'mac.hosts.2': '<b>Edit hosts file</b> — Run the following command:',
      'mac.hosts.3': '<b>Add entries</b> — Click <b>Copy Hosts</b>, paste the two lines at the bottom of the file, then save with <b>Ctrl + X</b> then <b>Y</b>:',
      'mac.hosts.4': '<b>Launch Growtopia</b> — Open Growtopia and click <b>Play</b>.',

      /* FEATURES & COMMUNITY */
      'feat.eyebrow': 'Features',
      'feat.title': 'Only on this server',
      'feat.lead': 'Our own items and events, made to make farming and playing together more fun.',
      'badge.exclusive': 'EXCLUSIVE',
      'feat.view': 'See item effects',
      'topup.go': 'Open Top Up',
      'comm.eyebrow': 'Community',
      'comm.title': 'Play together, hear it first',
      'comm.lead': 'Events, giveaways, staff help and update announcements are on our Discord and WhatsApp group.',
      'comm.discord.d': 'Support tickets, update announcements, giveaways, and event channels. 24/7 fast-response staff.',
      'comm.wa.d': 'Quick announcements, event info, and the latest updates for all players.',
      'comm.channel.d': 'Official broadcast channel: maintenance info, weekly events, and server updates.',
      'comm.tiktok.d': 'Gameplay videos, exclusive item showcases, and weekly mini giveaways.',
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
     Toast & Copy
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
        btn.textContent = TEXT[lang].copied;
        showToast(btn.dataset.toastKey ? TEXT[lang][btn.dataset.toastKey] : TEXT[lang].copied);
        setTimeout(function () { btn.classList.remove('done'); btn.innerHTML = old; }, 1400);
      } else {
        showToast(TEXT[lang]['toast.fail'], false);
      }
    });
  });

  /* ------------------------------------------------------------
     Buka / Tutup & Tabs (panduan per perangkat)
     ------------------------------------------------------------ */
  var tabs = $$('[role="tab"]');
  var guideSection = $('#panduan');
  var desktopNav = $('#desktop-nav');
  var navBackBtn = $('#nav-back');
  var menuBtn = $('#menu-btn');
  var mnav = $('#mnav');
  var brandLink = $('#brand-link');

  function setGuideNavMode(isOpen) {
    document.body.classList.toggle('guide-open', isOpen);
    if (desktopNav) desktopNav.hidden = isOpen;
    if (navBackBtn) navBackBtn.hidden = !isOpen;
    if (menuBtn) menuBtn.hidden = isOpen;
    if (isOpen && mnav && mnav.classList.contains('open')) {
      mnav.classList.remove('open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function showTab(id) {
    tabs.forEach(function (t, idx) {
      var ctrl = t.getAttribute('aria-controls');
      var on = !!id && ctrl === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = (on || (!id && idx === 0)) ? 0 : -1;
      var panel = document.getElementById(ctrl);
      if (panel) panel.hidden = !on;
    });
  }

  function openGuide() {
    if (!guideSection) return;
    showTab(null);
    guideSection.hidden = false;
    setGuideNavMode(true);
    requestAnimationFrame(function () {
      guideSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function closeGuideToDashboard() {
    if (!guideSection) return;
    showTab(null);
    guideSection.hidden = true;
    setGuideNavMode(false);
    $$('.nav a').forEach(function (a) {
      a.classList.remove('cur');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  $$('[data-open-guide]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      openGuide();
    });
  });

  if (navBackBtn) {
    navBackBtn.addEventListener('click', closeGuideToDashboard);
  }

  if (brandLink) {
    brandLink.addEventListener('click', function (e) {
      if (document.body.classList.contains('guide-open')) {
        e.preventDefault();
        closeGuideToDashboard();
      }
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var isSelected = t.getAttribute('aria-selected') === 'true';
      showTab(isSelected ? null : t.getAttribute('aria-controls'));
    });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var i = tabs.indexOf(t);
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      showTab(next.getAttribute('aria-controls'));
      next.focus();
    });
  });

  showTab(null);

  if (location.hash === '#panduan') {
    openGuide();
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
     Render fitur & item dari config
     ------------------------------------------------------------ */
  (function render() {
    var featWrap = $('#features');
    if (featWrap && Array.isArray(SITE.features)) {
      featWrap.innerHTML = SITE.features.map(function (f) {
        var btn = f.link
          ? '<p style="margin-top:14px"><a class="dl alt" href="' + f.link + '" target="_blank" rel="noopener" data-f-link="' + f.id + '"></a></p>'
          : '';
        return '<article class="card feat tilt reveal">' +
          (f.exclusive ? '<span class="badge" data-i18n="badge.exclusive"></span>' : '') +
          '<div class="ico" aria-hidden="true">' + (f.icon || '★') + '</div>' +
          '<h3 data-f-title="' + f.id + '"></h3>' +
          '<p data-f-desc="' + f.id + '"></p>' +
          btn +
          '</article>';
      }).join('');

      var fill = function () {
        SITE.features.forEach(function (f) {
          var t = document.querySelector('[data-f-title="' + f.id + '"]');
          var d = document.querySelector('[data-f-desc="' + f.id + '"]');
          var l = document.querySelector('[data-f-link="' + f.id + '"]');
          if (t) t.textContent = (lang === 'en' ? (f.titleEn || f.title) : f.title);
          if (d) d.textContent = (lang === 'en' ? (f.descEn || f.desc) : f.desc);
          if (l) l.textContent = (lang === 'en' ? (f.linkTextEn || f.linkText || 'Open') : (f.linkText || 'Buka'));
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
    }
  })();

  /* ------------------------------------------------------------
     Reveal on scroll untuk tiap block & kartu + count-up
     ------------------------------------------------------------ */
  $$('section.block, .info .card').forEach(function (el) {
    el.classList.add('reveal');
  });

  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        $$('[data-count]', entry.target).forEach(countUp);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px' });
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
     Starfield + Shooting Stars (animasi background)
     ------------------------------------------------------------ */
  (function starfield() {
    var canvas = $('#stars');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var stars = [];
    var comets = [];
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
      var count = Math.min(180, Math.floor((w * h) / 8000));
      var palette = ['242, 120, 209', '56, 189, 248', '250, 204, 21', '253, 239, 249'];
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.4 + 0.35,
          a: Math.random() * Math.PI * 2,
          s: Math.random() * 0.018 + 0.006,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.08,
          c: palette[i % palette.length]
        });
      }
    }

    function spawnComet() {
      if (comets.length >= 2 || Math.random() > 0.012) return;
      comets.push({
        x: Math.random() * w * 0.85,
        y: Math.random() * h * 0.35,
        vx: 5.5 + Math.random() * 3.5,
        vy: 2.2 + Math.random() * 1.8,
        life: 1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        st.a += st.s;
        var alpha = 0.22 + Math.abs(Math.sin(st.a)) * 0.68;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + st.c + ', ' + alpha.toFixed(3) + ')';
        ctx.fill();
        st.x += st.vx;
        st.y += st.vy;
        if (st.x < -2) st.x = w + 2;
        if (st.x > w + 2) st.x = -2;
        if (st.y < -2) st.y = h + 2;
        if (st.y > h + 2) st.y = -2;
      }

      spawnComet();
      for (var j = comets.length - 1; j >= 0; j--) {
        var cm = comets[j];
        var grad = ctx.createLinearGradient(cm.x, cm.y, cm.x - cm.vx * 12, cm.y - cm.vy * 12);
        grad.addColorStop(0, 'rgba(253, 239, 249, ' + (cm.life * 0.85).toFixed(2) + ')');
        grad.addColorStop(0.4, 'rgba(236, 56, 188, ' + (cm.life * 0.45).toFixed(2) + ')');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cm.x, cm.y);
        ctx.lineTo(cm.x - cm.vx * 12, cm.y - cm.vy * 12);
        ctx.stroke();

        cm.x += cm.vx;
        cm.y += cm.vy;
        cm.life -= 0.018;
        if (cm.life <= 0 || cm.x > w + 100 || cm.y > h + 100) {
          comets.splice(j, 1);
        }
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
     Cursor ring + cahaya (sinkron penuh 1:1 tanpa delay)
     ------------------------------------------------------------ */
  (function pointer() {
    var fine = window.matchMedia('(pointer: fine)').matches;
    var cursor = $('#cursor'), dot = $('#cursorDot'), spot = $('#spot');
    if (!spot && !cursor) return;
    var tx = -999, ty = -999, cx = -999, cy = -999;
    var primed = false, running = false, idle = 0;

    function loop() {
      cx += (tx - cx) * 0.45;
      cy += (ty - cy) * 0.45;

      if (Math.abs(tx - cx) < 0.05) cx = tx;
      if (Math.abs(ty - cy) < 0.05) cy = ty;

      if (cursor) cursor.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0)';

      if (running && (cx !== tx || cy !== ty)) {
        requestAnimationFrame(loop);
      } else {
        running = false;
      }
    }

    function aim(x, y) {
      tx = x; ty = y;
      var pos = 'translate3d(' + x + 'px,' + y + 'px,0)';
      if (!primed) {
        primed = true;
        cx = x;
        cy = y;
        if (cursor) cursor.style.transform = pos;
      }
      if (spot) { spot.style.transform = pos; spot.classList.add('on'); }
      if (dot) { dot.style.transform = pos; dot.classList.add('on'); }
      if (cursor) cursor.classList.add('on');
      if (!running) { running = true; requestAnimationFrame(loop); }
    }

    function hideAll() {
      primed = false;
      running = false;
      if (dot) dot.classList.remove('on');
      if (cursor) cursor.classList.remove('on');
      if (spot) spot.classList.remove('on');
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
      idle = setTimeout(hideAll, 800);
    }

    if (fine) {
      document.addEventListener('mousemove', function (e) {
        clearTimeout(idle);
        aim(e.clientX, e.clientY);
      }, { passive: true });
      document.addEventListener('mouseleave', hideAll);
      window.addEventListener('blur', hideAll);
      document.addEventListener('mousedown', function (e) {
        aim(e.clientX, e.clientY);
        ripple(e.clientX, e.clientY);
      });
      document.addEventListener('mouseover', function (e) {
        var hot = !!e.target.closest('a, button, .card, summary, .tab');
        if (cursor) cursor.classList.toggle('hot', hot);
        if (spot) spot.classList.toggle('hot', hot);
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
      aim(t.clientX, t.clientY);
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
        if (!entry.isIntersecting || entry.target.hidden || document.body.classList.contains('guide-open')) return;
        links.forEach(function (a) {
          a.classList.toggle('cur', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  })();
})();