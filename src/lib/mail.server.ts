// Restored mail delivery. Trust-block copy is included with the email styles.
import { DEFAULT_COMPANY_NAME } from "@/lib/company";
import type { MailStep, TrustBlock } from "@/lib/email-templates";
import { normalizeTrustBlocks, renderStep } from "@/lib/email-templates";
import type { Sql } from "@/lib/db";
import { env } from "@/lib/env.server";

export type MailFile = { filename: string; content: string; contentType?: string; contentId?: string };

export type { MailStep };

const STATUS_RANK: Record<string, number> = {
  sent: 1,
  processed: 1,
  delivered: 2,
  bounced: 4,
  opened: 5,
  clicked: 6,
};
const SMTP_ACTIVITY_URLS = ["https://us-api.smtp2go.com/v3/activity/search", "https://api.smtp2go.com/v3/activity/search", "https://eu-api.smtp2go.com/v3/activity/search"];
const STATUS_LABEL: Record<string, string> = {
  sent: "Sent",
  delivered: "Delivered",
  opened: "Opened",
  clicked: "Clicked",
  bounced: "Bounced",
  complained: "Complained",
};

export async function readEmailStyles(sql: Sql) {
  const rows = await sql<{ key: string; value: string }>`
    select key, value from site_settings where key in (
      'email_style_advisor', 'email_style_transactional', 'email_font', 'email_button_text', 'email_header_text', 'trust_blocks',
      'email_color_header', 'email_color_cardHeader', 'email_color_button', 'email_color_heading', 'email_color_accent',
      'email_color_paper', 'email_color_card', 'email_color_text', 'email_color_border', 'email_color_muted'
    )
  `;
  const { normalizeEmailStyle, normalizeEmailFont, normalizeEmailHex, normalizeEmailColors } = await import("@/lib/email-templates");
  const stored: Record<string, string> = {};
  const advisor = rows.find((row) => row.key === "email_style_advisor")?.value;
  const transactional = rows.find((row) => row.key === "email_style_transactional")?.value;
  const font = normalizeEmailFont(rows.find((row) => row.key === "email_font")?.value);
  const buttonText = normalizeEmailHex(rows.find((row) => row.key === "email_button_text")?.value);
  const headerText = normalizeEmailHex(rows.find((row) => row.key === "email_header_text")?.value);
  let trust: TrustBlock[] = normalizeTrustBlocks(null);
  for (const row of rows) {
    if (row.key === "trust_blocks") {
      try { trust = normalizeTrustBlocks(JSON.parse(row.value)); } catch { trust = normalizeTrustBlocks(null); }
      continue;
    }
    if (!row.key.startsWith("email_color_")) continue;
    stored[row.key.slice("email_color_".length)] = row.value;
  }
  const colors = normalizeEmailColors(stored);
  return { advisor: normalizeEmailStyle(advisor), transactional: normalizeEmailStyle(transactional), font, buttonText, headerText, trust, colors: { ...colors, font, buttonText, headerText } };
}

export async function watchMailStatuses() {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const mail = await readMailConfig(sql);
  if (!mail.statusWatch || !mail.smtpKey) return { updated: 0, opened: 0, checked: 0, changes: [] as { recipient: string; subject: string; status: string }[] };
  return syncResendStatuses(sql, { quiet: true });
}

async function ensureMailColumn(sql) {
  await sql`alter table notifications add column if not exists html text not null default ''`;
  await sql`alter table notifications add column if not exists read_at timestamptz`;
  await sql`alter table notifications add column if not exists resend_id text not null default ''`;
  await sql`alter table notifications add column if not exists mail_status text not null default ''`;
  await sql`alter table notifications add column if not exists status_at timestamptz`;
  await sql`alter table notifications add column if not exists mail_provider text not null default ''`;
  await sql`alter table notifications add column if not exists advisor_id text not null default ''`;
}
async function notifyStep(sql, input) {
  const companyName = await readCompanyName(sql);
  const companyPhone = await readCompanyPhone(sql);
  const emailLogo = await readEmailLogo(sql);
  const origin = await portalOrigin(sql);
  const styles = await readEmailStyles(sql);
  const client = renderStep(input.step, "client", {
    name: input.clientName,
    email: input.clientEmail,
    detail: input.detail,
    companyName,
    companyPhone,
    emailLogo,
    portalUrl: origin,
    extraHtml: input.extraHtml,
    advisorStyle: styles.advisor,
    transactionalStyle: styles.transactional,
    emailColors: styles.colors,
    copy: input.copy,
    trustCopy: styles.trust
  });
  const clientMail = await applyShortLinks(sql, client.text, client.html, input.clientEmail);
  const deskDetail = input.adminDetail ?? (input.extraHtml ? "" : input.detail);
  const admin = renderStep(input.step, "admin", {
    name: input.clientName,
    email: input.clientEmail,
    detail: deskDetail,
    companyName,
    companyPhone,
    emailLogo,
    extraHtml: input.extraHtml
  });
  const adminTo = (await readTelegram(sql)).chatId || "telegram";
  const messages = [
    { audience: "client", recipient: input.clientEmail, mail: { ...client, text: clientMail.text, html: clientMail.html }, attachments: input.clientAttachments ?? [] },
    ...input.skipAdmin ? [] : [{ audience: "admin", recipient: adminTo, mail: admin, attachments: input.attachments ?? [] }]
  ];
  await ensureMailColumn(sql);
  let clientDelivery = { delivery: "stored", messageId: "", provider: "" };
  for (const message of messages) {
    const subject = message.audience === "client" && input.subject?.trim() ? input.subject.trim() : message.mail.subject;
    const advisorMail = message.audience === "client" && Boolean(input.replyTo);
    const result = message.audience === "admin" ? await deliverTelegram(sql, subject, message.mail.text, message.attachments, input.adminDetail || "") : await deliver(message.recipient, subject, message.mail.text, message.mail.html, companyName, sql, message.attachments, advisorMail ? input.replyTo || "" : "", advisorMail ? input.replyName || "" : "", advisorMail ? input.fromAddress || "" : "", input.cc || []);
    await sql`
      insert into notifications (id, audience, recipient, step, subject, body, html, related_id, delivery, resend_id, mail_status, mail_provider, advisor_id)
      values (
        ${crypto.randomUUID()},
        ${message.audience},
        ${message.recipient},
        ${input.step},
        ${subject},
        ${message.mail.text},
        ${message.mail.html},
        ${input.relatedId ?? ""},
        ${result.delivery},
        ${result.messageId},
        ${result.delivery === "sent" ? "sent" : ""},
        ${result.provider},
        ${input.advisorId ?? ""}
      )
    `;
    if (message.audience === "client") clientDelivery = result;
  }
  return clientDelivery;
}
async function portalOrigin(sql) {
  const rows = await sql`select value from site_settings where key = 'public_domain'`;
  const configured = rows[0]?.value?.trim().replace(/\/$/, "") || "";
  if (/^https?:\/\//i.test(configured)) return configured;
  return requestOrigin();
}
async function requestOrigin() {
  const configured = env("APP_URL") || env("PUBLIC_URL");
  if (configured) return configured.replace(/\/$/, "");
  try {
    const { getRequest } = await import("@tanstack/react-start/server");
    const request = getRequest();
    const url = new URL(request.url);
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || url.protocol.replace(":", "");
    const host = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() || request.headers.get("host") || url.host;
    if (host) return `${proto}://${host}`;
  } catch {
    return "";
  }
  return "";
}
async function readCompanyPhone(sql) {
  const rows = await sql`select value from site_settings where key = 'company_phone'`;
  return rows[0]?.value?.trim() || "";
}
async function readCompanyName(sql) {
  const rows = await sql`select value from site_settings where key = 'company_name'`;
  return rows[0]?.value?.trim() || DEFAULT_COMPANY_NAME;
}
async function readEmailLogo(sql) {
  const rows = await sql`select value from site_settings where key = 'email_logo'`;
  return rows[0]?.value || null;
}
async function readMailConfig(sql) {
  const rows = await sql`
    select key, value from site_settings where key in ('resend_api_key', 'mail_from', 'smtp2go_api_key', 'telegram_bot_token', 'telegram_chat_id', 'telegram_enabled', 'backup_schedule', 'mail_status_watch', 'shortio_api_key', 'shortio_domain')
  `;
  let key = env("RESEND_API_KEY") || "";
  let from = env("MAIL_FROM") || "";
  let smtpKey = env("SMTP2GO_API_KEY") || "";
  let telegramToken = env("TELEGRAM_BOT_TOKEN") || "";
  let telegramChat = env("TELEGRAM_CHAT_ID") || "";
  let telegramEnabled = true;
  let backupSchedule = true;
  let statusWatch = true;
  let shortKey = env("SHORTIO_API_KEY") || "";
  let shortDomain = env("SHORTIO_DOMAIN") || "";
  for (const row of rows) {
    if (row.key === "resend_api_key" && row.value.trim()) key = row.value.trim();
    if (row.key === "mail_from" && row.value.trim()) from = row.value.trim();
    if (row.key === "smtp2go_api_key" && row.value.trim()) smtpKey = row.value.trim();
    if (row.key === "telegram_bot_token" && row.value.trim()) telegramToken = row.value.trim();
    if (row.key === "telegram_chat_id" && row.value.trim()) telegramChat = row.value.trim();
    if (row.key === "telegram_enabled") telegramEnabled = row.value !== "0";
    if (row.key === "backup_schedule") backupSchedule = row.value !== "0";
    if (row.key === "mail_status_watch") statusWatch = row.value !== "0";
    if (row.key === "shortio_api_key" && row.value.trim()) shortKey = row.value.trim();
    if (row.key === "shortio_domain" && row.value.trim()) shortDomain = row.value.trim();
  }
  return { key, from, smtpKey, telegramToken, telegramChat, telegramEnabled, backupSchedule, statusWatch, shortKey, shortDomain };
}
async function readTelegram(sql) {
  const mail = await readMailConfig(sql);
  return { token: mail.telegramToken, chatId: mail.telegramChat, enabled: mail.telegramEnabled };
}
async function mailSetupView(sql) {
  const mail = await readMailConfig(sql);
  return {
    hasKey: Boolean(mail.key),
    keyHint: mail.key ? `\u2026${mail.key.slice(-4)}` : "",
    mailFrom: mail.from,
    hasSmtpKey: Boolean(mail.smtpKey),
    smtpKeyHint: mail.smtpKey ? `\u2026${mail.smtpKey.slice(-4)}` : "",
    hasTelegram: Boolean(mail.telegramToken && mail.telegramChat),
    telegramHint: mail.telegramToken ? `\u2026${mail.telegramToken.slice(-4)}` : "",
    telegramChat: mail.telegramChat,
    telegramEnabled: mail.telegramEnabled,
    backupSchedule: mail.backupSchedule,
    statusWatch: mail.statusWatch,
    hasShortKey: Boolean(mail.shortKey),
    shortKeyHint: mail.shortKey ? `\u2026${mail.shortKey.slice(-4)}` : "",
    shortDomain: mail.shortDomain,
  };
}
function cleanTelegramToken(value) {
  const token = value.trim();
  if (!token) return "";
  if (!/^\d{6,}:[A-Za-z0-9_-]{20,}$/.test(token) || token.length > 120) throw new Error("Paste the bot token from BotFather. It looks like 123456:ABC\u2026");
  return token;
}
function cleanTelegramChat(value) {
  const chat = value.trim();
  if (!chat) return "";
  if (!/^-?\d{1,20}$/.test(chat)) throw new Error("The chat id is a number. For a group it usually starts with -100.");
  return chat;
}
function escapeTelegram(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
async function deliverTelegram(sql, subject, text, attachments, expand = "") {
  const telegram = await readTelegram(sql);
  if (!telegram.enabled) return { delivery: "stored", messageId: "", provider: "telegram", error: "Desk notices are turned off." };
  if (!telegram.token || !telegram.chatId) return { delivery: "stored", messageId: "", provider: "telegram", error: "Save the bot token and chat id." };
  const sent = await postTelegram(telegram.token, telegram.chatId, subject, text, attachments, expand);
  return { delivery: sent.ok ? "sent" : "failed", messageId: sent.id, provider: "telegram", error: sent.error || "" };
}
async function sendTelegramNotice(sql, subject, text, expand = "", files = []) {
  const sent = await deliverTelegram(sql, subject, text, files, expand);
  return { delivery: sent.delivery, error: sent.error };
}
async function sendTelegramBackup(sql, subject, text, files) {
  const telegram = await readTelegram(sql);
  if (!telegram.token || !telegram.chatId) return "skipped";
  const sent = await postTelegram(telegram.token, telegram.chatId, subject, text, files);
  return sent.ok ? "sent" : "failed";
}
async function lookupTelegramChats(sql, tokenInput) {
  const saved = await readTelegram(sql);
  const token = cleanTelegramToken(tokenInput) || saved.token;
  if (!token) throw new Error("Paste the bot token first.");
  const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, { signal: AbortSignal.timeout(12e3) });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.ok) {
    if (response.status === 404) throw new Error("Telegram does not recognize this bot token. Copy it again from BotFather, with no spaces.");
    throw new Error(payload.description || "Telegram did not return chats.");
  }
  const chats = /* @__PURE__ */ new Map();
  for (const update of payload.result || []) {
    const chat = update.message?.chat || update.edited_message?.chat || update.channel_post?.chat || update.my_chat_member?.chat;
    if (!chat?.id) continue;
    const id = String(chat.id);
    const label = chat.title || [chat.first_name, chat.last_name].filter(Boolean).join(" ") || (chat.username ? `@${chat.username}` : id);
    chats.set(id, { id, label, type: chat.type || "" });
  }
  if (!chats.size) throw new Error("The bot has not seen a message yet. Open the bot in Telegram, press Start, then look again.");
  return { chats: [...chats.values()] };
}
async function sendTelegramTest(sql) {
  const telegram = await readTelegram(sql);
  if (!telegram.token || !telegram.chatId) throw new Error("Save the bot token and chat id first.");
  const sent = await postTelegram(telegram.token, telegram.chatId, "Desk notices", "This chat will receive desk notices instead of email.", []);
  if (!sent.ok) throw new Error(sent.error || "Telegram did not accept the test message.");
  return { ok: true };
}
async function postTelegram(token, chatId, subject, text, attachments, expand = "") {
  const notice = text.replace(/Please do not reply to this email\.[^\n]*/gi, "").replace(/\n{3,}/g, "\n\n").trim();
  const chunks = telegramChunks(telegramHtml(subject, notice, expand));
  let id = "";
  for (const chunk of chunks) {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(12e3),
      body: JSON.stringify({ chat_id: chatId, text: chunk, parse_mode: "HTML", disable_web_page_preview: true })
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !payload.ok) return { ok: false, id, error: payload.description || "Telegram rejected the message." };
    if (payload.result?.message_id) id = String(payload.result.message_id);
  }
  for (const file of attachments) {
    const bytes = Buffer.from(file.content, "base64");
    const photo = /\.(jpe?g|png|webp|gif)$/i.test(file.filename);
    const sent = photo ? await postTelegramFile(token, chatId, "sendPhoto", "photo", file.filename, bytes) : await postTelegramFile(token, chatId, "sendDocument", "document", file.filename, bytes);
    const delivered = sent.ok || !photo ? sent : await postTelegramFile(token, chatId, "sendDocument", "document", file.filename, bytes);
    if (!delivered.ok) return { ok: false, id, error: delivered.error || "Telegram rejected an attachment." };
    if (delivered.id) id = delivered.id;
  }
  return { ok: true, id, error: "" };
}
async function postTelegramFile(token, chatId, method, field, filename, bytes) {
  const form = new FormData();
  form.set("chat_id", chatId);
  form.set(field, new Blob([new Uint8Array(bytes)]), filename || "image.jpg");
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    signal: AbortSignal.timeout(2e4),
    body: form
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.ok) return { ok: false, id: "", error: payload.description || "Telegram rejected an attachment." };
  return { ok: true, id: payload.result?.message_id ? String(payload.result.message_id) : "", error: "" };
}
function telegramHtml(subject, text, expand) {
  const head = `<b>${escapeTelegram(subject)}</b>

${escapeTelegram(text.trim())}`.slice(0, 3900);
  const extra = expand.trim();
  if (!extra || extra === text.trim()) return head;
  let body = extra.slice(0, 3500);
  let html = head;
  while (body.length > 40) {
    html = `${head}

<blockquote expandable>${escapeTelegram(body)}</blockquote>`;
    if (html.length <= 3900) return html;
    body = body.slice(0, Math.floor(body.length * 0.75));
  }
  return head;
}
function telegramChunks(value) {
  const limit = 3900;
  if (value.length <= limit) return [value];
  const parts = [];
  let rest = value;
  while (rest.length) {
    parts.push(rest.slice(0, limit));
    rest = rest.slice(limit);
  }
  return parts;
}
function cleanResendKey(value) {
  const key = value.trim();
  if (!key) return "";
  if (!/^re_[A-Za-z0-9_-]{8,}$/.test(key) || key.length > 200) throw new Error("Paste a Resend API key that starts with re_.");
  return key;
}
function cleanSmtpKey(value) {
  const key = value.trim();
  if (!key) return "";
  if (key.length < 8 || key.length > 200) throw new Error("Paste the SMTP2GO API key.");
  return key;
}
function cleanMailFrom(value) {
  const from = value.trim();
  if (!from) return "";
  const email = from.match(/<([^>]+)>$/)?.[1] ?? from;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || from.length > 160) {
    throw new Error("Use an email, or Name <email@domain.com>.");
  }
  return from;
}
function senderAddress(from, name) {
  const email = from.match(/<([^>]+)>/)?.[1] ?? from;
  const safeName = name.replace(/[<>"]/g, "").trim();
  return safeName ? `${safeName} <${email}>` : from;
}
async function deliver(to, subject, text, html, companyName, sql, attachments = [], replyTo = "", replyName = "", fromAddress = "", cc = []) {
  const mail = await readMailConfig(sql);
  const from = fromAddress || mail.from;
  if (!mail.smtpKey) return { delivery: "failed", messageId: "", provider: "smtp2go", error: "Add the SMTP2GO API key in Settings." };
  if (!from) return { delivery: "failed", messageId: "", provider: "smtp2go", error: "Add the SMTP2GO from address in Settings." };
  return deliverSmtp2go(to, subject, text, html, mail.smtpKey, from, replyTo, replyName, attachments, cc);
}
function mailRecipients(value) {
  return [...new Set(String(value || "").split(/[,;]+/).map((item) => item.trim()).filter(Boolean))];
}
async function deliverSmtp2go(to, subject, text, html, apiKey, from, replyTo, replyName, attachments, cc = []) {
  if (!apiKey) return { delivery: "failed", messageId: "", provider: "smtp2go", error: "Save the SMTP2GO API key in Misc settings." };
  if (!from) return { delivery: "failed", messageId: "", provider: "smtp2go", error: "This advisor has no verified mailbox." };
  const recipients = mailRecipients(to);
  if (!recipients.length) return { delivery: "failed", messageId: "", provider: "smtp2go", error: "Enter an email address." };
  try {
    const response = await fetch("https://api.smtp2go.com/v3/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Smtp2go-Api-Key": apiKey, accept: "application/json" },
      signal: AbortSignal.timeout(2e4),
      body: JSON.stringify({
        sender: senderAddress(from, replyName),
        to: recipients,
        subject,
        html_body: html,
        text_body: text,
        ...cc.length ? { cc } : {},
        ...replyTo ? { custom_headers: [{ header: "Reply-To", value: replyTo }] } : {},
        ...smtpFiles(attachments)
      })
    });
    const payload = await response.json().catch(() => ({}));
    const emailId = payload.data?.email_id ? String(payload.data.email_id) : "";
    const ok = response.ok && Boolean(emailId) && !payload.data?.failed;
    const error = payload.data?.error || payload.data?.error_code || "";
    return { delivery: ok ? "sent" : "failed", messageId: ok ? emailId : "", provider: "smtp2go", error: ok ? "" : error || "SMTP2GO did not accept the message." };
  } catch (caught) {
    return { delivery: "failed", messageId: "", provider: "smtp2go", error: caught instanceof Error && caught.message ? caught.message : "SMTP2GO did not respond." };
  }
}
function cleanShortDomain(value: string) {
  const domain = value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/\.$/, "");
  if (!domain) return "";
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(domain)) throw new Error("Enter the branded domain from Short.io, such as links.yourbank.com.");
  if (/(^|\.)((bit\.ly)|(tinyurl\.com)|(short\.io)|(short\.gy)|(t\.co)|(goo\.gl))$/.test(domain)) throw new Error("Use your own domain. Shared shorteners are more likely to be treated as spam.");
  return domain;
}

function cleanShortKey(value: string) {
  const key = value.trim();
  if (!key) return "";
  if (!/^[A-Za-z0-9._-]{8,200}$/.test(key)) throw new Error("Paste the secret key from Short.io.");
  return key;
}

function linkHost(value: string) {
  try {
    return new URL(value).host.toLowerCase();
  } catch {
    return "";
  }
}

function shouldShorten(url: string, domain: string, origin: string) {
  const host = linkHost(url);
  if (!host || host === domain.toLowerCase()) return false;
  if (/\.(png|jpe?g|gif|webp|svg|ico)(\?|$)/i.test(url) || /email-logo|\/email\//i.test(url)) return false;
  const ours = origin ? linkHost(origin) : "";
  if (ours && host === ours) return true;
  return /\/(application|portal|invoice|call|onboarding|reset-password)(\/|\?|$)/i.test(url);
}

async function ensureShortLinks(sql) {
  await sql`create table if not exists short_links (original text primary key, short_url text not null)`;
  await sql`alter table short_links add column if not exists email text not null default ''`;
  await sql`alter table short_links add column if not exists link_id text not null default ''`;
}

async function shortIoLink(key: string, domain: string, original: string, cached: { url: string; id: string } | null) {
  if (cached?.url) return cached;
  const response = await fetch("https://api.short.io/links", {
    method: "POST",
    headers: { Authorization: key, "Content-Type": "application/json", accept: "application/json" },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({ domain, originalURL: original, allowDuplicates: false }),
  });
  const payload = await response.json().catch(() => ({}));
  const link = String(payload.secureShortURL || payload.shortURL || "");
  if (!/^https:\/\//i.test(link) || linkHost(link) !== domain.toLowerCase()) return null;
  return { url: link, id: String(payload.idString || payload.id || "") };
}

async function deleteShortIo(key: string, domain: string, row: { short_url: string; link_id: string }) {
  let id = row.link_id || "";
  if (!id && row.short_url && domain) {
    let path = "";
    try {
      path = new URL(row.short_url).pathname.replace(/^\//, "");
    } catch {
      path = "";
    }
    if (!path) return false;
    const info = await fetch(`https://api.short.io/links/expand?domain=${encodeURIComponent(domain)}&path=${encodeURIComponent(path)}`, {
      headers: { Authorization: key, accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (info.status === 404) return true;
    const payload = await info.json().catch(() => ({}));
    id = String(payload.idString || payload.id || "");
  }
  if (!id) return false;
  const response = await fetch(`https://api.short.io/links/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: key, accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });
  return response.ok || response.status === 404;
}

export async function deleteShortLinksForEmail(sql, email: string) {
  const address = email.trim().toLowerCase();
  if (!address) return;
  await ensureShortLinks(sql);
  const mail = await readMailConfig(sql);
  const invites = await sql<{ token: string }>`select token from lead_invites where lower(email) = ${address}`;
  await sql`alter table fundings add column if not exists invoice_token text not null default ''`;
  const fundings = await sql<{ invoice_token: string }>`select invoice_token from fundings where lower(email) = ${address} and status <> 'payment_approved' and coalesce(invoice_token, '') <> ''`;
  const tokens = [...invites.map((row) => row.token), ...fundings.map((row) => row.invoice_token)].filter(Boolean);
  const saved = await sql<{ original: string; short_url: string; link_id: string; email: string }>`select original, short_url, coalesce(link_id, '') as link_id, coalesce(email, '') as email from short_links`;
  const rows = saved.filter((row) => {
    if (tokens.some((token) => token && (row.original.includes(token) || row.short_url.includes(token)))) return true;
    return (row.email || "").toLowerCase() === address && /\/(application|onboarding|call)(\/|\?|$)/i.test(row.original);
  });
  const seen = new Set<string>();
  for (const row of rows) {
    if (seen.has(row.original)) continue;
    seen.add(row.original);
    if (mail.shortKey) {
      try {
        const removed = await deleteShortIo(mail.shortKey, mail.shortDomain, row);
        if (!removed) continue;
      } catch {
        continue;
      }
    }
    await sql`delete from short_links where original = ${row.original}`;
  }
}

async function applyShortLinks(sql, text: string, html: string, email = "") {
  const mail = await readMailConfig(sql);
  if (!mail.shortKey || !mail.shortDomain) return { text, html };
  const origin = await portalOrigin(sql);
  const found = new Set<string>();
  for (const match of html.matchAll(/href="(https?:\/\/[^"]+)"/gi)) found.add(match[1]);
  for (const match of `${text}\n${html}`.matchAll(/https?:\/\/[^\s"'<>]+/gi)) found.add(match[0].replace(/[),.;]+$/, ""));
  const urls = [...found].filter((url) => shouldShorten(url, mail.shortDomain, origin));
  if (!urls.length) return { text, html };
  await ensureShortLinks(sql);
  const saved = await sql<{ original: string; short_url: string; link_id: string }>`select original, short_url, coalesce(link_id, '') as link_id from short_links`;
  const wanted = new Set(urls);
  const known = new Map(saved.filter((row) => wanted.has(row.original)).map((row) => [row.original, { url: row.short_url, id: row.link_id || "" }]));
  const map = new Map<string, string>();
  const address = email.trim().toLowerCase();
  for (const url of urls) {
    try {
      const short = await shortIoLink(mail.shortKey, mail.shortDomain, url, known.get(url) || null);
      if (!short?.url) continue;
      map.set(url, short.url);
      await sql`
        insert into short_links (original, short_url, email, link_id)
        values (${url}, ${short.url}, ${address}, ${short.id || known.get(url)?.id || ""})
        on conflict (original) do update set
          short_url = excluded.short_url,
          link_id = case when excluded.link_id <> '' then excluded.link_id else short_links.link_id end,
          email = case when short_links.email = '' then excluded.email else short_links.email end
      `;
    } catch {
      continue;
    }
  }
  if (!map.size) return { text, html };
  const sources: string[] = [];
  let nextHtml = html.replace(/\bsrc="[^"]*"/gi, (match) => {
    sources.push(match);
    return `src="__SRC_${sources.length - 1}__"`;
  });
  nextHtml = nextHtml.replace(/href="(https?:\/\/[^"]+)"/gi, (full, url) => map.has(url) ? `href="${map.get(url)}"` : full);
  let nextText = text;
  const ordered = [...map.entries()].sort((a, b) => b[0].length - a[0].length);
  for (const [from, to] of ordered) {
    nextHtml = nextHtml.split(from).join(to);
    nextText = nextText.split(from).join(to);
  }
  nextHtml = nextHtml.replace(/src="__SRC_(\d+)__"/g, (_full, index) => sources[Number(index)] || "");
  return { text: nextText, html: nextHtml };
}

async function sendFromMailbox(sql, input) {
  const mail = await readMailConfig(sql);
  const shortened = await applyShortLinks(sql, input.text || "", input.html || "", String(input.to || "").split(/[,;]/)[0] || "");
  return deliverSmtp2go(input.to, input.subject, shortened.text, shortened.html, mail.smtpKey, input.fromAddress, input.replyTo, input.replyName, input.attachments || [], input.cc || []);
}
function emailLogoFile(logo) {
  const match = logo?.trim().match(/^data:(image\/(?:png|jpeg|gif|webp));base64,([a-zA-Z0-9+/=\s]+)$/i);
  if (!match?.[2]) return null;
  const type = match[1].toLowerCase();
  const extension = type.includes("png") ? "png" : type.includes("gif") ? "gif" : type.includes("webp") ? "webp" : "jpg";
  const filename = `logo.${extension}`;
  return { filename, content: match[2].replace(/\s/g, ""), contentType: type, contentId: filename };
}
function smtpFiles(files) {
  const inline = files.filter((file) => file.contentId);
  const attached = files.filter((file) => !file.contentId);
  const shape = (file) => ({ filename: file.filename, fileblob: file.content, mimetype: file.contentType || "application/octet-stream" });
  return {
    ...attached.length ? { attachments: attached.map(shape) } : {},
    ...inline.length ? { inlines: inline.map(shape) } : {}
  };
}
function rankStatus(event) {
  const name = event.trim().toLowerCase();
  if (name === "open") return "opened";
  if (name === "click") return "clicked";
  if (name === "hard-bounced" || name === "soft-bounced" || name === "rejected" || name === "spam") return "bounced";
  if (name === "processed") return "sent";
  return STATUS_RANK[name] ? name : "";
}
function smtpStamp(date) {
  return date.toISOString().replace(/\.\d{3}Z$/, "Z");
}
async function searchSmtpActivity(apiKey) {
  const end = /* @__PURE__ */ new Date();
  const start = new Date(end.getTime() - 4 * 24 * 60 * 60 * 1e3);
  const events = [];
  let sawOk = false;
  let lastStatus = 0;
  let lastError = "";
  for (const url of SMTP_ACTIVITY_URLS) {
    let token = "";
    let hostEvents = 0;
    for (let page = 0; page < 6; page += 1) {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Smtp2go-Api-Key": apiKey, accept: "application/json" },
        signal: AbortSignal.timeout(12e3),
        body: JSON.stringify({
          start_date: smtpStamp(start),
          end_date: smtpStamp(end),
          event_types: ["opened", "clicked", "delivered", "hard-bounced", "soft-bounced", "rejected", "spam"],
          limit: 100,
          ...token ? { continue_token: token } : {}
        })
      });
      if (!response.ok) {
        lastStatus = response.status;
        const text = await response.text().catch(() => "");
        try {
          const parsed = JSON.parse(text);
          lastError = parsed.data?.error || text.slice(0, 180);
        } catch {
          lastError = text.slice(0, 180);
        }
        break;
      }
      sawOk = true;
      const payload = await response.json();
      const batch = payload.data?.events ?? [];
      events.push(...batch);
      hostEvents += batch.length;
      token = payload.data?.continue_token || "";
      if (!token || batch.length === 0) break;
    }
    if (hostEvents > 0) break;
  }
  return { events, sawOk, lastStatus, lastError };
}
function activityKey(recipient, subject) {
  const clean = String(subject || "").trim().toLowerCase().replace(/[—–]/g, "-").replace(/\s+/g, " ");
  return `${String(recipient || "").trim().toLowerCase()}|${clean}`;
}
function eventAddresses(event) {
  const raw = [event?.recipient, event?.to, ...(Array.isArray(event?.recipients) ? event.recipients : [])];
  return raw.flatMap((value) => String(value || "").split(/[,;]+/).map((item) => item.trim().toLowerCase().replace(/^.*</, "").replace(/>.*$/, "")).filter((item) => item.includes("@")));
}
async function searchSentMail(apiKey, emailIds, flag) {
  const end = /* @__PURE__ */ new Date();
  const start = new Date(end.getTime() - 4 * 24 * 60 * 60 * 1e3);
  const ids = emailIds.map((id) => id.trim()).filter(Boolean).slice(0, 50);
  if (!ids.length) return { ok: false, emails: [], lastError: "" };
  const urls = ["https://us-api.smtp2go.com/v3/email/search", "https://api.smtp2go.com/v3/email/search"];
  let lastError = "";
  for (const url of urls) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Smtp2go-Api-Key": apiKey, accept: "application/json" },
      signal: AbortSignal.timeout(12e3),
      body: JSON.stringify({
        start_date: smtpStamp(start),
        end_date: smtpStamp(end),
        email_id: ids,
        limit: 100,
        ...flag ? { [flag]: true } : {}
      })
    });
    if (!response.ok) {
      const text = await response.text().catch(() => "");
      try {
        const parsed = JSON.parse(text);
        lastError = parsed.data?.error || text.slice(0, 180);
      } catch {
        lastError = text.slice(0, 180);
      }
      continue;
    }
    const payload = await response.json();
    return { ok: true, emails: payload.data?.emails ?? [], lastError: "" };
  }
  return { ok: false, emails: [], lastError };
}
async function syncResendStatuses(sql, options) {
  const globalRef = globalThis as typeof globalThis & { __mailStatusRunning?: boolean };
  if (globalRef.__mailStatusRunning) return { updated: 0, opened: 0, checked: 0, changes: [] as { recipient: string; subject: string; status: string }[] };
  globalRef.__mailStatusRunning = true;
  try {
  const mail = await readMailConfig(sql);
  const quiet = Boolean(options?.quiet);
  await ensureMailColumn(sql);
  const rows = await sql`
    select id, resend_id, coalesce(mail_provider, '') as mail_provider, recipient, subject, coalesce(mail_status, '') as mail_status
    from notifications
    where created_at > now() - interval '30 days'
      and coalesce(mail_status, '') not in ('bounced', 'complained', 'clicked')
    order by created_at desc
    limit 80
  `;
  let updated = 0;
  let opened = 0;
  const changes = [];
  const smtpRows = rows.filter((row) => row.mail_provider === "smtp2go");
  const resendRows = rows.filter((row) => row.mail_provider !== "smtp2go" && row.resend_id);
  if (smtpRows.length) {
    if (!mail.smtpKey) {
      if (quiet) return { updated, opened, checked: rows.length, changes };
      throw new Error("Add the SMTP2GO API key in Settings before syncing advisor mail.");
    }
    const found = await searchSmtpActivity(mail.smtpKey);
    let events = found.events;
    if (!found.sawOk) {
      const detail = found.lastError || (found.lastStatus ? `SMTP2GO activity search failed (${found.lastStatus}).` : "SMTP2GO activity search did not respond.");
      if (!/permission/i.test(detail)) {
        if (quiet) return { updated, opened, checked: rows.length, changes };
        throw new Error(detail);
      }
      const ids = smtpRows.map((row) => row.resend_id);
      const [clicked, openedMail, sent] = await Promise.all([
        searchSentMail(mail.smtpKey, ids, "clicked"),
        searchSentMail(mail.smtpKey, ids, "opened"),
        searchSentMail(mail.smtpKey, ids)
      ]);
      if (!clicked.ok && !openedMail.ok && !sent.ok) {
        if (quiet) return { updated, opened, checked: rows.length, changes };
        throw new Error("Open tracking is already on. That only records opens inside SMTP2GO. Click the API key name itself, open Permissions, and turn on Reports. If that section is not there, add a new key with every permission enabled and paste it into Settings.");
      }
      events = [
        ...clicked.emails.map((email) => ({ ...email, event: "clicked" })),
        ...openedMail.emails.map((email) => ({ ...email, event: "opened" })),
        ...sent.emails.map((email) => ({ ...email, event: email.status || "delivered" }))
      ];
    }
    if (!events.length) {
      if (!quiet) throw new Error("SMTP2GO returned no events for the last 4 days.");
    } else {
      const bestById = /* @__PURE__ */ new Map();
      const bestByLetter = /* @__PURE__ */ new Map();
      const keep = (current, next) => (STATUS_RANK[next] || 0) >= (STATUS_RANK[current] || 0) ? next : current;
      for (const event of events) {
        const next = rankStatus(event.event || "");
        if (!next) continue;
        const id = String(event.email_id || "").trim().toLowerCase();
        if (id) bestById.set(id, keep(bestById.get(id) || "", next));
        const subject = event.subject || "";
        for (const address of eventAddresses(event)) {
          bestByLetter.set(activityKey(address, subject), keep(bestByLetter.get(activityKey(address, subject)) || "", next));
        }
      }
      const claimedLetter = new Set<string>();
      for (const row of smtpRows) {
        const keys = eventAddresses({ recipient: row.recipient }).map((address) => activityKey(address, row.subject));
        const byId = bestById.get(String(row.resend_id || "").trim().toLowerCase()) || "";
        const byLetter = keys.map((key) => claimedLetter.has(key) ? "" : bestByLetter.get(key) || "").sort((a, b) => (STATUS_RANK[b] || 0) - (STATUS_RANK[a] || 0))[0] || "";
        const status = byId || byLetter;
        if (status) keys.forEach((key) => claimedLetter.add(key));
        if (!status || (STATUS_RANK[status] || 0) <= (STATUS_RANK[row.mail_status] || 0)) continue;
        await sql`update notifications set mail_status = ${status}, status_at = now() where id = ${row.id}`;
        updated += 1;
        if (status === "opened" || status === "clicked") opened += 1;
        const noticeKey = `${status}|${String(row.recipient).trim().toLowerCase()}|${String(row.subject).trim().toLowerCase()}`;
        if (claimedLetter.has(`notice:${noticeKey}`)) continue;
        claimedLetter.add(`notice:${noticeKey}`);
        changes.push({ recipient: row.recipient, subject: row.subject, status });
      }
    }
  }
  if (resendRows.length && mail.key) {
    for (const row of resendRows) {
      try {
        const response = await fetch(`https://api.resend.com/emails/${encodeURIComponent(row.resend_id)}`, {
          headers: { Authorization: `Bearer ${mail.key}` },
          signal: AbortSignal.timeout(8e3)
        });
        if (!response.ok) continue;
        const payload = await response.json();
        const status = (payload.last_event || "sent").slice(0, 40);
        await sql`update notifications set mail_status = ${status}, status_at = now() where id = ${row.id}`;
        updated += 1;
        if (status === "opened" || status === "clicked") opened += 1;
      } catch {
        continue;
      }
    }
  }
  if (changes.length) {
    const wanted = [...new Set(changes.flatMap((change) => eventAddresses({ recipient: change.recipient })))];
    const names = new Map<string, string>();
    if (wanted.length) {
      try {
        const leads = await sql.query<{ name: string; email: string }>(
          `select name, email from crm_leads
           where coalesce(name, '') <> ''
             and exists (
               select 1
               from unnest(string_to_array(replace(lower(email), ';', ','), ',')) as addr
               where trim(addr) = any($1::text[])
             )`,
          [wanted],
        );
        for (const lead of leads) {
          const name = String(lead.name || "").trim();
          if (!name) continue;
          for (const address of eventAddresses({ recipient: lead.email })) {
            if (wanted.includes(address) && !names.has(address)) names.set(address, name);
          }
        }
      } catch {
        // A missing lead record still sends the status notice with the email address.
      }
    }
    const leadName = (recipient: string) => eventAddresses({ recipient }).map((address) => names.get(address)).find(Boolean) || "";
    const lines = changes.slice(0, 12).map((change) => {
      const name = leadName(change.recipient);
      const who = name ? `${name} · ${change.recipient}` : change.recipient;
      return `${STATUS_LABEL[change.status] || change.status} · ${who}\n${change.subject}`;
    });
    const more = changes.length > 12 ? `\n\n+${changes.length - 12} more` : "";
    const oneName = changes.length === 1 ? leadName(changes[0].recipient) : "";
    const subject = changes.length === 1
      ? `Email ${(STATUS_LABEL[changes[0].status] || changes[0].status).toLowerCase()}${oneName ? ` · ${oneName}` : ""}`
      : `${changes.length} email statuses changed`;
    const notice = await sendTelegramNotice(sql, subject, `${lines.join("\n\n")}${more}`);
    if (notice.delivery !== "sent") console.error("[mail] Status notice was not sent to Telegram:", notice.error || notice.delivery);
  }
  return { updated, opened, checked: rows.length, changes };
  } finally {
    globalRef.__mailStatusRunning = false;
  }
}

export async function readPortalOrigin(sql: Sql) {
  return portalOrigin(sql);
}

function ensureMailStatusSchedule() {
  const globalRef = globalThis as typeof globalThis & { __mailStatusTimer?: ReturnType<typeof setInterval>; __mailStatusRunning?: boolean };
  if (globalRef.__mailStatusTimer) return;
  const run = async () => {
    if (globalRef.__mailStatusRunning) return;
    try {
      const { getSql } = await import("@/lib/db");
      const sql = await getSql();
      const mail = await readMailConfig(sql);
      if (!mail.statusWatch || !mail.smtpKey) return;
      const result = await syncResendStatuses(sql, { quiet: true });
      if (!result.changes.length) return;
    } catch (error) {
      console.error("[mail] Status check failed:", error);
    }
  };
  globalRef.__mailStatusTimer = setInterval(() => void run(), 5 * 60 * 1000);
  setTimeout(() => void run(), 60_000);
}

export {
  ensureMailColumn,
  notifyStep,
  readMailConfig,
  mailSetupView,
  cleanResendKey,
  cleanSmtpKey,
  cleanMailFrom,
  cleanTelegramToken,
  cleanTelegramChat,
  cleanShortKey,
  cleanShortDomain,
  sendTelegramNotice,
  sendTelegramBackup,
  lookupTelegramChats,
  sendTelegramTest,
  sendFromMailbox,
  emailLogoFile,
  syncResendStatuses,
  ensureMailStatusSchedule,
};
