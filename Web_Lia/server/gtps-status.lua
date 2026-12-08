-- ============================================================
--  Kirim jumlah pemain online ke layanan status website.
--  Simpan di folder script GTPS (mis. scripts/status.lua),
--  lalu restart server game.
--
--  STATUS_URL : alamat layanan status (server/status.js di VPS)
--  TOKEN      : harus sama dengan PUSH_TOKEN di layanan status
-- ============================================================
local STATUS_URL = "http://127.0.0.1:8080/push"
local TOKEN = "ganti-dengan-token-kamu"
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
