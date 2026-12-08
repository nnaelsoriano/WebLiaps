#!/usr/bin/env bash
# Lia Private Server - macOS hosts setup
# Pakai:  curl -fsSL https://DOMAIN/assets/site/server-mac.sh | sudo bash
# Hapus:  curl -fsSL https://DOMAIN/assets/site/server-mac.sh | sudo bash -s uninstall

set -euo pipefail

SRV="growtopia.liaps.site"
DOM="liaps.site"
HOSTS="/etc/hosts"
BACKUP="/etc/hosts.liaps.bak"

if [ "$(id -u)" -ne 0 ]; then
  echo "Jalankan ulang dengan sudo."
  exit 1
fi

if [ "${1:-}" = "uninstall" ]; then
  if [ -f "$BACKUP" ]; then
    cp "$BACKUP" "$HOSTS"
    echo "[OK] File hosts dipulihkan."
  else
    grep -v -F -e "$SRV" -e "$DOM" "$HOSTS" > /tmp/hosts.green.$$ || true
    cat /tmp/hosts.green.$$ > "$HOSTS"
    rm -f /tmp/hosts.green.$$
    echo "[OK] Entri server dihapus."
  fi
  echo "Buka Growtopia lalu Play Online untuk kembali ke Growtopia asli."
  exit 0
fi

[ -f "$BACKUP" ] || cp "$HOSTS" "$BACKUP"

TMP="$(mktemp)"
grep -v -F -e "$SRV" -e "$DOM" "$HOSTS" > "$TMP" || true
cat "$TMP" > "$HOSTS"
rm -f "$TMP"

printf '\n# Lia Private Server\n0.0.0.0 %s\n0.0.0.0 %s\n' "$SRV" "$DOM" >> "$HOSTS"

echo "[OK] Server sudah dipasang di file hosts."
echo "Sekarang tutup Growtopia kalau terbuka, buka lagi dan klik Play Online."
