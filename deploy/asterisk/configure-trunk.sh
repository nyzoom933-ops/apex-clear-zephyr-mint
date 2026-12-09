#!/bin/bash
# Writes the carrier PJSIP trunk and reloads Asterisk.
# The password is never stored in the app. Pass it in the environment or a root-only file.
#
#   sudo TRUNK_PASSWORD='secret' bash deploy/asterisk/configure-trunk.sh \
#     --host sip.carrier.example --user trunkuser --caller-id +18005551212
#
# IP-authenticated trunks (no REGISTER):
#   sudo bash deploy/asterisk/configure-trunk.sh --host 203.0.113.10 --no-register
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run this as root on the Ubuntu server." >&2
  exit 1
fi

HOST=""
USER_NAME=""
AUTH_USER=""
CALLER_ID=""
PORT=""
TRANSPORT="udp"
MATCH=""
QUALIFY="0"
NO_REGISTER=0
PASSWORD="${TRUNK_PASSWORD:-}"
PASSWORD_FILE=""
FROM_USER=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --host) HOST="${2:-}"; shift 2 ;;
    --user) USER_NAME="${2:-}"; shift 2 ;;
    --auth-user) AUTH_USER="${2:-}"; shift 2 ;;
    --from-user) FROM_USER="${2:-}"; shift 2 ;;
    --caller-id) CALLER_ID="${2:-}"; shift 2 ;;
    --port) PORT="${2:-}"; shift 2 ;;
    --transport) TRANSPORT="${2:-}"; shift 2 ;;
    --match) MATCH="${2:-}"; shift 2 ;;
    --qualify) QUALIFY="${2:-}"; shift 2 ;;
    --password-file) PASSWORD_FILE="${2:-}"; shift 2 ;;
    --no-register) NO_REGISTER=1; shift ;;
    *) echo "Unknown option: $1" >&2; exit 1 ;;
  esac
done

if [[ ! "${HOST}" =~ ^[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?$ && ! "${HOST}" =~ ^[0-9]+(\.[0-9]+){3}$ ]]; then
  echo "Need the carrier SIP host. Example: --host sip.carrier.example" >&2
  exit 1
fi
if [[ "${TRANSPORT}" != "udp" && "${TRANSPORT}" != "tls" ]]; then
  echo "Transport must be udp or tls." >&2
  exit 1
fi
if [[ -z "${PORT}" ]]; then
  if [[ "${TRANSPORT}" == "tls" ]]; then PORT=5061; else PORT=5060; fi
fi
if [[ ! "${PORT}" =~ ^[0-9]+$ ]] || [[ "${PORT}" -lt 1 || "${PORT}" -gt 65535 ]]; then
  echo "Port must be between 1 and 65535." >&2
  exit 1
fi
if [[ ! "${QUALIFY}" =~ ^[0-9]+$ ]] || [[ "${QUALIFY}" -gt 3600 ]]; then
  echo "Qualify must be seconds from 0 to 3600. Use 0 to disable options pings." >&2
  exit 1
fi
if [[ -n "${CALLER_ID}" && ! "${CALLER_ID}" =~ ^\+?[0-9]{3,16}$ ]]; then
  echo "Caller ID must be digits, with an optional leading +." >&2
  exit 1
fi

token() {
  local label="$1" value="$2" required="$3"
  if [[ -z "${value}" ]]; then
    if [[ "${required}" == "yes" ]]; then
      echo "Need ${label}." >&2
      exit 1
    fi
    return
  fi
  if [[ ! "${value}" =~ ^[A-Za-z0-9._+-]{1,64}$ ]]; then
    echo "${label} may only use letters, numbers, and . _ + -" >&2
    exit 1
  fi
}

if [[ "${NO_REGISTER}" -eq 0 ]]; then
  token "the trunk username (--user)" "${USER_NAME}" yes
else
  token "the trunk username (--user)" "${USER_NAME}" no
fi
token "the authorization username (--auth-user)" "${AUTH_USER}" no
token "the From user (--from-user)" "${FROM_USER}" no

if [[ -z "${AUTH_USER}" ]]; then AUTH_USER="${USER_NAME}"; fi
if [[ -z "${FROM_USER}" ]]; then
  if [[ -n "${CALLER_ID}" ]]; then FROM_USER="${CALLER_ID#+}"; else FROM_USER="${USER_NAME}"; fi
fi
if [[ -z "${MATCH}" ]]; then MATCH="${HOST}"; fi
if [[ ! "${MATCH}" =~ ^[A-Za-z0-9.:-]+$ ]]; then
  echo "Match host must be a hostname or IP address." >&2
  exit 1
fi

if [[ -n "${PASSWORD_FILE}" ]]; then
  if [[ ! -f "${PASSWORD_FILE}" ]]; then
    echo "Password file not found." >&2
    exit 1
  fi
  PASSWORD="$(tr -d '[:space:]' < "${PASSWORD_FILE}")"
fi
if [[ "${NO_REGISTER}" -eq 0 && -z "${PASSWORD}" && -s /etc/asterisk/trunk.secret ]]; then
  PASSWORD="$(tr -d '[:space:]' < /etc/asterisk/trunk.secret)"
fi
if [[ "${NO_REGISTER}" -eq 0 && -z "${PASSWORD}" ]]; then
  echo "Need the trunk password in TRUNK_PASSWORD or --password-file. Do not put it in the desk." >&2
  exit 1
fi
if [[ -n "${PASSWORD}" ]]; then
  if [[ "${PASSWORD}" == *$'\n'* || "${PASSWORD}" == *';'* || "${PASSWORD}" == *'#'* || "${#PASSWORD}" -lt 8 || "${#PASSWORD}" -gt 128 ]]; then
    echo "Trunk password must be 8 to 128 characters and must not contain a semicolon or hash." >&2
    exit 1
  fi
fi

if [[ ! -f /etc/asterisk/pjsip.conf ]]; then
  echo "Asterisk is not installed yet. Run deploy/asterisk/install.sh first." >&2
  exit 1
fi

install -d -o asterisk -g asterisk -m 750 /etc/asterisk
TRANSPORT_NAME="transport-udp"
if [[ "${TRANSPORT}" == "tls" ]]; then
  TRANSPORT_NAME="transport-tls"
  install -d -o asterisk -g asterisk -m 750 /etc/asterisk/keys
  if [[ ! -s /etc/asterisk/keys/trunk.key || ! -s /etc/asterisk/keys/trunk.crt ]]; then
    openssl req -x509 -newkey rsa:2048 -sha256 -days 3650 -nodes \
      -keyout /etc/asterisk/keys/trunk.key \
      -out /etc/asterisk/keys/trunk.crt \
      -subj "/CN=desk-trunk" >/dev/null 2>&1
  fi
  chown root:asterisk /etc/asterisk/keys/trunk.key /etc/asterisk/keys/trunk.crt
  chmod 640 /etc/asterisk/keys/trunk.key /etc/asterisk/keys/trunk.crt
fi

TARGET="$(mktemp)"
{
  echo "; Carrier trunk. Written by deploy/asterisk/configure-trunk.sh. Do not edit by hand."
  if [[ "${TRANSPORT}" == "tls" ]]; then
    cat <<EOF
[transport-tls]
type=transport
protocol=tls
bind=0.0.0.0:5061
external_media_address=$(awk -F= '/^external_media_address=/{print $2; exit}' /etc/asterisk/pjsip.conf)
external_signaling_address=$(awk -F= '/^external_signaling_address=/{print $2; exit}' /etc/asterisk/pjsip.conf)
local_net=127.0.0.0/8
cert_file=/etc/asterisk/keys/trunk.crt
priv_key_file=/etc/asterisk/keys/trunk.key
ca_list_file=/etc/ssl/certs/ca-certificates.crt
method=tlsv1_2
verify_server=yes
EOF
  fi
  if [[ "${NO_REGISTER}" -eq 0 ]]; then
    cat <<EOF
[trunk]
type=registration
transport=${TRANSPORT_NAME}
outbound_auth=trunk-auth
server_uri=sip:${HOST}:${PORT}
client_uri=sip:${USER_NAME}@${HOST}:${PORT}
contact_user=${FROM_USER}
retry_interval=60
forbidden_retry_interval=600
expiration=300
EOF
    printf '[trunk-auth]\ntype=auth\nauth_type=userpass\nusername=%s\npassword=%s\n' "${AUTH_USER}" "${PASSWORD}"
  fi
  cat <<EOF
[trunk]
type=aor
contact=sip:${HOST}:${PORT}
qualify_frequency=${QUALIFY}

[trunk]
type=endpoint
transport=${TRANSPORT_NAME}
context=from-trunk
disallow=all
allow=ulaw,alaw
aors=trunk
from_user=${FROM_USER}
from_domain=${HOST}
direct_media=no
media_encryption=no
rtp_symmetric=yes
force_rport=yes
rewrite_contact=yes
ice_support=no
timers=no
dtmf_mode=rfc4733
inband_progress=yes
trust_id_inbound=yes
send_pai=yes
allow_transfer=no
EOF
  if [[ "${NO_REGISTER}" -eq 0 ]]; then
    echo "outbound_auth=trunk-auth"
  fi
  if [[ -n "${CALLER_ID}" ]]; then
    echo "callerid=${CALLER_ID}"
  fi
  cat <<EOF

[trunk]
type=identify
endpoint=trunk
match=${MATCH}
EOF
} > "${TARGET}"

install -o root -g asterisk -m 640 "${TARGET}" /etc/asterisk/pjsip_trunk.conf
rm -f "${TARGET}"

if [[ -n "${PASSWORD}" ]]; then
  printf '%s\n' "${PASSWORD}" > /etc/asterisk/trunk.secret
  chmod 600 /etc/asterisk/trunk.secret
  chown root:root /etc/asterisk/trunk.secret
fi
cat > /etc/asterisk/trunk.env <<EOF
HOST=${HOST}
USER_NAME=${USER_NAME}
AUTH_USER=${AUTH_USER}
FROM_USER=${FROM_USER}
CALLER_ID=${CALLER_ID}
PORT=${PORT}
TRANSPORT=${TRANSPORT}
MATCH=${MATCH}
QUALIFY=${QUALIFY}
NO_REGISTER=${NO_REGISTER}
EOF
chmod 600 /etc/asterisk/trunk.env
chown root:root /etc/asterisk/trunk.env

if systemctl is-active --quiet asterisk; then
  asterisk -rx "module reload res_pjsip.so" >/dev/null
  sleep 1
  if ! asterisk -rx "pjsip show endpoint trunk" | grep -q 'Endpoint:'; then
    echo "Asterisk did not load the trunk. Check /var/log/asterisk/messages." >&2
    exit 1
  fi
fi

echo "PJSIP trunk is configured."
echo "Host: ${HOST}:${PORT} (${TRANSPORT})"
echo "Username: ${USER_NAME:-none}"
echo "Authorization username: ${AUTH_USER:-none}"
echo "From user: ${FROM_USER:-none}"
echo "Caller ID: ${CALLER_ID:-unset}"
echo "Inbound match: ${MATCH}"
if [[ "${NO_REGISTER}" -eq 0 ]]; then
  echo "Registration: on. Check it with: asterisk -rx \"pjsip show registrations\""
else
  echo "Registration: off. The carrier must send calls to this server's public IP on port ${PORT}."
fi
echo "The trunk password is only in /etc/asterisk/trunk.secret and the Asterisk trunk file."
