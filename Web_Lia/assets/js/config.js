/* ============================================================
   KONFIGURASI SERVER — ubah semua isi di sini.
   Setelah selesai, tidak perlu menyentuh file lain.
   ============================================================ */

window.SITE = {
  /* ---- Identitas ---- */
  name: 'Lia Private Server',
  domain: 'liaps.site',
  ip: 'growtopia.liaps.site',
  tagline: 'Private server Growtopia. Main gratis, bareng teman-teman.',

  /* ---- Link komunitas ---- */
  discord: 'https://discord.gg/xxxxxxxx',
  whatsappGroup: 'https://chat.whatsapp.com/xxxxxxxx',
  whatsappChannel: 'https://whatsapp.com/channel/xxxxxxxx',
  tiktok: 'https://www.tiktok.com/@xxxxxxxx',

  /* ---- Top up (QRIS / link halaman top up) ---- */
  topup: 'https://topup.liaps.site',

  /* ---- Halaman tambahan ---- */
  itemsPage: 'items.html',

  /* ---- Status server ----
     Endpoint yang mengembalikan JSON { online: boolean, players: number }.
     Contoh: https://liaps.site/api/status
     Kalau endpoint mengembalikan teks bebas, parser di app.js tetap bisa
     membaca "online" / "12 players" / "12 pemain".
     Kosongkan ("") untuk menampilkan status statis "online". */
  statusEndpoint: '/api/status',
  statusFallbackOnline: true,
  statusPollMs: 30000,

  /* ---- Download / installer ---- */
  download: {
    windowsExe: '',        // link .exe installer (MediaFire / hosting sendiri)
    windowsBat: 'assets/site/server.bat',
    androidApk: '',        // link .apk
    growtopiaApk: 'https://apkpure.net/growtopia-app/com.rtsoft.growtopia/download/5.58',
    iosProfile: 'assets/site/ios-dns.mobileconfig',
    macScript: 'assets/site/server-mac.sh',
    hostsFile: 'assets/site/server-hosts.txt',
    hostsEntry: 'growtopia.liaps.site'
  },

  /* ---- Fitur eksklusif (tampil di kartu Fitur & di halaman Efek Item) ---- */
  features: [
    {
      id: 'harvester',
      icon: '⚙️',
      title: 'Auto Harvester',
      titleEn: 'Auto Harvester',
      desc: 'Mesin panen otomatis untuk provider di world-mu. Isi bahan bakar, naikkan sampai level 3 untuk menjangkau satu world penuh, dan hasilnya masuk storage tanpa pajak.',
      descEn: 'An auto-harvest machine for the providers in your world. Add fuel, upgrade it to level 3 to cover the whole world, and the harvest goes into storage with no tax.',
      exclusive: true,
      effect: 'Panen otomatis tanpa TAX per blok, hasilnya langsung masuk storage.'
    },
    {
      id: 'shadow',
      icon: '🎟️',
      title: 'Shadow Farm Ticket',
      titleEn: 'Shadow Farm Ticket',
      desc: 'Satu tiket = 30 menit Shadow Farm: bayanganmu farming blok sendiri. Tiketnya bisa dijual-beli antar pemain.',
      descEn: 'One ticket = 30 minutes of Shadow Farm: your shadow farms blocks by itself. Tickets can be traded between players.',
      exclusive: true,
      effect: 'Bayanganmu farming otomatis 30 menit per tiket, bisa dijual-beli.'
    },
    {
      id: 'discord',
      icon: '🔗',
      title: 'Connect Discord',
      titleEn: 'Connect Discord',
      desc: 'Ketik /discord di game, tekan Connect, lalu Authorize. Password bisa dipulihkan dan kamu dapat hadiah Blue Gem Lock.',
      descEn: 'Type /discord in game, press Connect, then Authorize. Your password becomes recoverable and you get Blue Gem Lock rewards.',
      effect: 'Recover password + hadiah Blue Gem Lock setiap connect.'
    },
    {
      id: 'event',
      icon: '🏆',
      title: 'Event Mingguan',
      titleEn: 'Weekly Events',
      desc: 'Ada event rutin setiap weekend: rebut papan peringkat, kumpulkan lock, dan menangkan hadiah yang dikirim otomatis ke GrowID kamu.',
      descEn: 'Regular weekend events: climb the leaderboard, collect locks, and win prizes delivered straight to your GrowID.',
      effect: 'Papan peringkat & hadiah otomatis, tanpa perlu kirim manual.'
    }
  ],

  /* ---- Item top up yang bisa dibeli (untuk halaman Efek Item) ---- */
  shopItems: [
    { icon: '💰', name: 'Coin', desc: 'Top up coin langsung masuk ke GrowID kamu, kirim otomatis setelah pembayaran QRIS terverifikasi.', descEn: 'Coin top up goes straight to your GrowID, sent automatically once the QRIS payment is verified.' },
    { icon: '🎭', name: 'Role', desc: 'Role eksklusif server dengan efek dan bonus khusus, tersedia terbatas tiap periode.', descEn: 'Exclusive server roles with special effects and bonuses, limited stock each period.' },
    { icon: '🧩', name: 'Roles Quest', desc: 'Quest untuk role, memberi hadiah tambahan tiap quest selesai.', descEn: 'Quests for your role, granting extra rewards every time you finish one.' },
    { icon: '🌱', name: 'MAGPLANT / Item Far Break', desc: 'Item planting dan far break yang tersedia lewat top up.', descEn: 'Planting and far break items available through top up.' },
    { icon: '⚙️', name: 'Auto Harvester', desc: 'Mesin panen otomatis, level 1 sampai 3.', descEn: 'Automatic harvest machine, level 1 up to 3.' },
    { icon: '🎟️', name: 'Shadow Farm Ticket', desc: 'Tiket farming bayangan 30 menit, bisa dijual-beli.', descEn: 'A 30-minute shadow farming ticket, and it can be traded between players.' }
  ]
};
