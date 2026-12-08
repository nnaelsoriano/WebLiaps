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
  name: 'Lia Private Server',
  domain: 'liaps.site',
  discord: 'https://discord.gg/nx6ENhp8c6',
  whatsappGroup: 'https://chat.whatsapp.com/HM5gALp0ZjV5v5nEkWjdk6',
  whatsappChannel: 'https://whatsapp.com/channel/0029Vb9Uadv0gcfT3RVqVx1R',
  tiktok: 'https://www.tiktok.com/@naelliots',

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
    certificate: 'https://gtpshosting.web.id/gtps-ca.crt?v=2',
    androidApk: 'https://www.mediafire.com/file/rxh4hp4n19djquz/LIAPS.apk/file?dkey=yo4h5iojv2k&r=1592',
    powerTunnel: 'https://github.com/krlvm/PowerTunnel-Android/releases',
    powerTunnelUrl: 'https://gtpshosting.web.id/raw/LIAPS',
    iosProfile: 'https://gtpshosting.web.id/ios/LIAPS/profile',
    surgeUrl: 'https://gtpshosting.web.id/ios/LIAPS'
  },

  /* ---- Fitur eksklusif (tampil di kartu Fitur & di halaman Efek Item) ---- */
  features: [
    {
      id: 'pvp',
      icon: '⚔️',
      title: 'Arena PvP',
      titleEn: 'PvP Arena',
      desc: 'Adu mekanik di arena PvP dengan pilihan role Attacker, Shooter, dan Magic. Kumpulkan kill, panjat leaderboard Top PvP, dan raih hadiah menarik.',
      descEn: 'Battle other players in the PvP arena with Attacker, Shooter, and Magic roles. Rack up kills, climb the Top PvP leaderboard, and earn rewards.',
      exclusive: true,
      effect: 'Sistem PvP berbasis role (Attacker, Shooter, Magic) dengan papan peringkat kill & hadiah.'
    },
    {
      id: 'gacha',
      icon: '🎰',
      title: 'Website Gacha',
      titleEn: 'Gacha Website',
      desc: 'Uji keberuntunganmu lewat sistem Gacha online di liagames.site. Dapatkan item langka dan eksklusif yang bisa langsung diklaim ke dalam game.',
      descEn: 'Test your luck through the online Gacha system at liagames.site. Win rare and exclusive items that can be claimed directly in-game.',
      link: 'https://liagames.site',
      linkText: 'Buka liagames.site',
      linkTextEn: 'Open liagames.site',
      exclusive: true,
      effect: 'Gacha online via liagames.site dengan klaim hadiah langsung ke akun in-game.'
    },
    {
      id: 'giveaway',
      icon: '🎁',
      title: 'Auto Giveaway Sistem',
      titleEn: 'Auto Giveaway System',
      desc: 'Giveaway otomatis berjalan sesuai jadwal setiap hari. Cek daftar waktu dan hadiah giveaway langsung di dalam game lewat command /jadwal.',
      descEn: 'Automated giveaways run on a daily schedule. Check upcoming giveaway times and prizes directly in-game using the /jadwal command.',
      exclusive: true,
      effect: 'Pembagian hadiah otomatis terjadwal, cek waktu aktifnya lewat /jadwal.'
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