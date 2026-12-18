# Private server

Ubuntu 24.04, 2 GB RAM or more. The Vercel build is unchanged. This server uses `npm run build:node`.

A fresh database is enough. Do not restore a backup. Migrations create the empty tables.

Do not point this server and Vercel at the same database while both are public.

## 1. Create the VPS

- Image: Ubuntu 24.04
- Size: 2 GB RAM or more
- Add your SSH key
- Point the domain's A record at the server IP

## 2. Install packages

```bash
sudo apt update
sudo apt install -y git curl ca-certificates ufw postgresql postgresql-contrib caddy
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

## 3. App user and database

Use a password made of letters and numbers. The same password goes in Postgres and in `.env`.

```bash
sudo adduser --disabled-password --gecos "" deploy
sudo mkdir -p /var/www/app
sudo chown deploy:deploy /var/www/app
sudo -u postgres psql -c "CREATE USER app WITH PASSWORD 'LongRandomPassword123';"
sudo -u postgres psql -c "CREATE DATABASE accountholding OWNER app;"
```

Leave Postgres on localhost. Do not open port 5432.

## 4. Code and environment

```bash
sudo -u deploy git clone https://github.com/nyzoom933-ops/apex-clear-zephyr-mint.git /var/www/app
sudo -u deploy tee /var/www/app/.env >/dev/null <<'EOF'
DATABASE_URL=postgresql://app:LongRandomPassword123@127.0.0.1:5432/accountholding
CRON_SECRET=another-long-random-string
PORT=3000
EOF
sudo chmod 600 /var/www/app/.env
sudo chown deploy:deploy /var/www/app/.env
```

`npm run build:node` must exist. If it does not, GitHub does not have the latest code yet. Load `.env` or the migration step skips and the desk cannot sign in.

```bash
sudo -u deploy bash -lc 'cd /var/www/app && npm ci && set -a && . ./.env && set +a && npm run build:node'
sudo -u postgres psql -d accountholding -c '\dt'
```

`\dt` must list `site_settings`. If migrate prints `password authentication failed`, the password in `.env` does not match the Postgres user.

## 5. HTTPS

Replace `yourdomain.com` in `/etc/caddy/Caddyfile`:

```text
yourdomain.com {
  reverse_proxy 127.0.0.1:3000
}
```

```bash
sudo systemctl reload caddy
```

## 6. Start the service

```bash
sudo cp /var/www/app/deploy/accountholding.service /etc/systemd/system/accountholding.service
sudo systemctl daemon-reload
sudo systemctl enable --now accountholding
sudo systemctl status accountholding
curl -I http://127.0.0.1:3000/
```

A working server redirects to `/login`.

## 7. Scheduled jobs

These are optional. The site runs without them. The daily backup cron only emails a copy of this server's database. It is not used to set the server up.

```bash
sudo crontab -e
```

```cron
0 12 * * * curl -fsS -H "Authorization: Bearer YOUR_CRON_SECRET" https://yourdomain.com/api/cron/backup
15 * * * * curl -fsS -H "Authorization: Bearer YOUR_CRON_SECRET" https://yourdomain.com/api/cron/lead-reminders
```

Use the same `CRON_SECRET` as in `.env`.

## 8. First login

Open `https://yourdomain.com/admin`.

The first visit creates the desk login:

- Email: `admin@accountholding.com`
- Password: `holding-admin`

Change that password immediately under desk settings. Then set **Public domain** to `https://yourdomain.com`, and enter the Resend key and the SMTP2GO key.

## 9. Phone switch (PJSIP)

Asterisk runs on this same VPS. The desk phone uses PJSIP only (the old `chan_sip` module is not loaded). The browser connects with secure WebSocket (`wss`) and the audio is encrypted with DTLS-SRTP. The carrier trunk is a separate PJSIP endpoint. Its password is never saved in the desk.

Use a 4 GB server if you can. A 2 GB server can run the site and one or two calls, but it is tight.

### Install PJSIP

Point a DNS A record at this server first, for example `sip.yourdomain.com`. Caddy must already be serving the site. Then, from the app directory:

```bash
cd /var/www/app
sudo bash deploy/asterisk/install.sh sip.yourdomain.com
```

The script installs Asterisk, the PJSIP desk line, and a small helper the desk uses afterward. SSH is not needed again for the trunk or the browser line.

| File | What it is |
|---|---|
| `/etc/asterisk/pjsip.conf` | PJSIP transports and the `desk` WebRTC endpoint |
| `/etc/asterisk/pjsip_trunk.conf` | Carrier trunk, included from `pjsip.conf`. Empty until you configure it |
| `/etc/asterisk/http.conf` | Local WebSocket on `127.0.0.1:8088` |
| `/etc/asterisk/rtp.conf` | Audio on UDP `10000–10100` |
| `/etc/asterisk/extensions_desk.conf` | Desk dials out the trunk; inbound calls ring `desk` |
| `/etc/asterisk/desk.secret` | Password for the `desk` extension. Root only |

It also adds `sip.yourdomain.com` to the Caddyfile so `wss://sip.yourdomain.com/ws` is forwarded to Asterisk, and opens UDP `5060` and `10000:10100` in UFW. The WebSocket port is not public.

The command prints the browser line. On the desk, open Phone and choose **Add this server’s phone line**. You can paste the printed values instead. Leave authorization username blank.

- WebSocket address: `wss://sip.yourdomain.com/ws`
- SIP domain: `sip.yourdomain.com`
- SIP username: `desk`
- SIP password: the value printed, also in `/etc/asterisk/desk.secret`

The `desk` endpoint allows Opus, G.711 µ-law, and G.711 A-law, uses `webrtc=yes`, `media_encryption=dtls`, and keeps one registration (`max_contacts=1`). A second browser sign-in takes the line.

### Check PJSIP over SSH

```bash
systemctl status asterisk
sudo asterisk -rx "core show version"
sudo asterisk -rx "module show like res_pjsip"
sudo asterisk -rx "pjsip show transports"
sudo asterisk -rx "pjsip show endpoint desk"
sudo asterisk -rx "pjsip show contacts"
sudo asterisk -rx "http show status"
```

`systemctl` should say `active (running)`. `pjsip show transports` should list `transport-udp` on `0.0.0.0:5060` and `transport-ws` on `127.0.0.1:8088`. `pjsip show endpoint desk` should show the desk endpoint. After the browser signs in, `pjsip show contacts` shows that registration.

If the unit is missing, the install script has not been run on this server. If the WebSocket module is not running:

```bash
sudo asterisk -rx "module show like websocket"
sudo tail -n 50 /var/log/asterisk/messages
```

### Configure the line and the carrier trunk

SSH is not used for this. Open the desk, go to Phone, and use **Phone switch on this server**.

- **Add this server’s phone line** saves the browser line (`wss`, domain, username `desk`, and the extension password). Then press Connect.
- **Save carrier trunk** writes the PJSIP trunk on this server and reloads it. The password stays in `/etc/asterisk/trunk.secret`. It is not shown again.

The form has the same choices as the install script: authorization username, From user, caller ID, UDP or TLS, port, inbound match, qualify, and “do not register” for a carrier that authenticates this server by IP.

The page shows whether Asterisk is running, whether the desk line is loaded, and whether the trunk is registered.

The SSH script still works if you are already on the server:

```bash
cd /var/www/app
sudo TRUNK_PASSWORD='the-carrier-password' bash deploy/asterisk/configure-trunk.sh \
  --host sip.carrier.example \
  --user trunkuser \
  --caller-id +18005551212
```

You do not need it after the install. Re-run `deploy/asterisk/install.sh` only when the phone-switch helper itself changes.

Confirm from SSH only if you want to:

```bash
sudo asterisk -rx "pjsip show endpoint trunk"
sudo asterisk -rx "pjsip show registrations"
```

A registered trunk shows `Registered`. A call from the desk then dials out that trunk, and a call to the carrier number rings the browser.

Reload is done by the desk when you save. To reload by hand:

```bash
sudo asterisk -rx "module reload res_pjsip.so"
```

Do not edit `/etc/asterisk/pjsip_trunk.conf` by hand. Save the trunk from the desk, or run `configure-trunk.sh` again. The install script will not overwrite an existing trunk file.

## Later updates

```bash
sudo -u deploy bash -lc 'cd /var/www/app && git pull && npm ci && set -a && . ./.env && set +a && npm run build:node'
sudo systemctl restart accountholding
```
