-- ============================================================
--  Kirim jumlah pemain online ke layanan status website.
--  Simpan di folder script GTPS (mis. scripts/status.lua),
--  lalu restart server game.
--
--  STATUS_URL : alamat layanan status (server/status.js di VPS)
--  TOKEN      : harus sama dengan PUSH_TOKEN di layanan status
-- ============================================================
local STATUS_URL = "http://38.45.72.88:8080/push"
local TOKEN = "7f26c749963e72b2d7d48585fbe88e3c3bf19b43e40f46dbd115c496f7a7cf1d"
local INTERVAL = 10

local function sendStatus()
  local body = json.encode({ players = getOnlineCount() })
  http.post(STATUS_URL, {
    ["Content-Type"] = "application/json",
    ["X-Token"] = TOKEN
  }, body)
end

timer.setInterval(INTERVAL, sendStatus)
sendStatus()
