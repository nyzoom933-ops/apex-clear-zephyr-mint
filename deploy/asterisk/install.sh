#!/bin/bash
# Installs Asterisk on the Ubuntu desk server: PJSIP, WebSocket behind Caddy
# (wss://), and one WebRTC extension that uses DTLS-SRTP.
# Usage: sudo bash deploy/asterisk/install.sh sip.example.com
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run this as root on the Ubuntu server." >&2
  exit 1
fi

HOST="${1:-}"
if [[ ! "${HOST}" =~ ^[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?$ ]]; then
  echo "Usage: sudo bash deploy/asterisk/install.sh sip.example.com" >&2
  exit 1
fi

if [[ ! -f /etc/caddy/Caddyfile ]]; then
  echo "Caddy is not installed. Set up the desk site first, then run this again." >&2
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y asterisk

install -d -o asterisk -g asterisk -m 750 /etc/asterisk

SECRET=/etc/asterisk/desk.secret
if [[ ! -s "${SECRET}" ]]; then
  set +o pipefail
  openssl rand -base64 48 | tr -dc 'A-Za-z0-9' | head -c 24 > "${SECRET}"
  set -o pipefail
  echo >> "${SECRET}"
fi
chmod 600 "${SECRET}"
chown root:root "${SECRET}"
PASSWORD="$(tr -d '[:space:]' < "${SECRET}")"
printf 'HOST=%s\n' "${HOST}" > /etc/asterisk/desk.env
chmod 600 /etc/asterisk/desk.env
chown root:root /etc/asterisk/desk.env

PUBLIC_IP="$(curl -4 -fsS --max-time 10 https://api.ipify.org || true)"
if [[ ! "${PUBLIC_IP}" =~ ^[0-9]+(\.[0-9]+){3}$ ]]; then
  echo "Could not detect this server's public IPv4 address." >&2
  exit 1
fi

backup_once() {
  if [[ -f "$1" && ! -f "$1.pre-desk" ]]; then
    cp -a "$1" "$1.pre-desk"
  fi
}

write_conf() {
  backup_once "$2"
  install -o root -g asterisk -m 640 "$1" "$2"
}

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "${TMP}"' EXIT

sed -e "s/__PUBLIC_IP__/${PUBLIC_IP}/g" -e "s/__DOMAIN__/${HOST}/g" -e "s/__PASSWORD__/${PASSWORD}/g" \
  "${SCRIPT_DIR}/pjsip.conf" > "${TMP}/pjsip.conf"
write_conf "${TMP}/pjsip.conf" /etc/asterisk/pjsip.conf
write_conf "${SCRIPT_DIR}/http.conf" /etc/asterisk/http.conf
write_conf "${SCRIPT_DIR}/rtp.conf" /etc/asterisk/rtp.conf
write_conf "${SCRIPT_DIR}/extensions_desk.conf" /etc/asterisk/extensions_desk.conf

if [[ ! -f /etc/asterisk/pjsip_trunk.conf ]]; then
  install -o root -g asterisk -m 640 "${SCRIPT_DIR}/pjsip_trunk.conf" /etc/asterisk/pjsip_trunk.conf
fi

if [[ -f /etc/asterisk/extensions.conf ]] && ! grep -q 'extensions_desk.conf' /etc/asterisk/extensions.conf; then
  printf '\n#include extensions_desk.conf\n' >> /etc/asterisk/extensions.conf
fi

if [[ -f /etc/asterisk/modules.conf ]] && ! grep -Eq '^[[:space:]]*noload[[:space:]]*=>[[:space:]]*chan_sip.so' /etc/asterisk/modules.conf; then
  printf '\n; Desk phone uses PJSIP only.\nnoload => chan_sip.so\n' >> /etc/asterisk/modules.conf
fi

if [[ -f /etc/asterisk/manager.conf ]]; then
  sed -i 's/^enabled[[:space:]]*=[[:space:]]*yes/enabled = no/' /etc/asterisk/manager.conf
fi

if ! grep -q "phone-switch ${HOST}" /etc/caddy/Caddyfile; then
  cat >> /etc/caddy/Caddyfile <<EOF

# phone-switch ${HOST}
${HOST} {
	reverse_proxy 127.0.0.1:8088
}
EOF
fi
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy

if command -v ufw >/dev/null && ufw status | grep -q 'Status: active'; then
  ufw allow 5060/udp comment 'SIP trunk' >/dev/null
  ufw allow 10000:10100/udp comment 'phone audio' >/dev/null
fi

systemctl enable asterisk
systemctl restart asterisk
sleep 2

APP_GROUP="$(stat -c '%G' /var/www/app 2>/dev/null || echo deploy)"
install -d -o root -g root -m 755 /usr/local/lib/desk-phone
install -o root -g root -m 755 "${SCRIPT_DIR}/desk-phone-agent.mjs" /usr/local/lib/desk-phone/agent.mjs
install -o root -g root -m 755 "${SCRIPT_DIR}/configure-trunk.sh" /usr/local/lib/desk-phone/configure-trunk.sh
sed "s/DESK_GROUP_VALUE/${APP_GROUP}/" "${SCRIPT_DIR}/desk-phone-agent.service" > /etc/systemd/system/desk-phone-agent.service
systemctl daemon-reload
systemctl enable desk-phone-agent
systemctl restart desk-phone-agent

RESOLVED="$(getent ahostsv4 "${HOST}" | awk '{print $1; exit}' || true)"
echo
echo "Phone switch is up."
echo "WebSocket address: wss://${HOST}/ws"
echo "SIP domain: ${HOST}"
echo "SIP username: desk"
echo "SIP password: ${PASSWORD}"
echo "Authorization username: leave blank"
echo
echo "Paste those into the desk under Phone, or use “Add this server’s phone line” there. The password is also in ${SECRET}."
echo "The carrier trunk is saved from the same Phone page. SSH is not needed again unless you reinstall."
if [[ "${RESOLVED}" != "${PUBLIC_IP}" ]]; then
  echo "DNS for ${HOST} does not point at ${PUBLIC_IP} yet. Add that A record or the browser cannot connect."
fi
if ! asterisk -rx "module show like res_http_websocket" | grep -q 'Running'; then
  echo "WebSocket module is not running. Check: asterisk -rx 'module show like websocket'" >&2
  exit 1
fi
if ! asterisk -rx "module show like res_srtp" | grep -q 'Running'; then
  echo "SRTP module is not running, so DTLS-SRTP calls cannot start." >&2
  exit 1
fi
if ! asterisk -rx "pjsip show endpoint desk" | grep -q 'desk'; then
  echo "The desk endpoint did not load." >&2
  exit 1
fi
echo "Endpoint desk is loaded. Open Phone on the desk to add this line and save the carrier trunk."
