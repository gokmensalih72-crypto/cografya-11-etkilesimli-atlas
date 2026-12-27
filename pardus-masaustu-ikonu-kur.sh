#!/usr/bin/env bash
# MEB Pardus Akıllı Tahta (ETAP) ve Linux için Masaüstü İkonu Kurulum Betiği
# Habibullah Üstün Kız AİHL | Salih Gökmen

set -e
APP_DIR="$(cd "$(dirname "$0")" && pwd)"
DESKTOP_DIR="${HOME}/Masaüstü"
[ -d "${DESKTOP_DIR}" ] || DESKTOP_DIR="${HOME}/Desktop"
mkdir -p "${DESKTOP_DIR}"

TARGET="${DESKTOP_DIR}/11-Sinif-Cografya-Atlasi.desktop"

cat > "${TARGET}" <<EOF
[Desktop Entry]
Version=1.0
Type=Application
Name=11. Sınıf Coğrafya Atlası
Comment=Habibullah Üstün Kız AİHL — Salih Gökmen (MEB 11. Sınıf Coğrafya)
Exec=xdg-open "${APP_DIR}/index.html"
Icon=${APP_DIR}/icons/desktop-icon.png
Terminal=false
Categories=Education;Geography;
StartupNotify=true
EOF

chmod +x "${TARGET}"

# Pardus XFCE/GNOME güven işareti (varsa uygula)
if command -v gio >/dev/null 2>&1; then
  gio set "${TARGET}" metadata::trusted true 2>/dev/null || true
fi

echo "Masaüstü ikonu başarıyla oluşturuldu: ${TARGET}"
