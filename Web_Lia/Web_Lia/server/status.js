/* ============================================================
   STATUS SERVER — jalankan di VPS:  node server/status.js
   Butuh Node 18+ (tanpa dependency).

   Alur: script Lua di server GTPS mengirim jumlah pemain ke
   POST /push tiap beberapa detik. Endpoint ini menggabungkannya
   dengan pengecekan koneksi ke port server game, jadi kalau
   push berhenti tapi port masih hidup, status tetap "online".

   Env (opsional):
     PORT            port HTTP              (default 8080)
     PUSH_TOKEN      token wajib di header X-Token (kosong = tanpa proteksi)
     PUSH_MAX_AGE_MS umur push yang masih valid (default 45000)
     GAME_HOST       host server game       (default growtopia.liaps.site)
     GAME_PORT       port server game       (default 17091)
     CACHE_MS        lama cache             (default 5000)
     ALLOW_ORIGIN    origin yang boleh akses (default *)
   ============================================================ */
const http = require('http');
const net = require('net');

const PORT = Number(process.env.PORT || 8080);
const PUSH_TOKEN = process.env.PUSH_TOKEN || '';
const PUSH_MAX_AGE_MS = Number(process.env.PUSH_MAX_AGE_MS || 45000);
const GAME_HOST = process.env.GAME_HOST || 'growtopia.liaps.site';
const GAME_PORT = Number(process.env.GAME_PORT || 17091);
const CACHE_MS = Number(process.env.CACHE_MS || 5000);
const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN || '*';

let pushed = null;
let cache = null;
let cacheAt = 0;

function reachable() {
  return new Promise(function (resolve) {
    var sock = net.connect({ host: GAME_HOST, port: GAME_PORT });
    var settled = false;
    function finish(ok) {
      if (settled) return;
      settled = true;
      sock.destroy();
      resolve(ok);
    }
    sock.setTimeout(3000);
    sock.on('connect', function () { finish(true); });
    sock.on('timeout', function () { finish(false); });
    sock.on('error', function () { finish(false); });
  });
}

function parsePlayers(body) {
  var n;
  try {
    var data = JSON.parse(body);
    n = data && typeof data === 'object' ? (data.players !== undefined ? data.players : data.count) : data;
  } catch (e) {
    n = body;
  }
  if (typeof n === 'string') n = parseInt(n.replace(/[^0-9]/g, ''), 10);
  return typeof n === 'number' && isFinite(n) && n >= 0 ? n : null;
}

function readBody(req, limit) {
  return new Promise(function (resolve, reject) {
    var body = '';
    req.on('data', function (chunk) {
      body += chunk;
      if (body.length > limit) {
        req.destroy();
        reject(new Error('too large'));
      }
    });
    req.on('end', function () { resolve(body); });
    req.on('error', reject);
  });
}

async function current() {
  if (cache && Date.now() - cacheAt < CACHE_MS) return cache;
  var fresh = pushed !== null && Date.now() - pushed.at < PUSH_MAX_AGE_MS;
  cache = {
    online: fresh ? true : await reachable(),
    players: fresh ? pushed.players : null
  };
  cacheAt = Date.now();
  return cache;
}

http.createServer(function (req, res) {
  var headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOW_ORIGIN,
    'Cache-Control': 'no-store'
  };
  var path = req.url.split('?')[0];

  if (req.method === 'OPTIONS') {
    res.writeHead(204, headers);
    res.end();
    return;
  }

  if (req.method === 'POST' && path === '/push') {
    readBody(req, 2048).then(function (body) {
      if (PUSH_TOKEN && req.headers['x-token'] !== PUSH_TOKEN) {
        res.writeHead(401, headers);
        res.end('{"error":"unauthorized"}');
        return;
      }
      var n = parsePlayers(body);
      if (n === null) {
        res.writeHead(400, headers);
        res.end('{"error":"players not found"}');
        return;
      }
      pushed = { players: n, at: Date.now() };
      cache = null;
      res.writeHead(200, headers);
      res.end('{"ok":true}');
    }).catch(function () {
      res.writeHead(413, headers);
      res.end('{"error":"too large"}');
    });
    return;
  }

  current().then(function (status) {
    res.writeHead(200, headers);
    res.end(JSON.stringify(status));
  });
}).listen(PORT, function () {
  console.log('status: http://0.0.0.0:' + PORT + ' (push POST /push, game ' + GAME_HOST + ':' + GAME_PORT + ')');
});
