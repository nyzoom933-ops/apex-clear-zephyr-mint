import { createServerFn } from "@tanstack/react-start";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { connect } from "node:net";
import type { FormState } from "@/lib/application-data";
import { cleanBackupEmail, cleanCloudflareCode, cleanCompanyName, cleanPublicDomain, DEFAULT_COMPANY_NAME } from "@/lib/company";
import type { Sql } from "@/lib/db";
import { isWorkspacePreview } from "@/lib/env.server";
import type { MailFile, MailStep } from "@/lib/mail.server";
import type { LeadCopy, ApplicationCopy } from "@/lib/email-templates";
import { normalizeEmailStyle, normalizeEmailFont, normalizeEmailHex, normalizeEmailColors, normalizeTrustBlocks, EMAIL_COLOR_FIELDS, type EmailColors } from "@/lib/email-templates";
import { dollarInputError, formatBonus, matchTier, parseDollarAmount, PROMO_MINIMUM, promoMonths, type PromoOffer, type PromoTier } from "@/lib/promo";
import { cdarsAmountError, cdarsRatesReady, cdarsIntroNote, CDARS_INTRO_NOTE, CDARS_TERMS, DEFAULT_CDARS_INTRO_RATES, normalizeCdarsIntroRates, normalizeCdarsRates, type CdarsRate } from "@/lib/cdars";
import { resolveInvoiceBilling, defaultInvoicePreset, type InvoiceAccountPreset, type InvoiceBilling } from "@/lib/invoice-billing";

export type ApplicationPayload = Omit<FormState, "password" | "confirmPassword">;

export type ApplicationRow = {
  id: string;
  status: "pending" | "approved" | "hold";
  submittedAt: string;
  applicantName: string;
  email: string;
  accountType: string;
  currency: string;
  payload: ApplicationPayload;
};

const COOKIE = "ah_admin";
const PREVIEW_EMAIL = "admin@accountholding.com";
const PREVIEW_PASSWORD = "holding-admin";

function cookieOptions(maxAge: number) {
  return { path: "/", httpOnly: true, sameSite: "lax" as const, secure: !isWorkspacePreview(), maxAge };
}

function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function sameToken(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function saveSetting(sql: Sql, key: string, value: string) {
  await sql`
    insert into site_settings (key, value) values (${key}, ${value})
    on conflict (key) do update set value = excluded.value
  `;
}

const LEAD_LETTER_IDS = ["rates", "exclusive", "exclusive-fdic", "reminder", "year-end", "extension", "htr", "htr-call", "followup", "custom", "private", "wealth", "cdars-intro", "cdars", "promo"] as const;
type LeadLetterState = "shown" | "hidden" | "trash" | "deleted";

function cleanLeadLetterMenu(value: unknown): Record<string, LeadLetterState> {
  const raw = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const menu: Record<string, LeadLetterState> = {};
  for (const id of LEAD_LETTER_IDS) {
    const state = raw[id];
    menu[id] = state === "hidden" || state === "trash" || state === "deleted" ? state : "shown";
  }
  return menu;
}

function cleanLeadLetterNames(value: unknown) {
  const raw = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const namesRaw = raw.names && typeof raw.names === "object" ? raw.names as Record<string, unknown> : {};
  const names: Record<string, string> = {};
  for (const id of LEAD_LETTER_IDS) {
    const name = typeof namesRaw[id] === "string" ? namesRaw[id].trim().replace(/\s+/g, " ").slice(0, 60) : "";
    if (name) names[id] = name;
  }
  return names;
}

async function readLeadLetterRecord(sql: Sql) {
  const rows = await sql<{ value: string }>`select value from site_settings where key = 'lead_letter_menu'`;
  let parsed: unknown = {};
  try {
    parsed = JSON.parse(rows[0]?.value || "{}");
  } catch {
    parsed = {};
  }
  return { states: cleanLeadLetterMenu(parsed), names: cleanLeadLetterNames(parsed) };
}

function leadLetterPayload(states: Record<string, LeadLetterState>, names: Record<string, string>) {
  return { ...states, names };
}

export const getLeadLetterMenu = createServerFn({ method: "GET" }).handler(async () => {
  await requireDesk();
  const { getSql } = await import("@/lib/db");
  const record = await readLeadLetterRecord(await getSql());
  return leadLetterPayload(record.states, record.names);
});

export const setLeadLetterMenu = createServerFn({ method: "POST" })
  .validator((input: { id: string; state: string }) => {
    const id = LEAD_LETTER_IDS.find((item) => item === input.id);
    const state = input.state === "hidden" || input.state === "trash" || input.state === "deleted" || input.state === "shown" ? input.state : "";
    if (!id || !state) throw new Error("Choose a lead email to hide, trash, delete, or restore.");
    return { id, state };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const record = await readLeadLetterRecord(sql);
    record.states[data.id] = data.state;
    await saveSetting(sql, "lead_letter_menu", JSON.stringify(leadLetterPayload(record.states, record.names)));
    return leadLetterPayload(record.states, record.names);
  });

export const renameLeadLetter = createServerFn({ method: "POST" })
  .validator((input: { id: string; name: string }) => {
    const id = LEAD_LETTER_IDS.find((item) => item === input.id);
    const name = (input.name || "").trim().replace(/\s+/g, " ").slice(0, 60);
    if (!id) throw new Error("Choose a lead email to rename.");
    if (name && name.length < 2) throw new Error("Enter at least 2 characters, or leave it blank to use the original name.");
    return { id, name };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const record = await readLeadLetterRecord(sql);
    if (data.name) record.names[data.id] = data.name;
    else delete record.names[data.id];
    await saveSetting(sql, "lead_letter_menu", JSON.stringify(leadLetterPayload(record.states, record.names)));
    return leadLetterPayload(record.states, record.names);
  });

async function readDesk(sql: Sql) {
  const rows = await sql<{ key: string; value: string }>`
    select key, value from site_settings where key in ('desk_email', 'desk_password_hash', 'desk_session')
  `;
  const desk = { email: "", passwordHash: "", session: "" };
  for (const row of rows) {
    if (row.key === "desk_email") desk.email = row.value.trim().toLowerCase();
    if (row.key === "desk_password_hash") desk.passwordHash = row.value;
    if (row.key === "desk_session") desk.session = row.value;
  }
  if (!desk.passwordHash && isWorkspacePreview()) {
    const { hashPassword } = await import("@/lib/passwords.server");
    desk.email = PREVIEW_EMAIL;
    desk.passwordHash = await hashPassword(PREVIEW_PASSWORD);
    await saveSetting(sql, "desk_email", desk.email);
    await saveSetting(sql, "desk_password_hash", desk.passwordHash);
  }
  return desk;
}

async function ensureDeskSessions(sql: Sql) {
  await sql`
    create table if not exists desk_sessions (
      token_hash text primary key,
      advisor_id text not null default '',
      expires_at timestamptz not null
    )
  `;
}

type DeskActor = { role: "admin" } | { role: "advisor"; advisorId: string };

async function readActor(): Promise<DeskActor | null> {
  const { getCookie } = await import("@tanstack/react-start/server");
  const token = getCookie(COOKIE);
  if (!token) return null;
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  await ensureDeskSessions(sql);
  const hash = tokenHash(token);
  const rows = await sql<{ advisor_id: string }>`select advisor_id from desk_sessions where token_hash = ${hash} and expires_at > now() limit 1`;
  if (rows[0]) return rows[0].advisor_id ? { role: "advisor", advisorId: rows[0].advisor_id } : { role: "admin" };
  const desk = await readDesk(sql);
  return desk.session && sameToken(hash, desk.session) ? { role: "admin" } : null;
}

async function startDeskSession(sql: Sql, advisorId = "") {
  const token = randomBytes(32).toString("hex");
  await ensureDeskSessions(sql);
  const hash = tokenHash(token);
  await sql`insert into desk_sessions (token_hash, advisor_id, expires_at) values (${hash}, ${advisorId}, now() + interval '12 hours')`;
  if (!advisorId) await saveSetting(sql, "desk_session", hash);
  const { setCookie } = await import("@tanstack/react-start/server");
  setCookie(COOKIE, token, cookieOptions(60 * 60 * 12));
}

async function readSignedIn() {
  return Boolean(await readActor());
}

function stripSecrets(input: FormState | ApplicationPayload): ApplicationPayload {
  const { password: _password, confirmPassword: _confirm, ...rest } = input as FormState;
  void _password;
  void _confirm;
  return rest;
}

async function requireDesk() {
  const actor = await readActor();
  if (!actor) throw new Error("Sign in required.");
  return actor;
}

async function requireAdmin() {
  const actor = await requireDesk();
  if (actor.role !== "admin") throw new Error("Sign in required.");
  return actor;
}

async function requireOwnLead(advisorId: string, email: string) {
  const actor = await requireDesk();
  if (actor.role !== "advisor") return actor;
  if (advisorId !== actor.advisorId) throw new Error("You can only send from your own mailbox.");
  const { getSql } = await import("@/lib/db");
  const wanted = email.trim().toLowerCase();
  const primary = wanted.split(/[,;]/)[0]?.trim() || wanted;
  const rows = await (await getSql())<{ id: string }>`
    select id from crm_leads
    where advisor_id = ${actor.advisorId}
      and (
        lower(email) = ${wanted}
        or ${primary} = any(regexp_split_to_array(lower(email), '\\s*[,;]\\s*'))
      )
    limit 1
  `;
  if (!rows[0]) throw new Error("That lead is not assigned to you.");
  return actor;
}

export const getAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const desk = await readDesk(sql);
  const actor = await readActor();
  const advisor = actor?.role === "advisor"
    ? (await sql<{ name: string }>`select name from advisors where id = ${actor.advisorId} limit 1`)[0]
    : undefined;
  return {
    signedIn: Boolean(actor),
    needsSetup: !desk.passwordHash,
    role: actor?.role || "",
    advisorId: actor?.role === "advisor" ? actor.advisorId : "",
    advisorName: advisor?.name || "",
  };
});

export const pulseDeskSync = createServerFn({ method: "POST" }).handler(async () => {
  const actor = await readActor();
  if (!actor) throw new Error("Sign in required.");
  if (actor.role !== "admin") return { skipped: true };
  const { getSql } = await import("@/lib/db");
  const { syncDeskMail } = await import("@/lib/desk-sync.server");
  return syncDeskMail(await getSql());
});

export const adminLogin = createServerFn({ method: "POST" })
  .validator((input: { email: string; password: string }) => input)
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const { verifyPassword } = await import("@/lib/passwords.server");
    const sql = await getSql();
    const desk = await readDesk(sql);
    const email = data.email.trim().toLowerCase();
    if (!desk.passwordHash || email !== desk.email || !(await verifyPassword(data.password, desk.passwordHash))) {
      await sql`alter table advisors add column if not exists desk_email text not null default ''`;
      await sql`alter table advisors add column if not exists desk_password_hash text not null default ''`;
      const advisors = await sql<{ id: string; desk_password_hash: string }>`
        select id, coalesce(desk_password_hash, '') as desk_password_hash
        from advisors where lower(desk_email) = ${email} limit 1
      `;
      const advisor = advisors[0];
      if (!advisor?.desk_password_hash || !(await verifyPassword(data.password, advisor.desk_password_hash))) {
        throw new Error("Those credentials are not recognized.");
      }
      await startDeskSession(sql, advisor.id);
      const named = await sql<{ name: string }>`select name from advisors where id = ${advisor.id} limit 1`;
      return { ok: true, role: "advisor" as const, advisorId: advisor.id, advisorName: named[0]?.name || "" };
    }
    await startDeskSession(sql, "");
    return { ok: true, role: "admin" as const, advisorId: "" };
  });

export const createDeskLogin = createServerFn({ method: "POST" })
  .validator((input: { email: string; password: string }) => input)
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a desk email.");
    if (data.password.length < 8) throw new Error("Use a password of at least 8 characters.");
    const { getSql } = await import("@/lib/db");
    const { hashPassword } = await import("@/lib/passwords.server");
    const sql = await getSql();
    const desk = await readDesk(sql);
    if (desk.passwordHash) throw new Error("The desk login already exists.");
    await saveSetting(sql, "desk_email", email);
    await saveSetting(sql, "desk_password_hash", await hashPassword(data.password));
    await startDeskSession(sql, "");
    return { ok: true };
  });

export const saveDeskLogin = createServerFn({ method: "POST" })
  .validator((input: { email: string; currentPassword: string; newPassword: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const email = data.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a desk email.");
    if (data.newPassword && data.newPassword.length < 8) throw new Error("Use a password of at least 8 characters.");
    const { getSql } = await import("@/lib/db");
    const { hashPassword, verifyPassword } = await import("@/lib/passwords.server");
    const sql = await getSql();
    const desk = await readDesk(sql);
    if (!desk.passwordHash || !(await verifyPassword(data.currentPassword, desk.passwordHash))) {
      throw new Error("The current password is not recognized.");
    }
    await saveSetting(sql, "desk_email", email);
    if (data.newPassword) await saveSetting(sql, "desk_password_hash", await hashPassword(data.newPassword));
    return { ok: true };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  const { getCookie, setCookie } = await import("@tanstack/react-start/server");
  const sql = await getSql();
  const token = getCookie(COOKIE);
  if (token) {
    await ensureDeskSessions(sql);
    const hash = tokenHash(token);
    await sql`delete from desk_sessions where token_hash = ${hash}`;
    const desk = await readDesk(sql);
    if (desk.session && sameToken(hash, desk.session)) await sql`delete from site_settings where key = 'desk_session'`;
  }
  setCookie(COOKIE, "", cookieOptions(0));
  return { ok: true };
});

export const submitApplication = createServerFn({ method: "POST" })
  .validator((input: FormState) => input)
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const { hashPassword } = await import("@/lib/passwords.server");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    const email = data.email.trim().toLowerCase();
    const inviteToken = data.inviteToken?.trim() || "";
    let invited: { months: number; promoCode: string; kind: string; exclusiveApy: string; process: "assisted" | "portal"; advisorName: string; advisorMailbox: string; promoTerms: number[] } | null = null;
    let leadContact: { email: string; name: string } | null = null;
    if (inviteToken) {
      const { readLeadInvite } = await import("@/lib/lead-invites.server");
      const invite = await readLeadInvite(sql, inviteToken);
      if (invite.status !== "open" && invite.status !== "used") throw new Error("This application link has expired.");
      if (invite.status === "open") {
        invited = { months: invite.months, promoCode: invite.promoCode, kind: invite.kind, exclusiveApy: invite.exclusiveApy || "", process: invite.process, advisorName: invite.advisorName, advisorMailbox: invite.advisorMailbox, promoTerms: invite.promoTerms || [] };
        leadContact = { email: invite.email.trim().toLowerCase(), name: invite.name.trim() };
      }
    }
    const leads = await sql<{ process: string; advisor_id: string }>`
      select case when process = 'portal' then 'portal' else 'assisted' end as process,
             coalesce(advisor_id, '') as advisor_id
      from crm_leads
      where ${email} = any (
        select btrim(item) from unnest(string_to_array(lower(replace(email, ';', ',')), ',')) as item
      )
      order by received_at desc
      limit 1
    `;
    const lead = leads[0];
    const assisted = lead ? lead.process !== "portal" : invited?.process === "assisted";
    let advisorMailbox = (invited?.advisorMailbox || "").trim();
    let advisorName = invited?.advisorName || "";
    if (assisted && !advisorMailbox && lead?.advisor_id) {
      const advisors = await sql<{ name: string; mailbox: string }>`select name, coalesce(mailbox, '') as mailbox from advisors where id = ${lead.advisor_id}`;
      advisorMailbox = (advisors[0]?.mailbox || "").trim();
      advisorName = advisors[0]?.name || advisorName;
    }
    if (assisted && !advisorMailbox) throw new Error("This application has no advisor mailbox. Ask your advisor for a new link.");
    if (!assisted) {
      if (!data.password || data.password.length < 8) throw new Error("A password is required.");
      if (data.password !== data.confirmPassword) throw new Error("Passwords do not match.");
    }
    const payload = { ...stripSecrets(data), currency: "USD" as const, process: assisted ? ("assisted" as const) : ("portal" as const) };
    const { inviteToken: _inviteToken, ...stored } = payload;
    void _inviteToken;
    if (invited) {
      stored.promoCode = invited.promoCode;
      if (invited.months > 0) stored.preferredTerm = String(invited.months);
      if (invited.kind === "exclusive") stored.exclusiveApy = invited.exclusiveApy;
    }
    const months = Number(stored.preferredTerm);
    const offer = await loadPromo(sql);
    if (invited?.kind === "promo" && invited.months <= 0 && !promoMonths(offer).includes(months)) throw new Error("Choose a promotional term.");
    if (invited?.kind === "promo" && invited.promoTerms.length && !invited.promoTerms.includes(months)) throw new Error("Choose one of the promotional terms from your email.");
    if (invited?.kind === "exclusive" && (!invited.months || !invited.exclusiveApy)) throw new Error("This exclusive application is missing its term or rate.");
    if (invited?.kind === "cdars") {
      if (!CDARS_TERMS.includes(months as 1 | 3 | 6 | 12)) throw new Error("Choose a 1-, 3-, 6-, or 12-month CDARS term.");
      const rates = await readCdarsRates(sql);
      const chosen = rates.find((rate) => rate.months === months && rate.apy);
      if (!chosen) throw new Error("That CDARS term is not available.");
      stored.cdarsApy = chosen.apy;
    }
    const amountError = invited?.kind === "cdars" ? cdarsAmountError(stored.preferredAmount || "") : dollarInputError(stored.preferredAmount || "", invited?.kind === "exclusive" ? false : promoMonths(offer).includes(months));
    if (amountError) throw new Error(amountError);
    const name = [stored.firstName, stored.middleName, stored.surname].filter(Boolean).join(" ");
    if (leadContact?.email && leadContact.name) Object.assign(stored, { leadEmail: leadContact.email, leadName: leadContact.name });
    const passwordHash = assisted ? null : await hashPassword(data.password);
    const prior = await sql<{ id: string }>`
      select id from applications where lower(email) = ${email} and status = 'pending' order by submitted_at desc limit 1
    `;
    const id = prior[0]?.id || crypto.randomUUID();
    if (prior[0]) {
      await sql`
        update applications
        set applicant_name = ${name}, account_type = ${stored.accountType}, currency = ${stored.currency},
            payload = ${JSON.stringify(stored)}::jsonb, password_hash = ${passwordHash}, submitted_at = now()
        where id = ${id}
      `;
    } else {
      await sql`
        insert into applications (id, applicant_name, email, account_type, currency, payload, password_hash)
        values (${id}, ${name}, ${email}, ${stored.accountType}, ${stored.currency}, ${JSON.stringify(stored)}::jsonb, ${passwordHash})
      `;
    }
    if (inviteToken) await sql`update lead_invites set used_at = now() where token = ${inviteToken} and used_at is null`;
    const { ensureMailColumn } = await import("@/lib/mail.server");
    await ensureMailColumn(sql);
    const alreadySent = await sql<{ id: string }>`
      select id from notifications
      where related_id = ${id} and step = 'application_submitted' and audience = 'client' and delivery = 'sent'
      limit 1
    `;
    if (alreadySent[0]) return { id };
    const deskDetail = applicationDeskDetail(stored);
    const deskFiles = applicationFiles(stored);
    if (assisted) {
      const { sendTelegramNotice } = await import("@/lib/mail.server");
      await sendTelegramNotice(
        sql,
        `New application from ${name}`,
        `${name} (${email}) submitted an application.\nAdvisor assisted. No portal sign-in.${advisorName ? `\nAdvisor: ${advisorName}` : ""}`,
        deskDetail,
        deskFiles,
      ).catch(() => undefined);
      await sendAdvisorClientLetter(sql, {
        to: email,
        name,
        mailbox: advisorMailbox,
        advisorName,
        subject: "We received your application",
        message: `We received your ${stored.accountType} application.\n\nThank you for completing and submitting your application. It has been received and is now under review.\n\nWe will examine the information you provided and confirm that your application is in order. Please wait for our approval email, which will follow once the review is complete. No further action is required from you until that email arrives.`,
        step: "application_submitted",
        relatedId: id,
      });
    } else {
      await sendStep(sql, {
        step: "application_submitted",
        clientEmail: email,
        clientName: name,
        detail: [`${payload.accountType} account`, `Sign-in email ${email}`].join("\n"),
        adminDetail: deskDetail,
        attachments: deskFiles,
        relatedId: id,
      });
    }
    return { id };
  });

export const submitWealthApplication = createServerFn({ method: "POST" })
  .validator((input: {
    invite?: string;
    offer?: string;
    title?: string;
    firstName?: string;
    surname?: string;
    dob?: string;
    citizenship?: string;
    taxId?: string;
    jointTitle?: string;
    jointFirstName?: string;
    jointSurname?: string;
    jointDob?: string;
    jointCitizenship?: string;
    jointTaxId?: string;
    email?: string;
    phone?: string;
    street?: string;
    city?: string;
    region?: string;
    postal?: string;
    country?: string;
    employment?: string;
    occupation?: string;
    income?: string;
    netWorth?: string;
    funds?: string;
    objective?: string;
    deposit?: string;
    idType?: string;
    idNumber?: string;
    idFileName?: string;
    idFile?: string;
    addressFileName?: string;
    addressFile?: string;
    accuracy?: boolean;
    identity?: boolean;
    beneficial?: boolean;
    privacy?: boolean;
    pep?: boolean;
  }) => input)
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const { EMPTY_FORM } = await import("@/lib/application-data");
    const { readLeadInvite } = await import("@/lib/lead-invites.server");
    const sql = await getSql();
    const invite = await readLeadInvite(sql, (data.invite || "").trim());
    if (invite.status !== "open" || invite.kind !== "wealth") throw new Error("This application link has expired.");
    const email = invite.email.trim().toLowerCase();
    const clean = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const firstName = clean(data.firstName, 80);
    const surname = clean(data.surname, 80);
    if (firstName.length < 1 || surname.length < 1) throw new Error("Enter your first and last name.");
    if (!data.dob || !/^\d{4}-\d{2}-\d{2}$/.test(data.dob)) throw new Error("Enter your date of birth.");
    if (clean(data.taxId, 40).length < 4) throw new Error("Enter your Social Security Number or tax ID.");
    if (clean(data.phone, 40).replace(/\D/g, "").length < 7) throw new Error("Enter a mobile number.");
    if (!clean(data.street, 120) || !clean(data.city, 80) || !clean(data.region, 80) || !clean(data.postal, 20)) throw new Error("Enter your residential address.");
    if (!data.employment || !data.income || !data.netWorth || !data.funds || !data.objective) throw new Error("Complete the financial profile.");
    if (!data.idType || clean(data.idNumber, 40).length < 3) throw new Error("Enter the identity document details.");
    if (!data.idFile?.startsWith("data:") || !data.addressFile?.startsWith("data:")) throw new Error("Upload your identification and proof of address.");
    if (!data.accuracy || !data.identity || !data.beneficial || !data.privacy) throw new Error("Confirm the required declarations.");
    const joint = Boolean(clean(data.jointFirstName, 80) || clean(data.jointSurname, 80));
    if (joint && (clean(data.jointFirstName, 80).length < 1 || clean(data.jointSurname, 80).length < 1 || !data.jointDob || clean(data.jointTaxId, 40).length < 4)) {
      throw new Error("Complete the joint accountholder details.");
    }
    const [dobYear, dobMonth, dobDay] = data.dob.split("-");
    const offers = await readBrokeredOffers(sql);
    const offer = offers.find((item) => item.id === clean(data.offer, 40)) || null;
    const months = offer?.term.match(/\d+/)?.[0] || "";
    const selectedOffer = offer ? `${offer.bank} · ${offer.term} · ${offer.apy} APY` : "";
    const jointName = joint ? [clean(data.jointTitle, 20), clean(data.jointFirstName, 80), clean(data.jointSurname, 80)].filter(Boolean).join(" ") : "";
    const stored = {
      ...EMPTY_FORM,
      accountType: joint ? "Joint" : "Individual",
      firstName,
      surname,
      email,
      phone: clean(data.phone, 40),
      phoneCountry: "",
      dobYear,
      dobMonth,
      dobDay,
      nationality: clean(data.citizenship, 80),
      residence: clean(data.country, 80),
      occupation: [clean(data.employment, 40), clean(data.occupation, 80)].filter(Boolean).join(" · "),
      street: clean(data.street, 120),
      city: clean(data.city, 80),
      region: clean(data.region, 80),
      postal: clean(data.postal, 20),
      country: clean(data.country, 80),
      taxResidence: clean(data.citizenship, 80),
      taxId: clean(data.taxId, 40),
      sourceOfWealth: clean(data.income, 80),
      sourceOfFunds: clean(data.funds, 80),
      investmentPurpose: clean(data.objective, 80),
      netWorth: clean(data.netWorth, 80),
      preferredAmount: clean(data.deposit, 40),
      preferredTerm: months,
      idType: clean(data.idType, 80),
      idFileName: clean(data.idFileName, 180),
      idFile: data.idFile,
      addressDocType: "Proof of address",
      addressFileName: clean(data.addressFileName, 180),
      addressFile: data.addressFile,
      d1: true,
      d2: Boolean(data.beneficial),
      d3: Boolean(data.identity),
      d4: Boolean(data.privacy),
      title: clean(data.title, 20),
      idNumber: clean(data.idNumber, 40),
      jointName,
      incomeRange: clean(data.income, 80),
      pep: data.pep ? "Yes" : "No",
      selectedOffer,
      leadEmail: invite.email.trim().toLowerCase(),
      leadName: invite.name.trim(),
    };
    const { password: _password, confirmPassword: _confirm, inviteToken: _token, ...payload } = stored;
    void _password;
    void _confirm;
    void _token;
    const id = crypto.randomUUID();
    const name = [firstName, surname].filter(Boolean).join(" ");
    await sql`
      insert into applications (id, applicant_name, email, account_type, currency, payload, password_hash)
      values (${id}, ${name}, ${email}, ${payload.accountType}, 'USD', ${JSON.stringify(payload)}::jsonb, ${null})
    `;
    await sql`update lead_invites set used_at = now() where token = ${invite.token} and used_at is null`;
    const deskDetail = applicationDeskDetail(payload);
    const deskFiles = applicationFiles(payload);
    const { sendTelegramNotice } = await import("@/lib/mail.server");
    await sendTelegramNotice(
      sql,
      `New application from ${name}`,
      `${name} (${email}) submitted a wealth application.${selectedOffer ? `\n${selectedOffer}` : ""}${invite.advisorName ? `\nAdvisor: ${invite.advisorName}` : ""}`,
      deskDetail,
      deskFiles,
    ).catch(() => undefined);
    await sendAdvisorClientLetter(sql, {
      to: email,
      name,
      mailbox: invite.advisorMailbox,
      advisorName: invite.advisorName,
      subject: "We received your application",
      message: `We received your application.\n\nWe will review it and contact you about the next step.`,
      step: "application_submitted",
      relatedId: id,
    });
    return { id };
  });

export const getLeadInvite = createServerFn({ method: "GET" })
  .validator((input: { token: string }) => ({ token: (input.token || "").trim().slice(0, 80) }))
  .handler(async ({ data }) => {
    if (!data.token) return { status: "missing" as const };
    const { getSql } = await import("@/lib/db");
    const { readLeadInvite } = await import("@/lib/lead-invites.server");
    return readLeadInvite(await getSql(), data.token);
  });

export const requestLeadInvite = createServerFn({ method: "POST" })
  .validator((input: { token: string }) => {
    const token = (input.token || "").trim().slice(0, 80);
    if (!token) throw new Error("This link is not recognized.");
    return { token };
  })
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const { requestNewLeadInvite } = await import("@/lib/lead-invites.server");
    return requestNewLeadInvite(await getSql(), data.token);
  });

export const listApplications = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const { ensureDemoApplications } = await import("@/lib/seed-applications.server");
  const sql = await getSql();
  await ensureDemoApplications(sql);
  const rows = await sql<{
    id: string;
    status: ApplicationRow["status"];
    submitted_at: string;
    applicant_name: string;
    email: string;
    account_type: string;
    currency: string;
    payload: ApplicationPayload | string;
  }>`
    select id, status, submitted_at, applicant_name, email, account_type, currency, payload
    from (
      select distinct on (lower(email))
             id, status, to_char(submitted_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI') as submitted_at,
             applicant_name, email, account_type, currency, payload, submitted_at as submitted_sort
      from applications
      order by lower(email), submitted_at desc
    ) latest
    order by submitted_sort desc
  `;
  return rows.map((row) => ({
    id: row.id,
    status: row.status,
    submittedAt: row.submitted_at,
    applicantName: row.applicant_name,
    email: row.email,
    accountType: row.account_type,
    currency: row.currency,
    payload: typeof row.payload === "string" ? (JSON.parse(row.payload) as ApplicationPayload) : row.payload,
  }));
});

export const setApplicationStatus = createServerFn({ method: "POST" })
  .validator((input: { id: string; status: ApplicationRow["status"]; silent?: boolean }) => {
    if (!["pending", "approved", "hold"].includes(input.status)) throw new Error("Unknown status.");
    return { id: (input.id || "").trim(), status: input.status, silent: Boolean(input.silent) };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ email: string; applicant_name: string; account_type: string; password_hash: string | null; status: string }>`
      select email, applicant_name, account_type, password_hash, status from applications where id = ${data.id}
    `;
    if (!rows[0]) throw new Error("Application not found.");
    const assisted = !rows[0].password_hash;
    if (rows[0].status === data.status && !data.silent) {
      return { ok: true as const, loginEmail: data.status === "approved" && !assisted ? String(rows[0].email).trim().toLowerCase() : null, assisted };
    }
    if (assisted) {
      await sql`update applications set status = ${data.status} where id = ${data.id}`;
      if (data.status !== "approved") await sql`delete from investor_users where application_id = ${data.id}`;
      return { ok: true as const, loginEmail: null, assisted: true as const };
    }
    await sql`update applications set status = ${data.status} where id = ${data.id}`;
    const email = String(rows[0].email).trim().toLowerCase();
    if (data.status === "approved" && data.silent) {
      await sql`
        insert into investor_users (email, password_hash, application_id)
        values (${email}, ${rows[0].password_hash}, ${data.id})
        on conflict (email) do update
        set password_hash = excluded.password_hash, application_id = excluded.application_id
      `;
      return { ok: true as const, loginEmail: email, assisted: false as const };
    }
    if (data.status !== "approved") {
      if (!data.silent) {
        const step: MailStep = data.status === "hold" ? "application_hold" : "application_pending";
        await sendStep(sql, {
          step,
          clientEmail: email,
          clientName: rows[0].applicant_name,
          detail: [`${rows[0].account_type} account`, `Sign-in email ${email}`].join("\n"),
          relatedId: data.id,
        });
      }
      await sql`delete from investor_users where application_id = ${data.id}`;
      return { ok: true as const, loginEmail: null, assisted: false as const };
    }
    const step: MailStep = "application_approved";
    await sendStep(sql, {
      step,
      clientEmail: email,
      clientName: rows[0].applicant_name,
      detail: [`${rows[0].account_type} account`, `Sign-in email ${email}`].join("\n"),
      relatedId: data.id,
    });
    await sql`
      insert into investor_users (email, password_hash, application_id)
      values (${email}, ${rows[0].password_hash}, ${data.id})
      on conflict (email) do update
      set password_hash = excluded.password_hash, application_id = excluded.application_id
    `;
    return { ok: true as const, loginEmail: email };
  });

export const sendApplicationApproved = createServerFn({ method: "POST" })
  .validator((input: { id: string; mode?: string; advisorId?: string; subject?: string; lead?: string; next?: string; amount?: string; apy?: string; months?: number }) => {
    const mode = input.mode === "advisor" ? "advisor" as const : "transactional" as const;
    const subject = (input.subject || "").trim().slice(0, 200);
    const lead = (input.lead || "").trim().slice(0, 4000);
    const next = (input.next || "").trim().slice(0, 2000);
    if (mode === "transactional" && (!subject || !lead)) throw new Error("Add a subject and a message.");
    const advisorId = (input.advisorId || "").trim();
    if (mode === "advisor" && !advisorId) throw new Error("Choose an advisor.");
    const amount = (input.amount || "").trim();
    const apy = (input.apy || "").trim().replace(/\s*APY/i, "");
    const months = Math.round(Number(input.months));
    if (mode === "advisor") {
      const cleaned = amount.replace(/[$\s]/g, "");
      const grouped = cleaned.includes(",") ? /^\d{1,3}(,\d{3})+(\.\d{1,2})?$/ : /^\d+(\.\d{1,2})?$/;
      const dollars = grouped.test(cleaned) ? Number(cleaned.replace(/,/g, "")) : NaN;
      if (!Number.isFinite(dollars) || dollars <= 0) throw new Error("Enter the account amount, such as 250,000.");
      if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error("Enter the rate, such as 5.525%.");
      if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error("Enter a term between 1 and 120 months.");
    }
    return { id: (input.id || "").trim(), mode, advisorId, subject, lead, next, amount, apy: apy.endsWith("%") || !apy ? apy : `${apy}%`, months };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ email: string; applicant_name: string; account_type: string; password_hash: string | null; status: string }>`
      select email, applicant_name, account_type, password_hash, status from applications where id = ${data.id}
    `;
    if (!rows[0]) throw new Error("Application not found.");
    const assisted = !rows[0].password_hash;
    if (assisted && data.mode !== "advisor") throw new Error("This client has no portal password. Send the letter from the advisor.");
    const email = String(rows[0].email).trim().toLowerCase();
    const detail = [`${rows[0].account_type} account`, `Sign-in email ${email}`].join("\n");
    const copy = { subject: data.subject, lead: data.lead, next: data.next };
    let advisor: { name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string } | undefined;
    if (data.mode === "advisor") {
      const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`
        select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone
        from advisors where id = ${data.advisorId}
      `;
      advisor = advisors[0];
      if (!advisor?.mailbox.trim()) throw new Error("This advisor has no verified mailbox.");
    }
    if (rows[0].status !== "approved") {
      await sql`update applications set status = 'approved' where id = ${data.id}`;
      if (!assisted) {
        await sql`
          insert into investor_users (email, password_hash, application_id)
          values (${email}, ${rows[0].password_hash}, ${data.id})
          on conflict (email) do update
          set password_hash = excluded.password_hash, application_id = excluded.application_id
        `;
      }
    }
    if (data.mode === "transactional") {
      const delivery = await sendStep(sql, {
        step: "application_approved",
        clientEmail: email,
        clientName: rows[0].applicant_name,
        detail,
        relatedId: data.id,
        subject: data.subject,
        copy,
      });
      if (delivery.delivery !== "sent") throw new Error(delivery.error || "The approval email was not sent.");
      return { ok: true as const, loginEmail: email, mode: data.mode, portal: true as const };
    }
    if (!advisor) throw new Error("Choose an advisor.");
    const { accountReadyLetter, applyEmailStyle } = await import("@/lib/email-templates");
    const { readEmailStyles, sendFromMailbox, sendTelegramNotice, ensureMailColumn } = await import("@/lib/mail.server");
    const { DEFAULT_COMPANY_NAME } = await import("@/lib/company");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('company_name', 'company_phone', 'email_logo', 'public_domain')`;
    const company = settings.find((row) => row.key === "company_name")?.value?.trim() || DEFAULT_COMPANY_NAME;
    const companyPhone = settings.find((row) => row.key === "company_phone")?.value?.trim() || "";
    const logo = settings.find((row) => row.key === "email_logo")?.value || null;
    const origin = (settings.find((row) => row.key === "public_domain")?.value || "").trim();
    const letter = accountReadyLetter({
      leadName: rows[0].applicant_name,
      company,
      amount: data.amount,
      apy: data.apy,
      months: data.months,
      advisor: { name: advisor.name, phone: advisor.phone, email: advisor.email, mailbox: advisor.mailbox, role: advisor.role, personalPhone: advisor.personal_phone },
      logo,
      portalUrl: origin,
      companyPhone,
    });
    const styles = await readEmailStyles(sql);
    const html = applyEmailStyle(letter.html, styles.advisor, styles.colors);
    const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox;
    const sent = await sendFromMailbox(sql, {
      to: email,
      subject: letter.subject,
      text: letter.text,
      html,
      fromAddress: advisor.mailbox,
      replyTo,
      replyName: advisor.name,
    });
    if (sent.delivery !== "sent") throw new Error(sent.error || "The advisor letter was not sent.");
    await ensureMailColumn(sql);
    await sql`
      insert into notifications (id, audience, recipient, step, subject, body, html, related_id, delivery, resend_id, mail_status, mail_provider, advisor_id)
      values (${crypto.randomUUID()}, 'client', ${email}, 'application_approved', ${letter.subject}, ${letter.text}, ${html}, ${data.id}, 'sent', ${sent.messageId}, 'sent', ${sent.provider}, ${data.advisorId})
    `;
    await sendTelegramNotice(sql, `Application approved for ${rows[0].applicant_name}`, `${rows[0].applicant_name} (${email}) was approved. ${advisor.name} sent the letter.${assisted ? " No portal sign-in was created." : ""}`).catch(() => undefined);
    return { ok: true as const, loginEmail: email, mode: data.mode, portal: !assisted as boolean };
  });

function leadPhoneKey(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : "";
}

function leadEmails(value: string): { ok: true; list: string[] } | { ok: false; error: string } {
  const parts = String(value || "").split(/[,;]+/).map((item) => item.trim().toLowerCase()).filter(Boolean);
  if (parts.length > 5) return { ok: false, error: "Use no more than 5 email addresses." };
  const seen = new Set<string>();
  const list: string[] = [];
  for (const email of parts) {
    if (seen.has(email)) continue;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) return { ok: false, error: "Enter each email, separated by a comma." };
    seen.add(email);
    list.push(email);
  }
  return { ok: true, list };
}

function leadAddress(value: string) {
  const parsed = leadEmails(value);
  return parsed.ok && parsed.list.length ? parsed.list.join(", ") : "";
}

function requireLeadEmails(value: string) {
  const parsed = leadEmails(value);
  if (!parsed.ok || !parsed.list.length) throw new Error(parsed.ok ? "Enter the lead's email." : parsed.error);
  return parsed.list.join(", ");
}

async function crmLeadByEmail(sql: Sql, email: string) {
  const address = leadAddress(email);
  if (!address) return null;
  const primary = address.split(", ")[0];
  await ensureCrmLeads(sql);
  const leads = await sql<{ name: string; email: string }>`
    select name, email from crm_leads
    where name <> '' and email <> ''
      and (
        lower(email) = ${address}
        or ${primary} = any(regexp_split_to_array(lower(email), '\\s*[,;]\\s*'))
      )
    order by received_at desc
    limit 1
  `;
  const lead = leads[0];
  const found = leadAddress(lead?.email || "");
  const name = lead?.name?.trim() || "";
  return found && name ? { name, email: found } : null;
}

async function leadRecipientList(sql: Sql, email: string) {
  const direct = leadAddress(email);
  const primary = (direct || email).split(",")[0]?.trim().toLowerCase() || "";
  if (!primary) return email.trim();
  await ensureCrmLeads(sql);
  const leads = await sql<{ email: string }>`
    select email from crm_leads
    where email <> ''
      and ${primary} = any(regexp_split_to_array(lower(email), '\\s*[,;]\\s*'))
    order by received_at desc
    limit 1
  `;
  return leadAddress(leads[0]?.email || "") || direct || primary;
}

async function resolveApplicationLead(sql: Sql, id: string) {
  const rows = await sql<{ email: string; payload: ApplicationPayload | string; submitted_at: string | Date }>`
    select email, payload, submitted_at from applications where id = ${id}
  `;
  const row = rows[0];
  if (!row) throw new Error("Application not found.");
  const payload = (typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload) as ApplicationPayload & { leadEmail?: string; leadName?: string };
  const saved = await crmLeadByEmail(sql, payload.leadEmail || "");
  if (saved) return saved;
  const sameAddress = await crmLeadByEmail(sql, row.email || "");
  if (sameAddress) return sameAddress;
  const phone = leadPhoneKey(payload.phone || "");
  if (phone) {
    const leads = await sql<{ name: string; email: string }>`
      select name, email from crm_leads
      where name <> '' and email <> '' and right(regexp_replace(phone, '\\D', '', 'g'), 10) = ${phone}
      order by received_at desc
      limit 1
    `;
    const found = leadAddress(leads[0]?.email || "");
    const name = leads[0]?.name?.trim() || "";
    if (found && name) return { name, email: found };
  }
  const submitted = new Date(row.submitted_at);
  if (!Number.isNaN(submitted.getTime())) {
    const start = new Date(submitted.getTime() - 20000).toISOString();
    const end = new Date(submitted.getTime() + 20000).toISOString();
    try {
      const invites = await sql<{ email: string; name: string }>`
        select email, name from lead_invites
        where used_at is not null and used_at >= ${start} and used_at <= ${end}
      `;
      if (invites.length === 1) {
        const fromLead = await crmLeadByEmail(sql, invites[0].email || "");
        if (fromLead) return fromLead;
        const email = leadAddress(invites[0].email || "");
        const name = invites[0].name?.trim() || "";
        if (email && name) return { name, email };
      }
    } catch {
      // Older databases may not have lead invites yet.
    }
  }
  const savedEmail = leadAddress(payload.leadEmail || "");
  const savedName = payload.leadName?.trim() || "";
  if (savedEmail && savedName) return { name: savedName, email: savedEmail };
  throw new Error("No lead with a name and email matches this application.");
}

export const applicationLeadContact = createServerFn({ method: "GET" })
  .validator((input: { id?: string }) => {
    const id = (input?.id || "").trim();
    if (!id) throw new Error("Application not found.");
    return { id };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    return resolveApplicationLead(sql, data.id);
  });

export const requestApplicationDocuments = createServerFn({ method: "POST" })
  .validator((input: { id: string; advisorId: string; subject: string; message: string }) => {
    const id = (input.id || "").trim();
    const advisorId = (input.advisorId || "").trim();
    const subject = (input.subject || "").trim().slice(0, 200);
    const message = (input.message || "").trim().slice(0, 4000);
    if (!id) throw new Error("Application not found.");
    if (!advisorId) throw new Error("Choose an advisor.");
    if (!subject || !message) throw new Error("Add a subject and a message.");
    return { id, advisorId, subject, message };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ status: string }>`
      select status from applications where id = ${data.id}
    `;
    const row = rows[0];
    if (!row) throw new Error("Application not found.");
    if (row.status === "approved") throw new Error("This application is already approved.");
    const lead = await resolveApplicationLead(sql, data.id);
    await sendAdvisorClientLetter(sql, {
      to: lead.email,
      name: lead.name,
      subject: data.subject,
      message: data.message,
      step: "documents_requested",
      relatedId: data.id,
      advisorId: data.advisorId,
    });
    const { sendTelegramNotice } = await import("@/lib/mail.server");
    await sendTelegramNotice(sql, `Documents requested from ${lead.name}`, `${lead.name} (${lead.email}) was asked to send identification and proof of address before approval.\n\n${data.message}`).catch(() => undefined);
    return { ok: true as const, email: lead.email, name: lead.name };
  });

export const confirmApplicationDocuments = createServerFn({ method: "POST" })
  .validator((input: { id: string; advisorId: string; subject: string; message: string }) => {
    const id = (input.id || "").trim();
    const advisorId = (input.advisorId || "").trim();
    const subject = (input.subject || "").trim().slice(0, 200);
    const message = (input.message || "").trim().slice(0, 4000);
    if (!id) throw new Error("Application not found.");
    if (!advisorId) throw new Error("Choose an advisor.");
    if (!subject || !message) throw new Error("Add a subject and a message.");
    return { id, advisorId, subject, message };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ status: string }>`
      select status from applications where id = ${data.id}
    `;
    if (!rows[0]) throw new Error("Application not found.");
    if (rows[0].status === "approved") throw new Error("This application is already approved.");
    const lead = await resolveApplicationLead(sql, data.id);
    await sendAdvisorClientLetter(sql, {
      to: lead.email,
      name: lead.name,
      subject: data.subject,
      message: data.message,
      step: "documents_received",
      relatedId: data.id,
      advisorId: data.advisorId,
    });
    const { sendTelegramNotice } = await import("@/lib/mail.server");
    await sendTelegramNotice(sql, `Documents received from ${lead.name}`, `${lead.name} (${lead.email}) was sent confirmation that the identification documents were received. The application was not approved.`).catch(() => undefined);
    return { ok: true as const, email: lead.email, name: lead.name };
  });

export const correctApplicationName = createServerFn({ method: "POST" })
  .validator((input: { id: string; firstName?: string; middleName?: string; surname?: string }) => {
    const clean = (value: string | undefined, max: number) => (value || "").trim().replace(/\s+/g, " ").slice(0, max);
    const firstName = clean(input.firstName, 80);
    const middleName = clean(input.middleName, 80);
    const surname = clean(input.surname, 80);
    if (firstName.length < 1 || surname.length < 1) throw new Error("Enter the first and last name.");
    if (!input.id?.trim()) throw new Error("Application not found.");
    return { id: input.id.trim(), firstName, middleName, surname };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ email: string; applicant_name: string; payload: ApplicationPayload | string }>`
      select email, applicant_name, payload from applications where id = ${data.id}
    `;
    const row = rows[0];
    if (!row) throw new Error("Application not found.");
    const current = typeof row.payload === "string" ? (JSON.parse(row.payload) as ApplicationPayload) : row.payload;
    const name = [data.firstName, data.middleName, data.surname].filter(Boolean).join(" ");
    const payload = { ...current, firstName: data.firstName, middleName: data.middleName, surname: data.surname };
    const previous = (row.applicant_name || "").trim();
    const email = String(row.email || "").trim().toLowerCase();
    await sql`update applications set applicant_name = ${name}, payload = ${JSON.stringify(payload)}::jsonb where id = ${data.id}`;
    if (email && previous && previous !== name) {
      await sql`update fundings set signer_name = ${name} where lower(email) = ${email} and signer_name = ${previous}`;
      await ensureCrmLeads(sql);
      await sql`update crm_leads set name = ${name} where lower(email) = ${email} and name = ${previous}`;
    }
    return { ok: true as const, name };
  });

export const correctApplicationAddress = createServerFn({ method: "POST" })
  .validator((input: { id: string; street?: string; apt?: string; city?: string; region?: string; postal?: string; country?: string }) => {
    const clean = (value: string | undefined, max: number) => (value || "").trim().replace(/\s+/g, " ").slice(0, max);
    const street = clean(input.street, 120);
    const apt = clean(input.apt, 40);
    const city = clean(input.city, 80);
    const region = clean(input.region, 80);
    const postal = clean(input.postal, 20);
    const country = clean(input.country, 80);
    if (!street || !city) throw new Error("Enter the street and city.");
    if (!input.id?.trim()) throw new Error("Application not found.");
    return { id: input.id.trim(), street, apt, city, region, postal, country };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ email: string; payload: ApplicationPayload | string }>`
      select email, payload from applications where id = ${data.id}
    `;
    const row = rows[0];
    if (!row) throw new Error("Application not found.");
    const email = String(row.email || "").trim().toLowerCase();
    const matches = email
      ? await sql<{ id: string; payload: ApplicationPayload | string }>`
          select id, payload from applications where lower(email) = ${email}
        `
      : rows;
    const address = { street: data.street, apt: data.apt, city: data.city, region: data.region, postal: data.postal, country: data.country };
    for (const item of matches) {
      const current = typeof item.payload === "string" ? (JSON.parse(item.payload) as ApplicationPayload) : item.payload;
      await sql`update applications set payload = ${JSON.stringify({ ...current, ...address })}::jsonb where id = ${item.id}`;
    }
    return { ok: true as const, ...address };
  });

export const deleteApplication = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ email: string }>`select email from applications where id = ${data.id}`;
    if (!rows[0]) throw new Error("Application not found.");
    const email = String(rows[0].email).trim().toLowerCase();
    await sql`
      delete from notifications
      where lower(recipient) = ${email}
         or related_id = ${data.id}
         or related_id in (select id from fundings where lower(email) = ${email})
    `;
    await sql`delete from fundings where lower(email) = ${email}`;
    await sql`
      delete from investor_users
      where application_id = ${data.id}
         or (lower(email) = ${email} and not exists (
           select 1 from applications where lower(email) = ${email} and id <> ${data.id}
         ))
    `;
    await sql`delete from applications where id = ${data.id}`;
    return { ok: true as const };
  });

export const clearDatabase = createServerFn({ method: "POST" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  await ensureCrmLeads(sql);
  await sql`delete from notifications`;
  await sql`delete from fundings`;
  await sql`delete from investor_users`;
  await sql`delete from applications`;
  await sql`delete from crm_leads`;
  return { ok: true as const };
});

export const deleteFunding = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ id: string; status: string }>`select id, status from fundings where id = ${data.id}`;
    if (!rows[0]) throw new Error("Investment not found.");
    if (rows[0].status === "payment_approved") throw new Error("An active CD is removed only when the client is deleted.");
    await sql`delete from notifications where related_id = ${data.id}`;
    await sql`delete from fundings where id = ${data.id}`;
    return { ok: true as const };
  });

export const signInAsClient = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ email: string; status: string }>`
      select email, status from applications where id = ${data.id}
    `;
    if (!rows[0] || rows[0].status !== "approved") throw new Error("Only an approved client can be opened.");
    const email = String(rows[0].email).trim().toLowerCase();
    const { setCookie } = await import("@tanstack/react-start/server");
    setCookie("ah_investor", email, cookieOptions(60 * 60 * 12));
    return { ok: true as const };
  });

export const investorLogin = createServerFn({ method: "POST" })
  .validator((input: { email: string; password: string }) => input)
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const { verifyPassword } = await import("@/lib/passwords.server");
    const { ensureDemoApplications } = await import("@/lib/seed-applications.server");
    const sql = await getSql();
    await ensureDemoApplications(sql);
    const email = data.email.trim().toLowerCase();
    const rows = await sql<{ status: ApplicationRow["status"]; password_hash: string | null; applicant_name: string }>`
      select status, password_hash, applicant_name from applications
      where email = ${email}
      order by submitted_at desc
      limit 1
    `;
    const hash = rows[0]?.password_hash;
    if (!hash || !(await verifyPassword(data.password, hash))) {
      throw new Error("Those credentials are not recognized.");
    }
    const destination = rows[0].status === "approved" ? ("portal" as const) : ("application" as const);
    if (destination === "portal") {
      const { sendTelegramNotice } = await import("@/lib/mail.server");
      const name = rows[0].applicant_name?.trim() || email;
      await sendTelegramNotice(sql, `Portal sign-in · ${name}`, `${name} (${email}) signed in to the investor portal.`).catch((error) => {
        console.error("[portal] Sign-in notice failed:", error);
      });
    }
    const { setCookie } = await import("@tanstack/react-start/server");
    setCookie("ah_investor", email, cookieOptions(60 * 60 * 12));
    return { destination };
  });

export const DEFAULT_THEME = {
  colorAction: "#006fcf",
  colorActionText: "#ffffff",
  colorHeading: "#12315c",
  colorText: "#3d3d3d",
  colorLabel: "#262626",
  colorBorder: "#e0e0e0",
  colorBackground: "#fbfbfb",
};

function readHex(value: string, fallback: string) {
  const next = value.trim();
  return /^#[0-9a-fA-F]{6}$/.test(next) ? next.toLowerCase() : fallback;
}

function cleanHex(value: string | undefined, fallback: string) {
  const next = (value || "").trim();
  if (!next) return fallback;
  if (!/^#[0-9a-fA-F]{6}$/.test(next)) throw new Error("Use a color like #006fcf.");
  return next.toLowerCase();
}

export type SiteBrand = {
  logo: string | null;
  favicon: string | null;
  companyName: string;
  companyPhone: string;
  cloudflareCode: string;
  cover: string | null;
  socialBanner: string | null;
  emailLogo: string | null;
  footerLogo: string | null;
  pdfLogo: string | null;
  footerText: string;
  companyAddress: string;
  backupEmail: string;
  lastBackupAt: string;
  publicDomain: string;
  colorAction: string;
  colorActionText: string;
  colorHeading: string;
  colorText: string;
  colorLabel: string;
  colorBorder: string;
  colorBackground: string;
  pageBackground: string | null;
};

function assertPageBackground(value: string | null) {
  if (!value || value === "none") return value === "none" ? "none" : null;
  return assertShareImage(value);
}

function assertPdfLogo(value: string | null) {
  if (!value) return null;
  if (/^data:image\/svg\+xml/i.test(value) && value.length <= 500_000) return value;
  return assertShareImage(value);
}

function assertShareImage(value: string | null) {
  if (!value) return null;
  if (!/^data:image\/(png|jpeg);base64,/.test(value) || value.length > 1_400_000) {
    throw new Error("Use a JPEG or PNG under 1 MB.");
  }
  return value;
}

function assertImage(value: string | null) {
  if (!value) return null;
  if (!value.startsWith("data:image/") || value.length > 500_000) {
    throw new Error("Use an image under 400 KB.");
  }
  return value;
}

async function publishSocialCard(dataUrl: string | null) {
  const { access, copyFile, unlink, writeFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const dir = join(process.cwd(), "public");
  const jpg = join(dir, "og.jpg");
  const png = join(dir, "og.png");
  const backup = join(dir, "og-default.jpg");
  const exists = async (path: string) => access(path).then(() => true, () => false);
  if (!(await exists(backup)) && (await exists(jpg))) await copyFile(jpg, backup);
  if (!dataUrl) {
    await unlink(png).catch(() => undefined);
    if (await exists(backup)) await copyFile(backup, jpg);
    return;
  }
  const match = dataUrl.match(/^data:image\/(png|jpeg);base64,(.+)$/i);
  if (!match) return;
  const encoded = match[2];
  if (match[1].toLowerCase() === "png") {
    await writeFile(png, Buffer.from(encoded, "base64"));
    await unlink(jpg).catch(() => undefined);
  } else {
    await writeFile(jpg, Buffer.from(encoded, "base64"));
    await unlink(png).catch(() => undefined);
  }
}

export const getSiteTheme = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql<{ key: string; value: string }>`
    select key, value from site_settings where key in ('color_action', 'color_action_text', 'color_heading', 'color_text', 'color_label', 'color_border', 'color_background')
  `;
  const theme = { ...DEFAULT_THEME };
  for (const row of rows) {
    if (row.key === "color_action") theme.colorAction = readHex(row.value, DEFAULT_THEME.colorAction);
    if (row.key === "color_action_text") theme.colorActionText = readHex(row.value, DEFAULT_THEME.colorActionText);
    if (row.key === "color_heading") theme.colorHeading = readHex(row.value, DEFAULT_THEME.colorHeading);
    if (row.key === "color_text") theme.colorText = readHex(row.value, DEFAULT_THEME.colorText);
    if (row.key === "color_label") theme.colorLabel = readHex(row.value, DEFAULT_THEME.colorLabel);
    if (row.key === "color_border") theme.colorBorder = readHex(row.value, DEFAULT_THEME.colorBorder);
    if (row.key === "color_background") theme.colorBackground = readHex(row.value, DEFAULT_THEME.colorBackground);
  }
  return theme;
});

export const getSiteBrand = createServerFn({ method: "GET" }).handler(async (): Promise<SiteBrand> => {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql<{ key: string; value: string }>`
    select key, value from site_settings where key in ('logo', 'favicon', 'company_name', 'company_phone', 'company_address', 'cloudflare_code', 'cover', 'social_banner', 'email_logo', 'footer_logo', 'pdf_logo', 'footer_text', 'backup_email', 'backup_at', 'public_domain', 'color_action', 'color_action_text', 'color_heading', 'color_text', 'color_label', 'color_border', 'color_background', 'page_background')
  `;
  const brand: SiteBrand = {
    logo: null,
    favicon: null,
    companyName: DEFAULT_COMPANY_NAME,
    companyPhone: "",
    cloudflareCode: "",
    cover: null,
    socialBanner: null,
    emailLogo: null,
    footerLogo: null,
    pdfLogo: null,
    footerText: "",
    companyAddress: "",
    backupEmail: "",
    lastBackupAt: "",
    publicDomain: "",
    ...DEFAULT_THEME,
    pageBackground: null,
  };
  for (const row of rows) {
    if (row.key === "logo" || row.key === "favicon" || row.key === "cover") brand[row.key] = row.value;
    if (row.key === "social_banner") brand.socialBanner = row.value;
    if (row.key === "email_logo") brand.emailLogo = row.value;
    if (row.key === "footer_logo") brand.footerLogo = row.value;
    if (row.key === "pdf_logo" && (/^data:image\/(png|jpeg);base64,/i.test(row.value) || /^data:image\/svg\+xml/i.test(row.value))) brand.pdfLogo = row.value;
    if (row.key === "footer_text") brand.footerText = row.value;
    if (row.key === "company_address") brand.companyAddress = row.value;
    if (row.key === "backup_email") brand.backupEmail = row.value;
    if (row.key === "backup_at") brand.lastBackupAt = row.value;
    if (row.key === "company_name" && row.value.trim()) brand.companyName = row.value.trim();
    if (row.key === "company_phone") brand.companyPhone = row.value.trim();
    if (row.key === "cloudflare_code") brand.cloudflareCode = row.value;
    if (row.key === "public_domain") brand.publicDomain = row.value;
    if (row.key === "color_action") brand.colorAction = readHex(row.value, DEFAULT_THEME.colorAction);
    if (row.key === "color_action_text") brand.colorActionText = readHex(row.value, DEFAULT_THEME.colorActionText);
    if (row.key === "color_heading") brand.colorHeading = readHex(row.value, DEFAULT_THEME.colorHeading);
    if (row.key === "color_text") brand.colorText = readHex(row.value, DEFAULT_THEME.colorText);
    if (row.key === "color_label") brand.colorLabel = readHex(row.value, DEFAULT_THEME.colorLabel);
    if (row.key === "color_border") brand.colorBorder = readHex(row.value, DEFAULT_THEME.colorBorder);
    if (row.key === "color_background") brand.colorBackground = readHex(row.value, DEFAULT_THEME.colorBackground);
    if (row.key === "page_background") brand.pageBackground = row.value === "none" || row.value.startsWith("data:image/") ? row.value : null;
  }
  return brand;
});

export const setSiteBrand = createServerFn({ method: "POST" })
  .validator((input: SiteBrand) => ({
    logo: assertImage(input.logo),
    favicon: assertImage(input.favicon),
    companyName: cleanCompanyName(input.companyName || DEFAULT_COMPANY_NAME),
    companyPhone: (input.companyPhone || "").trim().slice(0, 40),
    cloudflareCode: input.cloudflareCode || "",
    cover: assertShareImage(input.cover),
    socialBanner: assertShareImage(input.socialBanner),
    emailLogo: assertImage(input.emailLogo),
    footerLogo: assertImage(input.footerLogo),
    pdfLogo: input.pdfLogo ? assertPdfLogo(input.pdfLogo) : null,
    footerText: (input.footerText || "").slice(0, 800),
    companyAddress: (input.companyAddress || "").trim().slice(0, 400),
    backupEmail: cleanBackupEmail(input.backupEmail || ""),
    lastBackupAt: input.lastBackupAt || "",
    publicDomain: cleanPublicDomain(input.publicDomain || ""),
    colorAction: cleanHex(input.colorAction, DEFAULT_THEME.colorAction),
    colorActionText: cleanHex(input.colorActionText, DEFAULT_THEME.colorActionText),
    colorHeading: cleanHex(input.colorHeading, DEFAULT_THEME.colorHeading),
    colorText: cleanHex(input.colorText, DEFAULT_THEME.colorText),
    colorLabel: cleanHex(input.colorLabel, DEFAULT_THEME.colorLabel),
    colorBorder: cleanHex(input.colorBorder, DEFAULT_THEME.colorBorder),
    colorBackground: cleanHex(input.colorBackground, DEFAULT_THEME.colorBackground),
    pageBackground: assertPageBackground(input.pageBackground),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    for (const key of ["logo", "favicon", "cover", "socialBanner", "emailLogo", "footerLogo", "pdfLogo"] as const) {
      const column = key === "socialBanner" ? "social_banner" : key === "emailLogo" ? "email_logo" : key === "footerLogo" ? "footer_logo" : key === "pdfLogo" ? "pdf_logo" : key;
      const value = data[key];
      if (!value) {
        await sql`delete from site_settings where key = ${column}`;
      } else {
        await sql`
          insert into site_settings (key, value) values (${column}, ${value})
          on conflict (key) do update set value = excluded.value
        `;
      }
    }
    await publishSocialCard(data.socialBanner || data.cover);
    await sql`
      insert into site_settings (key, value) values ('company_name', ${data.companyName})
      on conflict (key) do update set value = excluded.value
    `;
    if (!data.companyPhone) {
      await sql`delete from site_settings where key = 'company_phone'`;
    } else {
      await sql`
        insert into site_settings (key, value) values ('company_phone', ${data.companyPhone})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!data.companyAddress) {
      await sql`delete from site_settings where key = 'company_address'`;
    } else {
      await sql`
        insert into site_settings (key, value) values ('company_address', ${data.companyAddress})
        on conflict (key) do update set value = excluded.value
      `;
    }
    const cloudflare = cleanCloudflareCode(data.cloudflareCode);
    if (cloudflare === "") {
      await sql`delete from site_settings where key = 'cloudflare_code'`;
    } else if (cloudflare) {
      await sql`
        insert into site_settings (key, value) values ('cloudflare_code', ${cloudflare})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!data.footerText.trim()) {
      await sql`delete from site_settings where key = 'footer_text'`;
    } else {
      await sql`
        insert into site_settings (key, value) values ('footer_text', ${data.footerText.trim()})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!data.backupEmail) {
      await sql`delete from site_settings where key = 'backup_email'`;
    } else {
      await sql`
        insert into site_settings (key, value) values ('backup_email', ${data.backupEmail})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!data.publicDomain) {
      await sql`delete from site_settings where key = 'public_domain'`;
    } else {
      await sql`
        insert into site_settings (key, value) values ('public_domain', ${data.publicDomain})
        on conflict (key) do update set value = excluded.value
      `;
    }
    const colors = [
      ["color_action", data.colorAction],
      ["color_action_text", data.colorActionText],
      ["color_heading", data.colorHeading],
      ["color_text", data.colorText],
      ["color_label", data.colorLabel],
      ["color_border", data.colorBorder],
      ["color_background", data.colorBackground],
    ] as const;
    for (const [key, value] of colors) {
      await sql`
        insert into site_settings (key, value) values (${key}, ${value})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!data.pageBackground) {
      await sql`delete from site_settings where key = 'page_background'`;
    } else {
      await sql`
        insert into site_settings (key, value) values ('page_background', ${data.pageBackground})
        on conflict (key) do update set value = excluded.value
      `;
    }
    return data;
  });

export const runDatabaseBackup = createServerFn({ method: "POST" }).handler(async () => {
  await requireAdmin();
  const { runBackup } = await import("@/lib/backup.server");
  const result = await runBackup();
  if (!result.ok) throw new Error(result.error);
  return result;
});

export const restoreDatabaseBackup = createServerFn({ method: "POST" })
  .validator((input: { file: string }) => ({ file: input.file || "" }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { restoreBackup } = await import("@/lib/backup.server");
    const result = await restoreBackup(data.file);
    if (!result.ok) throw new Error(result.error);
    return result;
  });

export const getMailSetup = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const { mailSetupView } = await import("@/lib/mail.server");
  return mailSetupView(await getSql());
});

export const saveMailSetup = createServerFn({ method: "POST" })
  .validator((input: { apiKey: string; mailFrom: string; clearKey: boolean }) => ({
    apiKey: input.apiKey || "",
    mailFrom: input.mailFrom || "",
    clearKey: Boolean(input.clearKey),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { cleanResendKey } = await import("@/lib/mail.server");
    const apiKey = cleanResendKey(data.apiKey);
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    if (data.clearKey) {
      await sql`delete from site_settings where key = 'resend_api_key'`;
    } else if (apiKey) {
      await sql`
        insert into site_settings (key, value) values ('resend_api_key', ${apiKey})
        on conflict (key) do update set value = excluded.value
      `;
    }
    const { mailSetupView } = await import("@/lib/mail.server");
    return mailSetupView(sql);
  });

export const saveSmtpSetup = createServerFn({ method: "POST" })
  .validator((input: { apiKey: string; mailFrom: string; clearKey: boolean }) => ({
    apiKey: input.apiKey || "",
    mailFrom: input.mailFrom || "",
    clearKey: Boolean(input.clearKey),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { cleanMailFrom, cleanSmtpKey } = await import("@/lib/mail.server");
    const apiKey = cleanSmtpKey(data.apiKey);
    const mailFrom = cleanMailFrom(data.mailFrom);
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    if (data.clearKey) {
      await sql`delete from site_settings where key = 'smtp2go_api_key'`;
    } else if (apiKey) {
      await sql`
        insert into site_settings (key, value) values ('smtp2go_api_key', ${apiKey})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!data.clearKey) {
      if (!mailFrom) {
        await sql`delete from site_settings where key = 'mail_from'`;
      } else {
        await sql`
          insert into site_settings (key, value) values ('mail_from', ${mailFrom})
          on conflict (key) do update set value = excluded.value
        `;
      }
    }
    const { mailSetupView } = await import("@/lib/mail.server");
    return mailSetupView(sql);
  });

export const saveShortLinkSetup = createServerFn({ method: "POST" })
  .validator((input: { apiKey?: string; domain?: string; clearKey?: boolean }) => ({
    apiKey: input.apiKey || "",
    domain: input.domain || "",
    clearKey: Boolean(input.clearKey),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { cleanShortKey, cleanShortDomain } = await import("@/lib/mail.server");
    const apiKey = data.clearKey ? "" : cleanShortKey(data.apiKey);
    const domain = cleanShortDomain(data.domain);
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    if (data.clearKey) {
      await sql`delete from site_settings where key = 'shortio_api_key'`;
    } else if (apiKey) {
      await sql`
        insert into site_settings (key, value) values ('shortio_api_key', ${apiKey})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!domain) await sql`delete from site_settings where key = 'shortio_domain'`;
    else await sql`
      insert into site_settings (key, value) values ('shortio_domain', ${domain})
      on conflict (key) do update set value = excluded.value
    `;
    const { mailSetupView } = await import("@/lib/mail.server");
    return mailSetupView(sql);
  });

export const saveTelegramSetup = createServerFn({ method: "POST" })
  .validator((input: { token: string; chatId: string; clear: boolean }) => ({
    token: input.token || "",
    chatId: input.chatId || "",
    clear: Boolean(input.clear),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { cleanTelegramChat, cleanTelegramToken } = await import("@/lib/mail.server");
    const token = cleanTelegramToken(data.token);
    const chatId = cleanTelegramChat(data.chatId);
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    if (data.clear) {
      await sql`delete from site_settings where key = 'telegram_bot_token'`;
    } else if (token) {
      await sql`
        insert into site_settings (key, value) values ('telegram_bot_token', ${token})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!data.clear) {
      if (!chatId) await sql`delete from site_settings where key = 'telegram_chat_id'`;
      else {
        await sql`
          insert into site_settings (key, value) values ('telegram_chat_id', ${chatId})
          on conflict (key) do update set value = excluded.value
        `;
      }
    }
    const { mailSetupView } = await import("@/lib/mail.server");
    return mailSetupView(sql);
  });

export const getEmailStyles = createServerFn({ method: "GET" }).handler(async () => {
  await requireDesk();
  const { getSql } = await import("@/lib/db");
  const { readEmailStyles } = await import("@/lib/mail.server");
  return readEmailStyles(await getSql());
});

export const saveEmailStyles = createServerFn({ method: "POST" })
  .validator((input: { advisor?: string; transactional?: string; font?: string; buttonText?: string; headerText?: string; colors?: Partial<EmailColors>; trust?: unknown }) => ({
    advisor: normalizeEmailStyle(input.advisor),
    transactional: normalizeEmailStyle(input.transactional),
    font: normalizeEmailFont(input.font),
    buttonText: normalizeEmailHex(input.buttonText),
    headerText: normalizeEmailHex(input.headerText),
    colors: normalizeEmailColors(input.colors),
    trust: normalizeTrustBlocks(input.trust),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`
      insert into site_settings (key, value) values ('email_style_advisor', ${data.advisor})
      on conflict (key) do update set value = excluded.value
    `;
    await sql`
      insert into site_settings (key, value) values ('email_style_transactional', ${data.transactional})
      on conflict (key) do update set value = excluded.value
    `;
    await sql`
      insert into site_settings (key, value) values ('email_font', ${data.font})
      on conflict (key) do update set value = excluded.value
    `;
    if (!data.buttonText) await sql`delete from site_settings where key = 'email_button_text'`;
    else {
      await sql`
        insert into site_settings (key, value) values ('email_button_text', ${data.buttonText})
        on conflict (key) do update set value = excluded.value
      `;
    }
    if (!data.headerText) await sql`delete from site_settings where key = 'email_header_text'`;
    else {
      await sql`
        insert into site_settings (key, value) values ('email_header_text', ${data.headerText})
        on conflict (key) do update set value = excluded.value
      `;
    }
    for (const field of EMAIL_COLOR_FIELDS) {
      const value = data.colors[field.id];
      await sql`
        insert into site_settings (key, value) values (${`email_color_${field.id}`}, ${value})
        on conflict (key) do update set value = excluded.value
      `;
    }
    await sql`
      insert into site_settings (key, value) values ('trust_blocks', ${JSON.stringify(data.trust)})
      on conflict (key) do update set value = excluded.value
    `;
    return { ...data, colors: { ...data.colors, font: data.font, buttonText: data.buttonText, headerText: data.headerText } };
  });

export const setDeskSwitch = createServerFn({ method: "POST" })
  .validator((input: { key: "telegram" | "backup" | "status" | "cloud"; enabled: boolean }) => ({
    key: input.key === "backup" ? "backup" as const : input.key === "status" ? "status" as const : input.key === "cloud" ? "cloud" as const : "telegram" as const,
    enabled: Boolean(input.enabled),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const setting = data.key === "backup" ? "backup_schedule" : data.key === "status" ? "mail_status_watch" : data.key === "cloud" ? "cloud_backup" : "telegram_enabled";
    await sql`
      insert into site_settings (key, value) values (${setting}, ${data.enabled ? "1" : "0"})
      on conflict (key) do update set value = excluded.value
    `;
    return { enabled: data.enabled };
  });

export const getCloudSetup = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const { cloudSetupView, readCloudConfig } = await import("@/lib/cloud-backup.server");
  return cloudSetupView(await readCloudConfig(await getSql()));
});

export const saveCloudSetup = createServerFn({ method: "POST" })
  .validator((input: { provider?: string; region?: string; bucket?: string; endpoint?: string; accessKey?: string; secretKey?: string; clear?: boolean }) => ({
    provider: input.provider || "r2",
    region: input.region || "",
    bucket: input.bucket || "",
    endpoint: input.endpoint || "",
    accessKey: input.accessKey || "",
    secretKey: input.secretKey || "",
    clear: Boolean(input.clear),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const { cleanCloudInput, cloudSetupView, readCloudConfig } = await import("@/lib/cloud-backup.server");
    const sql = await getSql();
    if (data.clear) {
      await sql`delete from site_settings where key in ('cloud_access_key', 'cloud_secret_key', 'cloud_bucket', 'cloud_region', 'cloud_endpoint')`;
      return cloudSetupView(await readCloudConfig(sql));
    }
    const cleaned = cleanCloudInput(data);
    const current = await readCloudConfig(sql);
    const accessKey = cleaned.accessKey || current.accessKey;
    const secretKey = cleaned.secretKey || current.secretKey;
    const pairs: Array<[string, string]> = [
      ["cloud_provider", cleaned.provider],
      ["cloud_region", cleaned.region],
      ["cloud_bucket", cleaned.bucket],
      ["cloud_endpoint", cleaned.endpoint],
      ["cloud_access_key", accessKey],
      ["cloud_secret_key", secretKey],
    ];
    for (const [key, value] of pairs) {
      if (!value) {
        await sql`delete from site_settings where key = ${key}`;
      } else {
        await sql`
          insert into site_settings (key, value) values (${key}, ${value})
          on conflict (key) do update set value = excluded.value
        `;
      }
    }
    return cloudSetupView(await readCloudConfig(sql));
  });

export const testCloudSetup = createServerFn({ method: "POST" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const { readCloudConfig, testCloudConnection } = await import("@/lib/cloud-backup.server");
  return testCloudConnection(await readCloudConfig(await getSql()));
});

export const lookupTelegramChats = createServerFn({ method: "POST" })
  .validator((input: { token?: string }) => ({ token: (input.token || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const { lookupTelegramChats: lookup } = await import("@/lib/mail.server");
    return lookup(await getSql(), data.token);
  });

export const sendTelegramTest = createServerFn({ method: "POST" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const { sendTelegramTest: send } = await import("@/lib/mail.server");
  return send(await getSql());
});

export type InvestorSession = {
  email: string;
  name: string;
  status: ApplicationRow["status"];
  accountType: string;
  currency: string;
  destination: "portal" | "application";
};

export const getInvestorSession = createServerFn({ method: "GET" }).handler(async (): Promise<InvestorSession | null> => {
  const { getCookie } = await import("@tanstack/react-start/server");
  const { getSql } = await import("@/lib/db");
  const { ensureDemoApplications } = await import("@/lib/seed-applications.server");
  const email = getCookie("ah_investor");
  if (!email) return null;
  const sql = await getSql();
  await ensureDemoApplications(sql);
  const rows = await sql<{
    status: ApplicationRow["status"];
    applicant_name: string;
    email: string;
    account_type: string;
    currency: string;
  }>`
    select status, applicant_name, email, account_type, currency
    from applications
    where email = ${email}
    order by submitted_at desc
    limit 1
  `;
  const row = rows[0];
  if (!row) return null;
  return {
    email: row.email,
    name: row.applicant_name,
    status: row.status,
    accountType: row.account_type,
    currency: row.currency,
    destination: row.status === "approved" ? "portal" : "application",
  };
});

export const getInvestorPortal = createServerFn({ method: "GET" }).handler(async () => {
  const { getCookie } = await import("@tanstack/react-start/server");
  const { getSql } = await import("@/lib/db");
  const { ensureDemoApplications } = await import("@/lib/seed-applications.server");
  const email = getCookie("ah_investor");
  if (!email) throw new Error("Sign in required.");
  const sql = await getSql();
  await ensureDemoApplications(sql);
  const rows = await sql<{
    status: ApplicationRow["status"];
    submitted_at: string;
    applicant_name: string;
    email: string;
    account_type: string;
    currency: string;
    payload: ApplicationPayload | string;
  }>`
    select status, to_char(submitted_at at time zone 'UTC', 'YYYY-MM-DD') as submitted_at,
           applicant_name, email, account_type, currency, payload
    from applications
    where email = ${email}
    order by submitted_at desc
    limit 1
  `;
  const row = rows[0];
  if (!row || row.status !== "approved") throw new Error("Sign in required.");
  const payload = typeof row.payload === "string" ? (JSON.parse(row.payload) as ApplicationPayload) : row.payload;
  return {
    name: row.applicant_name,
    email: row.email,
    accountType: row.account_type,
    currency: row.currency,
    openedOn: row.submitted_at,
    payload,
  };
});

export const investorLogout = createServerFn({ method: "POST" }).handler(async () => {
  const { setCookie } = await import("@tanstack/react-start/server");
  setCookie("ah_investor", "", cookieOptions(0));
  return { ok: true };
});

export type InvestmentType = {
  id: string;
  name: string;
  issuer: string;
  structure: string;
  currency: string;
  jurisdiction: string;
  interestRate: string;
  couponType: string;
  minimumInvestment: string;
  term: string;
  paymentFrequencies: string[];
  creditRating: string;
  capitalProtection: string;
};

type InvestmentRow = {
  id: string;
  name: string;
  issuer: string;
  structure: string;
  currency: string;
  jurisdiction: string;
  interest_rate: string;
  coupon_type: string;
  minimum_investment: string;
  term: string;
  payment_frequencies: string;
  credit_rating: string;
  capital_protection: string;
};

function mapInvestment(row: InvestmentRow): InvestmentType {
  return {
    id: row.id,
    name: row.name,
    issuer: row.issuer,
    structure: row.structure,
    currency: row.currency,
    jurisdiction: row.jurisdiction,
    interestRate: row.interest_rate,
    couponType: row.coupon_type,
    minimumInvestment: row.minimum_investment,
    term: row.term,
    paymentFrequencies: row.payment_frequencies.split("|").map((item) => item.trim()).filter(Boolean),
    creditRating: row.credit_rating,
    capitalProtection: row.capital_protection,
  };
}

export type CdTerm = {
  id: string;
  apy: string;
  months: number;
  featured: boolean;
};

export const getCdTerms = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql<{ id: string; apy: string; months: number; featured: boolean }>`
    select id, apy, months, featured from cd_terms order by featured desc, sort_order asc, months asc
  `;
  return rows.map((row) => ({
    id: row.id,
    apy: row.apy,
    months: Number(row.months),
    featured: Boolean(row.featured),
  }));
});

export const saveCdTerms = createServerFn({ method: "POST" })
  .validator((input: CdTerm[]) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`delete from cd_terms`;
    const ordered = [...data].sort((a, b) => Number(b.featured) - Number(a.featured));
    for (let index = 0; index < ordered.length; index += 1) {
      const term = ordered[index];
      const months = Number(term.months);
      if (!term.apy.trim() || !Number.isFinite(months) || months <= 0) throw new Error("Each term needs an APY and a length.");
      await sql`
        insert into cd_terms (id, apy, months, featured, sort_order)
        values (${term.id || crypto.randomUUID()}, ${term.apy.trim()}, ${months}, ${Boolean(term.featured)}, ${index})
      `;
    }
    const allowed = new Set(ordered.map((term) => Number(term.months)).filter((month) => month > 0));
    const stored = await sql<{ id: string; months: string }>`select id, months from promo_tiers`;
    for (const tier of stored) {
      const months = tier.months
        .split("|")
        .map(Number)
        .filter((month) => allowed.has(month));
      const next = months.join("|");
      if (next !== tier.months) await sql`update promo_tiers set months = ${next} where id = ${tier.id}`;
    }
    return { ok: true };
  });

function mapPromo(settings: { intro: string; protection: string; fine_print: string; starts_on: string | Date; ends_on: string | Date }, tiers: { id: string; min_amount: string | number; max_amount: string | number | null; bonus_percent: string | number; months: string }[]): PromoOffer {
  return {
    intro: settings.intro,
    protection: settings.protection,
    finePrint: settings.fine_print,
    startsOn: String(settings.starts_on).slice(0, 10),
    endsOn: String(settings.ends_on).slice(0, 10),
    tiers: tiers.map((tier) => ({
      id: tier.id,
      minAmount: Number(tier.min_amount),
      maxAmount: tier.max_amount == null || tier.max_amount === "" ? null : Number(tier.max_amount),
      bonusPercent: Number(tier.bonus_percent),
      months: tier.months.split("|").map(Number).filter((month) => month > 0),
    })),
  };
}

async function loadPromo(sql: { <T>(strings: TemplateStringsArray, ...values: unknown[]): Promise<T[]> }) {
  const settings = await sql<{ intro: string; protection: string; fine_print: string; starts_on: string; ends_on: string }>`
    select intro, protection, fine_print, starts_on::text, ends_on::text from promo_settings where id = 'current'
  `;
  const tiers = await sql<{ id: string; min_amount: string; max_amount: string | null; bonus_percent: string; months: string }>`
    select id, min_amount, max_amount, bonus_percent, months from promo_tiers order by sort_order asc, min_amount asc
  `;
  const termRows = await sql<{ months: number | string }>`select months from cd_terms`;
  const allowed = new Set(termRows.map((row) => Number(row.months)));
  const offer = settings[0] ? mapPromo(settings[0], tiers) : { intro: "", protection: "", finePrint: "", startsOn: "", endsOn: "", tiers: [] };
  return {
    ...offer,
    tiers: offer.tiers.map((tier) => ({ ...tier, months: tier.months.filter((month) => allowed.has(month)) })),
  } satisfies PromoOffer;
}

export const getPromo = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  return loadPromo(sql);
});

export const savePromo = createServerFn({ method: "POST" })
  .validator((input: PromoOffer) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    if (!data.startsOn || !data.endsOn) throw new Error("Set the offer dates.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`
      insert into promo_settings (id, intro, protection, fine_print, starts_on, ends_on)
      values ('current', ${data.intro}, ${data.protection}, ${data.finePrint}, ${data.startsOn}, ${data.endsOn})
      on conflict (id) do update set
        intro = excluded.intro,
        protection = excluded.protection,
        fine_print = excluded.fine_print,
        starts_on = excluded.starts_on,
        ends_on = excluded.ends_on
    `;
    await sql`delete from promo_tiers`;
    const termRows = await sql<{ months: number | string }>`select months from cd_terms`;
    const allowed = new Set(termRows.map((row) => Number(row.months)));
    for (let index = 0; index < data.tiers.length; index += 1) {
      const tier = data.tiers[index];
      const min = Number(tier.minAmount);
      const max = tier.maxAmount == null || String(tier.maxAmount) === "" ? null : Number(tier.maxAmount);
      const bonus = Number(tier.bonusPercent);
      const months = [...new Set(tier.months.map(Number).filter((month) => allowed.has(month)))];
      if (!Number.isFinite(min) || min < 0 || !Number.isFinite(bonus) || bonus < 0) {
        throw new Error("Each amount band needs a minimum and a bonus percent.");
      }
      if (months.length === 0) throw new Error("Choose one of the current certificate terms for each amount band, or remove the band.");
      if (max != null && (!Number.isFinite(max) || max < min)) throw new Error("The maximum must be at least the minimum.");
      await sql`
        insert into promo_tiers (id, min_amount, max_amount, bonus_percent, months, sort_order)
        values (${tier.id || crypto.randomUUID()}, ${min}, ${max}, ${bonus}, ${months.join("|")}, ${index})
      `;
    }
    return { ok: true };
  });

export const getInvestmentTypes = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql<InvestmentRow>`select * from investment_types where id = 'cd'`;
  return rows.map(mapInvestment);
});

export const saveInvestmentType = createServerFn({ method: "POST" })
  .validator((input: InvestmentType) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    if (data.id !== "cd" && data.id !== "bond") throw new Error("Unknown investment type.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const frequencies = data.paymentFrequencies.map((item) => item.trim()).filter(Boolean).join("|");
    await sql`
      update investment_types set
        name = ${data.name},
        issuer = ${data.issuer},
        structure = ${data.structure},
        currency = ${data.currency},
        jurisdiction = ${data.jurisdiction},
        interest_rate = ${data.interestRate},
        coupon_type = ${data.couponType},
        minimum_investment = ${data.minimumInvestment},
        term = ${data.term},
        payment_frequencies = ${frequencies},
        credit_rating = ${data.creditRating},
        capital_protection = ${data.capitalProtection}
      where id = ${data.id}
    `;
    return { ok: true };
  });

export type FundingPosition = {
  id: string;
  typeId: string;
  name: string;
  issuer: string;
  structure: string;
  currency: string;
  jurisdiction: string;
  couponType: string;
  minimumInvestment: string;
  creditRating: string;
  capitalProtection: string;
  amount: string;
  frequency: string;
  termLabel: string;
  status: "pending" | "approved_phone" | "instructions_sent" | "payment_approved" | "cancelled";
  advisorName: string;
  advisorPhone: string;
  signed: boolean;
  signerName: string;
  signedOn: string;
  confirmedOn: string;
  depositCode: string;
  depositNumber: string;
  accountNumber: string;
  referenceNumber: string;
  paymentFileName: string;
  promoApy: string;
  finalApy: string;
  createdAt: string;
  origin?: string;
};

export const getMyFundings = createServerFn({ method: "GET" }).handler(async () => {
  const { getCookie } = await import("@tanstack/react-start/server");
  const email = getCookie("ah_investor");
  if (!email) throw new Error("Sign in required.");
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  await ensureFundingExtras(sql);
  const { restyleLegacyFundingCodes } = await import("@/lib/funding-codes.server");
  await restyleLegacyFundingCodes(sql);
  const { ensureDemoApplications } = await import("@/lib/seed-applications.server");
  await ensureDemoApplications(sql);
  await openPreferredFunding(sql, email);
  const rows = await sql<{ id: string; type_id: string; name: string; issuer: string; structure: string; currency: string; jurisdiction: string; coupon_type: string; minimum_investment: string; credit_rating: string; capital_protection: string; amount: string; frequency: string; term_label: string; status: FundingPosition["status"]; advisor_name: string | null; advisor_phone: string | null; signed: boolean; signer_name: string; signed_on: string | null; confirmed_on: string | null; deposit_code: string; deposit_number: string; account_number: string; reference_number: string; payment_file_name: string; promo_apy: string; final_apy: string; created_at: string; origin: string }>`
    select f.id, f.type_id, t.name, t.issuer, t.structure, t.currency, t.jurisdiction, t.coupon_type,
           t.minimum_investment, t.credit_rating, t.capital_protection,
           f.amount, f.frequency, f.term_label, f.status,
           a.name as advisor_name, a.phone as advisor_phone,
           (f.signed_at is not null) as signed,
           f.signer_name,
           to_char(f.signed_at at time zone 'UTC', 'YYYY-MM-DD') as signed_on,
           to_char(f.payment_approved_at at time zone 'UTC', 'YYYY-MM-DD') as confirmed_on,
           f.deposit_code, f.deposit_number, f.account_number, f.reference_number,
           f.payment_file_name, f.promo_apy, f.final_apy,
           to_char(f.created_at at time zone 'UTC', 'YYYY-MM-DD') as created_at,
           coalesce(f.origin, '') as origin
    from fundings f
    join investment_types t on t.id = f.type_id
    left join advisors a on a.id = f.advisor_id
    where f.email = ${email}
    order by f.created_at desc
  `;
  return rows.map((row) => ({
    id: row.id,
    typeId: row.type_id,
    name: row.name,
    issuer: row.issuer,
    structure: row.structure,
    currency: row.currency,
    jurisdiction: row.jurisdiction,
    couponType: row.coupon_type,
    minimumInvestment: row.minimum_investment,
    creditRating: row.credit_rating,
    capitalProtection: row.capital_protection,
    amount: row.amount,
    frequency: row.frequency,
    termLabel: row.term_label,
    status: row.status,
    advisorName: row.advisor_name ?? "",
    advisorPhone: row.advisor_phone ?? "",
    signed: Boolean(row.signed),
    signerName: row.signer_name ?? "",
    signedOn: row.signed_on ?? "",
    confirmedOn: row.confirmed_on ?? "",
    depositCode: row.deposit_code ?? "",
    depositNumber: row.deposit_number ?? "",
    accountNumber: row.account_number ?? "",
    referenceNumber: row.reference_number ?? "",
    paymentFileName: row.payment_file_name ?? "",
    promoApy: row.promo_apy ?? "",
    finalApy: row.final_apy ?? "",
    createdAt: row.created_at,
    origin: row.origin ?? "",
  }));
});

export const submitFunding = createServerFn({ method: "POST" })
  .validator((input: { typeId: string; amount: string; termId: string }) => input)
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor");
    if (!email) throw new Error("Sign in required.");
    if (data.typeId !== "cd") throw new Error("Choose a certificate term.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureFundingExtras(sql);
    const types = await sql<InvestmentRow>`select * from investment_types where id = 'cd'`;
    const type = types[0];
    if (!type) throw new Error("Certificates are not available.");
    const terms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms where id = ${data.termId}`;
    const term = terms[0];
    if (!term) throw new Error("Choose a certificate term.");
    const offer = await loadPromo(sql);
    const amountError = dollarInputError(data.amount, promoMonths(offer).includes(Number(term.months)));
    if (amountError) throw new Error(amountError);
    const amount = parseDollarAmount(data.amount) ?? 0;
    const minimum = Number(type.minimum_investment.replace(/[^0-9.]/g, ""));
    if (Number.isFinite(minimum) && minimum > 0 && amount < minimum) {
      throw new Error(`Minimum investment is ${type.minimum_investment}.`);
    }
    const id = crypto.randomUUID();
    const formatted = amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
    const label = `${Number(term.months)}-month · ${term.apy} APY`;
    const { nextFundingCodes } = await import("@/lib/funding-codes.server");
    const codes = await nextFundingCodes(sql);
    const rates = ratesFor(label, formatted, offer.tiers);
    await sql`
      insert into fundings (id, email, type_id, amount, frequency, term_label, status, deposit_code, deposit_number, account_number, reference_number, promo_apy, final_apy)
      values (${id}, ${email}, ${"cd"}, ${formatted}, ${""}, ${label}, ${"pending"}, ${codes.depositCode}, ${codes.depositNumber}, ${codes.accountNumber}, ${codes.referenceNumber}, ${rates.promo}, ${rates.final})
    `;
    await sendStep(sql, {
      step: "investment_submitted",
      clientEmail: email,
      clientName: await investorName(sql, email),
      detail: [`${label}`, formatted, `Promo APY ${rates.promo}`, `Final APY ${rates.final}`, `Reference ${codes.referenceNumber}`, `Deposit code ${codes.depositCode}`, `Account ${codes.accountNumber}`].join("\n"),
      relatedId: id,
      skipAdmin: true,
    });
    return { id };
  });

async function sendAdvisorClientLetter(
  sql: Sql,
  input: { to: string; name: string; subject: string; message: string; step: string; relatedId: string; advisorId?: string; mailbox?: string; advisorName?: string; attachments?: MailFile[]; details?: Array<[string, string]>; panelHtml?: string; closing?: string },
) {
  const { advisorNoteLetter, applyEmailStyle } = await import("@/lib/email-templates");
  const { readEmailStyles, sendFromMailbox, emailLogoFile, ensureMailColumn, readPortalOrigin } = await import("@/lib/mail.server");
  const rows = input.advisorId
    ? await sql<{ id: string; name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`
        select id, name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone
        from advisors where id = ${input.advisorId}
      `
    : await sql<{ id: string; name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`
        select id, name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone
        from advisors where lower(mailbox) = ${String(input.mailbox || "").trim().toLowerCase()} limit 1
      `;
  const found = rows[0];
  const mailbox = (found?.mailbox || input.mailbox || "").trim();
  if (!mailbox) throw new Error("Choose an advisor with a verified mailbox.");
  const advisorName = found?.name || input.advisorName || "Your advisor";
  const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('company_name', 'company_phone', 'email_logo')`;
  const company = settings.find((row) => row.key === "company_name")?.value?.trim() || DEFAULT_COMPANY_NAME;
  const companyPhone = settings.find((row) => row.key === "company_phone")?.value?.trim() || "";
  const logo = settings.find((row) => row.key === "email_logo")?.value || null;
  const origin = (await readPortalOrigin(sql)).replace(/\/$/, "");
  const logoFile = emailLogoFile(logo);
  const letter = advisorNoteLetter({
    company,
    companyPhone,
    logo,
    pageUrl: origin,
    advisor: {
      name: advisorName,
      phone: found?.phone || "",
      email: found?.email || mailbox,
      mailbox,
      role: found?.role || "",
      personalPhone: found?.personal_phone || "",
    },
    greeting: `Dear ${input.name},`,
    message: input.message.replaceAll("{{company}}", company),
    details: input.details,
    panelHtml: input.panelHtml,
    closing: input.closing?.replaceAll("{{company}}", company),
  });
  const styles = await readEmailStyles(sql);
  const html = applyEmailStyle(letter.html, styles.advisor, styles.colors);
  const outbound = logoFile ? html.replace(/src="(?:https?:\/\/[^"]+)?\/email-logo[^"]*"/g, `src="cid:${logoFile.filename}"`) : html;
  const replyTo = found?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(found.email) ? found.email : mailbox;
  const files = [...(logoFile ? [logoFile] : []), ...(input.attachments || [])];
  const sent = await sendFromMailbox(sql, {
    to: input.to,
    subject: input.subject,
    text: letter.text,
    html: outbound,
    fromAddress: mailbox,
    replyTo,
    replyName: advisorName,
    attachments: files,
  });
  if (sent.delivery !== "sent") throw new Error(sent.error || "The advisor letter was not sent.");
  await ensureMailColumn(sql);
  await sql`
    insert into notifications (id, audience, recipient, step, subject, body, html, related_id, delivery, resend_id, mail_status, mail_provider, advisor_id)
    values (${crypto.randomUUID()}, 'client', ${input.to}, ${input.step}, ${input.subject}, ${letter.text}, ${html}, ${input.relatedId}, 'sent', ${sent.messageId}, 'sent', ${sent.provider}, ${found?.id || input.advisorId || null})
  `;
}

export const createClientFunding = createServerFn({ method: "POST" })
  .validator((input: { email: string; termId: string; amount: string; advisorId?: string; skipEmail?: boolean }) => {
    const email = (input.email || "").trim().toLowerCase();
    const termId = (input.termId || "").trim();
    const advisorId = (input.advisorId || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Choose a client.");
    if (!termId) throw new Error("Choose a certificate term.");
    const amount = parseDollarAmount(input.amount || "");
    if (amount == null) throw new Error(dollarInputError(input.amount || ""));
    return { email, termId, amount: String(amount), advisorId, skipEmail: Boolean(input.skipEmail) };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureFundingExtras(sql);
    await ensureContactColumns(sql);
    const clients = await sql<{ email: string; applicant_name: string; payload: ApplicationPayload | string }>`
      select email, applicant_name, payload from applications
      where lower(email) = ${data.email}
      order by submitted_at desc
      limit 1
    `;
    const client = clients[0];
    if (!client) throw new Error("Choose a submitted application.");
    const payload = typeof client.payload === "string" ? (JSON.parse(client.payload) as ApplicationPayload) : client.payload;
    const storedSignature = payload?.signature || "";
    const signature = storedSignature.startsWith("data:image/png;base64,") ? storedSignature : "";
    const signerName = client.applicant_name?.trim() || [payload?.firstName, payload?.surname].filter(Boolean).join(" ") || client.email;
    const contactPhone = [payload?.phoneCountry, payload?.phone].filter(Boolean).join(" ").trim();
    if (!data.skipEmail && !data.advisorId) throw new Error("Choose an advisor, or select do not send.");
    if (data.advisorId) {
      const advisors = await sql<{ id: string }>`select id from advisors where id = ${data.advisorId}`;
      if (!advisors[0]) throw new Error("Choose an advisor.");
    }
    const types = await sql<InvestmentRow>`select * from investment_types where id = 'cd'`;
    const type = types[0];
    if (!type) throw new Error("Certificates are not available.");
    const terms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms where id = ${data.termId}`;
    const term = terms[0];
    if (!term) throw new Error("Choose a certificate term.");
    const offer = await loadPromo(sql);
    const amountError = dollarInputError(data.amount, promoMonths(offer).includes(Number(term.months)));
    if (amountError) throw new Error(amountError);
    const amount = parseDollarAmount(data.amount) ?? 0;
    const minimum = Number(String(type.minimum_investment || "").replace(/[^0-9.]/g, ""));
    if (Number.isFinite(minimum) && minimum > 0 && amount < minimum) {
      throw new Error(`Minimum investment is ${type.minimum_investment}.`);
    }
    const id = crypto.randomUUID();
    const formatted = amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
    const label = `${Number(term.months)}-month · ${term.apy.includes("APY") ? term.apy : `${term.apy} APY`}`;
    const { nextFundingCodes } = await import("@/lib/funding-codes.server");
    const codes = await nextFundingCodes(sql);
    const rates = ratesFor(label, formatted, offer.tiers);
    await sql`
      insert into fundings (id, email, type_id, amount, frequency, term_label, status, advisor_id, deposit_code, deposit_number, account_number, reference_number, promo_apy, final_apy, origin, signer_name, signature, signed_at, contact_phone, contact_by)
      values (${id}, ${client.email}, ${"cd"}, ${formatted}, ${""}, ${label}, ${"approved_phone"}, ${data.advisorId || null}, ${codes.depositCode}, ${codes.depositNumber}, ${codes.accountNumber}, ${codes.referenceNumber}, ${rates.promo}, ${rates.final}, ${"desk"}, ${signerName}, ${signature}, now(), ${contactPhone}, ${"call"})
    `;
    if (!data.skipEmail) {
      await sendAdvisorClientLetter(sql, {
        to: client.email,
        name: signerName,
        advisorId: data.advisorId,
        subject: "Your certificate is ready",
        message: [`Your certificate is ready for an invoice.`, "", label, `Amount ${formatted}`, `Promo APY ${rates.promo}`, `Final APY ${rates.final}`, `Reference ${codes.referenceNumber}`, `Deposit code ${codes.depositCode}`, `Account ${codes.accountNumber}`, "", "Do not send a wire until the invoice arrives from your advisor."].join("\n"),
        step: "approved_phone",
        relatedId: id,
      });
    }
    return { id, amount: formatted, term: label, email: client.email, emailed: !data.skipEmail };
  });

export const saveExistingActiveCd = createServerFn({ method: "POST" })
  .validator((input: { id?: string; leadId: string; advisorId: string; openedOn: string; amount: string; apy: string; months: number; asOf: string; send?: boolean; depositCode?: string; depositNumber?: string; accountNumber?: string; referenceNumber?: string }) => {
    const leadId = (input.leadId || "").trim();
    const advisorId = (input.advisorId || "").trim();
    const openedOn = (input.openedOn || "").trim();
    const asOf = (input.asOf || "").trim();
    const apy = (input.apy || "").trim().replace(/\s*APY/i, "");
    const months = Math.round(Number(input.months));
    const amount = parseDollarAmount(input.amount || "");
    const depositCode = (input.depositCode || "").trim();
    const depositNumber = (input.depositNumber || "").trim();
    const accountNumber = (input.accountNumber || "").trim();
    const referenceNumber = (input.referenceNumber || "").trim();
    if (!leadId) throw new Error("Choose a lead.");
    if (!advisorId) throw new Error("Choose an advisor.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(openedOn) || Number.isNaN(Date.parse(`${openedOn}T12:00:00.000Z`))) throw new Error("Enter the date the CD opened.");
    if (openedOn > new Date().toISOString().slice(0, 10)) throw new Error("The open date cannot be in the future.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf) || Number.isNaN(Date.parse(`${asOf}T12:00:00.000Z`))) throw new Error("Enter the as-of date.");
    if (asOf > new Date().toISOString().slice(0, 10)) throw new Error("The as-of date cannot be in the future.");
    if (amount == null) throw new Error(dollarInputError(input.amount || ""));
    if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error("Enter the rate, such as 5.125%.");
    if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error("Enter a term between 1 and 120 months.");
    if (!depositCode || !depositNumber || !accountNumber || !referenceNumber) throw new Error("Enter the deposit code, deposit number, account number, and reference number.");
    return { id: (input.id || "").trim(), leadId, advisorId, openedOn, asOf, amount: String(amount), apy: apy.endsWith("%") ? apy : `${apy}%`, months, send: Boolean(input.send), depositCode, depositNumber, accountNumber, referenceNumber };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const { cdUpdateLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    await ensureFundingExtras(sql);
    await ensureCrmLeads(sql);
    const leads = await sql<{ name: string; email: string }>`select name, email from crm_leads where id = ${data.leadId} limit 1`;
    const lead = leads[0];
    const addresses = leadAddress(lead?.email || "");
    if (!lead || !addresses) throw new Error("Choose a lead with an email address.");
    const email = addresses.split(", ")[0];
    const advisors = await sql<{ id: string }>`select id from advisors where id = ${data.advisorId}`;
    if (!advisors[0]) throw new Error("Choose an advisor.");
    const types = await sql<{ id: string }>`select id from investment_types where id = 'cd'`;
    if (!types[0]) throw new Error("Certificates are not available.");
    const opened = `${data.openedOn}T12:00:00.000Z`;
    const dollars = Number(data.amount);
    const formatted = dollars.toLocaleString("en-US", { style: "currency", currency: "USD" });
    const label = `${data.months}-month · ${data.apy.includes("APY") ? data.apy : `${data.apy} APY`}`;
    const name = lead.name.trim() || email;
    const clash = await sql<{ id: string }>`
      select id from fundings
      where id is distinct from nullif(${data.id}, '')::uuid
        and (
          deposit_code = ${data.depositCode}
          or deposit_number = ${data.depositNumber}
          or account_number = ${data.accountNumber}
          or reference_number = ${data.referenceNumber}
        )
      limit 1
    `;
    if (clash[0]) throw new Error("That number is already used on another investment.");
    let id = data.id;
    if (id) {
      const existing = await sql<{ id: string }>`select id from fundings where id = ${id} and origin = 'existing' limit 1`;
      if (!existing[0]) throw new Error("This certificate could not be updated.");
      await sql`
        update fundings
        set email = ${email}, amount = ${formatted}, term_label = ${label}, promo_apy = ${"—"}, final_apy = ${data.apy},
            advisor_id = ${data.advisorId}, signer_name = ${name}, status = ${"payment_approved"},
            created_at = ${opened}::timestamptz, payment_approved_at = ${opened}::timestamptz,
            signed_at = coalesce(signed_at, ${opened}::timestamptz),
            deposit_code = ${data.depositCode}, deposit_number = ${data.depositNumber},
            account_number = ${data.accountNumber}, reference_number = ${data.referenceNumber}
        where id = ${id}
      `;
    } else {
      id = crypto.randomUUID();
      await sql`
        insert into fundings (
          id, email, type_id, amount, frequency, term_label, status, advisor_id,
          deposit_code, deposit_number, account_number, reference_number, promo_apy, final_apy,
          origin, signer_name, signature, signed_at, created_at, payment_approved_at
        ) values (
          ${id}, ${email}, ${"cd"}, ${formatted}, ${""}, ${label}, ${"payment_approved"}, ${data.advisorId},
          ${data.depositCode}, ${data.depositNumber}, ${data.accountNumber}, ${data.referenceNumber}, ${"—"}, ${data.apy},
          ${"existing"}, ${name}, ${""}, ${opened}::timestamptz, ${opened}::timestamptz, ${opened}::timestamptz
        )
      `;
    }
    if (data.send) {
      const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('company_name', 'company_phone', 'email_logo', 'public_domain')`;
      const stored = await sql<{ amount: string; term_label: string; final_apy: string; opened_on: string }>`
        select amount, term_label, final_apy, to_char(created_at at time zone 'UTC', 'YYYY-MM-DD') as opened_on
        from fundings
        where lower(email) = ${email} and status = 'payment_approved'
        order by created_at asc
      `;
      const holdings = stored.flatMap((row) => {
        const months = Number(row.term_label.match(/(\d+)-month/)?.[1] || 0);
        const principal = Number(String(row.amount).replace(/[^0-9.]/g, ""));
        const apy = (row.final_apy || row.term_label.match(/([\d.]+)%/)?.[1] || "").trim();
        if (!months || !Number.isFinite(principal) || principal <= 0) return [];
        return [{ months, openedOn: row.opened_on, apy, principal }];
      });
      const letter = cdUpdateLetter({
        leadName: name,
        company: settings.find((row) => row.key === "company_name")?.value || "",
        asOf: data.asOf,
        holdings,
        companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
        logo: settings.find((row) => row.key === "email_logo")?.value || null,
        portalUrl: settings.find((row) => row.key === "public_domain")?.value || "",
      });
      await sendAdvisorClientLetter(sql, {
        to: addresses,
        name,
        advisorId: data.advisorId,
        subject: letter.subject,
        message: letter.message,
        step: "cd_status_update",
        relatedId: id,
      });
      await sendTelegramNotice(sql, `CD portfolio update sent to ${name}`, `${name} (${addresses}) was emailed the active CD update as of ${data.asOf}. ${holdings.length} certificate${holdings.length === 1 ? "" : "s"}.`).catch(() => undefined);
    }
    return { id, amount: formatted, term: label, email, emailed: data.send };
  });

export const saveExistingClientCds = createServerFn({ method: "POST" })
  .validator((input: { name?: string; email?: string; advisorId?: string; cds?: Array<{ openedOn?: string; amount?: string; apy?: string; months?: number }> }) => {
    const name = (input.name || "").trim().slice(0, 120);
    const email = (input.email || "").trim().toLowerCase();
    const advisorId = (input.advisorId || "").trim();
    const today = new Date().toISOString().slice(0, 10);
    if (name.length < 2) throw new Error("Enter the client name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter the client email.");
    if (!advisorId) throw new Error("Choose an advisor.");
    const source = Array.isArray(input.cds) ? input.cds : [];
    if (!source.length) throw new Error("Add at least one CD.");
    if (source.length > 12) throw new Error("Twelve CDs is the limit for one client.");
    const cds = source.map((item, index) => {
      const openedOn = (item.openedOn || "").trim();
      const apy = (item.apy || "").trim().replace(/\s*APY/i, "");
      const months = Math.round(Number(item.months));
      const amount = parseDollarAmount(item.amount || "");
      const label = `CD ${index + 1}`;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(openedOn) || Number.isNaN(Date.parse(`${openedOn}T12:00:00.000Z`))) throw new Error(`${label}: enter the date it opened.`);
      if (openedOn > today) throw new Error(`${label}: the open date cannot be in the future.`);
      if (amount == null) throw new Error(`${label}: ${dollarInputError(item.amount || "")}`);
      if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error(`${label}: enter the rate, such as 5.125%.`);
      if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error(`${label}: enter a term between 1 and 120 months.`);
      return { openedOn, amount: String(amount), apy: apy.endsWith("%") ? apy : `${apy}%`, months };
    });
    return { name, email, advisorId, cds };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureFundingExtras(sql);
    const advisors = await sql<{ id: string }>`select id from advisors where id = ${data.advisorId}`;
    if (!advisors[0]) throw new Error("Choose an advisor.");
    const types = await sql<{ id: string }>`select id from investment_types where id = 'cd'`;
    if (!types[0]) throw new Error("Certificates are not available.");
    const { nextFundingCodes } = await import("@/lib/funding-codes.server");
    const ids: string[] = [];
    for (const cd of data.cds) {
      const opened = `${cd.openedOn}T12:00:00.000Z`;
      const dollars = Number(cd.amount);
      const formatted = dollars.toLocaleString("en-US", { style: "currency", currency: "USD" });
      const label = `${cd.months}-month · ${cd.apy.includes("APY") ? cd.apy : `${cd.apy} APY`}`;
      const codes = await nextFundingCodes(sql, opened);
      const id = crypto.randomUUID();
      await sql`
        insert into fundings (
          id, email, type_id, amount, frequency, term_label, status, advisor_id,
          deposit_code, deposit_number, account_number, reference_number, promo_apy, final_apy,
          origin, signer_name, signature, signed_at, created_at, payment_approved_at
        ) values (
          ${id}, ${data.email}, ${"cd"}, ${formatted}, ${""}, ${label}, ${"payment_approved"}, ${data.advisorId},
          ${codes.depositCode}, ${codes.depositNumber}, ${codes.accountNumber}, ${codes.referenceNumber}, ${"—"}, ${cd.apy},
          ${"existing"}, ${data.name}, ${""}, ${opened}::timestamptz, ${opened}::timestamptz, ${opened}::timestamptz
        )
      `;
      ids.push(id);
    }
    const login = await issueManualPortalLogin(sql, data.email, false);
    return { email: data.email, count: ids.length, password: login.created ? login.password : "" };
  });

export const updateActiveCdReferences = createServerFn({ method: "POST" })
  .validator((input: { id: string; depositCode: string; depositNumber: string; accountNumber: string; referenceNumber: string }) => {
    const id = (input.id || "").trim();
    const depositCode = (input.depositCode || "").trim();
    const depositNumber = (input.depositNumber || "").trim();
    const accountNumber = (input.accountNumber || "").trim();
    const referenceNumber = (input.referenceNumber || "").trim();
    if (!id) throw new Error("Choose a certificate.");
    if (!depositCode || !depositNumber || !accountNumber || !referenceNumber) throw new Error("Enter the deposit code, deposit number, account number, and reference number.");
    return { id, depositCode, depositNumber, accountNumber, referenceNumber };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const current = await sql<{ id: string; status: string }>`select id, status from fundings where id = ${data.id} limit 1`;
    if (!current[0] || current[0].status !== "payment_approved") throw new Error("This certificate is not active.");
    const clash = await sql<{ id: string }>`
      select id from fundings
      where id <> ${data.id}
        and (
          deposit_code = ${data.depositCode}
          or deposit_number = ${data.depositNumber}
          or account_number = ${data.accountNumber}
          or reference_number = ${data.referenceNumber}
        )
      limit 1
    `;
    if (clash[0]) throw new Error("That number is already used on another investment.");
    await sql`
      update fundings
      set deposit_code = ${data.depositCode}, deposit_number = ${data.depositNumber},
          account_number = ${data.accountNumber}, reference_number = ${data.referenceNumber}
      where id = ${data.id}
    `;
    return { ok: true as const };
  });

export const sendActiveCdUpdate = createServerFn({ method: "POST" })
  .validator((input: { id: string; asOf: string; advisorId?: string }) => {
    const id = (input.id || "").trim();
    const asOf = (input.asOf || "").trim();
    const advisorId = (input.advisorId || "").trim();
    if (!id) throw new Error("Choose a certificate.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf) || Number.isNaN(Date.parse(`${asOf}T12:00:00.000Z`))) throw new Error("Enter the as-of date.");
    if (asOf > new Date().toISOString().slice(0, 10)) throw new Error("The as-of date cannot be in the future.");
    return { id, asOf, advisorId };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const { cdUpdateLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    const found = await sql<{ email: string; signer_name: string; advisor_id: string | null; status: string }>`
      select email, coalesce(signer_name, '') as signer_name, advisor_id, status
      from fundings where id = ${data.id} limit 1
    `;
    const certificate = found[0];
    if (!certificate || certificate.status !== "payment_approved") throw new Error("This certificate is not active.");
    const email = certificate.email.trim().toLowerCase();
    const advisorId = data.advisorId || certificate.advisor_id || "";
    if (!advisorId) throw new Error("Choose an advisor.");
    const advisors = await sql<{ id: string }>`select id from advisors where id = ${advisorId}`;
    if (!advisors[0]) throw new Error("Choose an advisor.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('company_name', 'company_phone', 'email_logo', 'public_domain')`;
    const stored = await sql<{ amount: string; term_label: string; final_apy: string; opened_on: string }>`
      select amount, term_label, final_apy, to_char(created_at at time zone 'UTC', 'YYYY-MM-DD') as opened_on
      from fundings
      where lower(email) = ${email} and status = 'payment_approved'
      order by created_at asc
    `;
    const holdings = stored.flatMap((row) => {
      const months = Number(row.term_label.match(/(\d+)-month/)?.[1] || 0);
      const principal = Number(String(row.amount).replace(/[^0-9.]/g, ""));
      const apy = (row.final_apy || row.term_label.match(/([\d.]+)%/)?.[1] || "").trim();
      if (!months || !Number.isFinite(principal) || principal <= 0) return [];
      return [{ months, openedOn: row.opened_on, apy, principal }];
    });
    if (!holdings.length) throw new Error("This certificate has no term or amount to report.");
    const name = certificate.signer_name.trim() || email;
    const letter = cdUpdateLetter({
      leadName: name,
      company: settings.find((row) => row.key === "company_name")?.value || "",
      asOf: data.asOf,
      holdings,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: settings.find((row) => row.key === "public_domain")?.value || "",
    });
    await sendAdvisorClientLetter(sql, {
      to: email,
      name,
      advisorId,
      subject: letter.subject,
      message: letter.message,
      step: "cd_status_update",
      relatedId: data.id,
    });
    await sendTelegramNotice(sql, `CD portfolio update sent to ${name}`, `${name} (${email}) was emailed the active CD update as of ${data.asOf}. ${holdings.length} certificate${holdings.length === 1 ? "" : "s"}.`).catch(() => undefined);
    return { email };
  });

export const updatePreparedAmount = createServerFn({ method: "POST" })
  .validator((input: { id: string; amount: string }) => {
    const id = (input.id || "").trim();
    const amount = parseDollarAmount(input.amount || "");
    if (!id) throw new Error("Certificate not found.");
    if (amount == null) throw new Error(dollarInputError(input.amount || ""));
    return { id, amount };
  })
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor")?.trim().toLowerCase();
    if (!email) throw new Error("Sign in required.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureFundingExtras(sql);
    const rows = await sql<{ id: string; term_label: string; status: string; signed_at: string | null; origin: string }>`
      select id, term_label, status, signed_at, coalesce(origin, '') as origin
      from fundings
      where id = ${data.id} and lower(email) = ${email}
    `;
    const row = rows[0];
    if (!row || row.origin !== "application" || row.status !== "pending" || row.signed_at) {
      throw new Error("This amount can no longer be changed.");
    }
    const types = await sql<{ minimum_investment: string }>`select minimum_investment from investment_types where id = 'cd'`;
    const minimum = Number(String(types[0]?.minimum_investment || "").replace(/[^0-9.]/g, ""));
    if (Number.isFinite(minimum) && minimum > 0 && data.amount < minimum) {
      throw new Error(`Minimum investment is ${types[0]?.minimum_investment}.`);
    }
    const offer = await loadPromo(sql);
    const months = Number(row.term_label.match(/(\d+)-month/)?.[1] ?? 0);
    if (promoMonths(offer).includes(months) && data.amount < PROMO_MINIMUM) {
      throw new Error("A promotional certificate starts at $100,000.");
    }
    const formatted = data.amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
    const rates = ratesFor(row.term_label, formatted, offer.tiers);
    await sql`
      update fundings
      set amount = ${formatted}, promo_apy = ${rates.promo}, final_apy = ${rates.final}
      where id = ${data.id} and lower(email) = ${email} and status = 'pending' and signed_at is null
    `;
    return { amount: formatted, promoApy: rates.promo, finalApy: rates.final };
  });

export const cancelFunding = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor");
    if (!email) throw new Error("Sign in required.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ id: string }>`
      update fundings set status = 'cancelled'
      where id = ${data.id} and email = ${email} and status = 'pending'
      returning id
    `;
    if (rows[0]) {
      const detail = await fundingDetail(sql, data.id);
      await sendStep(sql, {
        step: "investment_cancelled",
        clientEmail: email,
        clientName: await investorName(sql, email),
        detail: await detailText(sql, detail),
        relatedId: data.id,
      });
    }
    return { ok: true };
  });

export type Advisor = { id: string; name: string; phone: string; email: string; mailbox: string; role: string; personalPhone: string; imapHost?: string; imapPort?: number; imapUser?: string; imapPassword?: string; imapSecure?: boolean; sipWss?: string; sipDomain?: string; sipUser?: string; sipPassword?: string; deskEmail?: string; deskPassword?: string };

export type AdminFunding = FundingPosition & { email: string; advisorId: string; billing: InvoiceBilling; contactPhone: string; contactBy: string };

function cleanRateMonths(value: unknown) {
  if (!Array.isArray(value)) return [] as number[];
  return [...new Set(value.map((item) => Number(item)).filter((month) => Number.isInteger(month) && month > 0 && month < 121))].sort((a, b) => a - b);
}

function leadCc(input: { cc?: string }) {
  const unique = [...new Set(String(input.cc || "").split(/[,;]+/).map((item) => item.trim().toLowerCase()).filter(Boolean))];
  if (unique.length > 5) throw new Error("Use no more than 5 CC addresses.");
  for (const email of unique) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) throw new Error("Enter a valid CC email, or leave CC blank.");
  }
  return unique;
}

export const sendLeadIntro = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; copy?: LeadCopy | null; rateMonths?: number[] }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    const clip = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const copy = input.copy
      ? {
          subject: clip(input.copy.subject, 140),
          headline: clip(input.copy.headline, 180),
          welcome: clip(input.copy.welcome, 800),
          certificate: clip(input.copy.certificate, 500),
          offer: clip(input.copy.offer, 800),
          protection: clip(input.copy.protection, 500),
          ready: clip(input.copy.ready, 500),
          thanks: clip(input.copy.thanks, 400),
        }
      : null;
    return { advisorId: input.advisorId, name, email, copy, cc: leadCc(input), rateMonths: cleanRateMonths(input.rateMonths) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { leadLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const terms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms order by months asc`;
    const types = await sql<{ minimum_investment: string; capital_protection: string }>`select minimum_investment, capital_protection from investment_types where id = 'cd'`;
    const offer = await loadPromo(sql);
    if (data.rateMonths.length && !data.rateMonths.some((month) => offer.tiers.some((tier) => tier.months.includes(month)))) throw new Error("Select at least one promotional term.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const logo = settings.find((row) => row.key === "email_logo")?.value || null;
    const portalUrl = settings.find((row) => row.key === "public_domain")?.value || "";
    const letter = leadLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      terms: terms.map((term) => ({ months: Number(term.months), apy: term.apy })),
      offer,
      advisor,
      minimum: types[0]?.minimum_investment,
      protection: types[0]?.capital_protection,
      logo,
      portalUrl,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      copy: data.copy,
      months: data.rateMonths,
    });
    await sendStep(sql, {
      step: "lead_intro",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      extraHtml: letter.html,
      subject: data.copy?.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: data.advisorId,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

export const sendLeadExtension = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; copy?: import("@/lib/email-templates").ExtensionCopy | null; promoCode?: string }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    const clip = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const copy = input.copy
      ? {
          subject: clip(input.copy.subject, 160),
          announce: clip(input.copy.announce, 900),
          base: clip(input.copy.base, 900),
          flexibility: clip(input.copy.flexibility, 900),
          opportunity: clip(input.copy.opportunity, 500),
          contact: clip(input.copy.contact, 600),
          urgency: clip(input.copy.urgency, 900),
          closing: clip(input.copy.closing, 1200),
        }
      : null;
    const promoCode = (input.promoCode || "").trim().toUpperCase();
    return { advisorId: input.advisorId, name, email, copy, cc: leadCc(input), promoCode };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { extensionLetter, makePromoCode } = await import("@/lib/email-templates");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
    await ensureCrmLeads(sql);
    const stored = await sql<{ process: string }>`
      select case when process = 'portal' then 'portal' else 'assisted' end as process
      from crm_leads
      where lower(email) = ${data.email}
      order by received_at desc
      limit 1
    `;
    const process = stored[0]?.process === "portal" ? "portal" as const : "assisted" as const;
    const promoCode = /^CD(?!PROMO$)[A-Z2-9]{6}$/.test((data.promoCode || "").toUpperCase()) ? data.promoCode.toUpperCase() : makePromoCode();
    const { createLeadInvite, inviteApplicationUrl } = await import("@/lib/lead-invites.server");
    const token = await createLeadInvite(sql, { email: data.email, name: data.name, months: 0, promoCode, kind: "promo", process, advisor });
    const link = inviteApplicationUrl(origin, token);
    const letter = extensionLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      copy: data.copy,
      link,
      promoCode,
    });
    await sendStep(sql, {
      step: "lead_extension",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: data.advisorId,
      advisorId: data.advisorId,
    });
    return { ok: true as const };
  });

export const sendLeadExclusive = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; copy?: import("@/lib/email-templates").ExclusiveCopy | null; rateMonths?: number[]; fdicStyle?: "added" | "standard" }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    const clip = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const copy = input.copy
      ? {
          subject: clip(input.copy.subject, 180),
          title: clip(input.copy.title, 180),
          yieldLine: clip(input.copy.yieldLine, 220),
          intro: clip(input.copy.intro, 900),
          both: clip(input.copy.both, 700),
          enhance: clip(input.copy.enhance, 700),
          windowNote: clip(input.copy.windowNote, 700),
          fdic: clip(input.copy.fdic, 800),
          readyTitle: clip(input.copy.readyTitle, 180),
          ready: clip(input.copy.ready, 700),
          start: clip(input.copy.start, 800),
          urge: clip(input.copy.urge, 600),
          closing: clip(input.copy.closing, 400),
          codeNote: clip(input.copy.codeNote, 400),
          promoCode: clip(input.copy.promoCode, 40),
          disclosures: clip(input.copy.disclosures, 2500),
        }
      : null;
    return { advisorId: input.advisorId, name, email, copy, cc: leadCc(input), rateMonths: cleanRateMonths(input.rateMonths), fdicStyle: input.fdicStyle === "standard" ? "standard" as const : "added" as const };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { exclusiveLetter } = await import("@/lib/email-templates");
    const { readEmailStyles } = await import("@/lib/mail.server");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const offer = await loadPromo(sql);
    if (data.rateMonths.length && !data.rateMonths.some((month) => offer.tiers.some((tier) => tier.months.includes(month)))) throw new Error("Select at least one promotional term.");
    const terms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms order by months asc`;
    const types = await sql<{ minimum_investment: string }>`select minimum_investment from investment_types where id = 'cd'`;
    const rawMinimum = types[0]?.minimum_investment?.trim() || "";
    const numericMinimum = Number(rawMinimum.replace(/[$,\s]/g, ""));
    const minimum = rawMinimum.includes("$") ? rawMinimum : Number.isFinite(numericMinimum) && numericMinimum > 0 ? `$${numericMinimum.toLocaleString("en-US")}` : "$100,000";
    const letter = exclusiveLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      terms: terms.map((term) => ({ months: Number(term.months), apy: term.apy })),
      offer,
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: settings.find((row) => row.key === "public_domain")?.value || "",
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      minimum,
      copy: data.copy,
      months: data.rateMonths,
      fdicStyle: data.fdicStyle,
      trustCopy: (await readEmailStyles(sql)).trust,
    });
    await sendStep(sql, {
      step: data.fdicStyle === "standard" ? "lead_exclusive_fdic" : "lead_exclusive",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: data.advisorId,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

async function uniqueExclusiveCode(sql: Sql, reserved?: Set<string>) {
  const reservedCodes = reserved ?? new Set<string>();
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = `CD${randomBytes(3).toString("hex").toUpperCase()}`;
    if (reservedCodes.has(code)) continue;
    const taken = await sql<{ promo_code: string }>`select promo_code from lead_invites where upper(promo_code) = ${code} limit 1`;
    if (taken.length) continue;
    reservedCodes.add(code);
    return code;
  }
  const code = `CD${randomBytes(5).toString("hex").toUpperCase()}`;
  reservedCodes.add(code);
  return code;
}

async function assignExclusivePromoCodes(sql: Sql) {
  const notes = await sql<{ id: string; html: string; body: string; related_id: string }>`
    select id, coalesce(html, '') as html, coalesce(body, '') as body, coalesce(related_id, '') as related_id
    from notifications
    where audience = 'client' and step = 'lead_exclusive' and delivery = 'sent'
    order by created_at asc
  `;
  if (!notes.length) return;
  const invites = await sql<{ token: string; promo_code: string; used_at: string | null }>`
    select token, coalesce(promo_code, '') as promo_code, used_at from lead_invites
  `;
  const byToken = new Map(invites.map((invite) => [invite.token, invite]));
  const counts = new Map<string, number>();
  for (const invite of invites) {
    const code = invite.promo_code.trim().toUpperCase();
    if (!code) continue;
    counts.set(code, (counts.get(code) || 0) + 1);
  }
  const reserved = new Set(counts.keys());
  const groups = new Map<string, typeof notes>();
  for (const note of notes) {
    const token = /^[a-f0-9]{32,}$/i.test(note.related_id) ? note.related_id : note.html.match(/invite=([a-f0-9]{16,})/i)?.[1] || "";
    if (!token || !byToken.has(token)) continue;
    const group = groups.get(token) || [];
    group.push(note);
    groups.set(token, group);
  }
  for (const [token, group] of groups) {
    const invite = byToken.get(token);
    if (!invite || invite.used_at) continue;
    const current = invite.promo_code.trim().toUpperCase();
    if (current && (counts.get(current) || 0) <= 1) continue;
    const next = await uniqueExclusiveCode(sql, reserved);
    if (current) counts.set(current, (counts.get(current) || 1) - 1);
    counts.set(next, 1);
    invite.promo_code = next;
    await sql`update lead_invites set promo_code = ${next} where token = ${token} and used_at is null`;
    for (const note of group) {
      const html = current ? note.html.split(current).join(next) : note.html;
      const body = current ? note.body.split(current).join(next) : note.body;
      if (html !== note.html || body !== note.body) await sql`update notifications set html = ${html}, body = ${body} where id = ${note.id}`;
    }
  }
}

export const sendLeadHtr = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; copy?: import("@/lib/email-templates").HtrCopy | null; schedule?: boolean }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    const clip = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const copy = input.copy
      ? {
          subject: clip(input.copy.subject, 160),
          opening: clip(input.copy.opening, 900),
          offer: clip(input.copy.offer, 900),
          decline: clip(input.copy.decline, 900),
          closing: clip(input.copy.closing, 400),
        }
      : null;
    return { advisorId: input.advisorId, name, email, copy, cc: leadCc(input), schedule: Boolean(input.schedule) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { htrLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const letter = htrLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: settings.find((row) => row.key === "public_domain")?.value || "",
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      copy: data.copy,
      schedule: data.schedule,
      link: data.schedule ? await callScheduleLink(sql, data.email, data.name, advisor.name) : "",
    });
    await sendStep(sql, {
      step: data.schedule ? "lead_htr_call" : "lead_htr",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: data.advisorId,
      advisorId: data.advisorId,
    });
    await ensureCrmLeads(sql);
    await sql`update crm_leads set status = 'HTR' where lower(email) = ${data.email}`;
    return { ok: true as const };
  });

const CALL_TIMES = Array.from({ length: 21 }, (_, index) => {
  const hour = 8 + Math.floor(index / 2);
  const minute = index % 2 ? "30" : "00";
  const suffix = hour >= 12 ? "PM" : "AM";
  const shown = hour % 12 || 12;
  return `${shown}:${minute} ${suffix}`;
});

const CALL_ZONES = [
  ["America/New_York", "Eastern Time"],
  ["America/Chicago", "Central Time"],
  ["America/Denver", "Mountain Time"],
  ["America/Phoenix", "Arizona Time"],
  ["America/Los_Angeles", "Pacific Time"],
  ["America/Anchorage", "Alaska Time"],
  ["Pacific/Honolulu", "Hawaii Time"],
] as const;

function callZoneLabel(zone: string) {
  return CALL_ZONES.find((item) => item[0] === zone)?.[1] || zone;
}

async function ensureCallRequests(sql: Sql) {
  await sql`
    create table if not exists call_requests (
      token text primary key,
      email text not null,
      name text not null default '',
      phone text not null default '',
      call_on text not null default '',
      call_time text not null default '',
      note text not null default '',
      advisor_name text not null default '',
      created_at timestamptz not null default now(),
      submitted_at timestamptz
    )
  `;
  await sql`alter table call_requests add column if not exists time_zone text not null default ''`;
}

async function callScheduleLink(sql: Sql, email: string, name: string, advisorName: string) {
  await ensureCrmLeads(sql);
  await ensureCallRequests(sql);
  const token = randomBytes(24).toString("hex");
  const phones = await sql<{ phone: string }>`select phone from crm_leads where lower(email) = ${email} and phone <> '' order by received_at desc limit 1`;
  await sql`
    insert into call_requests (token, email, name, phone, advisor_name)
    values (${token}, ${email}, ${name}, ${phones[0]?.phone || ""}, ${advisorName})
  `;
  const { readPortalOrigin } = await import("@/lib/mail.server");
  const origin = (await readPortalOrigin(sql)).replace(/\/$/, "");
  if (!origin) throw new Error("Set the public site address before sending this email.");
  return `${origin}/call?token=${token}`;
}

export const getCallSchedule = createServerFn({ method: "GET" })
  .validator((input: { token?: string }) => ({ token: (input.token || "").trim() }))
  .handler(async ({ data }) => {
    if (data.token === "preview") return { name: "Client", phone: "", advisorName: "", callOn: "", callTime: "", timeZone: "", note: "", times: CALL_TIMES, zones: CALL_ZONES.map(([id, label]) => ({ id, label })), preview: true };
    if (!/^[a-f0-9]{48}$/.test(data.token)) throw new Error("This call link is not valid.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCallRequests(sql);
    const rows = await sql<{ name: string; phone: string; advisor_name: string; call_on: string; call_time: string; time_zone: string; note: string }>`
      select name, phone, advisor_name, call_on, call_time, coalesce(time_zone, '') as time_zone, note from call_requests where token = ${data.token} limit 1
    `;
    const row = rows[0];
    if (!row) throw new Error("This call link is not valid.");
    return { name: row.name, phone: row.phone, advisorName: row.advisor_name, callOn: row.call_on, callTime: row.call_time, timeZone: row.time_zone, note: row.note, times: CALL_TIMES, zones: CALL_ZONES.map(([id, label]) => ({ id, label })), preview: false };
  });

export const submitCallSchedule = createServerFn({ method: "POST" })
  .validator((input: { token?: string; phone?: string; callOn?: string; callTime?: string; timeZone?: string; note?: string }) => {
    const token = (input.token || "").trim();
    const phone = (input.phone || "").trim().replace(/\s+/g, " ").slice(0, 40);
    const callOn = (input.callOn || "").trim();
    const callTime = (input.callTime || "").trim();
    const timeZone = (input.timeZone || "").trim();
    const note = (input.note || "").trim().slice(0, 500);
    if (token !== "preview" && !/^[a-f0-9]{48}$/.test(token)) throw new Error("This call link is not valid.");
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) throw new Error("Enter the phone number for the call.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(callOn)) throw new Error("Choose the day for the call.");
    const earliest = new Date();
    earliest.setUTCDate(earliest.getUTCDate() - 1);
    if (callOn < earliest.toISOString().slice(0, 10)) throw new Error("Choose a current or future day.");
    if (!CALL_TIMES.includes(callTime)) throw new Error("Choose a time for the call.");
    if (!CALL_ZONES.some((zone) => zone[0] === timeZone)) throw new Error("Choose a time zone.");
    return { token, phone, callOn, callTime, timeZone, note };
  })
  .handler(async ({ data }) => {
    if (data.token === "preview") return { ok: true as const, preview: true };
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCallRequests(sql);
    const rows = await sql<{ email: string; name: string; advisor_name: string }>`
      select email, name, advisor_name from call_requests where token = ${data.token} limit 1
    `;
    const row = rows[0];
    if (!row) throw new Error("This call link is not valid.");
    await sql`
      update call_requests
      set phone = ${data.phone}, call_on = ${data.callOn}, call_time = ${data.callTime}, time_zone = ${data.timeZone}, note = ${data.note}, submitted_at = now()
      where token = ${data.token}
    `;
    const { sendTelegramNotice } = await import("@/lib/mail.server");
    const when = new Date(`${data.callOn}T12:00:00.000Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
    await sendTelegramNotice(sql, `Call requested by ${row.name}`, [`${row.name} (${row.email})`, `${when} at ${data.callTime} ${callZoneLabel(data.timeZone)}`, data.phone, row.advisor_name, data.note].filter(Boolean).join("\n")).catch(() => undefined);
    return { ok: true as const, preview: false };
  });

export const listCallRequests = createServerFn({ method: "GET" })
  .handler(async () => {
    const actor = await requireDesk();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCallRequests(sql);
    const rows = actor.role === "advisor"
      ? await sql<{ email: string; name: string; phone: string; call_on: string; call_time: string; time_zone: string; note: string; advisor_name: string; submitted_at: string | Date }>`
          select email, name, phone, call_on, call_time, coalesce(time_zone, '') as time_zone, note, advisor_name, submitted_at
          from call_requests
          where submitted_at is not null
            and lower(email) in (select lower(email) from crm_leads where advisor_id = ${actor.advisorId} and email <> '')
          order by submitted_at desc
          limit 40
        `
      : await sql<{ email: string; name: string; phone: string; call_on: string; call_time: string; time_zone: string; note: string; advisor_name: string; submitted_at: string | Date }>`
          select email, name, phone, call_on, call_time, coalesce(time_zone, '') as time_zone, note, advisor_name, submitted_at
          from call_requests
          where submitted_at is not null
          order by submitted_at desc
          limit 40
        `;
    return rows.map((row) => ({
      email: row.email,
      name: row.name,
      phone: row.phone,
      callOn: row.call_on,
      callTime: row.call_time,
      timeZone: callZoneLabel(row.time_zone),
      note: row.note,
      advisorName: row.advisor_name,
      submittedAt: new Date(row.submitted_at).toISOString(),
    }));
  });

export const sendLeadFollowup = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; copy?: import("@/lib/email-templates").FollowupCopy | null }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    const clip = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const copy = input.copy
      ? {
          subject: clip(input.copy.subject, 180),
          opening: clip(input.copy.opening, 900),
          proceed: clip(input.copy.proceed, 900),
          formTitle: clip(input.copy.formTitle, 180),
          expireTitle: clip(input.copy.expireTitle, 180),
          expire: clip(input.copy.expire, 600),
          time: clip(input.copy.time, 700),
          assist: clip(input.copy.assist, 700),
          urge: clip(input.copy.urge, 700),
          changeTitle: clip(input.copy.changeTitle, 180),
          change: clip(input.copy.change, 900),
          other: clip(input.copy.other, 900),
          thanks: clip(input.copy.thanks, 400),
          codeNote: clip(input.copy.codeNote, 400),
          promoCode: clip(input.copy.promoCode, 40),
        }
      : null;
    return { advisorId: input.advisorId, name, email, copy, cc: leadCc(input) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { followupLetter, makePromoCode } = await import("@/lib/email-templates");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
    const offer = await loadPromo(sql);
    const promoMonths = new Set(offer.tiers.flatMap((tier) => tier.months));
    const terms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms`;
    if (!terms.some((term) => promoMonths.has(Number(term.months)))) throw new Error("Add a promotional term before sending this letter.");
    await ensureCrmLeads(sql);
    const stored = await sql<{ process: string }>`
      select case when process = 'portal' then 'portal' else 'assisted' end as process
      from crm_leads
      where lower(email) = ${data.email}
      order by received_at desc
      limit 1
    `;
    const process = stored[0]?.process === "portal" ? "portal" as const : "assisted" as const;
    const supplied = (data.copy?.promoCode || "").trim().toUpperCase();
    const promoCode = /^CD(?!PROMO$)[A-Z2-9]{6}$/.test(supplied) ? supplied : makePromoCode();
    const { createLeadInvite, inviteApplicationUrl } = await import("@/lib/lead-invites.server");
    const token = await createLeadInvite(sql, { email: data.email, name: data.name, months: 0, promoCode, kind: "promo", process, advisor });
    const link = inviteApplicationUrl(origin, token);
    const letter = followupLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      copy: data.copy,
      promoCode,
      link,
    });
    await sendStep(sql, {
      step: "lead_followup",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      adminDetail: [promoCode ? `Promo code ${promoCode}` : "", link ? `Application ${link}` : ""].filter(Boolean).join("\n"),
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: data.advisorId,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

export const sendLeadPromoReminder = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; copy?: import("@/lib/email-templates").FollowupCopy | null }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    const clip = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const copy = input.copy
      ? {
          subject: clip(input.copy.subject, 160),
          opening: clip(input.copy.opening, 900),
          proceed: clip(input.copy.proceed, 900),
          formTitle: clip(input.copy.formTitle, 180),
          expireTitle: clip(input.copy.expireTitle, 180),
          expire: clip(input.copy.expire, 600),
          time: clip(input.copy.time, 700),
          assist: clip(input.copy.assist, 700),
          urge: clip(input.copy.urge, 700),
          changeTitle: clip(input.copy.changeTitle, 180),
          change: clip(input.copy.change, 900),
          other: clip(input.copy.other, 900),
          thanks: clip(input.copy.thanks, 400),
          codeNote: clip(input.copy.codeNote, 400),
          promoCode: clip(input.copy.promoCode, 40),
        }
      : null;
    return { advisorId: input.advisorId, name, email, copy, cc: leadCc(input) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { promoReminderLetter, makePromoCode } = await import("@/lib/email-templates");
    const { readEmailStyles } = await import("@/lib/mail.server");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
    const offer = await loadPromo(sql);
    const promoMonths = new Set(offer.tiers.flatMap((tier) => tier.months));
    const terms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms`;
    if (!terms.some((term) => promoMonths.has(Number(term.months)))) throw new Error("Add a promotional term before sending this letter.");
    await ensureCrmLeads(sql);
    const stored = await sql<{ process: string }>`
      select case when process = 'portal' then 'portal' else 'assisted' end as process
      from crm_leads
      where lower(email) = ${data.email}
      order by received_at desc
      limit 1
    `;
    const process = stored[0]?.process === "portal" ? "portal" as const : "assisted" as const;
    const supplied = (data.copy?.promoCode || "").trim().toUpperCase();
    const promoCode = /^CD(?!PROMO$)[A-Z2-9]{6}$/.test(supplied) ? supplied : makePromoCode();
    const { createLeadInvite, inviteApplicationUrl } = await import("@/lib/lead-invites.server");
    const token = await createLeadInvite(sql, { email: data.email, name: data.name, months: 0, promoCode, kind: "promo", process, advisor });
    const link = inviteApplicationUrl(origin, token);
    const letter = promoReminderLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      copy: data.copy,
      promoCode,
      link,
      trustCopy: (await readEmailStyles(sql)).trust,
    });
    await sendStep(sql, {
      step: "lead_promo_reminder",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      adminDetail: [promoCode ? `Promo code ${promoCode}` : "", link ? `Application ${link}` : ""].filter(Boolean).join("\n"),
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: token,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

export const sendLeadYearEnd = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    return { advisorId: input.advisorId, name, email, cc: leadCc(input) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    await deliverYearEnd(await getSql(), data);
    return { ok: true as const };
  });

async function deliverYearEnd(sql: Sql, data: { advisorId: string; name: string; email: string; cc?: string[] }) {
  const { yearEndLetter, makePromoCode } = await import("@/lib/email-templates");
  await sql`alter table advisors add column if not exists role text not null default ''`;
  await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
  const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
  const found = advisors[0];
  if (!found) throw new Error("Select an advisor.");
  const advisor = { ...found, personalPhone: found.personal_phone };
  if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
  const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
  const origin = settings.find((row) => row.key === "public_domain")?.value || "";
  if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
  const offer = await loadPromo(sql);
  const promoMonths = new Set(offer.tiers.flatMap((tier) => tier.months));
  const terms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms`;
  if (!terms.some((term) => promoMonths.has(Number(term.months)))) throw new Error("Add a promotional term before sending this letter.");
  await ensureCrmLeads(sql);
  const stored = await sql<{ process: string }>`
    select case when process = 'portal' then 'portal' else 'assisted' end as process
    from crm_leads
    where lower(email) = ${data.email}
    order by received_at desc
    limit 1
  `;
  const process = stored[0]?.process === "portal" ? "portal" as const : "assisted" as const;
  const promoCode = makePromoCode();
  const { createLeadInvite, inviteApplicationUrl } = await import("@/lib/lead-invites.server");
  const token = await createLeadInvite(sql, { email: data.email, name: data.name, months: 0, promoCode, kind: "promo", process, advisor });
  const link = inviteApplicationUrl(origin, token);
  const letter = yearEndLetter({
    leadName: data.name,
    company: await readCompanyName(sql),
    advisor,
    logo: settings.find((row) => row.key === "email_logo")?.value || null,
    portalUrl: origin,
    companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
    promoCode,
    link,
  });
  await sendStep(sql, {
    step: "lead_year_end",
    clientEmail: data.email,
    cc: data.cc,
    clientName: data.name,
    detail: letter.text,
    adminDetail: [promoCode ? `Promo code ${promoCode}` : "", link ? `Application ${link}` : ""].filter(Boolean).join("\n"),
    extraHtml: letter.html,
    subject: letter.subject,
    replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
    replyName: advisor.name,
    fromAddress: advisor.mailbox,
    relatedId: token,
    advisorId: data.advisorId,
  });
  await releaseOpen(sql, data.email);
}

export const sendYearEndToOpens = createServerFn({ method: "POST" })
  .validator((input: { advisorId?: string; from?: string; to?: string }) => {
    const from = (input.from || "").trim();
    const to = (input.to || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) throw new Error("Choose a start and end date.");
    if (from > to) throw new Error("The start date is after the end date.");
    const end = new Date(`${to}T00:00:00Z`);
    end.setUTCDate(end.getUTCDate() + 1);
    return { advisorId: (input.advisorId || "").slice(0, 80), from: `${from}T00:00:00Z`, to: end.toISOString(), labelFrom: from, labelTo: to };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const opens = await readIntroOpens(sql, false, { from: data.from, to: data.to, limit: 1000 });
    const rows = data.advisorId === "none"
      ? []
      : data.advisorId
        ? opens.filter((row) => row.advisorId === data.advisorId)
        : opens;
    let sent = 0;
    let skipped = 0;
    const failed: string[] = [];
    for (const row of rows) {
      if (!row.advisorId || !row.email || row.name.trim().length < 2) {
        skipped += 1;
        continue;
      }
      try {
        await deliverYearEnd(sql, { advisorId: row.advisorId, name: row.name, email: row.email });
        sent += 1;
      } catch (caught) {
        failed.push(`${row.name}: ${caught instanceof Error && caught.message ? caught.message : "could not be sent"}`);
      }
    }
    return { sent, skipped, failed };
  });

export const sendLeadAccountReady = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; amount: string; apy: string; months: number }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    const amount = input.amount.trim();
    const apy = input.apy.trim().replace(/\s*APY/i, "");
    const months = Math.round(Number(input.months));
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    const cleaned = amount.replace(/[$\s]/g, "");
    const grouped = cleaned.includes(",") ? /^\d{1,3}(,\d{3})+(\.\d{1,2})?$/ : /^\d+(\.\d{1,2})?$/;
    const dollars = grouped.test(cleaned) ? Number(cleaned.replace(/,/g, "")) : NaN;
    if (!Number.isFinite(dollars) || dollars <= 0) throw new Error("Enter the account amount, such as 500,000.");
    if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error("Enter the rate, such as 5.5%.");
    if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error("Enter a term between 1 and 120 months.");
    return { advisorId: input.advisorId, name, email, amount, apy: apy.endsWith("%") ? apy : `${apy}%`, months, cc: leadCc(input) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { accountReadyLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    const submitted = await sql<{ id: string }>`select id from applications where lower(email) = ${data.email} limit 1`;
    if (!submitted[0]) throw new Error("This lead has not submitted an application.");
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    const letter = accountReadyLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      amount: data.amount,
      apy: data.apy,
      months: data.months,
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
    });
    await sendStep(sql, {
      step: "lead_account_ready",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      adminDetail: `${data.amount} · ${data.apy} · ${data.months}-month`,
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: data.advisorId,
      advisorId: data.advisorId,
    });
    return { ok: true as const };
  });

export const applicationAccountTerms = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => {
    const email = requireLeadEmails(input.email);
    return { email };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const { matchTier, parseApy, parseDollarAmount } = await import("@/lib/promo");
    const sql = await getSql();
    const rows = await sql<{ payload: ApplicationPayload | string }>`
      select payload from applications
      where lower(email) = ${data.email}
      order by submitted_at desc
      limit 1
    `;
    const payload = rows[0] ? (typeof rows[0].payload === "string" ? JSON.parse(rows[0].payload) as ApplicationPayload : rows[0].payload) : null;
    if (!payload) return { amount: "", apy: "", months: 0 };
    const months = Math.round(Number(payload.preferredTerm));
    const amount = (payload.preferredAmount || "").trim();
    const locked = (payload.exclusiveApy || payload.cdarsApy || "").trim();
    if (locked) return { amount, apy: locked, months: Number.isFinite(months) ? months : 0 };
    if (!Number.isFinite(months) || months < 1) return { amount, apy: "", months: 0 };
    const terms = await sql<{ apy: string }>`select apy from cd_terms where months = ${months} order by featured desc, sort_order asc limit 1`;
    const base = terms[0]?.apy || "";
    const dollars = parseDollarAmount(amount) ?? Number(String(amount).replace(/[^0-9.]/g, ""));
    const offer = await loadPromo(sql);
    const tier = Number.isFinite(dollars) ? matchTier(offer, months, dollars) : null;
    if (!base) return { amount, apy: "", months };
    const final = parseApy(base) * 100 + (tier?.bonusPercent || 0);
    const digits = Math.round(final * 1000) % 10 === 0 ? 2 : 3;
    return { amount, apy: `${final.toFixed(digits)}%`, months };
  });

async function readCdarsRates(sql: Sql): Promise<CdarsRate[]> {
  const rows = await sql<{ value: string }>`select value from site_settings where key = 'cdars_rates'`;
  let parsed: { months: number; apy: string }[] = [];
  try {
    parsed = JSON.parse(rows[0]?.value || "[]");
  } catch {
    parsed = [];
  }
  return normalizeCdarsRates(Array.isArray(parsed) ? parsed : []);
}

async function writeCdarsRates(sql: Sql, rates: CdarsRate[]) {
  const ready = normalizeCdarsRates(rates);
  if (!cdarsRatesReady(ready)) throw new Error("Enter an APY for the 1-, 3-, 6-, and 12-month CDARS terms.");
  await saveSetting(sql, "cdars_rates", JSON.stringify(ready));
  return ready;
}

export const getCdarsRates = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  return readCdarsRates(await getSql());
});

async function readCdarsIntroSheet(sql: Sql) {
  const rows = await sql<{ value: string }>`select value from site_settings where key = 'cdars_intro_rates'`;
  if (!rows[0]) return { note: CDARS_INTRO_NOTE, rates: DEFAULT_CDARS_INTRO_RATES };
  try {
    const parsed = JSON.parse(rows[0].value) as { note?: string; rates?: { months: number; apy: string }[] };
    return {
      note: cdarsIntroNote(parsed.note).slice(0, 400),
      rates: normalizeCdarsIntroRates(parsed.rates),
    };
  } catch {
    return { note: CDARS_INTRO_NOTE, rates: DEFAULT_CDARS_INTRO_RATES };
  }
}

export const getCdarsIntroRates = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  return readCdarsIntroSheet(await getSql());
});

export const saveCdarsIntroRates = createServerFn({ method: "POST" })
  .validator((input: { note?: string; rates?: { months: number; apy: string }[] }) => ({
    note: String(input.note || "").trim().slice(0, 400),
    rates: normalizeCdarsIntroRates(input.rates),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const sheet = { note: data.note || CDARS_INTRO_NOTE, rates: data.rates };
    await saveSetting(sql, "cdars_intro_rates", JSON.stringify(sheet));
    return sheet;
  });

export const sendLeadCdars = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; rates?: { months: number; apy: string }[] }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    const rates = input.rates ? normalizeCdarsRates(input.rates) : null;
    if (rates && !cdarsRatesReady(rates)) throw new Error("Enter an APY for the 1-, 3-, 6-, and 12-month CDARS terms.");
    return { advisorId: input.advisorId, name, email, rates, cc: leadCc(input) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { cdarsLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const rates = data.rates ? await writeCdarsRates(sql, data.rates) : await readCdarsRates(sql);
    if (!cdarsRatesReady(rates)) throw new Error("Set the 1-, 3-, 6-, and 12-month CDARS rates before sending.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
    await ensureCrmLeads(sql);
    const stored = await sql<{ process: string }>`
      select case when process = 'portal' then 'portal' else 'assisted' end as process
      from crm_leads where lower(email) = ${data.email} order by received_at desc limit 1
    `;
    const process = stored[0]?.process === "portal" ? "portal" as const : "assisted" as const;
    const { createLeadInvite, inviteApplicationUrl } = await import("@/lib/lead-invites.server");
    const token = await createLeadInvite(sql, { email: data.email, name: data.name, months: 0, promoCode: "", kind: "cdars", process, advisor });
    const link = inviteApplicationUrl(origin, token);
    const letter = cdarsLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      terms: rates,
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      link,
    });
    await sendStep(sql, {
      step: "lead_cdars",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      adminDetail: ["CDARS application", ...rates.map((rate) => `${rate.months}-month ${rate.apy}`), link].join("\n"),
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: token,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

export const sendLeadCdarsIntro = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    return { advisorId: input.advisorId, name, email, cc: leadCc(input) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { cdarsIntroLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const sheet = await readCdarsIntroSheet(sql);
    if (!sheet.rates.length) throw new Error("Add at least one CDARS intro rate in Rates and promo.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email. The icons are loaded from that address.");
    const letter = cdarsIntroLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      terms: sheet.rates,
      rateNote: sheet.note,
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
    });
    await sendStep(sql, {
      step: "lead_cdars_intro",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      adminDetail: ["CDARS introduction", ...sheet.rates.map((rate) => `${rate.months}-month ${rate.apy}`)].join("\n"),
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: data.advisorId,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

async function readBrokeredOffers(sql: Sql) {
  const { WEALTH_OFFERS, normalizeBrokeredOffers } = await import("@/lib/wealth-letter");
  const rows = await sql<{ value: string }>`select value from site_settings where key = 'brokered_offers'`;
  if (!rows[0]) return WEALTH_OFFERS;
  try {
    return normalizeBrokeredOffers(JSON.parse(rows[0].value || "[]"), false);
  } catch {
    return WEALTH_OFFERS;
  }
}

export const getBrokeredOffers = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  return readBrokeredOffers(await getSql());
});

export const saveBrokeredOffers = createServerFn({ method: "POST" })
  .validator((input: { offers?: unknown }) => ({ offers: Array.isArray(input.offers) ? input.offers : [] }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const { normalizeBrokeredOffers } = await import("@/lib/wealth-letter");
    const sql = await getSql();
    const offers = normalizeBrokeredOffers(data.offers, false);
    if (!offers.length) throw new Error("Add at least one bank, with an APY.");
    await saveSetting(sql, "brokered_offers", JSON.stringify(offers));
    return offers;
  });

export const sendLeadWealth = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; cc?: string; offers?: unknown }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    return { advisorId: input.advisorId, name, email, cc: leadCc(input), offers: Array.isArray(input.offers) ? input.offers : null };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { wealthIntroLetter, normalizeBrokeredOffers } = await import("@/lib/wealth-letter");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const offers = data.offers ? normalizeBrokeredOffers(data.offers, false) : await readBrokeredOffers(sql);
    if (!offers.length) throw new Error("Add at least one brokered bank offer.");
    if (data.offers) await saveSetting(sql, "brokered_offers", JSON.stringify(offers));
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
    const terms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms order by months asc`;
    const promo = await loadPromo(sql);
    const { createLeadInvite, inviteOnboardingUrl } = await import("@/lib/lead-invites.server");
    const token = await createLeadInvite(sql, { email: data.email, name: data.name, months: 0, promoCode: "", kind: "wealth", process: "assisted", advisor });
    const link = inviteOnboardingUrl(origin, token);
    const callLink = await callScheduleLink(sql, data.email, data.name, advisor.name);
    const letter = wealthIntroLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      advisor,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      link,
      callLink,
      offers,
      terms: terms.map((term) => ({ months: Number(term.months), apy: term.apy })),
      promo,
    });
    await sendStep(sql, {
      step: "lead_wealth",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      adminDetail: ["Brokered CD", ...offers.map((offer) => `${offer.bank} ${offer.term} ${offer.apy}`), link].filter(Boolean).join("\n"),
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: token,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

export const sendLeadExclusiveApplication = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; months: number; apy: string; process?: "assisted" | "portal" }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    const months = Math.round(Number(input.months));
    const apy = input.apy.trim().replace(/\s*APY/i, "");
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error("Enter a term between 1 and 120 months.");
    if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error("Enter the exclusive rate, such as 5.25%.");
    return { advisorId: input.advisorId, name, email, months, apy: apy.endsWith("%") ? apy : `${apy}%`, process: input.process === "portal" ? "portal" as const : "assisted" as const, cc: leadCc(input) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { applicationLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
    await ensureCrmLeads(sql);
    const stored = await sql<{ process: string }>`
      select case when process = 'portal' then 'portal' else 'assisted' end as process
      from crm_leads
      where lower(email) = ${data.email}
      order by received_at desc
      limit 1
    `;
    const process = stored[0]?.process === "portal" ? "portal" as const : stored[0] ? "assisted" as const : data.process;
    const { createLeadInvite, inviteApplicationUrl } = await import("@/lib/lead-invites.server");
    const token = await createLeadInvite(sql, { email: data.email, name: data.name, months: data.months, promoCode: "", kind: "exclusive", exclusiveApy: data.apy, process, advisor });
    const link = inviteApplicationUrl(origin, token);
    const types = await sql<{ minimum_investment: string }>`select minimum_investment from investment_types where id = 'cd'`;
    const letter = applicationLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      months: data.months,
      apy: data.apy,
      offer: await loadPromo(sql),
      advisor,
      minimum: types[0]?.minimum_investment,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      link,
      variant: "exclusive",
    });
    await sendStep(sql, {
      step: "lead_application",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      adminDetail: [`Exclusive ${data.months}-month at ${data.apy}`, "This term and rate are only on this client's application.", link].filter(Boolean).join("\n"),
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: token,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

export const sendLeadApplication = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; name: string; email: string; months: number; kind?: "custom" | "promo"; process?: "assisted" | "portal"; copy?: ApplicationCopy | null; rateMonths?: number[] }) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const email = requireLeadEmails(input.email);
    const kind = input.kind === "promo" ? "promo" : "custom";
    const months = kind === "promo" ? 0 : Number(input.months);
    if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
    if (!input.advisorId) throw new Error("Select an advisor.");
    if (kind === "custom" && (!Number.isFinite(months) || months <= 0)) throw new Error("Choose a certificate term.");
    const clip = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const copy = input.copy
      ? {
          subject: clip(input.copy.subject, 140),
          headline: clip(input.copy.headline, 180),
          hope: clip(input.copy.hope, 240),
          ready: clip(input.copy.ready, 800),
          instruction: clip(input.copy.instruction, 400),
          codeNote: clip(input.copy.codeNote, 400),
          followUp: clip(input.copy.followUp, 800),
          thanks: clip(input.copy.thanks, 400),
          promoCode: clip(input.copy.promoCode, 40),
        }
      : null;
    return { advisorId: input.advisorId, name, email, months, kind, process: input.process === "portal" ? "portal" as const : "assisted" as const, copy, cc: leadCc(input), rateMonths: cleanRateMonths(input.rateMonths) };
  })
  .handler(async ({ data }) => {
    await requireOwnLead(data.advisorId, data.email);
    const { getSql } = await import("@/lib/db");
    const { applicationLetter } = await import("@/lib/email-templates");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone from advisors where id = ${data.advisorId}`;
    const found = advisors[0];
    if (!found) throw new Error("Select an advisor.");
    const advisor = { ...found, personalPhone: found.personal_phone };
    if (!advisor.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
    const allTerms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms order by months asc`;
    const types = await sql<{ minimum_investment: string }>`select minimum_investment from investment_types where id = 'cd'`;
    const offer = await loadPromo(sql);
    const promoMonths = new Set(offer.tiers.flatMap((tier) => tier.months));
    const promoTerms = allTerms.filter((term) => promoMonths.has(Number(term.months))).map((term) => ({ months: Number(term.months), apy: term.apy }));
    const shownPromo = data.rateMonths.length ? promoTerms.filter((term) => data.rateMonths.includes(term.months)) : promoTerms;
    const chosen = allTerms.find((term) => Number(term.months) === data.months);
    if (data.kind === "promo" && !shownPromo.length) throw new Error("Select at least one promotional term.");
    if (data.kind === "custom" && !chosen) throw new Error("Choose a certificate term.");
    if (data.kind === "custom" && promoMonths.has(data.months)) throw new Error("Choose a term that is not on promotion.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
    const { createLeadInvite, inviteApplicationUrl } = await import("@/lib/lead-invites.server");
    await ensureCrmLeads(sql);
    const stored = await sql<{ process: string }>`
      select case when process = 'portal' then 'portal' else 'assisted' end as process
      from crm_leads
      where lower(email) = ${data.email}
      order by received_at desc
      limit 1
    `;
    const process = stored[0]?.process === "portal" ? "portal" as const : stored[0] ? "assisted" as const : data.process;
    const kind = data.kind === "promo" ? "promo" : "custom";
    const promoCode = kind === "promo" ? data.copy?.promoCode || `CD${randomBytes(3).toString("hex").toUpperCase()}` : data.copy?.promoCode || "";
    const token = await createLeadInvite(sql, { email: data.email, name: data.name, months: data.months, promoCode, kind, process, advisor, promoTerms: kind === "promo" ? shownPromo.map((term) => term.months) : [] });
    const link = inviteApplicationUrl(origin, token);
    const letter = applicationLetter({
      leadName: data.name,
      company: await readCompanyName(sql),
      months: kind === "promo" ? 0 : data.months,
      apy: chosen?.apy || "",
      terms: kind === "promo" ? shownPromo : undefined,
      offer,
      advisor,
      minimum: types[0]?.minimum_investment,
      logo: settings.find((row) => row.key === "email_logo")?.value || null,
      portalUrl: origin,
      companyPhone: settings.find((row) => row.key === "company_phone")?.value || "",
      link,
      variant: kind,
      copy: data.copy ? { ...data.copy, promoCode } : { subject: "", headline: "", hope: "", ready: "", instruction: "", codeNote: "", followUp: "", thanks: "", promoCode },
    });
    await sendStep(sql, {
      step: kind === "promo" ? "lead_promo" : "lead_application",
      clientEmail: data.email,
      cc: data.cc,
      clientName: data.name,
      detail: letter.text,
      adminDetail: [kind === "promo" ? "Promotional application — client chooses the term" : `${data.months}-month certificate`, promoCode ? `Promo code ${promoCode}` : "", "Application", link].filter(Boolean).join("\n"),
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: token,
      advisorId: data.advisorId,
    });
    await releaseOpen(sql, data.email);
    return { ok: true as const };
  });

export const resendOpenApplication = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => {
    const email = (input.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That open has no email.");
    return { email };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`alter table lead_invites add column if not exists advisor_role text not null default ''`;
    await sql`alter table lead_invites add column if not exists advisor_personal_phone text not null default ''`;
    await sql`alter table lead_invites add column if not exists exclusive_apy text not null default ''`;
    await sql`alter table lead_invites add column if not exists process text not null default 'portal'`;
    const invites = await sql<{ name: string; months: number; promo_code: string; kind: string; process: string; exclusive_apy: string; promo_terms: string; advisor_name: string; advisor_email: string; advisor_mailbox: string; advisor_phone: string; advisor_role: string; advisor_personal_phone: string }>`
      select name, months, promo_code, kind, coalesce(process, 'assisted') as process, coalesce(exclusive_apy, '') as exclusive_apy, coalesce(promo_terms, '') as promo_terms, advisor_name, advisor_email, coalesce(advisor_mailbox, '') as advisor_mailbox, coalesce(advisor_phone, '') as advisor_phone, coalesce(advisor_role, '') as advisor_role, coalesce(advisor_personal_phone, '') as advisor_personal_phone
      from lead_invites
      where lower(email) = ${data.email}
      order by created_at desc
      limit 1
    `;
    const invite = invites[0];
    if (!invite) throw new Error("This lead has no application to resend. Send one from Emails first.");
    const notes = await sql<{ advisor_id: string }>`
      select coalesce(advisor_id, '') as advisor_id
      from notifications
      where audience = 'client'
        and lower(recipient) = ${data.email}
        and step in ('lead_application', 'lead_promo', 'lead_followup', 'lead_promo_reminder', 'lead_cdars')
        and delivery = 'sent'
      order by created_at desc
      limit 1
    `;
    const note = notes[0];
    const advisors = await sql<{ id: string; name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`
      select id, name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone
      from advisors
      where id = ${note?.advisor_id || ""} or (${invite.advisor_mailbox} <> '' and lower(mailbox) = lower(${invite.advisor_mailbox}))
      order by case when id = ${note?.advisor_id || ""} then 0 else 1 end
      limit 1
    `;
    const advisor = advisors[0];
    const mailbox = advisor?.mailbox?.trim() || invite.advisor_mailbox.trim();
    if (!mailbox) throw new Error("Add this advisor's verified mailbox before resending.");
    const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_phone')`;
    const origin = settings.find((row) => row.key === "public_domain")?.value || "";
    if (!/^https?:\/\//i.test(origin.trim())) throw new Error("Set the public domain in Settings before sending this email.");
    const mailAdvisor = {
      name: advisor?.name || invite.advisor_name,
      phone: advisor?.phone || invite.advisor_phone,
      email: advisor?.email || invite.advisor_email,
      mailbox,
      role: advisor?.role || invite.advisor_role,
      personalPhone: advisor?.personal_phone || invite.advisor_personal_phone,
    };
    const { createLeadInvite, inviteApplicationUrl } = await import("@/lib/lead-invites.server");
    const process = invite.process === "portal" ? "portal" as const : "assisted" as const;
    const kind = invite.kind === "custom" || invite.kind === "exclusive" || invite.kind === "cdars" || invite.kind === "promo" ? invite.kind : "promo";
    const savedTerms = String(invite.promo_terms || "").split(",").map((item) => Number(item)).filter((month) => Number.isInteger(month) && month > 0);
    const token = await createLeadInvite(sql, {
      email: data.email,
      name: invite.name || data.email,
      months: Number(invite.months) || 0,
      promoCode: invite.promo_code || "",
      kind,
      process,
      exclusiveApy: invite.exclusive_apy || "",
      promoTerms: savedTerms,
      advisor: mailAdvisor,
    });
    const link = inviteApplicationUrl(origin, token);
    const company = await readCompanyName(sql);
    const logo = settings.find((row) => row.key === "email_logo")?.value || null;
    const companyPhone = settings.find((row) => row.key === "company_phone")?.value || "";
    let step: MailStep = kind === "custom" || kind === "exclusive" ? "lead_application" : kind === "cdars" ? "lead_cdars" : "lead_promo";
    let subject = "";
    let text = "";
    let html = "";
    if (kind === "cdars") {
      const { cdarsLetter } = await import("@/lib/email-templates");
      const letter = cdarsLetter({ leadName: invite.name || data.email, company, advisor: mailAdvisor, logo, portalUrl: origin, companyPhone, link, terms: await readCdarsRates(sql) });
      subject = letter.subject;
      text = letter.text;
      html = letter.html;
    } else {
      const offer = await loadPromo(sql);
      const allTerms = await sql<{ apy: string; months: number }>`select apy, months from cd_terms order by months asc`;
      const promoMonths = new Set(offer.tiers.flatMap((tier) => tier.months));
      const months = Number(invite.months) || 0;
      const chosen = allTerms.find((term) => Number(term.months) === months);
      const { applicationLetter } = await import("@/lib/email-templates");
      const letter = applicationLetter({
        leadName: invite.name || data.email,
        company,
        months: kind === "promo" && months <= 0 ? 0 : months,
        apy: kind === "exclusive" ? invite.exclusive_apy : chosen?.apy || "",
        terms: kind === "promo" ? allTerms.filter((term) => promoMonths.has(Number(term.months)) && (!savedTerms.length || savedTerms.includes(Number(term.months)))).map((term) => ({ months: Number(term.months), apy: term.apy })) : undefined,
        offer,
        advisor: mailAdvisor,
        logo,
        portalUrl: origin,
        companyPhone,
        link,
        variant: kind === "custom" ? "custom" : kind === "exclusive" ? "exclusive" : "promo",
        copy: { subject: "", headline: "", hope: "", ready: "", instruction: "", codeNote: "", followUp: "", thanks: "", promoCode: invite.promo_code },
      });
      subject = letter.subject;
      text = letter.text;
      html = letter.html;
    }
    const { sendFromMailbox, sendTelegramNotice } = await import("@/lib/mail.server");
    const sent = await sendFromMailbox(sql, {
      to: data.email,
      subject,
      text: text || subject,
      html,
      fromAddress: mailbox,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailAdvisor.email) ? mailAdvisor.email : mailbox,
      replyName: mailAdvisor.name,
    });
    if (sent.delivery !== "sent") throw new Error(sent.error || "The application email was not sent.");
    await sql`
      insert into notifications (id, audience, recipient, step, subject, body, html, related_id, delivery, resend_id, mail_status, mail_provider, advisor_id)
      values (${crypto.randomUUID()}, 'client', ${data.email}, ${step}, ${subject}, ${text}, ${html}, ${token}, 'sent', ${sent.messageId}, 'sent', ${sent.provider}, ${advisor?.id || note?.advisor_id || ""})
    `;
    await sendTelegramNotice(sql, `New application link sent to ${invite.name || data.email}`, [data.email, subject, link].filter(Boolean).join("\n"));
    return { ok: true as const, link };
  });

async function ensureCrmLeads(sql: Sql) {
  await sql`
    create table if not exists crm_leads (
      id text primary key,
      name text not null,
      email text not null default '',
      phone text not null default '',
      amount text not null default '',
      term text not null default '',
      objective text not null default '',
      liquidity text not null default '',
      source text not null default '',
      received_at timestamptz not null default now(),
      created_at timestamptz not null default now()
    )
  `;
  await sql`alter table crm_leads add column if not exists perfex_id text not null default ''`;
  await sql`alter table crm_leads add column if not exists status text not null default ''`;
  await sql`alter table crm_leads add column if not exists notes text not null default ''`;
  await sql`alter table crm_leads add column if not exists notes_at timestamptz`;
  await sql`alter table crm_leads add column if not exists advisor_id text not null default ''`;
  await sql`alter table crm_leads add column if not exists process text not null default 'assisted'`;
  await sql`alter table crm_leads add column if not exists lead_number text not null default ''`;
  const mail = await sql<{ ok: string | null }>`select to_regclass('notifications')::text as ok`;
  if (mail[0]?.ok) {
    await sql`
      update crm_leads
      set status = 'HTR'
      where status is distinct from 'HTR'
        and email <> ''
        and lower(email) in (select lower(recipient) from notifications where step in ('lead_htr', 'lead_htr_call') and delivery = 'sent')
    `;
  }
}

export type CrmLead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  amount: string;
  term: string;
  objective: string;
  liquidity: string;
  source: string;
  status: string;
  advisorId: string;
  process: "assisted" | "portal";
  leadNumber: string;
  receivedAt: string;
};

export type LeadPage = {
  rows: CrmLead[];
  total: number;
  page: number;
  pageSize: number;
  sources: string[];
  statuses: string[];
  focus: CrmLead | null;
};

const LEAD_PAGE_SIZE = 25;

function leadSortKey(input?: string) {
  return input === "number" || input === "name" || input === "status" || input === "advisor" || input === "deal" ? input : "";
}

function leadOrderSql(sort: string, direction: "asc" | "desc", alias = "") {
  const col = (name: string) => (alias ? `${alias}.${name}` : name);
  const way = direction === "asc" ? "asc" : "desc";
  const blank = (expr: string) => `case when coalesce(${expr}, '') = '' then 1 else 0 end`;
  if (sort === "number") return `${blank(col("lead_number"))}, case when ${col("lead_number")} ~ '^[0-9]+$' then lpad(${col("lead_number")}, 12, '0') else lower(${col("lead_number")}) end ${way}, ${col("received_at")} desc`;
  if (sort === "name") return `${blank(col("name"))}, lower(${col("name")}) ${way}, ${col("received_at")} desc`;
  if (sort === "status") return `${blank(col("status"))}, lower(${col("status")}) ${way}, lower(${col("name")}) asc`;
  if (sort === "deal") return `${col("process")} ${way}, lower(${col("name")}) asc`;
  if (sort === "advisor") {
    const advisorName = alias ? `lower(${alias === "l" ? "a" : alias}.name)` : `coalesce((select lower(name) from advisors where advisors.id = ${col("advisor_id")}), '')`;
    return `${blank(col("advisor_id"))}, ${advisorName} ${way}, lower(${col("name")}) asc`;
  }
  return `${col("received_at")} desc, ${col("created_at")} desc`;
}

export const listCrmLeads = createServerFn({ method: "GET" })
  .validator((input: { page?: number; query?: string; source?: string; status?: string; advisorId?: string; from?: string; to?: string; withEmail?: boolean; focusId?: string; sort?: string; direction?: string } | undefined) => {
    const page = Math.min(10000, Math.max(1, Math.floor(Number(input?.page) || 1)));
    const query = (input?.query || "").trim().replace(/[%_]/g, "").slice(0, 80);
    const source = (input?.source || "").trim().slice(0, 80);
    const status = (input?.status || "").trim().slice(0, 80);
    const advisorId = (input?.advisorId || "").trim().slice(0, 80);
    const from = /^\d{4}-\d{2}-\d{2}$/.test(input?.from || "") ? input?.from || "" : "";
    const to = /^\d{4}-\d{2}-\d{2}$/.test(input?.to || "") ? input?.to || "" : "";
    return { page, query, source, status, advisorId, from, to, withEmail: Boolean(input?.withEmail), focusId: (input?.focusId || "").slice(0, 80), sort: leadSortKey(input?.sort), direction: input?.direction === "asc" ? "asc" as const : "desc" as const };
  })
  .handler(async ({ data }): Promise<LeadPage> => {
    const actor = await requireDesk();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    const where: string[] = [];
    const params: unknown[] = [];
    if (actor.role === "advisor") {
      params.push(actor.advisorId);
      where.push(`advisor_id = $${params.length}`);
    }
    if (data.query) {
      params.push(`%${data.query.toLowerCase()}%`);
      const mark = `$${params.length}`;
      where.push(`(name ilike ${mark} or phone ilike ${mark} or lead_number ilike ${mark} or exists (select 1 from regexp_split_to_table(lower(email), '\\s*[,;]\\s*') as address where address <> '' and address ilike ${mark}))`);
    }
    if (data.source) {
      params.push(data.source);
      where.push(`source = $${params.length}`);
    }
    if (data.status) {
      params.push(data.status);
      where.push(`status = $${params.length}`);
    }
    if (data.advisorId) {
      params.push(data.advisorId);
      where.push(`advisor_id = $${params.length}`);
    }
    if (data.from) {
      params.push(`${data.from}T00:00:00.000Z`);
      where.push(`received_at >= $${params.length}`);
    }
    if (data.to) {
      const end = new Date(`${data.to}T00:00:00.000Z`);
      end.setUTCDate(end.getUTCDate() + 1);
      params.push(end.toISOString());
      where.push(`received_at < $${params.length}`);
    }
    if (data.withEmail) where.push(`email <> ''`);
    const clause = where.length ? `where ${where.join(" and ")}` : "";
    const counted = await sql.query<{ count: number }>(`select count(*)::int as count from crm_leads ${clause}`, params);
    const total = Number(counted[0]?.count || 0);
    const pageCount = Math.max(1, Math.ceil(total / LEAD_PAGE_SIZE));
    const page = Math.min(data.page, pageCount);
    const offset = (page - 1) * LEAD_PAGE_SIZE;
    const rows = await sql.query<{
      id: string;
      name: string;
      email: string;
      phone: string;
      amount: string;
      term: string;
      objective: string;
      liquidity: string;
      source: string;
      status: string;
      perfex_id: string;
      advisor_id: string;
      process: string;
      lead_number: string;
      received_at: string | Date;
    }>(
      `select id, name, email, phone, amount, term, objective, liquidity, source, coalesce(status, '') as status, coalesce(lead_number, '') as lead_number, coalesce(perfex_id, '') as perfex_id, coalesce(advisor_id, '') as advisor_id, case when process = 'portal' then 'portal' else 'assisted' end as process, received_at
       from crm_leads ${clause}
       order by ${leadOrderSql(data.sort, data.direction)}
       limit $${params.length + 1} offset $${params.length + 2}`,
      [...params, LEAD_PAGE_SIZE, offset],
    );
    const sources = await sql.query<{ source: string }>(
      actor.role === "advisor"
        ? `select distinct source from crm_leads where source <> '' and advisor_id = $1 order by source limit 200`
        : `select distinct source from crm_leads where source <> '' order by source limit 200`,
      actor.role === "advisor" ? [actor.advisorId] : [],
    );
    const statuses = await sql.query<{ status: string }>(
      actor.role === "advisor"
        ? `select distinct status from crm_leads where status <> '' and advisor_id = $1 order by status limit 100`
        : `select distinct status from crm_leads where status <> '' order by status limit 100`,
      actor.role === "advisor" ? [actor.advisorId] : [],
    );
    const focused = data.focusId
      ? await sql.query<{ id: string; name: string; email: string; phone: string; amount: string; term: string; objective: string; liquidity: string; source: string; status: string; perfex_id: string; advisor_id: string; process: string; lead_number: string; received_at: string | Date }>(
          `select id, name, email, phone, amount, term, objective, liquidity, source, coalesce(status, '') as status, coalesce(lead_number, '') as lead_number, coalesce(perfex_id, '') as perfex_id, coalesce(advisor_id, '') as advisor_id, case when process = 'portal' then 'portal' else 'assisted' end as process, received_at from crm_leads where id = $1${actor.role === "advisor" ? " and advisor_id = $2" : ""} limit 1`,
          actor.role === "advisor" ? [data.focusId, actor.advisorId] : [data.focusId],
        )
      : [];
    return {
      rows: rows.map(mapCrmLead),
      total,
      page,
      pageSize: LEAD_PAGE_SIZE,
      sources: sources.map((row) => row.source),
      statuses: statuses.map((row) => row.status),
      focus: focused[0] ? mapCrmLead(focused[0]) : null,
    };
  });

function mapCrmLead(row: { id: string; name: string; email: string; phone: string; amount: string; term: string; objective: string; liquidity: string; source: string; status?: string; advisor_id?: string; process?: string; lead_number?: string; received_at: string | Date }): CrmLead {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    amount: row.amount,
    term: row.term,
    objective: row.objective,
    liquidity: row.liquidity,
    source: row.source,
    status: row.status || "",
    advisorId: row.advisor_id || "",
    process: row.process === "portal" ? "portal" : "assisted",
    leadNumber: row.lead_number || "",
    receivedAt: new Date(row.received_at).toISOString(),
  };
}

export type LeadMailRow = {
  id: string;
  sentAt: string;
  name: string;
  email: string;
  phone: string;
  amount: string;
  term: string;
  step: string;
  subject: string;
  status: string;
  delivery: string;
  advisorId: string;
  advisorName: string;
};

export const listLeadMailReport = createServerFn({ method: "GET" })
  .validator((input: { from?: string; to?: string; step?: string; advisorId?: string }) => {
    const from = (input.from || "").slice(0, 10);
    const to = (input.to || "").slice(0, 10);
    const allowed = ["lead_intro", "lead_application", "lead_promo", "lead_invite_reminder", "lead_extension", "lead_htr", "lead_htr_call", "lead_followup", "lead_promo_reminder", "lead_exclusive", "lead_exclusive_fdic", "lead_cdars", "lead_cdars_intro", "lead_wealth", "lead_year_end"];
    const step = allowed.includes(input.step || "") ? input.step || "" : "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) throw new Error("Choose a date range.");
    return { from, to, step, advisorId: (input.advisorId || "").slice(0, 80) };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const { ensureMailColumn } = await import("@/lib/mail.server");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    await ensureMailColumn(sql);
    const start = `${data.from}T00:00:00.000Z`;
    const endDate = new Date(`${data.to}T00:00:00.000Z`);
    endDate.setUTCDate(endDate.getUTCDate() + 1);
    const advisors = await sql<{ id: string; name: string; email: string }>`select id, name, email from advisors`;
    const byId = new Map(advisors.map((advisor) => [advisor.id, advisor]));
    const byEmail = new Map(advisors.filter((advisor) => advisor.email).map((advisor) => [advisor.email.trim().toLowerCase(), advisor]));
    const byName = new Map(advisors.map((advisor) => [advisor.name.trim().toLowerCase(), advisor]));
    const rows = await sql<{
      id: string;
      sent_at: string;
      recipient: string;
      step: string;
      subject: string;
      mail_status: string;
      delivery: string;
      related_id: string;
      advisor_id: string;
      name: string;
      phone: string;
      amount: string;
      term: string;
      invite_advisor: string;
      invite_email: string;
    }>`
      select n.id, to_char(n.created_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI') as sent_at,
             n.recipient, n.step, n.subject, coalesce(n.mail_status, '') as mail_status, n.delivery,
             n.related_id, coalesce(n.advisor_id, '') as advisor_id,
             coalesce(l.name, '') as name, coalesce(l.phone, '') as phone, coalesce(l.amount, '') as amount, coalesce(l.term, '') as term,
             coalesce(i.advisor_name, '') as invite_advisor, coalesce(i.advisor_email, '') as invite_email
      from notifications n
      left join crm_leads l on lower(l.email) = lower(n.recipient)
      left join lead_invites i on i.token = n.related_id
      where n.audience = 'client'
        and n.step in ('lead_intro', 'lead_application', 'lead_promo', 'lead_invite_reminder', 'lead_extension', 'lead_htr', 'lead_htr_call', 'lead_followup', 'lead_promo_reminder', 'lead_exclusive', 'lead_exclusive_fdic', 'lead_cdars', 'lead_cdars_intro', 'lead_wealth', 'lead_year_end')
        and n.created_at >= ${start}
        and n.created_at < ${endDate.toISOString()}
      order by n.created_at desc
    `;
    return rows
      .map((row) => {
        const advisor = byId.get(row.advisor_id) || (row.step === "lead_intro" ? byId.get(row.related_id) : undefined) || byEmail.get(row.invite_email.trim().toLowerCase()) || byName.get(row.invite_advisor.trim().toLowerCase());
        return {
          id: row.id,
          sentAt: row.sent_at,
          name: row.name || row.recipient,
          email: row.recipient,
          phone: row.phone,
          amount: row.amount,
          term: row.term,
          step: row.step,
          subject: row.subject,
          status: row.mail_status,
          delivery: row.delivery,
          advisorId: advisor?.id || "",
          advisorName: advisor?.name || row.invite_advisor || "Unassigned",
        };
      })
      .filter((row) => !data.step || row.step === data.step)
      .filter((row) => !data.advisorId || row.advisorId === data.advisorId);
  });

export type IntroOpen = {
  leadId: string;
  name: string;
  email: string;
  phone: string;
  amount: string;
  term: string;
  advisorId: string;
  advisorName: string;
  sentAt: string;
  mailStatus: string;
  applicationSent: boolean;
  applicationMailStatus: string;
  applicationStatus: string;
  certificateActive: boolean;
  inviteStatus: string;
  inviteExpiresAt: string;
  fundingStatus: string;
  investmentSigned: boolean;
  paymentUploaded: boolean;
  invoiceMailStatus: string;
  paymentMailStatus: string;
  confirmationMailStatus: string;
  process: string;
};

export const listIntroOpens = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  return readIntroOpens(await getSql(), false);
});

export const listTrashOpens = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  return readIntroOpens(await getSql(), true);
});

export const downloadOpensReport = createServerFn({ method: "POST" })
  .validator((input: { from?: string; to?: string; advisorId?: string; applicationsOnly?: boolean }) => {
    const from = (input.from || "").trim();
    const to = (input.to || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) throw new Error("Choose a start and end date.");
    if (from > to) throw new Error("The start date is after the end date.");
    const end = new Date(`${to}T00:00:00Z`);
    end.setUTCDate(end.getUTCDate() + 1);
    return { from: `${from}T00:00:00Z`, to: end.toISOString(), labelFrom: from, labelTo: to, advisorId: (input.advisorId || "").slice(0, 80), applicationsOnly: Boolean(input.applicationsOnly) };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await readIntroOpens(sql, false, { from: data.from, to: data.to, limit: 2000 });
    const matched = data.advisorId === "none" ? rows.filter((row) => !row.advisorId) : data.advisorId ? rows.filter((row) => row.advisorId === data.advisorId) : rows;
    const filtered = data.applicationsOnly ? matched.filter((row) => row.applicationSent) : matched;
    const found = data.advisorId && data.advisorId !== "none" ? await sql<{ name: string }>`select name from advisors where id = ${data.advisorId}` : [];
    const advisor = data.advisorId === "none" ? "No advisor" : found[0]?.name || "";
    const { buildOpensReportPdf } = await import("@/lib/opens-report.server");
    const pdf = await buildOpensReportPdf({ company: await readCompanyName(sql), from: data.labelFrom, to: data.labelTo, advisor, applicationsOnly: data.applicationsOnly, rows: filtered });
    return { pdf: pdf.toString("base64"), filename: `opens-${data.labelFrom}-to-${data.labelTo}.pdf` };
  });

export const trashIntroOpen = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => {
    const email = (input.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That open has no email.");
    return { email };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureOpenTrash(sql);
    await revokeOpenLinks(sql, data.email);
    await sql`insert into open_trash (email) values (${data.email}) on conflict (email) do nothing`;
    return { ok: true as const };
  });

export const restoreIntroOpen = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => {
    const email = (input.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That open has no email.");
    return { email };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureOpenTrash(sql);
    await sql`delete from open_trash where lower(email) = ${data.email}`;
    return { ok: true as const };
  });

export const removeIntroOpen = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => {
    const email = (input.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That open has no email.");
    return { email };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureOpenTrash(sql);
    await revokeOpenLinks(sql, data.email);
    await sql`delete from notifications where audience = 'client' and step in ('lead_intro', 'lead_application', 'lead_promo', 'lead_followup', 'lead_promo_reminder', 'lead_exclusive', 'lead_exclusive_fdic', 'lead_cdars', 'lead_cdars_intro', 'lead_wealth', 'lead_year_end') and lower(recipient) = ${data.email}`;
    await sql`delete from open_trash where lower(email) = ${data.email}`;
    return { ok: true as const };
  });

async function revokeOpenLinks(sql: Sql, email: string) {
  const address = email.trim().toLowerCase();
  if (!address) return;
  const { deleteShortLinksForEmail } = await import("@/lib/mail.server");
  await deleteShortLinksForEmail(sql, address);
  await sql`delete from lead_invites where lower(email) = ${address}`;
  await sql`alter table fundings add column if not exists invoice_token text not null default ''`;
  await sql`
    update fundings
    set invoice_token = ''
    where lower(email) = ${address}
      and status <> 'payment_approved'
      and coalesce(invoice_token, '') <> ''
  `;
}

async function ensureOpenTrash(sql: Sql) {
  await sql`create table if not exists open_trash (email text primary key, created_at timestamptz not null default now())`;
  const trashed = await sql<{ email: string }>`select email from open_trash`;
  for (const row of trashed) await revokeOpenLinks(sql, row.email);
}

async function releaseOpen(sql: Sql, email: string) {
  await ensureOpenTrash(sql);
  await sql`delete from open_trash where lower(email) = ${email.trim().toLowerCase()}`;
}

async function readIntroOpens(sql: Sql, trash: boolean, range?: { from?: string | null; to?: string | null; limit?: number }) {
  await assignExclusivePromoCodes(sql);
  await ensureCrmLeads(sql);
  await ensureOpenTrash(sql);
  const from = range?.from || null;
  const to = range?.to || null;
  const limit = range?.limit ?? 300;
  const rows = await sql<{
    lead_id: string;
    name: string;
    email: string;
    phone: string;
    amount: string;
    term: string;
    advisor_id: string;
    advisor_name: string;
    sent_at: string;
    mail_status: string;
    application_sent: boolean;
    application_mail_status: string | null;
    application_status: string | null;
    certificate_active: boolean;
    invite_status: string | null;
    invite_expires_at: string | null;
    funding_status: string | null;
    investment_signed: boolean;
    payment_uploaded: boolean;
    invoice_mail_status: string | null;
    payment_mail_status: string | null;
    confirmation_mail_status: string | null;
    process: string;
  }>`
    select * from (
      select distinct on (lower(n.recipient))
        coalesce(l.id, '') as lead_id,
        coalesce(nullif(l.name, ''), n.recipient) as name,
        n.recipient as email,
        coalesce(l.phone, '') as phone,
        coalesce(l.amount, '') as amount,
        coalesce(l.term, '') as term,
        coalesce(n.advisor_id, '') as advisor_id,
        coalesce(a.name, '') as advisor_name,
        to_char(n.created_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI') as sent_at,
        (
          select coalesce(intro.mail_status, '')
          from notifications intro
          where intro.audience = 'client'
            and lower(intro.recipient) = lower(n.recipient)
            and intro.step in ('lead_intro', 'lead_exclusive', 'lead_exclusive_fdic', 'lead_wealth')
            and intro.delivery = 'sent'
          order by intro.created_at desc
          limit 1
        ) as mail_status,
        exists (
          select 1 from notifications later
          where later.audience = 'client'
            and lower(later.recipient) = lower(n.recipient)
            and later.step in ('lead_application', 'lead_promo', 'lead_followup', 'lead_promo_reminder', 'lead_cdars')
            and later.delivery = 'sent'
        ) as application_sent,
        (
          select coalesce(later.mail_status, '')
          from notifications later
          where later.audience = 'client'
            and lower(later.recipient) = lower(n.recipient)
            and later.step in ('lead_application', 'lead_promo', 'lead_followup', 'lead_promo_reminder', 'lead_cdars')
            and later.delivery = 'sent'
          order by later.created_at desc
          limit 1
        ) as application_mail_status,
        (
          select app.status from applications app
          where lower(app.email) = lower(n.recipient)
          order by app.submitted_at desc
          limit 1
        ) as application_status,
        exists (
          select 1 from fundings f
          where lower(f.email) = lower(n.recipient) and f.status = 'payment_approved'
        ) as certificate_active,
        (
          select case
            when i.used_at is not null then 'used'
            when i.expires_at <= now() then 'expired'
            else 'open'
          end
          from lead_invites i
          where lower(i.email) = lower(n.recipient)
            and i.kind in ('promo', 'custom', 'exclusive', 'cdars')
          order by i.created_at desc
          limit 1
        ) as invite_status,
        (
          select to_char(i.expires_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
          from lead_invites i
          where lower(i.email) = lower(n.recipient)
            and i.kind in ('promo', 'custom', 'exclusive', 'cdars')
          order by i.created_at desc
          limit 1
        ) as invite_expires_at,
        (
          select f.status
          from fundings f
          where lower(f.email) = lower(n.recipient) and f.status <> 'cancelled'
          order by case f.status
            when 'payment_approved' then 4
            when 'instructions_sent' then 3
            when 'approved_phone' then 2
            when 'pending' then 1
            else 0
          end desc
          limit 1
        ) as funding_status,
        exists (
          select 1 from fundings f
          where lower(f.email) = lower(n.recipient)
            and f.status <> 'cancelled'
            and f.signed_at is not null
        ) as investment_signed,
        exists (
          select 1 from fundings f
          where lower(f.email) = lower(n.recipient)
            and f.status <> 'cancelled'
            and coalesce(f.payment_file_name, '') <> ''
        ) as payment_uploaded,
        (
          select coalesce(later.mail_status, '')
          from notifications later
          where later.audience = 'client'
            and lower(later.recipient) = lower(n.recipient)
            and later.step = 'instructions_sent'
            and later.delivery = 'sent'
          order by later.created_at desc
          limit 1
        ) as invoice_mail_status,
        (
          select coalesce(later.mail_status, '')
          from notifications later
          where later.audience = 'client'
            and lower(later.recipient) = lower(n.recipient)
            and later.step = 'payment_uploaded'
            and later.delivery = 'sent'
          order by later.created_at desc
          limit 1
        ) as payment_mail_status,
        (
          select coalesce(later.mail_status, '')
          from notifications later
          where later.audience = 'client'
            and lower(later.recipient) = lower(n.recipient)
            and later.step = 'payment_approved'
            and later.delivery = 'sent'
          order by later.created_at desc
          limit 1
        ) as confirmation_mail_status,
        coalesce(deal.process, 'assisted') as process
      from notifications n
      left join crm_leads l on lower(l.email) = lower(n.recipient)
      left join advisors a on a.id = n.advisor_id
      left join lateral (
        select case when lead.process = 'portal' then 'portal' else 'assisted' end as process
        from crm_leads lead
        where lower(n.recipient) = any (
          select trim(addr) from unnest(string_to_array(replace(lower(lead.email), ';', ','), ',')) as addr
        )
        order by lead.received_at desc
        limit 1
      ) deal on true
      where n.audience = 'client' and n.step in ('lead_intro', 'lead_application', 'lead_promo', 'lead_followup', 'lead_promo_reminder', 'lead_exclusive', 'lead_exclusive_fdic', 'lead_cdars', 'lead_cdars_intro', 'lead_wealth', 'lead_year_end') and n.delivery = 'sent'
        and (${trash}::boolean = (
          exists (select 1 from open_trash t where lower(t.email) = lower(n.recipient))
          and not exists (
            select 1 from notifications newer
            where newer.audience = 'client'
              and lower(newer.recipient) = lower(n.recipient)
              and newer.delivery = 'sent'
              and newer.step in ('lead_intro', 'lead_application', 'lead_promo', 'lead_followup', 'lead_promo_reminder', 'lead_exclusive', 'lead_exclusive_fdic', 'lead_cdars', 'lead_cdars_intro', 'lead_wealth', 'lead_year_end')
              and newer.created_at > (select t.created_at from open_trash t where lower(t.email) = lower(n.recipient))
          )
        ))
        and (${from}::timestamptz is null or n.created_at >= ${from}::timestamptz)
        and (${to}::timestamptz is null or n.created_at < ${to}::timestamptz)
      order by lower(n.recipient), n.created_at desc
    ) opens
    order by sent_at desc
    limit ${limit}
  `;
  return rows.map((row) => ({
    leadId: row.lead_id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    amount: row.amount,
    term: row.term,
    advisorId: row.advisor_id,
    advisorName: row.advisor_name,
    sentAt: row.sent_at,
    mailStatus: row.mail_status,
    applicationSent: Boolean(row.application_sent),
    applicationMailStatus: row.application_mail_status || "",
    applicationStatus: row.application_status || "",
    certificateActive: Boolean(row.certificate_active),
    inviteStatus: row.invite_status || "",
    inviteExpiresAt: row.invite_expires_at || "",
    fundingStatus: row.funding_status || "",
    investmentSigned: Boolean(row.investment_signed),
    paymentUploaded: Boolean(row.payment_uploaded),
    invoiceMailStatus: row.invoice_mail_status || "",
    paymentMailStatus: row.payment_mail_status || "",
    confirmationMailStatus: row.confirmation_mail_status || "",
    process: row.process === "portal" ? "portal" : "assisted",
  }));
}

export const saveCrmLead = createServerFn({ method: "POST" })
  .validator((input: CrmLead) => {
    const name = input.name.trim().replace(/\s+/g, " ");
    const parsed = leadEmails(input.email);
    if (!parsed.ok) throw new Error(parsed.error);
    const email = parsed.list.join(", ");
    if (name.length < 2) throw new Error("Enter the lead's name.");
    const received = new Date(input.receivedAt || Date.now());
    if (Number.isNaN(received.getTime())) throw new Error("Enter when the lead was received.");
    const clip = (value: string) => (value || "").trim().slice(0, 240);
    return {
      id: input.id || "",
      name: name.slice(0, 120),
      email,
      phone: clip(input.phone),
      amount: clip(input.amount),
      term: clip(input.term),
      objective: clip(input.objective),
      liquidity: clip(input.liquidity),
      source: clip(input.source),
      advisorId: input.advisorId == null ? null : (input.advisorId || "").trim().slice(0, 80),
      process: input.process === "portal" ? "portal" as const : "assisted" as const,
      receivedAt: received.toISOString(),
    };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    const id = data.id || crypto.randomUUID();
    await sql`
      insert into crm_leads (id, name, email, phone, amount, term, objective, liquidity, source, advisor_id, process, received_at)
      values (
        ${id},
        ${data.name},
        ${data.email},
        ${data.phone},
        ${data.amount},
        ${data.term},
        ${data.objective},
        ${data.liquidity},
        ${data.source},
        ${data.advisorId || ""},
        ${data.process},
        ${data.receivedAt}
      )
      on conflict (id) do update set
        name = excluded.name,
        email = excluded.email,
        phone = excluded.phone,
        amount = excluded.amount,
        term = excluded.term,
        objective = excluded.objective,
        liquidity = excluded.liquidity,
        source = excluded.source,
        advisor_id = coalesce(${data.advisorId}, crm_leads.advisor_id),
        process = excluded.process,
        received_at = excluded.received_at
    `;
    return { id };
  });

function cleanLeadImport(input: { leads?: Array<Record<string, string>>; advisorId?: string; process?: string }) {
  const rows = Array.isArray(input.leads) ? input.leads.slice(0, 500) : [];
  if (!rows.length) throw new Error("The file has no leads.");
  const clip = (value: unknown, max = 240) => String(value ?? "").trim().replace(/\s+/g, " ").slice(0, max);
  return {
    leads: rows.map((row) => ({
      name: clip(row?.name, 120),
      email: (() => {
        const raw = clip(row?.email, 800);
        const parsed = leadEmails(raw);
        return parsed.ok ? parsed.list.join(", ") : raw.toLowerCase();
      })(),
      phone: clip(row?.phone),
      amount: clip(row?.amount),
      term: clip(row?.term),
      objective: clip(row?.objective),
      liquidity: clip(row?.liquidity),
      source: clip(row?.source),
      status: clip(row?.status, 80),
      leadNumber: clip(row?.leadNumber, 40),
      advisor: clip(row?.advisor, 120),
      process: clip(row?.process, 40).toLowerCase(),
      receivedAt: clip(row?.receivedAt, 40),
    })),
    advisorId: (input.advisorId || "").trim().slice(0, 80),
    process: input.process === "portal" ? "portal" as const : "assisted" as const,
  };
}

export const previewCrmLeadImport = createServerFn({ method: "POST" })
  .validator(cleanLeadImport)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    const advisors = await sql<{ id: string; name: string; email: string }>`select id, name, coalesce(email, '') as email from advisors`;
    const existing = await sql<{ email: string; name: string; lead_number: string; status: string; phone: string; advisor_name: string }>`
      select lower(l.email) as email, l.name, coalesce(l.lead_number, '') as lead_number, coalesce(l.status, '') as status, coalesce(l.phone, '') as phone, coalesce(a.name, '') as advisor_name
      from crm_leads l
      left join advisors a on a.id = l.advisor_id
      where l.email <> ''
    `;
    const byEmail = new Map(existing.map((row) => [row.email, row]));
    const seen = new Set<string>();
    const rows = data.leads.flatMap((lead, index) => {
      if (!lead.name && !lead.email && !lead.leadNumber) return [];
      const line = index + 2;
      const current = lead.email ? byEmail.get(lead.email) : undefined;
      let action: "new" | "exists" | "update" | "duplicate" | "problem" = "new";
      let note = "Will be added.";
      if (lead.email && seen.has(lead.email)) {
        action = "duplicate";
        note = "This email is already earlier in the file.";
      } else if (current) {
        const nextNumber = lead.leadNumber && lead.leadNumber !== current.lead_number;
        action = nextNumber ? "update" : "exists";
        note = nextNumber ? `Already in. # will change from ${current.lead_number || "blank"} to ${lead.leadNumber}.` : "Already in. This row will be left as it is.";
      } else if (lead.name.length < 2) {
        action = "problem";
        note = "Enter a name.";
      } else if (lead.email && !leadEmails(lead.email).ok) {
        action = "problem";
        note = "Enter each email, separated by a comma.";
      } else if (lead.advisor) {
        const needle = lead.advisor.toLowerCase();
        const found = advisors.find((item) => item.name.trim().toLowerCase() === needle || item.email.trim().toLowerCase() === needle);
        if (!found) note = `Will be added. Advisor “${lead.advisor}” was not found, so the selected advisor will be used.`;
      }
      if (lead.email) seen.add(lead.email);
      return [{
        line,
        action,
        name: lead.name,
        email: lead.email,
        leadNumber: lead.leadNumber,
        existingName: current?.name || "",
        existingNumber: current?.lead_number || "",
        existingStatus: current?.status || "",
        existingAdvisor: current?.advisor_name || "",
        existingPhone: current?.phone || "",
        note,
      }];
    });
    const count = (action: string) => rows.filter((row) => row.action === action).length;
    return {
      rows,
      created: count("new"),
      existing: count("exists") + count("update"),
      updated: count("update"),
      duplicates: count("duplicate"),
      problems: count("problem"),
    };
  });

export const importCrmLeads = createServerFn({ method: "POST" })
  .validator(cleanLeadImport)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    const advisors = await sql<{ id: string; name: string; email: string }>`select id, name, coalesce(email, '') as email from advisors`;
    const existing = await sql<{ id: string; email: string }>`select id, lower(email) as email from crm_leads where email <> ''`;
    const emails = new Set(existing.map((row) => row.email));
    let created = 0;
    let skipped = 0;
    let updated = 0;
    const problems: string[] = [];
    for (const [index, lead] of data.leads.entries()) {
      const line = index + 2;
      if (!lead.name && !lead.email && !lead.leadNumber) continue;
      if (lead.email && emails.has(lead.email)) {
        if (lead.leadNumber) {
          await sql`update crm_leads set lead_number = ${lead.leadNumber} where lower(email) = ${lead.email}`;
          updated += 1;
        } else skipped += 1;
        continue;
      }
      if (lead.name.length < 2) {
        problems.push(`Row ${line}: enter a name.`);
        continue;
      }
      if (lead.email && !leadEmails(lead.email).ok) {
        problems.push(`Row ${line}: enter each email, separated by a comma.`);
        continue;
      }
      let advisorId = data.advisorId;
      if (lead.advisor) {
        const needle = lead.advisor.toLowerCase();
        const found = advisors.find((item) => item.name.trim().toLowerCase() === needle || item.email.trim().toLowerCase() === needle);
        if (found) advisorId = found.id;
        else problems.push(`Row ${line}: advisor “${lead.advisor}” was not found, so the selected advisor was used.`);
      }
      const process = /portal|client/.test(lead.process) ? "portal" : /assist/.test(lead.process) ? "assisted" : data.process;
      const received = lead.receivedAt ? new Date(lead.receivedAt) : new Date();
      const receivedAt = Number.isNaN(received.getTime()) ? new Date().toISOString() : received.toISOString();
      const id = crypto.randomUUID();
      await sql`
        insert into crm_leads (id, name, email, phone, amount, term, objective, liquidity, source, status, advisor_id, process, lead_number, received_at)
        values (${id}, ${lead.name}, ${lead.email}, ${lead.phone}, ${lead.amount}, ${lead.term}, ${lead.objective}, ${lead.liquidity}, ${lead.source}, ${lead.status}, ${advisorId}, ${process}, ${lead.leadNumber}, ${receivedAt})
      `;
      if (lead.email) emails.add(lead.email);
      created += 1;
    }
    if (!created && !skipped && !updated) throw new Error(problems[0] || "No leads could be imported.");
    return { created, skipped, updated, problems: problems.slice(0, 8), problemCount: problems.length };
  });

export const exportCrmLeads = createServerFn({ method: "POST" })
  .validator((input: { query?: string; source?: string; status?: string; advisorId?: string; from?: string; to?: string; withEmail?: boolean; sort?: string; direction?: string } | undefined) => {
    const query = (input?.query || "").trim().replace(/[%_]/g, "").slice(0, 80);
    const source = (input?.source || "").trim().slice(0, 80);
    const status = (input?.status || "").trim().slice(0, 80);
    const advisorId = (input?.advisorId || "").trim().slice(0, 80);
    const from = /^\d{4}-\d{2}-\d{2}$/.test(input?.from || "") ? input?.from || "" : "";
    const to = /^\d{4}-\d{2}-\d{2}$/.test(input?.to || "") ? input?.to || "" : "";
    return { query, source, status, advisorId, from, to, withEmail: Boolean(input?.withEmail), sort: leadSortKey(input?.sort), direction: input?.direction === "asc" ? "asc" as const : "desc" as const };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    const where: string[] = [];
    const params: unknown[] = [];
    if (data.query) {
      params.push(`%${data.query.toLowerCase()}%`);
      const mark = `$${params.length}`;
      where.push(`(name ilike ${mark} or phone ilike ${mark} or lead_number ilike ${mark} or exists (select 1 from regexp_split_to_table(lower(email), '\\s*[,;]\\s*') as address where address <> '' and address ilike ${mark}))`);
    }
    if (data.source) {
      params.push(data.source);
      where.push(`source = $${params.length}`);
    }
    if (data.status) {
      params.push(data.status);
      where.push(`status = $${params.length}`);
    }
    if (data.advisorId) {
      params.push(data.advisorId);
      where.push(`advisor_id = $${params.length}`);
    }
    if (data.from) {
      params.push(`${data.from}T00:00:00.000Z`);
      where.push(`received_at >= $${params.length}`);
    }
    if (data.to) {
      const end = new Date(`${data.to}T00:00:00.000Z`);
      end.setUTCDate(end.getUTCDate() + 1);
      params.push(end.toISOString());
      where.push(`received_at < $${params.length}`);
    }
    if (data.withEmail) where.push(`email <> ''`);
    const clause = where.length ? `where ${where.join(" and ")}` : "";
    const rows = await sql.query<{
      lead_number: string;
      name: string;
      email: string;
      phone: string;
      amount: string;
      term: string;
      objective: string;
      liquidity: string;
      source: string;
      status: string;
      advisor_name: string;
      process: string;
      received_at: string | Date;
    }>(
      `select coalesce(l.lead_number, '') as lead_number, l.name, l.email, l.phone, l.amount, l.term, l.objective, l.liquidity, l.source, coalesce(l.status, '') as status,
              coalesce(a.name, '') as advisor_name, case when l.process = 'portal' then 'portal' else 'assisted' end as process, l.received_at
       from crm_leads l
       left join advisors a on a.id = l.advisor_id
       ${clause.replace(/\b(name|email|phone|lead_number|source|status|advisor_id|received_at|process)\b/g, "l.$1")}
       order by ${leadOrderSql(data.sort, data.direction, "l")}
       limit 5000`,
      params,
    );
    return {
      rows: rows.map((row) => ({
        leadNumber: row.lead_number,
        name: row.name,
        email: row.email,
        phone: row.phone,
        amount: row.amount,
        term: row.term,
        objective: row.objective,
        liquidity: row.liquidity,
        source: row.source,
        status: row.status,
        advisor: row.advisor_name,
        process: row.process,
        receivedAt: new Date(row.received_at).toISOString(),
      })),
    };
  });

export const getPerfexSetup = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('perfex_url', 'perfex_token')`;
  const url = rows.find((row) => row.key === "perfex_url")?.value.trim() || "";
  const token = rows.find((row) => row.key === "perfex_token")?.value.trim() || "";
  return { url, hasToken: Boolean(token), tokenHint: token ? `••••${token.slice(-4)}` : "" };
});

export const savePerfexSetup = createServerFn({ method: "POST" })
  .validator((input: { url: string; token: string; clearToken: boolean }) => {
    const url = (input.url || "").trim().replace(/\/+$/, "").slice(0, 200);
    if (url && !/^https?:\/\/[^\s]+$/i.test(url)) throw new Error("Enter the Perfex site address, starting with https://.");
    const token = (input.token || "").trim().slice(0, 200);
    if (token && /\s/.test(token)) throw new Error("The API token cannot contain spaces.");
    return { url, token, clearToken: Boolean(input.clearToken) };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`
      insert into site_settings (key, value) values ('perfex_url', ${data.url})
      on conflict (key) do update set value = excluded.value
    `;
    if (data.clearToken) await sql`delete from site_settings where key = 'perfex_token'`;
    else if (data.token) {
      await sql`
        insert into site_settings (key, value) values ('perfex_token', ${data.token})
        on conflict (key) do update set value = excluded.value
      `;
    }
    const rows = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('perfex_url', 'perfex_token')`;
    const token = rows.find((row) => row.key === "perfex_token")?.value.trim() || "";
    return { url: rows.find((row) => row.key === "perfex_url")?.value.trim() || "", hasToken: Boolean(token), tokenHint: token ? `••••${token.slice(-4)}` : "" };
  });

export const importPerfexLeads = createServerFn({ method: "POST" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  await ensureCrmLeads(sql);
  const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('perfex_url', 'perfex_token')`;
  const base = (settings.find((row) => row.key === "perfex_url")?.value || "").trim().replace(/\/+$/, "");
  const token = (settings.find((row) => row.key === "perfex_token")?.value || "").trim();
  if (!/^https?:\/\//i.test(base) || !token) throw new Error("Save the Perfex address and API token in Settings → Misc first.");
  const incoming = await readPerfexLeads(base, token);
  const existing = await sql<{ id: string; email: string; perfex_id: string }>`select id, lower(email) as email, coalesce(perfex_id, '') as perfex_id from crm_leads`;
  const byPerfex = new Map(existing.filter((row) => row.perfex_id).map((row) => [row.perfex_id, row.id]));
  const byEmail = new Map<string, { id: string; perfexId: string }>();
  for (const row of existing) {
    const email = leadEmail(row.email);
    if (email && !byEmail.has(email)) byEmail.set(email, { id: row.id, perfexId: row.perfex_id });
  }
  let created = 0;
  let skipped = 0;
  const updates: { perfexId: string; status: string; amount: string; term: string; objective: string }[] = [];
  for (const lead of incoming) {
    if (byPerfex.has(lead.perfexId)) {
      updates.push({ perfexId: lead.perfexId, status: lead.status, amount: lead.amount, term: lead.term, objective: lead.objective });
      continue;
    }
    if (lead.email && byEmail.has(lead.email)) {
      const found = byEmail.get(lead.email)!;
      if (!found.perfexId) {
        await sql`update crm_leads set perfex_id = ${lead.perfexId}, lead_number = case when lead_number = '' then ${lead.perfexId} else lead_number end where id = ${found.id} and perfex_id = ''`;
        found.perfexId = lead.perfexId;
        byPerfex.set(lead.perfexId, found.id);
        updates.push({ perfexId: lead.perfexId, status: lead.status, amount: lead.amount, term: lead.term, objective: lead.objective });
      }
      skipped += 1;
      continue;
    }
    const id = crypto.randomUUID();
    await sql`
      insert into crm_leads (id, name, email, phone, amount, term, objective, liquidity, source, status, received_at, perfex_id, lead_number)
      values (${id}, ${lead.name}, ${lead.email}, ${lead.phone}, ${lead.amount}, ${lead.term}, ${lead.objective}, '', ${lead.source}, ${lead.status}, ${lead.receivedAt}, ${lead.perfexId}, ${lead.perfexId})
    `;
    byPerfex.set(lead.perfexId, id);
    if (lead.email) byEmail.set(lead.email, { id, perfexId: lead.perfexId });
    created += 1;
  }
  await updatePerfexDetails(sql, updates);
  return { created, skipped, updated: updates.length };
});

async function readPerfexLeads(base: string, token: string) {
  const pageSize = 100;
  const seen = new Set<string>();
  const rows: Record<string, unknown>[] = [];
  for (let page = 1; page <= 300; page += 1) {
    const payload = await fetchPerfexPage(base, token, page, pageSize);
    if (isPerfexFailure(payload)) {
      const message = perfexFailureMessage(payload);
      if (page > 1 || /no data/i.test(message)) break;
      throw new Error(message || "Perfex refused the request.");
    }
    const records = perfexRecords(payload);
    if (!records.length) break;
    const firstId = perfexText(records[0], "id");
    if (firstId && seen.has(firstId)) break;
    let added = 0;
    for (const row of records) {
      const id = perfexText(row, "id");
      if (id && seen.has(id)) continue;
      if (id) seen.add(id);
      rows.push(row);
      added += 1;
    }
    if (!added) break;
    const lastPage = perfexLastPage(payload);
    if (lastPage) {
      if (page >= lastPage) break;
      continue;
    }
    if (records.length > pageSize || records.length < pageSize) break;
  }
  return rows.map(perfexLead).filter((lead): lead is NonNullable<typeof lead> => Boolean(lead));
}

async function fetchPerfexPage(base: string, token: string, page: number, pageSize: number) {
  const headers = { Authtoken: token, Authorization: `Bearer ${token}`, Accept: "application/json" };
  const paged = `${base}/api/leads?page=${page}&per_page=${pageSize}`;
  const plain = `${base}/api/leads`;
  let lastStatus = 0;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    const url = attempt === 2 && page === 1 ? plain : paged;
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(40000) });
      lastStatus = response.status;
      const payload = parsePerfexBody(await response.text());
      if ((response.ok || response.status === 404) && payload != null) return payload;
      if (response.status === 401 || response.status === 403) throw new Error("Perfex refused the token. Check the API token in Settings → Misc.");
      if (response.status === 429 || response.status >= 500 || payload == null) continue;
      const message = payload && typeof payload === "object" && "message" in payload ? String((payload as { message?: unknown }).message || "") : "";
      throw new Error(message || `Perfex could not be reached (${response.status}).`);
    } catch (error) {
      if (error instanceof Error && /refused the token|could not be reached \(/.test(error.message)) throw error;
      if (attempt === 2) {
        if (error instanceof Error && /abort|timeout/i.test(error.message)) throw new Error("Perfex took too long to answer. Try the sync again.");
        if (lastStatus === 200) throw new Error("Perfex answered, but the lead list was incomplete. Try the sync again.");
        throw new Error(lastStatus ? `Perfex could not be reached (${lastStatus}). Try the sync again.` : "Perfex could not be reached. Try the sync again.");
      }
    }
  }
  if (lastStatus === 200) throw new Error("Perfex answered, but the lead list was incomplete. Try the sync again.");
  throw new Error(lastStatus ? `Perfex could not be reached (${lastStatus}). Try the sync again.` : "Perfex could not be reached. Try the sync again.");
}

function parsePerfexBody(text: string) {
  const trimmed = text.replace(/^\uFEFF/, "").trim();
  if (!trimmed) return null;
  const start = trimmed.search(/[\[{]/);
  const candidates = start > 0 ? [trimmed, trimmed.slice(start)] : [trimmed];
  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate) as unknown;
    } catch {
      // Perfex sometimes prints a PHP warning before the JSON.
    }
  }
  return null;
}

function isPerfexFailure(payload: unknown) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return false;
  const record = payload as Record<string, unknown>;
  return record.status === false || record.success === false;
}

function perfexFailureMessage(payload: unknown) {
  if (!payload || typeof payload !== "object") return "";
  const message = (payload as { message?: unknown }).message;
  return typeof message === "string" ? message : "";
}

function perfexLastPage(payload: unknown) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return 0;
  const record = payload as Record<string, unknown>;
  const meta = record.meta && typeof record.meta === "object" ? (record.meta as Record<string, unknown>) : null;
  const value = Number(record.last_page ?? record.lastPage ?? meta?.last_page ?? 0);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function perfexRecords(payload: unknown) {
  if (Array.isArray(payload)) return payload.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object");
  if (!payload || typeof payload !== "object" || isPerfexFailure(payload)) return [];
  const record = payload as Record<string, unknown>;
  const lists = [record.data, record.leads, record.records];
  for (const list of lists) {
    if (Array.isArray(list)) return list.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object");
    if (list && typeof list === "object") {
      const nested = list as Record<string, unknown>;
      if (Array.isArray(nested.data)) return nested.data.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object");
      if (Array.isArray(nested.leads)) return nested.leads.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object");
    }
  }
  if (perfexText(record, "id") && (perfexText(record, "name") || perfexText(record, "email") || perfexText(record, "first_name"))) return [record];
  return [];
}

function leadEmail(value: string) {
  const text = value.trim().toLowerCase();
  const wrapped = text.match(/<([^>]+)>/)?.[1] || text;
  const email = wrapped.replace(/^mailto:/, "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "";
}

function perfexText(row: Record<string, unknown>, ...keys: string[]) {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return "";
}

function perfexLead(row: Record<string, unknown>) {
  if (perfexText(row, "junk") === "1") return null;
  const perfexId = perfexText(row, "id");
  const name = (perfexText(row, "name") || `${perfexText(row, "first_name")} ${perfexText(row, "last_name")}`.trim()).replace(/\s+/g, " ").slice(0, 120);
  if (!perfexId || name.length < 2) return null;
  const email = leadEmail(perfexText(row, "email"));
  const received = new Date(perfexText(row, "dateadded", "created_at", "date_added") || Date.now());
  const statusId = perfexText(row, "status");
  const statusName = PERFEX_STATUS_NAMES[statusId] || perfexText(row, "status_name", "statusname");
  const fields = perfexFieldList(row);
  const amount = pickPerfexField(fields, ["invest amount"]);
  const term = pickPerfexField(fields, ["invest term"]);
  const objective = pickPerfexField(fields, ["invest in"]);
  return {
    perfexId: perfexId.slice(0, 40),
    name,
    email: leadEmail(email),
    phone: perfexText(row, "phonenumber", "phone").slice(0, 80),
    amount: amount.slice(0, 80),
    term: term.slice(0, 80),
    objective: objective.slice(0, 240),
    source: (perfexText(row, "source_name") || "Perfex").slice(0, 80),
    status: (statusName || (statusId ? `Status ${statusId}` : "")).slice(0, 80),
    receivedAt: Number.isNaN(received.getTime()) ? new Date().toISOString() : received.toISOString(),
  };
}

const PERFEX_STATUS_NAMES: Record<string, string> = {
  "1": "Customer",
  "2": "Popeye 100k and up",
  "3": "Back to Broker",
  "4": "Call in future",
  "5": "DNC",
  "6": "Sent email",
  "7": "Sent application",
  "8": "Application received",
  "9": "Not interested",
  "10": "Called",
  "16": "Wrong number",
  "17": "App sent JP",
  "18": "New PPC",
  "20": "Call from JP",
  "27": "Sent email JP",
  "29": "popeye new under 100k",
  "31": "20k popeye ppc",
  "33": "App in JP",
  "34": "NEW",
  "35": "Project",
};

function perfexFieldList(row: Record<string, unknown>) {
  const raw = row.customfields ?? row.custom_fields ?? row.customFields;
  if (!Array.isArray(raw)) return [];
  const fields: { label: string; value: string }[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const field = item as Record<string, unknown>;
    const label = perfexText(field, "label", "name").replace(/\s+/g, " ");
    let value = perfexText(field, "value").replace(/\s+/g, " ");
    if (value.startsWith("[")) {
      try {
        const parsed = JSON.parse(value) as unknown;
        if (Array.isArray(parsed)) value = parsed.map((part) => String(part)).join(", ");
      } catch {
        // Keep the original text when the value is not a JSON list.
      }
    }
    if (!label || !value) continue;
    fields.push({ label, value });
  }
  return fields;
}

function pickPerfexField(fields: { label: string; value: string }[], names: string[]) {
  const wanted = new Set(names);
  const match = fields.find((field) => wanted.has(field.label.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()));
  return match?.value || "";
}

async function updatePerfexDetails(sql: Sql, rows: { perfexId: string; status: string; amount: string; term: string; objective: string }[]) {
  const size = 80;
  for (let index = 0; index < rows.length; index += size) {
    const chunk = rows.slice(index, index + size);
    const values: string[] = [];
    const tuples = chunk.map((row) => {
      const start = values.length + 1;
      values.push(row.perfexId, row.status, row.amount, row.term, row.objective);
      return `($${start}, $${start + 1}, $${start + 2}, $${start + 3}, $${start + 4})`;
    });
    await sql.query(
      `update crm_leads as lead
       set status = case when lead.status = 'HTR' then lead.status else incoming.status end,
           lead_number = case when lead.lead_number = '' then incoming.perfex_id else lead.lead_number end,
           amount = case when incoming.amount <> '' then incoming.amount else lead.amount end,
           term = case when incoming.term <> '' then incoming.term else lead.term end,
           objective = case when incoming.objective <> '' then incoming.objective else lead.objective end
       from (values ${tuples.join(", ")}) as incoming(perfex_id, status, amount, term, objective)
       where lead.perfex_id = incoming.perfex_id`,
      values,
    );
  }
}

export const deleteCrmLead = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    await sql`delete from crm_leads where id = ${data.id}`;
    return { ok: true as const };
  });

export const listAdvisors = createServerFn({ method: "GET" }).handler(async () => {
  const actor = await requireDesk();
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  await sql`alter table advisors add column if not exists role text not null default ''`;
  await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
  await sql`alter table advisors add column if not exists imap_host text not null default ''`;
  await sql`alter table advisors add column if not exists imap_port integer not null default 993`;
  await sql`alter table advisors add column if not exists imap_user text not null default ''`;
  await sql`alter table advisors add column if not exists imap_password text not null default ''`;
  await sql`alter table advisors add column if not exists imap_secure boolean not null default true`;
  await sql`alter table advisors add column if not exists sip_wss text not null default ''`;
  await sql`alter table advisors add column if not exists sip_domain text not null default ''`;
  await sql`alter table advisors add column if not exists sip_user text not null default ''`;
  await sql`alter table advisors add column if not exists sip_password text not null default ''`;
  await sql`alter table advisors add column if not exists desk_email text not null default ''`;
  await sql`alter table advisors add column if not exists desk_password_hash text not null default ''`;
  const rows = await sql<{ id: string; name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string; imap_host: string; imap_port: number; imap_user: string; imap_password: string; imap_secure: boolean; sip_wss: string; sip_domain: string; sip_user: string; sip_password: string; desk_email: string; desk_password_hash: string }>`
    select id, name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone,
      coalesce(imap_host, '') as imap_host, coalesce(imap_port, 993) as imap_port, coalesce(imap_user, '') as imap_user, coalesce(imap_password, '') as imap_password, coalesce(imap_secure, true) as imap_secure,
      coalesce(sip_wss, '') as sip_wss, coalesce(sip_domain, '') as sip_domain, coalesce(sip_user, '') as sip_user, coalesce(sip_password, '') as sip_password,
      coalesce(desk_email, '') as desk_email, coalesce(desk_password_hash, '') as desk_password_hash
    from advisors order by name
  `;
  const mapped = rows.map((row) => ({
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    mailbox: row.mailbox,
    role: row.role,
    personalPhone: row.personal_phone,
    imapHost: row.imap_host,
    imapPort: Number(row.imap_port) || 993,
    imapUser: row.imap_user,
    imapSecure: row.imap_secure !== false,
    hasImapPassword: Boolean(row.imap_password),
    deskEmail: row.desk_email,
    hasDeskPassword: Boolean(row.desk_password_hash),
  }));
  return actor.role === "advisor" ? mapped.filter((row) => row.id === actor.advisorId) : mapped;
});

export const listSmtpUsers = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const { readMailConfig } = await import("@/lib/mail.server");
  const mail = await readMailConfig(await getSql());
  const key = mail.smtpKey.replace(/\s+/g, "");
  if (!key) throw new Error("Save the SMTP2GO API key in Settings first.");
  const urls = [
    "https://api.smtp2go.com/v3/users/smtp/view",
    "https://us-api.smtp2go.com/v3/users/smtp/view",
    "https://eu-api.smtp2go.com/v3/users/smtp/view",
    "https://au-api.smtp2go.com/v3/users/smtp/view",
  ];
  const headers: Record<string, string> = { "Content-Type": "application/json", accept: "application/json" };
  if (/^[\x21-\x7E]+$/.test(key)) headers["X-Smtp2go-Api-Key"] = key;
  const found = new Map<string, { username: string; address: string; comments: string }>();
  const errors: string[] = [];
  await Promise.all(
    urls.map(async (url) => {
      let response: Response;
      try {
        response = await fetch(url, {
          method: "POST",
          headers,
          signal: AbortSignal.timeout(8000),
          body: JSON.stringify({ api_key: key }),
        });
      } catch (caught) {
        const detail = caught instanceof Error && caught.message ? caught.message : "no response";
        errors.push(detail);
        return;
      }
      const payload = (await response.json().catch(() => ({}))) as { data?: { error?: string; error_code?: string } };
      const error = payload.data?.error || "";
      if (!response.ok || error) {
        let message = error || `SMTP users could not be loaded (${response.status}).`;
        if (/permission/i.test(message)) message = "This API key cannot list SMTP users. On the key, enable SMTP Users → /users/smtp/view, then paste that key into Settings.";
        errors.push(message);
        return;
      }
      const visit = (node: unknown) => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) {
          node.forEach(visit);
          return;
        }
        const record = node as Record<string, unknown>;
        const username = String(record.username || record.user_name || "").trim();
        if (username && username.length < 160 && !/\s/.test(username)) {
          const email = String(record.email || record.email_address || record.sender || "").trim();
          const address = /@/.test(username) ? username : /@/.test(email) ? email : username;
          const comments = String(record.comments || record.description || "").trim();
          found.set(address, { username, address, comments });
        }
        for (const value of Object.values(record)) {
          if (value && typeof value === "object") visit(value);
        }
      };
      visit(payload);
    }),
  );
  if (!found.size) {
    const detail = errors.find((item) => /permission|could not be loaded|API key/i.test(item)) || errors[0] || "SMTP2GO returned no SMTP users.";
    throw new Error(detail === "The operation was aborted." || /timeout|aborted|fetch failed|network/i.test(detail) ? `SMTP2GO did not respond (${detail}).` : detail);
  }
  return [...found.values()];
});

export const saveAdvisor = createServerFn({ method: "POST" })
  .validator((input: Advisor) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    if (!data.name.trim()) throw new Error("Name is required.");
    const { cleanMailFrom } = await import("@/lib/mail.server");
    const rawMailbox = (data.mailbox || "").trim();
    const mailbox = !rawMailbox ? "" : /@/.test(rawMailbox) ? cleanMailFrom(rawMailbox) : rawMailbox.slice(0, 160);
    const role = (data.role || "").trim().slice(0, 80);
    const personalPhone = (data.personalPhone || "").trim().slice(0, 40);
    const imapHost = (data.imapHost || "").trim().slice(0, 200);
    const imapPort = Math.min(65535, Math.max(1, Math.floor(Number(data.imapPort) || 993)));
    const imapUser = (data.imapUser || "").trim().slice(0, 160);
    const imapPassword = (data.imapPassword || "").slice(0, 200);
    const imapSecure = data.imapSecure !== false;
    if (imapHost && /\s/.test(imapHost)) throw new Error("The IMAP host cannot contain spaces.");
    const deskEmail = (data.deskEmail || "").trim().toLowerCase().slice(0, 160);
    const deskPassword = (data.deskPassword || "").slice(0, 200);
    if (deskEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(deskEmail)) throw new Error("Enter a desk login email.");
    if (deskPassword && deskPassword.length < 8) throw new Error("The desk password needs at least 8 characters.");
    const { hashPassword } = await import("@/lib/passwords.server");
    const deskPasswordHash = deskPassword ? await hashPassword(deskPassword) : "";
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists role text not null default ''`;
    await sql`alter table advisors add column if not exists personal_phone text not null default ''`;
    await sql`alter table advisors add column if not exists imap_host text not null default ''`;
    await sql`alter table advisors add column if not exists imap_port integer not null default 993`;
    await sql`alter table advisors add column if not exists imap_user text not null default ''`;
    await sql`alter table advisors add column if not exists imap_password text not null default ''`;
    await sql`alter table advisors add column if not exists imap_secure boolean not null default true`;
    await sql`alter table advisors add column if not exists sip_wss text not null default ''`;
    await sql`alter table advisors add column if not exists sip_domain text not null default ''`;
    await sql`alter table advisors add column if not exists sip_user text not null default ''`;
    await sql`alter table advisors add column if not exists sip_password text not null default ''`;
    await sql`alter table advisors add column if not exists desk_email text not null default ''`;
    await sql`alter table advisors add column if not exists desk_password_hash text not null default ''`;
    if (deskEmail) {
      const desk = await readDesk(sql);
      if (desk.email && desk.email === deskEmail) throw new Error("That desk email is already used by the main desk login.");
      const taken = await sql<{ id: string }>`select id from advisors where lower(desk_email) = ${deskEmail} and id <> ${data.id || ""} limit 1`;
      if (taken[0]) throw new Error("Another advisor already uses that desk email.");
      if (!deskPasswordHash) {
        const existing = data.id
          ? await sql<{ desk_password_hash: string }>`select coalesce(desk_password_hash, '') as desk_password_hash from advisors where id = ${data.id} limit 1`
          : [];
        if (!existing[0]?.desk_password_hash) throw new Error("Enter a desk password of at least 8 characters.");
      }
    }
    const id = data.id || crypto.randomUUID();
    await sql`
      insert into advisors (id, name, phone, email, mailbox, role, personal_phone, imap_host, imap_port, imap_user, imap_password, imap_secure, desk_email, desk_password_hash)
      values (${id}, ${data.name.trim()}, ${data.phone.trim()}, ${data.email.trim()}, ${mailbox}, ${role}, ${personalPhone}, ${imapHost}, ${imapPort}, ${imapUser}, ${imapPassword}, ${imapSecure}, ${deskEmail}, ${deskPasswordHash})
      on conflict (id) do update set
        name = excluded.name,
        phone = excluded.phone,
        email = excluded.email,
        mailbox = excluded.mailbox,
        role = excluded.role,
        personal_phone = excluded.personal_phone,
        imap_host = excluded.imap_host,
        imap_port = excluded.imap_port,
        imap_user = excluded.imap_user,
        imap_password = case when excluded.imap_password = '' then advisors.imap_password else excluded.imap_password end,
        imap_secure = excluded.imap_secure,
        desk_email = excluded.desk_email,
        desk_password_hash = case when excluded.desk_password_hash = '' then advisors.desk_password_hash else excluded.desk_password_hash end
    `;
    return { id };
  });

export const getAdvisorSip = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").slice(0, 80) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    if (!data.id) throw new Error("Choose an advisor.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists sip_wss text not null default ''`;
    await sql`alter table advisors add column if not exists sip_domain text not null default ''`;
    await sql`alter table advisors add column if not exists sip_user text not null default ''`;
    await sql`alter table advisors add column if not exists sip_password text not null default ''`;
    const rows = await sql<{ name: string; sip_wss: string; sip_domain: string; sip_user: string; sip_password: string }>`
      select name, coalesce(sip_wss, '') as sip_wss, coalesce(sip_domain, '') as sip_domain, coalesce(sip_user, '') as sip_user, coalesce(sip_password, '') as sip_password
      from advisors where id = ${data.id} limit 1
    `;
    const row = rows[0];
    if (!row) throw new Error("That advisor was not found.");
    if (!row.sip_wss || !row.sip_domain || !row.sip_user || !row.sip_password) throw new Error("Add this advisor's SIP server, domain, username, and password on the Advisors tab.");
    return { name: row.name, wss: row.sip_wss, domain: row.sip_domain, user: row.sip_user, password: row.sip_password };
  });

type SipTrunk = { id: string; name: string; wss: string; domain: string; user: string; authUser: string; password: string; callerId: string };

function readSipTrunks(value: string | undefined): SipTrunk[] {
  let parsed: unknown = [];
  try {
    parsed = JSON.parse(value || "[]");
  } catch {
    parsed = [];
  }
  if (!Array.isArray(parsed)) return [];
  const trunks: SipTrunk[] = [];
  for (const item of parsed) {
    if (!item || typeof item !== "object") continue;
    const row = item as Partial<SipTrunk>;
    const name = String(row.name || "").trim().slice(0, 80);
    const wss = String(row.wss || "").trim().slice(0, 200);
    const domain = String(row.domain || "").trim().slice(0, 160);
    const user = String(row.user || "").trim().slice(0, 80);
    const authUser = String(row.authUser || "").trim().slice(0, 80);
    if (!name || !wss || !domain || !user) continue;
    trunks.push({
      id: String(row.id || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40) || crypto.randomUUID(),
      name,
      wss,
      domain,
      user,
      authUser,
      password: String(row.password || "").slice(0, 200),
      callerId: String(row.callerId || "").trim().slice(0, 40),
    });
  }
  return trunks.slice(0, 12);
}

async function loadSipTrunks(sql: Sql) {
  const rows = await sql<{ value: string }>`select value from site_settings where key = 'sip_trunks'`;
  return readSipTrunks(rows[0]?.value);
}

function publicTrunk(trunk: SipTrunk) {
  return { id: trunk.id, name: trunk.name, wss: trunk.wss, domain: trunk.domain, user: trunk.user, authUser: trunk.authUser, callerId: trunk.callerId, hasPassword: Boolean(trunk.password) };
}

export const listSipTrunks = createServerFn({ method: "GET" }).handler(async () => {
  await requireDesk();
  const { getSql } = await import("@/lib/db");
  const trunks = await loadSipTrunks(await getSql());
  return trunks.map(publicTrunk);
});

export const saveSipTrunk = createServerFn({ method: "POST" })
  .validator((input: { id?: string; name?: string; wss?: string; domain?: string; user?: string; authUser?: string; password?: string; callerId?: string }) => {
    const name = (input.name || "").trim().slice(0, 80);
    const wss = (input.wss || "").trim().slice(0, 200);
    const domain = (input.domain || "").trim().replace(/^sip:/i, "").split("/")[0].slice(0, 160);
    const user = (input.user || "").trim().slice(0, 80);
    const authUser = (input.authUser || "").trim().slice(0, 80);
    const callerId = (input.callerId || "").trim().slice(0, 40);
    if (name.length < 2) throw new Error("Name the phone line.");
    if (!/^wss?:\/\/[^\s]+$/i.test(wss)) throw new Error("The browser needs the provider’s secure WebSocket address, starting with wss://. A hosted SIP host on port 5060 cannot be opened from the browser.");
    if (!domain || /\s/.test(domain)) throw new Error("Enter the hosted SIP domain.");
    if (!user || /\s/.test(user)) throw new Error("Enter the SIP username.");
    if (authUser && /\s/.test(authUser)) throw new Error("The authorization username cannot contain spaces.");
    if (callerId && !/^[+\d][\d\s()-]{1,30}$/.test(callerId)) throw new Error("Caller ID should be a phone number.");
    return { id: (input.id || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40), name, wss, domain, user, authUser, password: (input.password || "").slice(0, 200), callerId };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const trunks = await loadSipTrunks(sql);
    const id = data.id || crypto.randomUUID();
    const current = trunks.find((trunk) => trunk.id === id);
    const password = data.password || current?.password || "";
    if (!password) throw new Error("Enter the trunk password.");
    const next = { id, name: data.name, wss: data.wss, domain: data.domain, user: data.user, authUser: data.authUser, password, callerId: data.callerId };
    const saved = current ? trunks.map((trunk) => (trunk.id === id ? next : trunk)) : [...trunks, next].slice(0, 12);
    if (!current && trunks.length >= 12) throw new Error("Twelve external lines is the limit.");
    await saveSetting(sql, "sip_trunks", JSON.stringify(saved));
    return saved.map(publicTrunk);
  });

export const deleteSipTrunk = createServerFn({ method: "POST" })
  .validator((input: { id?: string }) => ({ id: (input.id || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    if (!data.id) throw new Error("Choose an external line.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const saved = (await loadSipTrunks(sql)).filter((trunk) => trunk.id !== data.id);
    await saveSetting(sql, "sip_trunks", JSON.stringify(saved));
    return saved.map(publicTrunk);
  });

export const getSipTrunk = createServerFn({ method: "POST" })
  .validator((input: { id?: string }) => ({ id: (input.id || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40) }))
  .handler(async ({ data }) => {
    await requireDesk();
    const { getSql } = await import("@/lib/db");
    const trunk = (await loadSipTrunks(await getSql())).find((item) => item.id === data.id);
    if (!trunk?.password) throw new Error("That external line was not found.");
    return { name: trunk.name, wss: trunk.wss, domain: trunk.domain, user: trunk.user, authUser: trunk.authUser, password: trunk.password, callerId: trunk.callerId };
  });

const PHONE_SOCK = "/run/desk-phone/desk.sock";

function askPhoneSwitch(payload: Record<string, unknown>) {
  return new Promise<Record<string, unknown>>((resolve, reject) => {
    const socket = connect(PHONE_SOCK);
    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error("The phone switch did not answer."));
    }, 20000);
    let data = "";
    socket.on("error", () => {
      clearTimeout(timer);
      reject(new Error("The phone switch is not installed on this server."));
    });
    socket.on("connect", () => {
      socket.end(JSON.stringify(payload));
    });
    socket.on("data", (chunk) => {
      data += chunk;
      if (data.length > 20000) {
        socket.destroy();
        clearTimeout(timer);
        reject(new Error("The phone switch returned too much."));
      }
    });
    socket.on("end", () => {
      clearTimeout(timer);
      try {
        const parsed = JSON.parse(data || "{}") as Record<string, unknown>;
        if (typeof parsed.error === "string" && parsed.error) reject(new Error(parsed.error));
        else resolve(parsed);
      } catch {
        reject(new Error("The phone switch returned an unreadable answer."));
      }
    });
  });
}

export const getPhoneSwitch = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  try {
    return await askPhoneSwitch({ action: "status" });
  } catch {
    return { installed: false };
  }
});

export const adoptDeskLine = createServerFn({ method: "POST" }).handler(async () => {
  await requireAdmin();
  const line = await askPhoneSwitch({ action: "desk-line" });
  const wss = String(line.wss || "");
  const domain = String(line.domain || "");
  const user = String(line.user || "desk");
  const password = String(line.password || "");
  if (!wss || !domain || !password) throw new Error("This server has no desk phone line yet.");
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const trunks = await loadSipTrunks(sql);
  const current = trunks.find((trunk) => trunk.user === user && trunk.domain === domain);
  const next = { id: current?.id || crypto.randomUUID(), name: current?.name || "Office", wss, domain, user, authUser: "", password, callerId: current?.callerId || "" };
  const saved = current ? trunks.map((trunk) => (trunk.id === current.id ? next : trunk)) : [...trunks, next].slice(0, 12);
  if (!current && trunks.length >= 12) throw new Error("Twelve external lines is the limit.");
  await saveSetting(sql, "sip_trunks", JSON.stringify(saved));
  return saved.map(publicTrunk);
});

export const saveCarrierTrunk = createServerFn({ method: "POST" })
  .validator((input: { host?: string; user?: string; password?: string; authUser?: string; fromUser?: string; callerId?: string; transport?: string; port?: string; match?: string; qualify?: string; noRegister?: boolean }) => {
    const host = (input.host || "").trim();
    const user = (input.user || "").trim();
    const authUser = (input.authUser || "").trim();
    const fromUser = (input.fromUser || "").trim();
    const callerId = (input.callerId || "").trim();
    const transport = input.transport === "tls" ? "tls" : "udp";
    const port = (input.port || "").trim();
    const match = (input.match || "").trim();
    const qualify = (input.qualify || "0").trim();
    const noRegister = Boolean(input.noRegister);
    const token = /^[A-Za-z0-9._+-]{1,64}$/;
    const hostOk = /^[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?$/.test(host) || /^[0-9]+(\.[0-9]+){3}$/.test(host);
    if (!hostOk) throw new Error("Enter the carrier SIP host.");
    if (!noRegister && !token.test(user)) throw new Error("Enter the carrier SIP username.");
    if (user && !token.test(user)) throw new Error("The SIP username may only use letters, numbers, and . _ + -.");
    if (authUser && !token.test(authUser)) throw new Error("The authorization username may only use letters, numbers, and . _ + -.");
    if (fromUser && !token.test(fromUser)) throw new Error("The From user may only use letters, numbers, and . _ + -.");
    if (callerId && !/^\+?[0-9]{3,16}$/.test(callerId)) throw new Error("Caller ID must be digits, with an optional leading +.");
    if (port && (!/^[0-9]+$/.test(port) || Number(port) < 1 || Number(port) > 65535)) throw new Error("Port must be between 1 and 65535.");
    if (match && !/^[A-Za-z0-9.:-]+$/.test(match)) throw new Error("The inbound match must be a hostname or IP address.");
    if (!/^[0-9]+$/.test(qualify) || Number(qualify) > 3600) throw new Error("Qualify must be seconds from 0 to 3600.");
    const password = input.password || "";
    if (password && (password.includes(";") || password.includes("#") || password.length < 8 || password.length > 128)) throw new Error("The trunk password must be 8 to 128 characters, without ; or #.");
    return { host, user, password, authUser, fromUser, callerId, transport, port, match, qualify, noRegister };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    return askPhoneSwitch({ action: "trunk", ...data });
  });

export const lookupInboundLead = createServerFn({ method: "POST" })
  .validator((input: { number?: string }) => ({ number: (input.number || "").replace(/\D/g, "").slice(-15) }))
  .handler(async ({ data }) => {
    await requireDesk();
    const last = data.number.slice(-10);
    if (last.length < 7) return { match: null };
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureCrmLeads(sql);
    await sql`alter table advisors add column if not exists sip_user text not null default ''`;
    await sql`alter table advisors add column if not exists sip_domain text not null default ''`;
    const rows = await sql<{ id: string; name: string; phone: string; email: string; advisor_name: string; sip_user: string; sip_domain: string }>`
      select l.id, l.name, l.phone, l.email,
        coalesce(a.name, '') as advisor_name,
        coalesce(a.sip_user, '') as sip_user,
        coalesce(a.sip_domain, '') as sip_domain
      from crm_leads l
      left join advisors a on a.id = l.advisor_id
      where right(regexp_replace(l.phone, '\\D', '', 'g'), 10) = ${last}
      order by l.received_at desc
      limit 1
    `;
    const row = rows[0];
    if (!row) return { match: null };
    return {
      match: {
        id: row.id,
        name: row.name,
        phone: row.phone,
        email: row.email,
        advisorName: row.advisor_name,
        sipUser: row.sip_user,
        sipDomain: row.sip_domain,
      },
    };
  });

export const getSipFallback = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const rows = await (await getSql())<{ value: string }>`select value from site_settings where key = 'sip_fallback_advisor'`;
  return { advisorId: (rows[0]?.value || "").slice(0, 80) };
});

export const saveSipFallback = createServerFn({ method: "POST" })
  .validator((input: { advisorId?: string }) => ({ advisorId: (input.advisorId || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 80) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`alter table advisors add column if not exists sip_user text not null default ''`;
    if (!data.advisorId) {
      await sql`delete from site_settings where key = 'sip_fallback_advisor'`;
      return { advisorId: "" };
    }
    const found = await sql<{ id: string }>`select id from advisors where id = ${data.advisorId} and coalesce(sip_user, '') <> '' limit 1`;
    if (!found[0]) throw new Error("The fallback advisor needs a SIP username.");
    await saveSetting(sql, "sip_fallback_advisor", data.advisorId);
    return { advisorId: data.advisorId };
  });

export const listInboxMessages = createServerFn({ method: "GET" })
  .validator((input: { advisorId?: string } | undefined) => ({ advisorId: (input?.advisorId || "").slice(0, 80) }))
  .handler(async ({ data }) => {
    const actor = await requireDesk();
    const advisorId = actor.role === "advisor" ? actor.advisorId : data.advisorId;
    const { getSql } = await import("@/lib/db");
    const { listInbox } = await import("@/lib/inbox.server");
    const sql = await getSql();
    const rows = await listInbox(sql, advisorId);
    return { rows };
  });

export const syncInboxNow = createServerFn({ method: "POST" }).handler(async () => {
  const actor = await requireDesk();
  const { getSql } = await import("@/lib/db");
  const { syncInboxes } = await import("@/lib/inbox.server");
  return syncInboxes(await getSql(), actor.role === "advisor" ? actor.advisorId : "");
});

export const markInboxMessageRead = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").slice(0, 80) }))
  .handler(async ({ data }) => {
    const actor = await requireDesk();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    if (actor.role === "advisor") {
      const owned = await sql<{ id: string }>`select id from inbox_messages where id = ${data.id} and advisor_id = ${actor.advisorId} limit 1`;
      if (!owned[0]) throw new Error("That message is not in your mailbox.");
    }
    const { markInboxRead } = await import("@/lib/inbox.server");
    await markInboxRead(sql, data.id);
    return { ok: true as const };
  });

export const getInboxFiles = createServerFn({ method: "GET" })
  .validator((input: { id: string }) => ({ id: (input.id || "").slice(0, 80) }))
  .handler(async ({ data }) => {
    const actor = await requireDesk();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    if (actor.role === "advisor") {
      const owned = await sql<{ id: string }>`select id from inbox_messages where id = ${data.id} and advisor_id = ${actor.advisorId} limit 1`;
      if (!owned[0]) throw new Error("That message is not in your mailbox.");
    }
    const { readInboxFiles } = await import("@/lib/inbox.server");
    return { files: await readInboxFiles(sql, data.id) };
  });

export const previewAdvisorInboxMail = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; toEmail?: string; toName?: string; subject?: string; message?: string; quote?: string }) => ({
    advisorId: (input.advisorId || "").slice(0, 80),
    toEmail: (input.toEmail || "").trim().slice(0, 400),
    toName: (input.toName || "").trim().slice(0, 160),
    subject: (input.subject || "").trim().slice(0, 300),
    message: (input.message || "").slice(0, 8000),
    quote: (input.quote || "").slice(0, 2000),
  }))
  .handler(async ({ data }) => {
    const actor = await requireDesk();
    const advisorId = actor.role === "advisor" ? actor.advisorId : data.advisorId;
    const { getSql } = await import("@/lib/db");
    const { previewInboxLetter } = await import("@/lib/inbox.server");
    return previewInboxLetter(await getSql(), { ...data, advisorId });
  });

export const sendAdvisorInboxMail = createServerFn({ method: "POST" })
  .validator((input: { advisorId: string; toEmail: string; toName: string; subject: string; message: string; quote?: string; leadId?: string }) => ({
    advisorId: (input.advisorId || "").slice(0, 80),
    toEmail: (input.toEmail || "").trim().slice(0, 400),
    toName: (input.toName || "").trim().slice(0, 160),
    subject: (input.subject || "").trim().slice(0, 300),
    message: (input.message || "").trim().slice(0, 8000),
    quote: (input.quote || "").slice(0, 2000),
    leadId: (input.leadId || "").slice(0, 80),
  }))
  .handler(async ({ data }) => {
    const actor = await requireDesk();
    const advisorId = actor.role === "advisor" ? actor.advisorId : data.advisorId;
    if (actor.role === "advisor" && data.toEmail) {
      const { getSql } = await import("@/lib/db");
      const owned = await (await getSql())<{ id: string }>`select id from crm_leads where lower(email) = ${data.toEmail.trim().toLowerCase()} and advisor_id = ${actor.advisorId} limit 1`;
      if (!owned[0]) throw new Error("That lead is not assigned to you.");
    }
    const { getSql } = await import("@/lib/db");
    const { sendInboxMail } = await import("@/lib/inbox.server");
    const result = await sendInboxMail(await getSql(), { ...data, advisorId });
    return { ok: true as const, telegram: result.telegram };
  });

export const deleteAdvisor = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureDeskSessions(sql);
    await sql`delete from desk_sessions where advisor_id = ${data.id}`;
    await sql`update fundings set advisor_id = null where advisor_id = ${data.id}`;
    await sql`delete from advisors where id = ${data.id}`;
    return { ok: true };
  });

async function ensureFundingExtras(sql: Sql) {
  await sql`alter table fundings add column if not exists origin text not null default ''`;
  await sql`alter table fundings add column if not exists promo_apy text not null default ''`;
  await sql`alter table fundings add column if not exists final_apy text not null default ''`;
  await sql`alter table fundings add column if not exists payment_approved_at timestamptz`;
  await sql`
    update fundings
    set payment_approved_at = coalesce(payment_uploaded_at, created_at)
    where status = 'payment_approved' and payment_approved_at is null
  `;
  await sql`
    update fundings f
    set created_at = opened.day
    from (
      select f2.id,
        (date_trunc('day', coalesce(
          (select min(n.created_at) from notifications n
            where n.related_id = f2.id::text
              and n.step = 'payment_approved'
              and n.audience = 'client'
              and n.delivery = 'sent'),
          f2.payment_approved_at
        ) at time zone 'UTC') at time zone 'UTC') as day
      from fundings f2
      where f2.status = 'payment_approved'
        and coalesce(f2.origin, '') <> 'existing'
        and f2.payment_approved_at is not null
    ) opened
    where f.id = opened.id
      and opened.day is not null
      and (f.created_at at time zone 'UTC')::date <> (opened.day at time zone 'UTC')::date
  `;
  const open = await sql<{ id: string; term_label: string; amount: string }>`
    select id, term_label, amount from fundings where final_apy = ''
  `;
  if (open.length === 0) return;
  const offer = await loadPromo(sql);
  for (const row of open) {
    const rates = ratesFor(row.term_label, row.amount, offer.tiers);
    await sql`update fundings set promo_apy = ${rates.promo}, final_apy = ${rates.final} where id = ${row.id} and final_apy = ''`;
  }
}

async function ensureContactColumns(sql: Sql) {
  await sql`alter table fundings add column if not exists contact_phone text not null default ''`;
  await sql`alter table fundings add column if not exists contact_by text not null default 'call'`;
}

async function ensureInvoiceBillingColumn(sql: Sql) {
  await sql`alter table fundings add column if not exists invoice_billing jsonb not null default '{}'::jsonb`;
}

export const listFundings = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  await ensureInvoiceBillingColumn(sql);
  await ensureContactColumns(sql);
  await ensureFundingExtras(sql);
  const { restyleLegacyFundingCodes } = await import("@/lib/funding-codes.server");
  await restyleLegacyFundingCodes(sql);
  const { ensureDemoApplications } = await import("@/lib/seed-applications.server");
  await ensureDemoApplications(sql);
  const rows = await sql<{
    id: string;
    email: string;
    type_id: string;
    name: string;
    issuer: string;
    structure: string;
    currency: string;
    jurisdiction: string;
    coupon_type: string;
    minimum_investment: string;
    credit_rating: string;
    capital_protection: string;
    amount: string;
    frequency: string;
    term_label: string;
    status: FundingPosition["status"];
    advisor_id: string | null;
    advisor_name: string | null;
    advisor_phone: string | null;
    signed: boolean;
    signer_name: string;
    signed_on: string | null;
    confirmed_on: string | null;
    deposit_code: string;
    deposit_number: string;
    account_number: string;
    reference_number: string;
    payment_file_name: string;
    promo_apy: string;
    final_apy: string;
    invoice_billing: unknown;
    contact_phone: string;
    contact_by: string;
    created_at: string;
    origin: string;
  }>`
    select f.id, f.email, f.type_id, t.name, t.issuer, t.structure, t.currency, t.jurisdiction,
           t.coupon_type, t.minimum_investment, t.credit_rating, t.capital_protection,
           f.amount, f.frequency, f.term_label, f.status, f.advisor_id,
           a.name as advisor_name, a.phone as advisor_phone,
           (f.signed_at is not null) as signed,
           coalesce(nullif(f.signer_name, ''), nullif(app.applicant_name, ''), '') as signer_name,
           to_char(f.signed_at at time zone 'UTC', 'YYYY-MM-DD') as signed_on,
           to_char(f.payment_approved_at at time zone 'UTC', 'YYYY-MM-DD') as confirmed_on,
           f.deposit_code, f.deposit_number, f.account_number, f.reference_number,
           f.payment_file_name, f.promo_apy, f.final_apy, f.invoice_billing, f.contact_phone, f.contact_by,
           to_char(f.created_at at time zone 'UTC', 'YYYY-MM-DD') as created_at,
           coalesce(f.origin, '') as origin
    from fundings f
    join investment_types t on t.id = f.type_id
    left join advisors a on a.id = f.advisor_id
    left join lateral (
      select applicant_name from applications
      where lower(email) = lower(f.email)
      order by submitted_at desc
      limit 1
    ) app on true
    order by f.created_at desc
  `;
  return rows.map((row) => ({
    id: row.id,
    email: row.email,
    typeId: row.type_id,
    name: row.name,
    issuer: row.issuer,
    structure: row.structure,
    currency: row.currency,
    jurisdiction: row.jurisdiction,
    couponType: row.coupon_type,
    minimumInvestment: row.minimum_investment,
    creditRating: row.credit_rating,
    capitalProtection: row.capital_protection,
    amount: row.amount,
    frequency: row.frequency,
    termLabel: row.term_label,
    status: row.status,
    advisorId: row.advisor_id ?? "",
    advisorName: row.advisor_name ?? "",
    advisorPhone: row.advisor_phone ?? "",
    signed: Boolean(row.signed),
    signerName: row.signer_name ?? "",
    signedOn: row.signed_on ?? "",
    confirmedOn: row.confirmed_on ?? "",
    depositCode: row.deposit_code ?? "",
    depositNumber: row.deposit_number ?? "",
    accountNumber: row.account_number ?? "",
    referenceNumber: row.reference_number ?? "",
    paymentFileName: row.payment_file_name ?? "",
    promoApy: row.promo_apy ?? "",
    finalApy: row.final_apy ?? "",
    contactPhone: row.contact_phone ?? "",
    contactBy: row.contact_by ?? "call",
    createdAt: row.created_at,
    origin: row.origin ?? "",
    billing: resolveInvoiceBilling(row.invoice_billing, row.signer_name || row.email, row.reference_number ?? ""),
  }));
});

export const updateFunding = createServerFn({ method: "POST" })
  .validator((input: { id: string; status: FundingPosition["status"]; advisorId: string; depositCode: string; depositNumber: string; accountNumber: string; referenceNumber: string; amount: string; openedOn: string }) => {
    if (!["pending", "approved_phone", "instructions_sent", "payment_approved", "cancelled"].includes(input.status)) throw new Error("Unknown status.");
    const depositCode = input.depositCode.trim();
    const depositNumber = input.depositNumber.trim();
    const accountNumber = input.accountNumber.trim();
    const referenceNumber = input.referenceNumber.trim();
    if (!depositCode || !depositNumber || !accountNumber || !referenceNumber) throw new Error("Fill in every reference field.");
    const openedOn = input.openedOn.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(openedOn)) throw new Error("Enter the certificate date.");
    const numeric = Number(input.amount.replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(numeric) || numeric <= 0) throw new Error("Enter an investment amount.");
    const amount = numeric.toLocaleString("en-US", { style: "currency", currency: "USD" });
    return { ...input, depositCode, depositNumber, accountNumber, referenceNumber, amount, openedOn };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureFundingExtras(sql);
    const taken = await sql<{ id: string }>`
      select id from fundings
      where id <> ${data.id}
        and (
          deposit_code = ${data.depositCode}
          or deposit_number = ${data.depositNumber}
          or account_number = ${data.accountNumber}
          or reference_number = ${data.referenceNumber}
        )
      limit 1
    `;
    if (taken[0]) throw new Error("That number is already used on another investment.");
    const current = await fundingDetail(sql, data.id);
    if (!current) throw new Error("Investment not found.");
    if (data.status !== current.status) {
      const from = current.status;
      const to = data.status;
      const allowed =
        ((from === "pending" || from === "approved_phone") && (to === "pending" || to === "approved_phone" || to === "cancelled"))
        || (from === "instructions_sent" && to === "cancelled");
      if (!allowed) throw new Error("Create the invoice on the Invoices tab. Confirm the payment there after the wire file is attached.");
      const step = fundingStep(to);
      if (step) {
        const origin = await sql<{ origin: string }>`select coalesce(origin, '') as origin from fundings where id = ${data.id}`;
        if (origin[0]?.origin === "desk" && !data.advisorId) throw new Error("Assign an advisor before emailing this client.");
      }
    }
    const rates = current.amount === data.amount ? null : ratesFor(current.term_label, data.amount, (await loadPromo(sql)).tiers);
    await sql`
      update fundings
      set status = ${data.status},
          advisor_id = ${data.advisorId || null},
          deposit_code = ${data.depositCode},
          deposit_number = ${data.depositNumber},
          account_number = ${data.accountNumber},
          reference_number = ${data.referenceNumber},
          amount = ${data.amount},
          promo_apy = ${rates ? rates.promo : (current.promo_apy ?? "")},
          final_apy = ${rates ? rates.final : (current.final_apy ?? "")},
          created_at = ${data.openedOn}::timestamp
      where id = ${data.id}
    `;
    if (current && current.status !== data.status) {
      const step = fundingStep(data.status);
      if (step) await sendFundingClient(sql, { id: data.id, step });
    }
    return { ok: true };
  });

async function paymentReceiptFile(sql: Sql, id: string) {
  try {
    const content = await paymentReceiptPdf(sql, id);
    return content ? [{ filename: "payment-receipt.pdf", content }] : undefined;
  } catch {
    return undefined;
  }
}

async function paymentReceiptPdf(sql: Sql, id: string, preview = false) {
  await ensureInvoiceBillingColumn(sql);
  const rows = await sql<{
    email: string;
    amount: string;
    term_label: string;
    reference_number: string | null;
    deposit_code: string | null;
    account_number: string | null;
    promo_apy: string | null;
    final_apy: string | null;
    received_on: string | null;
    applicant_name: string | null;
    payload: ApplicationPayload | string | null;
    invoice_billing: unknown;
  }>`
    select f.email, f.amount, f.term_label, f.reference_number, f.deposit_code, f.account_number,
           f.promo_apy, f.final_apy, f.invoice_billing,
           to_char(coalesce(f.payment_approved_at, f.payment_uploaded_at, now()) at time zone 'UTC', 'YYYY-MM-DD') as received_on,
           app.applicant_name, app.payload
    from fundings f
    left join lateral (
      select applicant_name, payload from applications
      where lower(email) = lower(f.email)
      order by submitted_at desc nulls last
      limit 1
    ) app on true
    where f.id = ${id} and (f.status = 'payment_approved' or (${preview}::boolean and f.status = 'instructions_sent'))
  `;
  const row = rows[0];
  if (!row) return "";
  const payload = row.payload ? (typeof row.payload === "string" ? (JSON.parse(row.payload) as ApplicationPayload) : row.payload) : null;
  const clientName = row.applicant_name || [payload?.firstName, payload?.surname].filter(Boolean).join(" ") || row.email;
  const address = [
    [payload?.street, payload?.apt].filter(Boolean).join(" "),
    [payload?.city, payload?.region, payload?.postal].filter(Boolean).join(", "),
    payload?.country ?? "",
  ].filter(Boolean);
  const rates = row.final_apy ? { promo: row.promo_apy || "—", final: row.final_apy } : ratesFor(row.term_label, row.amount, (await loadPromo(sql)).tiers);
  const { buildReceiptPdf } = await import("@/lib/investment-pdf.server");
  const brand = await readPdfBrand(sql);
  return buildReceiptPdf({
    clientName,
    address,
    email: row.email,
    amount: row.amount,
    term: row.term_label,
    promoApy: rates.promo,
    finalApy: rates.final,
    depositCode: row.deposit_code ?? "",
    accountNumber: row.account_number ?? "",
    receivedOn: usDate(row.received_on || ""),
    billing: resolveInvoiceBilling(row.invoice_billing, clientName, row.reference_number ?? ""),
    logo: brand.logo,
    companyAddress: brand.companyAddress,
  });
}

export async function receiptPdfForToken(sql: Sql, token: string) {
  if (!/^[a-f0-9]{32,80}$/i.test(token)) return null;
  await sql`alter table fundings add column if not exists invoice_token text not null default ''`;
  const rows = await sql<{ id: string }>`select id from fundings where invoice_token = ${token} and status = 'payment_approved' limit 1`;
  if (!rows[0]) return null;
  return paymentReceiptPdf(sql, rows[0].id);
}

async function receiptPublicLink(sql: Sql, id: string) {
  await sql`alter table fundings add column if not exists invoice_token text not null default ''`;
  const rows = await sql<{ invoice_token: string }>`select coalesce(invoice_token, '') as invoice_token from fundings where id = ${id}`;
  if (!rows[0]) return "";
  let token = rows[0].invoice_token.trim();
  if (!/^[a-f0-9]{32,80}$/i.test(token)) {
    token = randomBytes(24).toString("hex");
    await sql`update fundings set invoice_token = ${token} where id = ${id}`;
  }
  const settings = await sql<{ value: string }>`select value from site_settings where key = 'public_domain'`;
  const configured = (settings[0]?.value || "").trim().replace(/\/$/, "");
  const { readPortalOrigin } = await import("@/lib/mail.server");
  const origin = /^https?:\/\//i.test(configured) ? configured : (await readPortalOrigin(sql)).replace(/\/$/, "");
  if (!/^https?:\/\//i.test(origin)) return "";
  return `${origin}/receipt/${token}`;
}

const PAYMENT_FILE = /^data:(application\/pdf|image\/png|image\/jpeg);base64,/;

export const uploadPaymentConfirmation = createServerFn({ method: "POST" })
  .validator((input: { id: string; fileName: string; file: string }) => input)
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor");
    if (!email) throw new Error("Sign in required.");
    if (!data.fileName.trim() || !PAYMENT_FILE.test(data.file) || data.file.length > 7_000_000) {
      throw new Error("Attach a PDF or image under 5 MB.");
    }
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ id: string }>`
      update fundings
      set payment_file_name = ${data.fileName.trim()}, payment_file = ${data.file}, payment_uploaded_at = now()
      where id = ${data.id} and email = ${email} and status = 'instructions_sent'
      returning id
    `;
    if (!rows[0]) throw new Error("The invoice has not been generated for this investment.");
    const name = await investorName(sql, email);
    const { sendTelegramNotice } = await import("@/lib/mail.server");
    await sendTelegramNotice(sql, "Wire confirmation uploaded", `${name} (${email}) uploaded ${data.fileName.trim()}. Send the transfer-received email from the certificate when you are ready.`).catch(() => undefined);
    return { ok: true };
  });

export const getPaymentFile = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const investor = getCookie("ah_investor");
    const rows = investor
      ? await sql<{ payment_file_name: string; payment_file: string }>`
          select payment_file_name, payment_file from fundings where id = ${data.id} and email = ${investor}
        `
      : [];
    const own = rows[0];
    if (own?.payment_file) return { fileName: own.payment_file_name, file: own.payment_file };
    await requireAdmin();
    const adminRows = await sql<{ payment_file_name: string; payment_file: string }>`
      select payment_file_name, payment_file from fundings where id = ${data.id}
    `;
    const file = adminRows[0];
    if (!file?.payment_file) throw new Error("No payment confirmation is attached.");
    return { fileName: file.payment_file_name, file: file.payment_file };
  });

export const downloadPaymentReceipt = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const investor = getCookie("ah_investor");
    const owned = investor
      ? await sql<{ id: string }>`select id from fundings where id = ${data.id} and email = ${investor} and payment_file_name <> ''`
      : [];
    if (!owned[0]) await requireAdmin();
    const pdf = await paymentReceiptPdf(sql, data.id);
    if (!pdf) throw new Error("Upload the payment confirmation before a receipt can be created.");
    return { pdf };
  });

export const previewReceiptFile = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const pdf = await paymentReceiptPdf(await getSql(), data.id, true);
    if (!pdf) throw new Error("Generate the invoice before previewing the receipt.");
    return { pdf };
  });

export const approvePayment = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const gate = await sql<{ origin: string; advisor_id: string }>`select coalesce(origin, '') as origin, coalesce(advisor_id, '') as advisor_id from fundings where id = ${data.id}`;
    if (gate[0]?.origin === "desk" && !gate[0].advisor_id) throw new Error("Assign an advisor before emailing this client.");
    const rows = await sql<{ id: string }>`
      update fundings set status = 'payment_approved', payment_approved_at = now()
      where id = ${data.id} and payment_file <> '' and status = 'instructions_sent'
      returning id
    `;
    if (!rows[0]) throw new Error("A wire confirmation is required before approval.");
    return { ok: true };
  });

export const approveEmailedPayment = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const gate = await sql<{ origin: string; advisor_id: string; payment_file_name: string }>`
      select coalesce(origin, '') as origin, coalesce(advisor_id, '') as advisor_id, coalesce(payment_file_name, '') as payment_file_name
      from fundings where id = ${data.id}
    `;
    if (!gate[0]) throw new Error("This certificate could not be found.");
    if (gate[0].origin === "desk" && !gate[0].advisor_id) throw new Error("Assign an advisor before emailing this client.");
    if (gate[0].payment_file_name) throw new Error("A confirmation is already attached. Use Approve payment.");
    const rows = await sql<{ id: string }>`
      update fundings
      set status = 'payment_approved',
          payment_approved_at = now(),
          payment_uploaded_at = coalesce(payment_uploaded_at, now()),
          payment_file_name = 'Received by email',
          payment_file = 'email'
      where id = ${data.id} and status = 'instructions_sent' and coalesce(payment_file_name, '') = ''
      returning id
    `;
    if (!rows[0]) throw new Error("Generate the invoice before marking it paid.");
    return { ok: true };
  });

async function prepareEmailedReceipt(sql: Sql, id: string) {
  const rows = await sql<{ id: string; email: string; status: string; advisor_id: string; signer_name: string; payment_file_name: string }>`
    select id, email, status, coalesce(advisor_id, '') as advisor_id, coalesce(signer_name, '') as signer_name, coalesce(payment_file_name, '') as payment_file_name
    from fundings where id = ${id}
  `;
  const funding = rows[0];
  if (!funding) throw new Error("This certificate could not be found.");
  if (funding.status !== "instructions_sent") throw new Error("Generate the invoice before sending the receipt.");
  if (funding.payment_file_name) throw new Error("A confirmation is already attached. Approve that payment, then send the receipt from Transactions.");
  if (!funding.advisor_id) throw new Error("Assign an advisor before sending this letter.");
  const advisors = await sql<{ id: string; name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`
    select id, name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone
    from advisors where id = ${funding.advisor_id}
  `;
  const advisor = advisors[0];
  const mailbox = advisor?.mailbox?.trim() || "";
  if (!advisor || !mailbox) throw new Error("The advisor needs a verified mailbox before this letter can be sent.");
  const name = funding.signer_name.trim() || await investorName(sql, funding.email);
  const recipients = await leadRecipientList(sql, funding.email);
  const detail = await fundingDetail(sql, funding.id);
  const copy = DESK_MAIL.payment_approved ?? { subject: "Your payment receipt", message: "Your payment receipt is attached.", closing: "" };
  const { advisorNoteLetter, applyEmailStyle, receiptConfirmationPanel } = await import("@/lib/email-templates");
  const { readEmailStyles, readPortalOrigin } = await import("@/lib/mail.server");
  const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('company_name', 'company_phone', 'email_logo')`;
  const company = settings.find((item) => item.key === "company_name")?.value?.trim() || DEFAULT_COMPANY_NAME;
  const styles = await readEmailStyles(sql);
  const facts = await receiptFacts(sql, detail ? { ...detail, status: "payment_approved" } : null);
  const panel = facts ? receiptConfirmationPanel({ ...facts, company }) : { html: "", text: "" };
  const message = copy.message.replaceAll("{{company}}", company);
  const closing = (copy.closing || "").replaceAll("{{company}}", company);
  const letter = advisorNoteLetter({
    company,
    companyPhone: settings.find((item) => item.key === "company_phone")?.value?.trim() || "",
    logo: settings.find((item) => item.key === "email_logo")?.value || null,
    pageUrl: (await readPortalOrigin(sql)).replace(/\/$/, ""),
    advisor: { name: advisor.name, phone: advisor.phone, email: advisor.email || mailbox, mailbox, role: advisor.role, personalPhone: advisor.personal_phone },
    greeting: `Dear ${name},`,
    message,
    panelHtml: panel.html,
    closing,
  });
  return {
    funding,
    advisor,
    name,
    subject: copy.subject,
    message,
    panelHtml: panel.html,
    closing,
    html: applyEmailStyle(letter.html, styles.advisor, styles.colors),
    to: recipients,
    fromName: advisor.name,
    fromEmail: mailbox,
  };
}

export const previewEmailedReceipt = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const prepared = await prepareEmailedReceipt(await getSql(), data.id);
    return {
      subject: prepared.subject,
      html: prepared.html,
      to: prepared.to,
      fromName: prepared.fromName,
      fromEmail: prepared.fromEmail,
    };
  });

export const sendEmailedReceipt = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const prepared = await prepareEmailedReceipt(sql, data.id);
    const marked = await sql<{ id: string }>`
      update fundings
      set status = 'payment_approved',
          payment_approved_at = now(),
          created_at = (date_trunc('day', now() at time zone 'UTC') at time zone 'UTC'),
          payment_uploaded_at = coalesce(payment_uploaded_at, now()),
          payment_file_name = 'Received by email',
          payment_file = 'email'
      where id = ${prepared.funding.id} and status = 'instructions_sent' and coalesce(payment_file_name, '') = ''
      returning id
    `;
    if (!marked[0]) throw new Error("Generate the invoice before sending the receipt.");
    const pdf = await paymentReceiptPdf(sql, prepared.funding.id);
    if (!pdf) throw new Error("The receipt could not be created.");
    await sendAdvisorClientLetter(sql, {
      to: prepared.to,
      name: prepared.name,
      advisorId: prepared.advisor.id,
      subject: prepared.subject,
      message: prepared.message,
      panelHtml: prepared.panelHtml,
      closing: prepared.closing,
      step: "payment_approved",
      relatedId: prepared.funding.id,
      attachments: [{ filename: "payment-receipt.pdf", content: pdf }],
    });
    const { sendTelegramNotice } = await import("@/lib/mail.server");
    const receiptUrl = await receiptPublicLink(sql, prepared.funding.id);
    await sendTelegramNotice(sql, "Payment receipt sent", [`${prepared.name} (${prepared.to}) was emailed the payment receipt. The certificate is active.`, receiptUrl].filter(Boolean).join("\n")).catch(() => undefined);
    return { ok: true as const };
  });

async function prepareTransferReceived(sql: Sql, id: string) {
  const rows = await sql<{ id: string; email: string; status: string; advisor_id: string; signer_name: string }>`
    select id, email, status, coalesce(advisor_id, '') as advisor_id, coalesce(signer_name, '') as signer_name
    from fundings where id = ${id}
  `;
  const funding = rows[0];
  if (!funding) throw new Error("This certificate could not be found.");
  if (funding.status !== "instructions_sent") throw new Error("Send this while the transfer is still being processed.");
  if (!funding.advisor_id) throw new Error("Assign an advisor before sending this letter.");
  const advisors = await sql<{ id: string; name: string; email: string; mailbox: string; role: string; phone: string; personal_phone: string }>`
    select id, name, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(phone, '') as phone, coalesce(personal_phone, '') as personal_phone
    from advisors where id = ${funding.advisor_id}
  `;
  const advisor = advisors[0];
  const mailbox = advisor?.mailbox?.trim() || "";
  if (!advisor || !mailbox) throw new Error("The advisor needs a verified mailbox before this letter can be sent.");
  const name = funding.signer_name.trim() || await investorName(sql, funding.email);
  await ensureInvoiceBillingColumn(sql);
  const detail = await sql<{ amount: string; term_label: string; promo_apy: string; final_apy: string; reference_number: string; invoice_billing: unknown; uploaded_at: Date | string | null }>`
    select amount, term_label, coalesce(promo_apy, '') as promo_apy, coalesce(final_apy, '') as final_apy,
           coalesce(reference_number, '') as reference_number, invoice_billing, payment_uploaded_at as uploaded_at
    from fundings where id = ${funding.id}
  `;
  const row = detail[0];
  const apps = await sql<{ payload: ApplicationPayload | string | null }>`
    select payload from applications where lower(email) = ${funding.email.toLowerCase()} order by submitted_at desc nulls last limit 1
  `;
  let payload: ApplicationPayload | null = null;
  try {
    payload = typeof apps[0]?.payload === "string" ? JSON.parse(apps[0].payload) as ApplicationPayload : apps[0]?.payload ?? null;
  } catch {
    payload = null;
  }
  const billing = resolveInvoiceBilling(row?.invoice_billing, name, row?.reference_number || "");
  const rates = row?.final_apy ? { final: row.final_apy } : ratesFor(row?.term_label || "", row?.amount || "", (await loadPromo(sql)).tiers);
  const rate = !rates.final || rates.final === "—" ? "—" : rates.final.includes("%") ? rates.final : `${rates.final}%`;
  const months = Number((row?.term_label || "").match(/(\d+)/)?.[1] || 0);
  const when = row?.uploaded_at ? new Date(row.uploaded_at) : new Date();
  const stamp = wireStamp(Number.isNaN(when.getTime()) ? new Date() : when);
  const amountNumber = Number(String(row?.amount || "").replace(/[^0-9.]/g, ""));
  const amount = Number.isFinite(amountNumber) ? amountNumber.toLocaleString("en-US", { style: "currency", currency: "USD" }) : row?.amount || "";
  const { wireProcessingLetter, applyEmailStyle } = await import("@/lib/email-templates");
  const { readEmailStyles, readPortalOrigin } = await import("@/lib/mail.server");
  const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key = 'email_logo'`;
  const letter = wireProcessingLetter({
    clientName: name,
    amount,
    valueDate: stamp.date,
    receivedAt: stamp.time,
    accountNumber: billing.accountNumber,
    accountName: billing.accountName,
    reference: billing.crn,
    term: months ? `${months} Month${months === 1 ? "" : "s"}` : row?.term_label || "",
    apy: rate,
    originatorName: name.toUpperCase(),
    originatorBank: String(payload?.bankName || "").trim().toUpperCase(),
    advisor: {
      name: advisor.name,
      phone: advisor.phone,
      email: advisor.email,
      mailbox,
      role: advisor.role,
      personalPhone: advisor.personal_phone,
    },
    company: await readCompanyName(sql),
    logo: settings[0]?.value || null,
    portalUrl: await readPortalOrigin(sql),
  });
  const styles = await readEmailStyles(sql);
  return {
    funding,
    advisor,
    mailbox,
    name,
    replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : mailbox,
    letter,
    logo: settings[0]?.value || "",
    html: applyEmailStyle(letter.html, styles.advisor, styles.colors),
  };
}

export const previewTransferReceived = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const prepared = await prepareTransferReceived(await getSql(), data.id);
    return {
      subject: prepared.letter.subject,
      html: prepared.html,
      to: prepared.funding.email,
      fromName: prepared.advisor.name,
      fromEmail: prepared.mailbox,
    };
  });

export const sendTransferReceived = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const prepared = await prepareTransferReceived(sql, data.id);
    const { sendFromMailbox, ensureMailColumn, sendTelegramNotice, emailLogoFile } = await import("@/lib/mail.server");
    const logoFile = emailLogoFile(prepared.logo || "");
    const html = logoFile ? prepared.html.replace(/src="\/email-logo[^"]*"/, `src="cid:${logoFile.filename}"`) : prepared.html;
    const sent = await sendFromMailbox(sql, {
      to: prepared.funding.email,
      subject: prepared.letter.subject,
      text: prepared.letter.text,
      html,
      fromAddress: prepared.mailbox,
      replyTo: prepared.replyTo,
      replyName: prepared.advisor.name,
      attachments: logoFile ? [logoFile] : [],
    });
    if (sent.delivery !== "sent") throw new Error(sent.error || "The advisor letter was not sent.");
    await ensureMailColumn(sql);
    await sql`
      insert into notifications (id, audience, recipient, step, subject, body, html, related_id, delivery, resend_id, mail_status, mail_provider, advisor_id)
      values (${crypto.randomUUID()}, 'client', ${prepared.funding.email}, 'payment_uploaded', ${prepared.letter.subject}, ${prepared.letter.text}, ${prepared.html}, ${prepared.funding.id}, 'sent', ${sent.messageId}, 'sent', ${sent.provider}, ${prepared.advisor.id})
    `;
    await sendTelegramNotice(sql, "Transfer received email sent", `${prepared.name} (${prepared.funding.email}) was emailed that the wire is being processed.`).catch(() => undefined);
    return { ok: true as const, email: prepared.funding.email };
  });

export const listTransactions = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql<{ id: string; name: string; email: string; deposit_code: string; amount: string; confirmed_on: string; receipt_sent: boolean }>`
    select f.id,
           coalesce(nullif(app.applicant_name, ''), nullif(f.signer_name, ''), f.email) as name,
           f.email,
           coalesce(f.deposit_code, '') as deposit_code,
           f.amount,
           coalesce(to_char(f.payment_approved_at at time zone 'UTC', 'YYYY-MM-DD'), '') as confirmed_on,
           exists (
             select 1 from notifications n
             where n.related_id = f.id::text and n.step = 'payment_approved' and n.audience = 'client' and n.delivery = 'sent'
           ) as receipt_sent
    from fundings f
    left join lateral (
      select applicant_name from applications
      where lower(email) = lower(f.email)
      order by submitted_at desc nulls last
      limit 1
    ) app on true
    where f.status = 'payment_approved'
    order by f.payment_approved_at desc nulls last, f.created_at desc
  `;
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    depositCode: row.deposit_code,
    amount: row.amount,
    confirmedOn: row.confirmed_on,
    receiptSent: Boolean(row.receipt_sent),
  }));
});

async function paymentReceiptPreview(sql: Sql, id: string) {
  const meta = await sql<{ origin: string; advisor_id: string; email: string; status: string }>`
    select coalesce(origin, '') as origin, coalesce(advisor_id, '') as advisor_id, email, status
    from fundings where id = ${id}
  `;
  const row = meta[0];
  if (!row || row.status !== "payment_approved") throw new Error("Mark the invoice paid before sending a receipt.");
  const name = await investorName(sql, row.email);
  const recipients = await leadRecipientList(sql, row.email);
  const body = await detailText(sql, await fundingDetail(sql, id));
  const { advisorNoteLetter, applyEmailStyle, renderStep, receiptConfirmationPanel } = await import("@/lib/email-templates");
  const { readEmailStyles, readPortalOrigin, readMailConfig } = await import("@/lib/mail.server");
  const styles = await readEmailStyles(sql);
  const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('company_name', 'company_phone', 'email_logo')`;
  const company = settings.find((item) => item.key === "company_name")?.value?.trim() || DEFAULT_COMPANY_NAME;
  const companyPhone = settings.find((item) => item.key === "company_phone")?.value?.trim() || "";
  const logo = settings.find((item) => item.key === "email_logo")?.value || null;
  const origin = (await readPortalOrigin(sql)).replace(/\/$/, "");
  if (row.advisor_id) {
    const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`
      select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone
      from advisors where id = ${row.advisor_id}
    `;
    const advisor = advisors[0];
    if (!advisor?.mailbox) throw new Error("The advisor needs a verified mailbox before this letter can be sent.");
    const copy = DESK_MAIL.payment_approved ?? { subject: "Your payment receipt", message: "Your payment receipt is attached." };
    const facts = await receiptFacts(sql, await fundingDetail(sql, id));
    const panel = facts ? receiptConfirmationPanel({ ...facts, company }) : { html: "", text: "" };
    const letter = advisorNoteLetter({
      company,
      companyPhone,
      logo,
      pageUrl: origin,
      advisor: { name: advisor.name, phone: advisor.phone, email: advisor.email || advisor.mailbox, mailbox: advisor.mailbox, role: advisor.role, personalPhone: advisor.personal_phone },
      greeting: `Dear ${name},`,
      message: copy.message.replaceAll("{{company}}", company),
      panelHtml: panel.html,
      closing: (copy.closing || "").replaceAll("{{company}}", company),
    });
    return {
      subject: copy.subject,
      html: applyEmailStyle(letter.html, styles.advisor, styles.colors),
      to: recipients,
      fromName: advisor.name,
      fromEmail: advisor.mailbox,
    };
  }
  const mail = await readMailConfig(sql);
  const letter = renderStep("payment_approved", "client", {
    name,
    email: row.email,
    detail: body,
    companyName: company,
    companyPhone,
    emailLogo: logo,
    portalUrl: origin,
    transactionalStyle: styles.transactional,
    emailColors: styles.colors,
  });
  return { subject: letter.subject, html: letter.html, to: recipients, fromName: company, fromEmail: mail.from };
}

export const previewPaymentReceipt = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    return paymentReceiptPreview(await getSql(), data.id);
  });

export const sendPaymentReceipt = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const pdf = await paymentReceiptPdf(sql, data.id);
    if (!pdf) throw new Error("The receipt could not be created.");
    const receipt = [{ filename: "payment-receipt.pdf", content: pdf }];
    await sendFundingClient(sql, { id: data.id, step: "payment_approved", attachments: receipt, clientAttachments: receipt });
    const meta = await sql<{ email: string }>`select email from fundings where id = ${data.id}`;
    const email = meta[0]?.email || "";
    const name = email ? await investorName(sql, email) : "Client";
    const to = email ? await leadRecipientList(sql, email) : email;
    const { sendTelegramNotice } = await import("@/lib/mail.server");
    const receiptUrl = await receiptPublicLink(sql, data.id);
    await sendTelegramNotice(sql, "Payment receipt sent", [`${name} (${to}) was emailed the payment receipt. The certificate is active.`, receiptUrl].filter(Boolean).join("\n")).catch(() => undefined);
    return { ok: true as const };
  });

async function ensurePortalLogin(sql: Sql, email: string, name: string, phone = "") {
  await sql`alter table applications add column if not exists portal_password_pending text not null default ''`;
  const existing = await sql<{ id: string; pending: string }>`
    select id, coalesce(portal_password_pending, '') as pending
    from applications where lower(email) = ${email}
    order by submitted_at desc limit 1
  `;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const password = existing[0]?.pending?.trim() || Array.from(randomBytes(12), (byte) => alphabet[byte % alphabet.length]).join("");
  const { hashPassword } = await import("@/lib/passwords.server");
  const passwordHash = await hashPassword(password);
  let id = existing[0]?.id || "";
  if (id) {
    await sql`
      update applications
      set status = 'approved', password_hash = ${passwordHash}, portal_password_pending = ${password}, applicant_name = coalesce(nullif(applicant_name, ''), ${name})
      where id = ${id}
    `;
  } else {
    const { EMPTY_FORM } = await import("@/lib/application-data");
    const parts = name.split(/\s+/).filter(Boolean);
    const { password: _ignoredPassword, confirmPassword: _ignoredConfirm, ...base } = EMPTY_FORM;
    void _ignoredPassword;
    void _ignoredConfirm;
    const payload = { ...base, firstName: parts[0] || name, surname: parts.slice(1).join(" "), email, phone, process: "portal" as const, source: "desk-cd" };
    id = crypto.randomUUID();
    await sql`
      insert into applications (id, status, applicant_name, email, account_type, currency, payload, password_hash, portal_password_pending)
      values (${id}, ${"approved"}, ${name}, ${email}, ${"Individual"}, ${"USD"}, ${JSON.stringify(payload)}::jsonb, ${passwordHash}, ${password})
    `;
  }
  await sql`
    insert into investor_users (email, password_hash, application_id)
    values (${email}, ${passwordHash}, ${id})
    on conflict (email) do update
    set password_hash = excluded.password_hash, application_id = excluded.application_id
  `;
  return { id, password };
}

async function portalLetterPreview(sql: Sql, id: string) {
  await sql`alter table fundings add column if not exists contact_phone text not null default ''`;
  const meta = await sql<{ advisor_id: string; email: string; status: string; signer_name: string; phone: string }>`
    select coalesce(advisor_id, '') as advisor_id, email, status, coalesce(signer_name, '') as signer_name, coalesce(contact_phone, '') as phone
    from fundings where id = ${id}
  `;
  const row = meta[0];
  if (!row || (row.status !== "payment_approved" && row.status !== "instructions_sent")) throw new Error("Generate the invoice before sending portal access.");
  if (!row.advisor_id) throw new Error("Assign an advisor before sending this letter.");
  const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`
    select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone
    from advisors where id = ${row.advisor_id}
  `;
  const advisor = advisors[0];
  if (!advisor?.mailbox) throw new Error("The advisor needs a verified mailbox before this letter can be sent.");
  const name = row.signer_name.trim() || await investorName(sql, row.email);
  const login = await ensurePortalLogin(sql, row.email.trim().toLowerCase(), name, row.phone);
  const { advisorNoteLetter, applyEmailStyle, receiptConfirmationPanel } = await import("@/lib/email-templates");
  const { readEmailStyles, readPortalOrigin } = await import("@/lib/mail.server");
  const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('company_name', 'company_phone', 'email_logo')`;
  const company = settings.find((item) => item.key === "company_name")?.value?.trim() || DEFAULT_COMPANY_NAME;
  const origin = (await readPortalOrigin(sql)).replace(/\/$/, "");
  const facts = await receiptFacts(sql, await fundingDetail(sql, id));
  const sentReceipt = await sql<{ id: string }>`
    select id from notifications
    where related_id = ${id}::text and step = 'payment_approved' and audience = 'client' and delivery = 'sent'
    limit 1
  `;
  if (sentReceipt[0] && row.status !== "payment_approved") {
    await sql`
      update fundings
      set status = 'payment_approved', payment_approved_at = coalesce(payment_approved_at, now())
      where id = ${id} and status = 'instructions_sent'
    `;
  }
  const pending = row.status !== "payment_approved" && !sentReceipt[0];
  const panel = facts ? receiptConfirmationPanel({ ...facts, company, pending, portal: { email: row.email.trim().toLowerCase(), password: login.password, login: origin ? `${origin}/login` : "" } }) : { html: "", text: "" };
  const subject = "Your investor portal sign-in";
  const message = pending
    ? "A sign-in for the investor portal is ready. Use the email and temporary password below, then change the password after you sign in."
    : "The payment has been approved and the certificate is active. The receipt is attached. The investor portal sign-in is below. Change the temporary password after you sign in.";
  const letter = advisorNoteLetter({
    company,
    companyPhone: settings.find((item) => item.key === "company_phone")?.value?.trim() || "",
    logo: settings.find((item) => item.key === "email_logo")?.value || null,
    pageUrl: origin,
    advisor: { name: advisor.name, phone: advisor.phone, email: advisor.email || advisor.mailbox, mailbox: advisor.mailbox, role: advisor.role, personalPhone: advisor.personal_phone },
    greeting: `Dear ${name},`,
    message,
    panelHtml: panel.html,
  });
  const styles = await readEmailStyles(sql);
  return {
    subject,
    html: applyEmailStyle(letter.html, styles.advisor, styles.colors),
    text: letter.text,
    message,
    panelHtml: panel.html,
    to: await leadRecipientList(sql, row.email),
    fromName: advisor.name,
    fromEmail: advisor.mailbox,
    name,
    advisorId: row.advisor_id,
    applicationId: login.id,
    attachment: pending ? "" : "payment-receipt.pdf",
  };
}

export const previewPortalLetter = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const prepared = await portalLetterPreview(await getSql(), data.id);
    return { subject: prepared.subject, html: prepared.html, to: prepared.to, fromName: prepared.fromName, fromEmail: prepared.fromEmail, attachment: prepared.attachment };
  });

export const sendPortalLetter = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => ({ id: (input.id || "").trim() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const prepared = await portalLetterPreview(sql, data.id);
    const pdf = prepared.attachment ? await paymentReceiptPdf(sql, data.id) : "";
    await sendAdvisorClientLetter(sql, {
      to: prepared.to,
      name: prepared.name,
      advisorId: prepared.advisorId,
      subject: prepared.subject,
      message: prepared.message,
      panelHtml: prepared.panelHtml,
      step: "portal_login",
      relatedId: data.id,
      attachments: pdf ? [{ filename: "payment-receipt.pdf", content: pdf }] : [],
    });
    await sql`update applications set portal_password_pending = '' where id = ${prepared.applicationId}`;
    const { sendTelegramNotice } = await import("@/lib/mail.server");
    await sendTelegramNotice(sql, "Portal sign-in sent", `${prepared.name} (${prepared.to}) was emailed the portal sign-in. The temporary password is not included in this notice.`).catch(() => undefined);
    return { ok: true as const };
  });

export const rejectPayment = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const gate = await sql<{ origin: string; advisor_id: string }>`select coalesce(origin, '') as origin, coalesce(advisor_id, '') as advisor_id from fundings where id = ${data.id}`;
    if (gate[0]?.origin === "desk" && !gate[0].advisor_id) throw new Error("Assign an advisor before emailing this client.");
    const rows = await sql<{ id: string }>`
      update fundings
      set payment_file_name = '', payment_file = '', payment_uploaded_at = null
      where id = ${data.id} and status = 'instructions_sent' and payment_file <> ''
      returning id
    `;
    if (!rows[0]) throw new Error("There is no wire confirmation to reject.");
    const detail = await fundingDetail(sql, data.id);
    if (detail) await sendFundingClient(sql, { id: data.id, step: "payment_rejected" });
    return { ok: true };
  });

export const signFunding = createServerFn({ method: "POST" })
  .validator((input: { id: string; signature?: string; contactPhone?: string; contactBy?: string }) => ({
    id: input.id,
    signature: input.signature,
    contactPhone: (input.contactPhone || "").trim().slice(0, 80),
    contactBy: input.contactBy === "email" ? "email" : "call",
  }))
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor");
    if (!email) throw new Error("Sign in required.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureContactColumns(sql);
    const apps = await sql<{ id: string; applicant_name: string; payload: ApplicationPayload | string }>`
      select id, applicant_name, payload from applications
      where lower(email) = ${email.toLowerCase()}
      order by submitted_at desc nulls last
      limit 1
    `;
    const payload = apps[0]?.payload ? (typeof apps[0].payload === "string" ? (JSON.parse(apps[0].payload) as ApplicationPayload) : apps[0].payload) : null;
    const drawn = data.signature?.startsWith("data:image/png;base64,") ? data.signature : "";
    const signature = drawn || payload?.signature || "";
    if (!signature.startsWith("data:image/png;base64,")) throw new Error("Draw your signature.");
    if (data.contactBy === "call" && data.contactPhone.replace(/\D/g, "").length < 7) throw new Error("Enter the number to call.");
    if (drawn && apps[0]) {
      const next = { ...(payload ?? {}), signature: drawn };
      await sql`update applications set payload = ${JSON.stringify(next)}::jsonb where id = ${apps[0].id}`;
    }
    const signerName = apps[0]?.applicant_name || [payload?.firstName, payload?.surname].filter(Boolean).join(" ") || email;
    const rows = await sql<{ id: string }>`
      update fundings
      set signer_name = ${signerName}, signature = ${signature}, signed_at = now(),
          contact_phone = ${data.contactPhone}, contact_by = ${data.contactBy}
      where id = ${data.id} and lower(email) = ${email.toLowerCase()} and status in ('pending', 'approved_phone', 'instructions_sent') and signed_at is null
      returning id
    `;
    if (!rows[0]) throw new Error("These terms cannot be accepted.");
    const detail = await fundingDetail(sql, data.id);
    const contact = data.contactBy === "email" ? `Do not call. Use email ${email}` : `Call ${data.contactPhone}`;
    await sendStep(sql, {
      step: "terms_accepted",
      clientEmail: email,
      clientName: signerName,
      detail: [await detailText(sql, detail), contact].filter(Boolean).join("\n"),
      relatedId: data.id,
    });
    return { ok: true };
  });

export const downloadInvestmentPdf = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor");
    if (!email) throw new Error("Sign in required.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureFundingExtras(sql);
    const rows = await sql<{
      id: string;
      status: string;
      email: string;
      amount: string;
      frequency: string;
      term_label: string;
      signer_name: string;
      signature: string;
      signed_on: string | null;
      opened_on: string;
      confirmed_on: string | null;
      promo_apy: string;
      final_apy: string;
      issuer: string;
      structure: string;
      currency: string;
      jurisdiction: string;
      coupon_type: string;
      minimum_investment: string;
      credit_rating: string;
      capital_protection: string;
      advisor_name: string | null;
      advisor_phone: string | null;
      deposit_code: string;
      deposit_number: string;
      account_number: string;
      reference_number: string;
      applicant_name: string | null;
      payload: ApplicationPayload | string | null;
    }>`
      select f.id, f.status, f.email, f.amount, f.frequency, f.term_label, f.signer_name, f.signature,
             to_char(f.signed_at at time zone 'UTC', 'YYYY-MM-DD') as signed_on,
             to_char(f.created_at at time zone 'UTC', 'YYYY-MM-DD') as opened_on,
             to_char(f.payment_approved_at at time zone 'UTC', 'YYYY-MM-DD') as confirmed_on,
             f.promo_apy, f.final_apy,
             t.issuer, t.structure, t.currency, t.jurisdiction, t.coupon_type,
             t.minimum_investment, t.credit_rating, t.capital_protection,
             a.name as advisor_name, a.phone as advisor_phone,
             f.deposit_code, f.deposit_number, f.account_number, f.reference_number,
             app.applicant_name, app.payload
      from fundings f
      join investment_types t on t.id = f.type_id
      left join advisors a on a.id = f.advisor_id
      left join lateral (
        select applicant_name, payload from applications
        where email = f.email
        order by submitted_at desc nulls last
        limit 1
      ) app on true
      where f.id = ${data.id} and f.email = ${email}
    `;
    const row = rows[0];
    if (!row) throw new Error("Investment not found.");
    const { buildConfirmationPdf, buildInvestmentPdf } = await import("@/lib/investment-pdf.server");
    const promo = await loadPromo(sql);
    const rates = row.final_apy ? { promo: row.promo_apy || "—", final: row.final_apy } : ratesFor(row.term_label, row.amount, promo.tiers);
    const months = Number(row.term_label.match(/(\d+)-month/)?.[1] ?? 0);
    const payload = row.payload ? (typeof row.payload === "string" ? (JSON.parse(row.payload) as ApplicationPayload) : row.payload) : null;
    const clientName = row.applicant_name || [payload?.firstName, payload?.surname].filter(Boolean).join(" ") || row.signer_name || row.email;
    const storedSignature = row.signature.startsWith("data:image/png;base64,") ? row.signature : payload?.signature ?? "";
    const png = storedSignature.startsWith("data:image/png;base64,")
      ? new Uint8Array(Buffer.from(storedSignature.replace(/^data:image\/png;base64,/, ""), "base64"))
      : undefined;
    const address = [
      [payload?.street, payload?.apt].filter(Boolean).join(" "),
      [payload?.city, payload?.region, payload?.postal].filter(Boolean).join(", "),
      payload?.country ?? "",
    ].filter(Boolean);
    const shared = {
      investor: clientName,
      email: row.email,
      issuer: row.issuer,
      structure: row.structure,
      currency: row.currency,
      jurisdiction: row.jurisdiction,
      couponType: row.coupon_type,
      minimum: row.minimum_investment,
      creditRating: row.credit_rating,
      capitalProtection: row.capital_protection,
      termLabel: row.term_label,
      amount: row.amount,
      frequency: row.frequency,
      promoApy: rates.promo,
      finalApy: rates.final,
      signerName: row.signer_name || clientName,
      signedOn: row.signed_on || (png ? "Signed on the account application" : ""),
      signaturePng: png,
      companyName: await readCompanyName(sql),
      ...(await readPdfBrand(sql)),
    };
    const pdf =
      row.status === "payment_approved"
        ? await buildConfirmationPdf({
            ...shared,
            clientName,
            address,
            issueDate: usDate(row.opened_on),
            maturityDate: plusMonths(row.opened_on, months),
            confirmationDate: usDate(row.confirmed_on || row.opened_on),
            termMonths: months,
            depositCode: row.deposit_code,
            depositNumber: row.deposit_number,
            accountNumber: row.account_number,
            referenceNumber: row.reference_number,
            advisorName: row.advisor_name ?? "",
            advisorPhone: row.advisor_phone ?? "",
          })
        : await buildInvestmentPdf(shared);
    return {
      pdf,
      sheet: {
        issuer: row.issuer,
        structure: row.structure,
        currency: row.currency,
        jurisdiction: row.jurisdiction,
        couponType: row.coupon_type,
        minimum: row.minimum_investment,
        creditRating: row.credit_rating,
        capitalProtection: row.capital_protection,
        termLabel: row.term_label,
        amount: row.amount,
        frequency: row.frequency,
        promoApy: rates.promo,
        finalApy: rates.final,
        signerName: row.signer_name || (png ? clientName : ""),
        signedOn: row.signed_on || (png ? "Signed on the account application" : ""),
        email: row.email,
      },
    };
  });

export const downloadInvoicePdf = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor");
    const admin = await readSignedIn();
    if (!email && !admin) throw new Error("Sign in required.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureInvoiceBillingColumn(sql);
    const rows = await sql<{
      id: string;
      status: string;
      email: string;
      amount: string;
      term_label: string;
      reference_number: string;
      signature: string;
      signed_on: string | null;
      applicant_name: string | null;
      payload: ApplicationPayload | string | null;
      advisor_phone: string | null;
      invoice_billing: unknown;
    }>`
      select f.id, f.status, f.email, f.amount, f.term_label, f.reference_number, f.signature,
             to_char(f.signed_at at time zone 'UTC', 'YYYY-MM-DD') as signed_on,
             app.applicant_name, app.payload, a.phone as advisor_phone, f.invoice_billing
      from fundings f
      left join advisors a on a.id = f.advisor_id
      left join lateral (
        select applicant_name, payload from applications
        where email = f.email
        order by submitted_at desc nulls last
        limit 1
      ) app on true
      where f.id = ${data.id}
    `;
    const row = rows[0];
    const signed = Boolean(row?.signature) || Boolean(row?.signed_on);
    const generated = row?.status === "instructions_sent";
    const preview = generated || row?.status === "approved_phone";
    if (!row || !signed || !preview || (!admin && !generated) || (!admin && row.email !== email)) throw new Error("Invoice not found.");
    const payload = row.payload ? (typeof row.payload === "string" ? (JSON.parse(row.payload) as ApplicationPayload) : row.payload) : null;
    const clientName = row.applicant_name || [payload?.firstName, payload?.surname].filter(Boolean).join(" ") || row.email;
    const address = [
      [payload?.street, payload?.apt].filter(Boolean).join(" "),
      [payload?.city, payload?.region, payload?.postal].filter(Boolean).join(", "),
      payload?.country ?? "",
    ].filter(Boolean);
    const { buildInvoicePdf } = await import("@/lib/investment-pdf.server");
    const brand = await readPdfBrand(sql);
    const pdf = await buildInvoicePdf({
      clientName,
      address,
      amount: row.amount,
      billing: resolveInvoiceBilling(row.invoice_billing, clientName, row.reference_number),
      logo: brand.logo,
      companyAddress: brand.companyAddress,
    });
    return { pdf };
  });

export async function invoicePdfForToken(sql: Sql, token: string) {
  if (!/^[a-f0-9]{32,80}$/i.test(token)) return null;
  await ensureInvoiceBillingColumn(sql);
  await sql`alter table fundings add column if not exists invoice_token text not null default ''`;
  const rows = await sql<{
    status: string;
    email: string;
    amount: string;
    reference_number: string;
    applicant_name: string | null;
    payload: ApplicationPayload | string | null;
    invoice_billing: unknown;
  }>`
    select f.status, f.email, f.amount, f.reference_number, app.applicant_name, app.payload, f.invoice_billing
    from fundings f
    left join lateral (
      select applicant_name, payload from applications
      where lower(email) = lower(f.email)
      order by submitted_at desc nulls last
      limit 1
    ) app on true
    where f.invoice_token = ${token}
    limit 1
  `;
  const row = rows[0];
  if (!row || (row.status !== "instructions_sent" && row.status !== "payment_approved")) return null;
  const payload = row.payload ? (typeof row.payload === "string" ? (JSON.parse(row.payload) as ApplicationPayload) : row.payload) : null;
  const clientName = row.applicant_name || [payload?.firstName, payload?.surname].filter(Boolean).join(" ") || row.email;
  const address = [
    [payload?.street, payload?.apt].filter(Boolean).join(" "),
    [payload?.city, payload?.region, payload?.postal].filter(Boolean).join(", "),
    payload?.country ?? "",
  ].filter(Boolean);
  const { buildInvoicePdf } = await import("@/lib/investment-pdf.server");
  const brand = await readPdfBrand(sql);
  return buildInvoicePdf({
    clientName,
    address,
    amount: row.amount,
    billing: resolveInvoiceBilling(row.invoice_billing, clientName, row.reference_number),
    logo: brand.logo,
    companyAddress: brand.companyAddress,
  });
}

export const saveInvoiceBilling = createServerFn({ method: "POST" })
  .validator((input: { id: string; billing: InvoiceBilling }) => {
    const billing = { ...input.billing };
    (Object.keys(billing) as Array<keyof InvoiceBilling>).forEach((key) => {
      billing[key] = String(billing[key] ?? "").trim();
    });
    if (!billing.bankName || !billing.accountName || !billing.beneficiaryAddress || !billing.accountNumber || !billing.routingNumber || !billing.crn || !billing.purpose) {
      throw new Error("Fill in every billing field.");
    }
    return { id: input.id, billing };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureInvoiceBillingColumn(sql);
    await sql`update fundings set invoice_billing = ${JSON.stringify(data.billing)}::jsonb where id = ${data.id}`;
    return { billing: data.billing };
  });

const INVOICE_PRESET_KEY = "invoice_account_presets";

function cleanInvoicePreset(input: Partial<InvoiceAccountPreset> | null | undefined): InvoiceAccountPreset | null {
  if (!input) return null;
  const text = (value: unknown) => String(value ?? "").trim().slice(0, 240);
  const name = text(input.name).slice(0, 80);
  const bankName = text(input.bankName);
  const accountNumber = text(input.accountNumber);
  if (!name || !bankName || !accountNumber) return null;
  return {
    id: text(input.id).slice(0, 80) || crypto.randomUUID(),
    name,
    brand: text(input.brand),
    bankName,
    accountName: text(input.accountName),
    beneficiaryAddress: text(input.beneficiaryAddress),
    accountNumber,
    routingNumber: text(input.routingNumber),
  };
}

async function readInvoicePresets(sql: Sql) {
  const rows = await sql<{ value: string }>`select value from site_settings where key = ${INVOICE_PRESET_KEY}`;
  if (!rows[0]) return [defaultInvoicePreset()];
  try {
    const parsed = JSON.parse(rows[0].value) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => cleanInvoicePreset(item)).filter((item): item is InvoiceAccountPreset => Boolean(item)).slice(0, 30);
  } catch {
    return [];
  }
}

async function writeInvoicePresets(sql: Sql, presets: InvoiceAccountPreset[]) {
  const value = JSON.stringify(presets.slice(0, 30));
  await sql`
    insert into site_settings (key, value) values (${INVOICE_PRESET_KEY}, ${value})
    on conflict (key) do update set value = excluded.value
  `;
}

export const listInvoicePresets = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  return readInvoicePresets(await getSql());
});

export const saveInvoicePreset = createServerFn({ method: "POST" })
  .validator((input: Partial<InvoiceAccountPreset>) => {
    const preset = cleanInvoicePreset(input);
    if (!preset) throw new Error("Enter a preset name, bank name, and account number.");
    return preset;
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const current = await readInvoicePresets(sql);
    const next = current.some((item) => item.id === data.id) ? current.map((item) => item.id === data.id ? data : item) : [...current, data];
    await writeInvoicePresets(sql, next);
    return next;
  });

export const deleteInvoicePreset = createServerFn({ method: "POST" })
  .validator((input: { id?: string }) => {
    const id = (input.id || "").trim();
    if (!id) throw new Error("Choose a preset.");
    return { id };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const next = (await readInvoicePresets(sql)).filter((item) => item.id !== data.id);
    await writeInvoicePresets(sql, next);
    return next;
  });

export const approveInvoice = createServerFn({ method: "POST" })
  .validator((input: { id: string; billing: InvoiceBilling; skipEmail?: boolean }) => {
    const billing = { ...input.billing };
    (Object.keys(billing) as Array<keyof InvoiceBilling>).forEach((key) => {
      billing[key] = String(billing[key] ?? "").trim();
    });
    if (!billing.bankName || !billing.accountName || !billing.beneficiaryAddress || !billing.accountNumber || !billing.routingNumber || !billing.crn || !billing.purpose) {
      throw new Error("Fill in every billing field.");
    }
    return { id: input.id, billing, skipEmail: Boolean(input.skipEmail) };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureInvoiceBillingColumn(sql);
    const current = await fundingDetail(sql, data.id);
    const signed = await sql<{ signed: boolean }>`select signed_at is not null as signed from fundings where id = ${data.id}`;
    if (!current || !signed[0]?.signed) throw new Error("The client has not accepted the terms.");
    if (current.status !== "approved_phone" && current.status !== "instructions_sent") throw new Error("Approve the call before generating the invoice.");
    await sql`update fundings set invoice_billing = ${JSON.stringify(data.billing)}::jsonb where id = ${data.id}`;
    if (current.status === "approved_phone") {
      const meta = await sql<{ origin: string; advisor_id: string }>`select coalesce(origin, '') as origin, coalesce(advisor_id, '') as advisor_id from fundings where id = ${data.id}`;
      const manual = meta[0]?.origin === "desk";
      await sql`update fundings set status = 'instructions_sent' where id = ${data.id}`;
      if (!data.skipEmail && !manual) {
        await sendStep(sql, {
          step: "instructions_sent",
          clientEmail: await leadRecipientList(sql, current.email),
          clientName: await investorName(sql, current.email),
          detail: await detailText(sql, { ...current, status: "instructions_sent" }),
          relatedId: data.id,
        });
      }
    }
    return { ok: true as const };
  });

export const sendPortalAccess = createServerFn({ method: "POST" })
  .validator((input: { id: string; advisorId: string }) => {
    const id = (input.id || "").trim();
    const advisorId = (input.advisorId || "").trim();
    if (!id) throw new Error("Choose a client.");
    if (!advisorId) throw new Error("Choose an advisor.");
    return { id, advisorId };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const { hashPassword } = await import("@/lib/passwords.server");
    const sql = await getSql();
    const rows = await sql<{ email: string; applicant_name: string; status: string }>`
      select email, applicant_name, status from applications where id = ${data.id}
    `;
    const row = rows[0];
    if (!row) throw new Error("Application not found.");
    if (row.status !== "approved") throw new Error("Approve the application before sending portal access.");
    const email = row.email.trim().toLowerCase();
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
    const bytes = randomBytes(12);
    const password = Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join("");
    const passwordHash = await hashPassword(password);
    await sql`update applications set password_hash = ${passwordHash} where id = ${data.id}`;
    await sql`
      insert into investor_users (email, password_hash, application_id)
      values (${email}, ${passwordHash}, ${data.id})
      on conflict (email) do update
      set password_hash = excluded.password_hash, application_id = excluded.application_id
    `;
    const origin = (await import("@/lib/mail.server")).readPortalOrigin;
    const base = (await origin(sql)).replace(/\/$/, "");
    const login = base ? `${base}/login` : "";
    await sendAdvisorClientLetter(sql, {
      to: email,
      name: row.applicant_name,
      advisorId: data.advisorId,
      subject: "Your investor portal access",
      message: [`A portal sign-in is ready for ${email}.`, "", `Temporary password: ${password}`, login ? `Sign in\n${login}` : "", "Change this password after you sign in. Your advisor can send a new one if you need it."].join("\n"),
      step: "application_approved",
      relatedId: data.id,
    });
    return { ok: true as const, email, password };
  });

export const listManualCdClients = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  await sql`alter table applications add column if not exists portal_password_pending text not null default ''`;
  const rows = await sql<{
    email: string;
    name: string;
    opened_on: string;
    application_id: string | null;
    applicant_name: string | null;
    status: string | null;
    has_login: boolean;
    pending_password: string | null;
  }>`
    select distinct on (lower(f.email))
      lower(f.email) as email,
      coalesce(nullif(f.signer_name, ''), nullif(l.name, ''), f.email) as name,
      to_char(f.created_at at time zone 'UTC', 'YYYY-MM-DD') as opened_on,
      a.id as application_id,
      a.applicant_name,
      a.status,
      (a.password_hash is not null) as has_login,
      coalesce(a.portal_password_pending, '') as pending_password
    from fundings f
    left join crm_leads l on lower(l.email) = lower(f.email)
    left join lateral (
      select id, applicant_name, status, password_hash, portal_password_pending
      from applications
      where lower(email) = lower(f.email)
      order by submitted_at desc
      limit 1
    ) a on true
    where f.status = 'payment_approved' and f.origin = 'existing'
    order by lower(f.email), f.created_at desc
  `;
  return rows.map((row) => ({
    email: row.email,
    name: row.applicant_name?.trim() || row.name,
    openedOn: row.opened_on,
    applicationId: row.application_id || "",
    approved: row.status === "approved",
    hasLogin: Boolean(row.has_login),
    pendingPassword: row.pending_password || "",
  }));
});

async function issueManualPortalLogin(sql: Sql, email: string, reset: boolean) {
  await sql`alter table applications add column if not exists portal_password_pending text not null default ''`;
  const fundings = await sql<{ signer_name: string; lead_name: string | null; phone: string }>`
    select coalesce(nullif(f.signer_name, ''), '') as signer_name,
           l.name as lead_name,
           coalesce(nullif(f.contact_phone, ''), nullif(l.phone, ''), '') as phone
    from fundings f
    left join crm_leads l on lower(l.email) = lower(f.email)
    where lower(f.email) = ${email} and f.status = 'payment_approved' and f.origin = 'existing'
    order by f.created_at desc
    limit 1
  `;
  if (!fundings[0]) throw new Error("This client has no manually added active CD.");
  const name = (fundings[0].signer_name || fundings[0].lead_name || email).trim();
  const existing = await sql<{ id: string; password_hash: string | null; pending: string }>`
    select id, password_hash, coalesce(portal_password_pending, '') as pending
    from applications where lower(email) = ${email} order by submitted_at desc limit 1
  `;
  if (existing[0]?.password_hash && !reset) {
    return { id: existing[0].id, email, name, password: existing[0].pending || "", created: false };
  }
  const { hashPassword } = await import("@/lib/passwords.server");
  const { EMPTY_FORM } = await import("@/lib/application-data");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const password = Array.from(randomBytes(12), (byte) => alphabet[byte % alphabet.length]).join("");
  const passwordHash = await hashPassword(password);
  let id = existing[0]?.id || "";
  if (id) {
    await sql`
      update applications
      set status = 'approved', password_hash = ${passwordHash}, portal_password_pending = ${password}, applicant_name = coalesce(nullif(applicant_name, ''), ${name})
      where id = ${id}
    `;
  } else {
    const parts = name.split(/\s+/).filter(Boolean);
    const firstName = parts[0] || name;
    const surname = parts.slice(1).join(" ");
    const { password: _password, confirmPassword: _confirm, ...base } = EMPTY_FORM;
    void _password;
    void _confirm;
    const payload = { ...base, firstName, surname, email, phone: fundings[0].phone, process: "portal" as const, source: "desk-cd" };
    id = crypto.randomUUID();
    await sql`
      insert into applications (id, status, applicant_name, email, account_type, currency, payload, password_hash, portal_password_pending)
      values (${id}, ${"approved"}, ${name}, ${email}, ${"Individual"}, ${"USD"}, ${JSON.stringify(payload)}::jsonb, ${passwordHash}, ${password})
    `;
  }
  await sql`
    insert into investor_users (email, password_hash, application_id)
    values (${email}, ${passwordHash}, ${id})
    on conflict (email) do update
    set password_hash = excluded.password_hash, application_id = excluded.application_id
  `;
  return { id, email, name, password, created: true };
}

export const createManualPortalLogin = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => {
    const email = (input.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Choose a client.");
    return { email };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    return issueManualPortalLogin(sql, data.email, true);
  });

export const sendManualPortalLogin = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => {
    const email = (input.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Choose a client.");
    return { email };
  })
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`alter table applications add column if not exists portal_password_pending text not null default ''`;
    const rows = await sql<{ id: string; applicant_name: string; status: string; pending: string }>`
      select id, applicant_name, status, coalesce(portal_password_pending, '') as pending
      from applications
      where lower(email) = ${data.email}
      order by submitted_at desc
      limit 1
    `;
    const row = rows[0];
    if (!row || row.status !== "approved" || !row.pending) throw new Error("Create the portal login before sending the email.");
    await sendStep(sql, {
      step: "portal_login",
      clientEmail: data.email,
      clientName: row.applicant_name,
      detail: [`Sign-in email: ${data.email}`, `Temporary password: ${row.pending}`].join("\n"),
      adminDetail: "Portal sign-in emailed. The temporary password is not included in this notice.",
      relatedId: row.id,
      subject: "Your investor portal sign-in",
    });
    return { ok: true as const, email: data.email };
  });

export const changeInvestorPassword = createServerFn({ method: "POST" })
  .validator((input: { currentPassword: string; nextPassword: string; confirmPassword: string }) => {
    const currentPassword = input.currentPassword || "";
    const nextPassword = input.nextPassword || "";
    const confirmPassword = input.confirmPassword || "";
    if (!currentPassword) throw new Error("Enter the current password.");
    if (nextPassword.length < 8) throw new Error("Use at least 8 characters.");
    if (nextPassword !== confirmPassword) throw new Error("The new passwords do not match.");
    return { currentPassword, nextPassword };
  })
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor")?.trim().toLowerCase();
    if (!email) throw new Error("Sign in required.");
    const { getSql } = await import("@/lib/db");
    const { hashPassword, verifyPassword } = await import("@/lib/passwords.server");
    const sql = await getSql();
    await sql`alter table applications add column if not exists portal_password_pending text not null default ''`;
    const rows = await sql<{ id: string; password_hash: string | null }>`
      select id, password_hash from applications where lower(email) = ${email} and status = 'approved' order by submitted_at desc limit 1
    `;
    const row = rows[0];
    if (!row?.password_hash || !(await verifyPassword(data.currentPassword, row.password_hash))) throw new Error("The current password is not correct.");
    const passwordHash = await hashPassword(data.nextPassword);
    await sql`update applications set password_hash = ${passwordHash}, portal_password_pending = '' where id = ${row.id}`;
    await sql`
      insert into investor_users (email, password_hash, application_id)
      values (${email}, ${passwordHash}, ${row.id})
      on conflict (email) do update
      set password_hash = excluded.password_hash, application_id = excluded.application_id
    `;
    return { ok: true as const };
  });

export const updateInvestorProfile = createServerFn({ method: "POST" })
  .validator((input: { firstName?: string; middleName?: string; surname?: string; phoneCountry?: string; phone?: string; street?: string; apt?: string; city?: string; region?: string; postal?: string; country?: string }) => {
    const clean = (value: string | undefined, max: number) => (value || "").trim().slice(0, max);
    const profile = {
      firstName: clean(input.firstName, 80),
      middleName: clean(input.middleName, 80),
      surname: clean(input.surname, 80),
      phoneCountry: clean(input.phoneCountry, 80),
      phone: clean(input.phone, 40),
      street: clean(input.street, 120),
      apt: clean(input.apt, 40),
      city: clean(input.city, 80),
      region: clean(input.region, 80),
      postal: clean(input.postal, 20),
      country: clean(input.country, 80),
    };
    if (!profile.firstName && !profile.surname) throw new Error("Enter your name.");
    return profile;
  })
  .handler(async ({ data }) => {
    const { getCookie } = await import("@tanstack/react-start/server");
    const email = getCookie("ah_investor")?.trim().toLowerCase();
    if (!email) throw new Error("Sign in required.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ id: string; payload: ApplicationPayload | string }>`
      select id, payload from applications where lower(email) = ${email} and status = 'approved' order by submitted_at desc limit 1
    `;
    const row = rows[0];
    if (!row) throw new Error("Account not found.");
    const current = typeof row.payload === "string" ? (JSON.parse(row.payload) as ApplicationPayload) : row.payload;
    const payload = { ...current, ...data, email };
    const name = [data.firstName, data.middleName, data.surname].filter(Boolean).join(" ");
    await sql`update applications set applicant_name = ${name}, payload = ${JSON.stringify(payload)}::jsonb where id = ${row.id}`;
    return { ok: true as const };
  });

export const requestPortalAccess = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => {
    const email = (input.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter the email on the application.");
    return { email };
  })
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ applicant_name: string; status: string }>`
      select applicant_name, status from applications
      where lower(email) = ${data.email}
      order by submitted_at desc
      limit 1
    `;
    const row = rows[0];
    if (row?.status === "approved") {
      try {
        const { sendTelegramNotice } = await import("@/lib/mail.server");
        await sendTelegramNotice(
          sql,
          "Portal access requested",
          `${row.applicant_name || "A client"} (${data.email}) asked for portal access. Send a temporary password from the application.`,
        );
      } catch (error) {
        console.error("[portal-access] notice failed", error);
      }
    }
    return { ok: true as const };
  });

async function advisorInvoiceLetter(sql: Sql, id: string) {
  const { invoiceAdvisorLetter } = await import("@/lib/email-templates");
  await ensureInvoiceBillingColumn(sql);
  await sql`alter table fundings add column if not exists invoice_token text not null default ''`;
  const rows = await sql<{
    id: string;
    status: string;
    email: string;
    amount: string;
    term_label: string;
    reference_number: string;
    promo_apy: string;
    final_apy: string;
    advisor_id: string;
    invoice_billing: unknown;
    invoice_token: string;
    applicant_name: string | null;
  }>`
    select f.id, f.status, f.email, f.amount, f.term_label, f.reference_number, f.promo_apy, f.final_apy,
           coalesce(f.advisor_id, '') as advisor_id, f.invoice_billing, coalesce(f.invoice_token, '') as invoice_token,
           app.applicant_name
    from fundings f
    left join lateral (
      select applicant_name from applications
      where lower(email) = lower(f.email)
      order by submitted_at desc nulls last
      limit 1
    ) app on true
    where f.id = ${id}
  `;
  const row = rows[0];
  if (!row || row.status !== "instructions_sent") throw new Error("Generate the invoice before sending this letter.");
  if (!row.advisor_id) throw new Error("Assign an advisor on the investment before sending this letter.");
  const advisors = await sql<{ name: string; phone: string; email: string; mailbox: string; role: string; personal_phone: string }>`
    select name, phone, email, coalesce(mailbox, '') as mailbox, coalesce(role, '') as role, coalesce(personal_phone, '') as personal_phone
    from advisors where id = ${row.advisor_id}
  `;
  const found = advisors[0];
  if (!found) throw new Error("Assign an advisor on the investment before sending this letter.");
  if (!found.mailbox.trim()) throw new Error("Add this advisor's verified mailbox on the Advisors tab.");
  const settings = await sql<{ key: string; value: string }>`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_name', 'company_phone')`;
  const origin = (settings.find((item) => item.key === "public_domain")?.value || "").trim().replace(/\/$/, "");
  if (!/^https?:\/\//i.test(origin)) throw new Error("Set the public domain in Settings before sending this email.");
  let token = row.invoice_token.trim();
  if (!token) {
    token = randomBytes(24).toString("hex");
    await sql`update fundings set invoice_token = ${token} where id = ${row.id}`;
  }
  await ensureCrmLeads(sql);
  const leads = await sql<{ name: string }>`
    select name from crm_leads
    where lower(email) = lower(${row.email}) and name <> ''
    order by received_at desc
    limit 1
  `;
  const clientName = leads[0]?.name?.trim() || row.applicant_name || row.email;
  const billing = resolveInvoiceBilling(row.invoice_billing, clientName, row.reference_number);
  if (!billing.crn) throw new Error("Add the CRN on the invoice before sending this letter.");
  const rates = row.final_apy ? { promo: row.promo_apy || "—", final: row.final_apy } : ratesFor(row.term_label, row.amount, (await loadPromo(sql)).tiers);
  const amountNumber = Number(row.amount.replace(/[^0-9.]/g, ""));
  const amount = row.amount.trim().startsWith("$") ? row.amount.trim() : Number.isFinite(amountNumber) ? amountNumber.toLocaleString("en-US", { style: "currency", currency: "USD" }) : row.amount;
  const months = row.term_label.match(/(\d+)-month/)?.[1] || "";
  const link = `${origin}/invoice/${token}`;
  const company = settings.find((item) => item.key === "company_name")?.value || "";
  const companyPhone = settings.find((item) => item.key === "company_phone")?.value || "";
  const advisor = { ...found, personalPhone: found.personal_phone };
  const letter = invoiceAdvisorLetter({
    clientName,
    company,
    amount,
    finalApy: rates.final,
    term: months ? `${months}-month` : "",
    crn: billing.crn,
    promo: Boolean(rates.promo && rates.promo !== "—"),
    link,
    advisor,
    logo: settings.find((item) => item.key === "email_logo")?.value || null,
    portalUrl: origin,
    companyPhone,
  });
  return { row, clientName, amount, rates, billing, link, advisor, letter };
}

function cleanInvoiceBilling(billing: InvoiceBilling) {
  const next = { ...billing };
  (Object.keys(next) as Array<keyof InvoiceBilling>).forEach((key) => {
    next[key] = String(next[key] ?? "").trim();
  });
  if (!next.bankName || !next.accountName || !next.beneficiaryAddress || !next.accountNumber || !next.routingNumber || !next.crn || !next.purpose) {
    throw new Error("Fill in every billing field.");
  }
  return next;
}

export const previewAdvisorInvoice = createServerFn({ method: "POST" })
  .validator((input: { id: string; billing: InvoiceBilling }) => ({ id: (input.id || "").trim(), billing: cleanInvoiceBilling(input.billing) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureInvoiceBillingColumn(sql);
    await sql`update fundings set invoice_billing = ${JSON.stringify(data.billing)}::jsonb where id = ${data.id}`;
    const prepared = await advisorInvoiceLetter(sql, data.id);
    const { readEmailStyles } = await import("@/lib/mail.server");
    const { applyEmailStyle } = await import("@/lib/email-templates");
    const styles = await readEmailStyles(sql);
    return {
      subject: prepared.letter.subject,
      html: applyEmailStyle(prepared.letter.html, styles.advisor, styles.colors),
      to: await leadRecipientList(sql, prepared.row.email),
      fromName: prepared.advisor.name,
      fromEmail: prepared.advisor.mailbox,
    };
  });

export const sendAdvisorInvoice = createServerFn({ method: "POST" })
  .validator((input: { id: string; billing: InvoiceBilling }) => ({ id: (input.id || "").trim(), billing: cleanInvoiceBilling(input.billing) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureInvoiceBillingColumn(sql);
    await sql`update fundings set invoice_billing = ${JSON.stringify(data.billing)}::jsonb where id = ${data.id}`;
    const prepared = await advisorInvoiceLetter(sql, data.id);
    const { row, clientName, amount, rates, billing, link, advisor, letter } = prepared;
    const recipients = await leadRecipientList(sql, row.email);
    await sendStep(sql, {
      step: "invoice_advisor",
      clientEmail: recipients,
      clientName,
      detail: letter.text,
      adminDetail: [clientName, recipients, `${amount} @ ${rates.final}`, billing.crn ? `CRN ${billing.crn}` : "", "Invoice", link].filter(Boolean).join("\n"),
      extraHtml: letter.html,
      subject: letter.subject,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advisor.email) ? advisor.email : advisor.mailbox,
      replyName: advisor.name,
      fromAddress: advisor.mailbox,
      relatedId: row.id,
      advisorId: row.advisor_id,
    });
    return { ok: true as const };
  });

export const listInvoiceMail = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const { ensureMailColumn } = await import("@/lib/mail.server");
  const sql = await getSql();
  await ensureMailColumn(sql);
  const rows = await sql<{ id: string; created_at: string; recipient: string; step: string; subject: string; html: string; delivery: string; mail_status: string }>`
    select id, to_char(created_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI') as created_at,
           recipient, step, subject, html, delivery, mail_status
    from notifications
    where audience = 'client' and step in ('invoice_advisor', 'instructions_sent')
    order by created_at desc
    limit 200
  `;
  return rows.map((row) => ({
    id: row.id,
    createdAt: row.created_at,
    recipient: row.recipient,
    step: row.step,
    subject: row.subject,
    html: row.html || "",
    delivery: row.delivery,
    mailStatus: row.mail_status || "",
  }));
});

function usDate(iso: string) {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${Number(month)}/${Number(day)}/${year}`;
}

function longDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(year, month - 1, day)));
}

function wireStamp(value: Date) {
  const date = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "long", day: "numeric", year: "numeric" }).format(value);
  const time = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit", hour12: true }).format(value);
  return { date, time: `${time} ET` };
}

function plusMonths(iso: string, months: number) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day || !months) return iso;
  const date = new Date(Date.UTC(year, month - 1 + months, day));
  return `${date.getUTCMonth() + 1}/${date.getUTCDate()}/${date.getUTCFullYear()}`;
}

async function openPreferredFunding(sql: Sql, email: string) {
  const address = email.trim().toLowerCase();
  const existing = await sql<{ id: string }>`select id from fundings where lower(email) = ${address} limit 1`;
  if (existing[0]) return;
  const apps = await sql<{ payload: ApplicationPayload | string; status: string; applicant_name: string }>`
    select payload, status, applicant_name from applications
    where lower(email) = ${address}
    order by submitted_at desc
    limit 1
  `;
  const app = apps[0];
  if (!app || app.status !== "approved") return;
  const payload = typeof app.payload === "string" ? (JSON.parse(app.payload) as ApplicationPayload) : app.payload;
  const months = Number(payload?.preferredTerm);
  const amount = parseDollarAmount(String(payload?.preferredAmount || ""));
  const exclusiveApy = String(payload?.exclusiveApy || "").trim();
  const cdarsApy = String(payload?.cdarsApy || "").trim();
  const specialApy = exclusiveApy || cdarsApy;
  if (!Number.isFinite(months) || months <= 0 || amount == null) return;
  const offer = await loadPromo(sql);
  if (!specialApy && promoMonths(offer).includes(months) && amount < PROMO_MINIMUM) return;
  const types = await sql<InvestmentRow>`select * from investment_types where id = 'cd'`;
  const type = types[0];
  if (!type) return;
  const minimum = Number(String(type.minimum_investment || "").replace(/[^0-9.]/g, ""));
  if (Number.isFinite(minimum) && minimum > 0 && amount < minimum) return;
  const terms = specialApy
    ? [{ apy: specialApy, months }]
    : await sql<{ apy: string; months: number }>`
    select apy, months from cd_terms where months = ${months} order by featured desc, sort_order asc limit 1
  `;
  const term = terms[0];
  if (!term?.apy) return;
  const id = crypto.randomUUID();
  const formatted = amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
  const label = `${cdarsApy ? "CDARS " : ""}${Number(term.months)}-month · ${term.apy.includes("APY") ? term.apy : `${term.apy} APY`}`;
  const { nextFundingCodes } = await import("@/lib/funding-codes.server");
  const codes = await nextFundingCodes(sql);
  const rates = ratesFor(label, formatted, specialApy ? [] : offer.tiers);
  const inserted = await sql<{ id: string }>`
    insert into fundings (id, email, type_id, amount, frequency, term_label, status, deposit_code, deposit_number, account_number, reference_number, promo_apy, final_apy, origin)
    select ${id}, ${address}, ${"cd"}, ${formatted}, ${""}, ${label}, ${"pending"}, ${codes.depositCode}, ${codes.depositNumber}, ${codes.accountNumber}, ${codes.referenceNumber}, ${rates.promo}, ${rates.final}, ${"application"}
    where not exists (select 1 from fundings where lower(email) = ${address})
    returning id
  `;
  if (!inserted[0]) return;
  const notice = sendStep(sql, {
    step: "investment_submitted",
    clientEmail: address,
    clientName: app.applicant_name?.trim() || (await investorName(sql, address)),
    detail: [`${label}`, formatted, `Promo APY ${rates.promo}`, `Final APY ${rates.final}`, `Reference ${codes.referenceNumber}`, `Deposit code ${codes.depositCode}`, `Account ${codes.accountNumber}`].join("\n"),
    relatedId: id,
    skipAdmin: true,
  }).catch((error) => {
    console.error("[portal] Prepared certificate notice failed:", error);
  });
  await Promise.race([notice, new Promise((resolve) => setTimeout(resolve, 2000))]);
}

function ratesFor(termLabel: string, amount: string, tiers: PromoTier[]) {
  const months = Number(termLabel.match(/(\d+)-month/)?.[1] ?? 0);
  const base = Number(termLabel.match(/([\d.]+)%/)?.[1] ?? 0);
  const value = Number(amount.replace(/[^0-9.]/g, ""));
  const promo = matchTier({ intro: "", protection: "", finePrint: "", startsOn: "", endsOn: "", tiers }, months, value);
  const final = base / 100 + (promo ? promo.bonusPercent / 100 : 0);
  const percent = final * 100;
  const digits = Math.round(percent * 1000) % 10 === 0 ? 2 : 3;
  return { promo: promo ? formatBonus(promo.bonusPercent) : "—", final: base ? `${percent.toFixed(digits)}%` : "—" };
}

type FundingMail = {
  email: string;
  term_label: string;
  amount: string;
  frequency: string;
  status: string;
  deposit_code: string | null;
  account_number: string | null;
  reference_number: string | null;
  advisor_name: string | null;
  advisor_phone: string | null;
  promo_apy: string | null;
  final_apy: string | null;
  created_at: string | null;
  payment_approved_at: string | null;
};

async function readCompanyName(sql: Sql) {
  const rows = await sql<{ value: string }>`select value from site_settings where key = 'company_name'`;
  return rows[0]?.value?.trim() || DEFAULT_COMPANY_NAME;
}

async function readPdfBrand(sql: Sql) {
  const rows = await sql<{ key: string; value: string }>`
    select key, value from site_settings where key in ('pdf_logo', 'company_address')
  `;
  const logo = rows.find((row) => row.key === "pdf_logo")?.value ?? "";
  return {
    logo: /^data:image\/(png|jpeg);base64,/i.test(logo) || /^data:image\/svg\+xml/i.test(logo) ? logo : "",
    companyAddress: rows.find((row) => row.key === "company_address")?.value?.trim() ?? "",
  };
}

async function investorName(sql: Sql, email: string) {
  const rows = await sql<{ applicant_name: string }>`
    select applicant_name from applications
    where lower(email) = ${email.toLowerCase()}
    order by submitted_at desc nulls last
    limit 1
  `;
  return rows[0]?.applicant_name || email;
}

async function fundingDetail(sql: Sql, id: string) {
  const rows = await sql<FundingMail>`
    select f.email, f.term_label, f.amount, f.frequency, f.status,
           f.deposit_code, f.account_number, f.reference_number,
           f.promo_apy, f.final_apy,
           to_char(f.created_at at time zone 'UTC', 'YYYY-MM-DD') as created_at,
           to_char(f.payment_approved_at at time zone 'UTC', 'YYYY-MM-DD') as payment_approved_at,
           a.name as advisor_name, a.phone as advisor_phone
    from fundings f
    left join advisors a on a.id = f.advisor_id
    where f.id = ${id}
  `;
  return rows[0] ?? null;
}

async function receiptFacts(sql: Sql, row: FundingMail | null) {
  if (!row) return null;
  const rates = row.final_apy ? { promo: row.promo_apy || "—", final: row.final_apy } : ratesFor(row.term_label, row.amount, (await loadPromo(sql)).tiers);
  const months = Number(row.term_label.match(/(\d+)/)?.[1] || 0);
  const base = row.term_label.match(/([\d.]+)%/)?.[1] || "";
  const digits = String(row.account_number || "").replace(/\D/g, "");
  const final = !rates.final || rates.final === "—" ? "" : rates.final.includes("%") ? rates.final : `${rates.final}%`;
  const opened = (row.payment_approved_at || "").slice(0, 10) || new Date().toISOString().slice(0, 10);
  const [year, month, day] = opened.split("-").map(Number);
  const mature = year && month && day && months ? new Date(Date.UTC(year, month - 1 + months, day)).toISOString().slice(0, 10) : "";
  return {
    term: months ? `${months} Month${months === 1 ? "" : "s"}` : row.term_label || "",
    amount: row.amount || "",
    baseApy: base ? `${base}%` : "",
    promoApy: rates.promo && rates.promo !== "—" ? rates.promo : "",
    finalApy: final,
    activated: longDate(opened),
    maturity: mature ? longDate(mature) : "",
    reference: row.reference_number || "",
    depositCode: row.deposit_code || "",
    accountEnding: digits.length >= 4 ? digits.slice(-4) : "",
    advisor: row.advisor_name || "",
  };
}

async function detailText(sql: Sql, row: FundingMail | null) {
  if (!row) return "";
  const rates = row.final_apy ? { promo: row.promo_apy || "—", final: row.final_apy } : ratesFor(row.term_label, row.amount, (await loadPromo(sql)).tiers);
  const status = STATUS_LABEL[row.status] || row.status;
  return [
    row.term_label,
    row.amount,
    `Promo APY ${rates.promo}`,
    `Final APY ${rates.final}`,
    status ? `Status ${status}` : "",
    row.reference_number ? `Reference ${row.reference_number}` : "",
    row.deposit_code ? `Deposit code ${row.deposit_code}` : "",
    row.account_number ? `Account ${row.account_number}` : "",
    row.advisor_name ? `Advisor ${row.advisor_name}${row.advisor_phone ? ` · ${row.advisor_phone}` : ""}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

const STATUS_LABEL: Record<string, string> = {
  pending: "Pending call/email",
  approved_phone: "Approved by phone",
  instructions_sent: "Invoice generated",
  payment_approved: "Active",
  cancelled: "Cancelled",
};

function fundingStep(status: string): MailStep | null {
  if (status === "approved_phone") return "approved_phone";
  if (status === "instructions_sent") return "instructions_sent";
  if (status === "payment_approved") return "payment_approved";
  if (status === "cancelled") return "investment_cancelled";
  return null;
}

const DESK_MAIL: Partial<Record<MailStep, { subject: string; message: string }>> = {
  approved_phone: {
    subject: "Your certificate was approved",
    message: "Your advisor approved this certificate. It is signed and waiting for an invoice. Do not send a wire until the invoice arrives from your advisor.",
  },
  instructions_sent: {
    subject: "Your payment invoice",
    message: "Your payment invoice is ready. Send the wire using that invoice, then send the bank confirmation to your advisor. Do not use the portal for this certificate.",
  },
  payment_rejected: {
    subject: "Please send the wire confirmation again",
    message: "The wire confirmation was not accepted. Send a new confirmation to your advisor. The certificate stays inactive until the payment is approved.",
  },
  payment_approved: {
    subject: "Your payment receipt",
    message: "We are pleased to confirm that your payment has been approved and your Certificate of Deposit (CD) is now ACTIVE.\n\nYour payment receipt is attached for your records. Please find your account confirmation details below.",
    closing: "Thank you for choosing {{company}}. We appreciate your trust and look forward to serving your banking needs.\n\nIf you have any questions or require assistance, please don't hesitate to contact us.",
  },
  investment_cancelled: {
    subject: "Your certificate request was cancelled",
    message: "This certificate request was cancelled and will not be funded. No wire is due. Your advisor can open a new certificate if you want one.",
  },
};

async function sendFundingClient(
  sql: Sql,
  input: { id: string; step: MailStep; attachments?: MailFile[]; clientAttachments?: MailFile[] },
) {
  const meta = await sql<{ origin: string; advisor_id: string; email: string }>`
    select coalesce(origin, '') as origin, coalesce(advisor_id, '') as advisor_id, email
    from fundings where id = ${input.id}
  `;
  const row = meta[0];
  if (!row) return;
  const detail = await fundingDetail(sql, input.id);
  const name = await investorName(sql, row.email);
  const body = await detailText(sql, detail);
  if (row.origin === "desk" || (input.step === "payment_approved" && row.advisor_id)) {
    if (!row.advisor_id) throw new Error("Assign an advisor before emailing this client.");
    const copy = DESK_MAIL[input.step] ?? { subject: "A note from your advisor", message: "Your advisor has an update on this certificate." };
    const to = input.step === "payment_approved" ? await leadRecipientList(sql, row.email) : row.email;
    const { receiptConfirmationPanel } = await import("@/lib/email-templates");
    const facts = input.step === "payment_approved" ? await receiptFacts(sql, detail) : null;
    const firm = facts ? await readCompanyName(sql) : "";
    await sendAdvisorClientLetter(sql, {
      to,
      name,
      advisorId: row.advisor_id,
      subject: copy.subject,
      message: input.step === "payment_approved" ? copy.message : [copy.message, "", body].filter(Boolean).join("\n"),
      panelHtml: facts ? receiptConfirmationPanel({ ...facts, company: firm }).html : undefined,
      closing: input.step === "payment_approved" ? copy.closing : undefined,
      step: input.step,
      relatedId: input.id,
      attachments: input.attachments,
    });
    return;
  }
  await sendStep(sql, {
    step: input.step,
    clientEmail: row.email,
    clientName: name,
    detail: body,
    relatedId: input.id,
    attachments: input.attachments,
    clientAttachments: input.clientAttachments,
  });
}

function applicationDeskDetail(payload: ApplicationPayload) {
  const line = (label: string, value: string) => `${label}: ${value.trim() || "—"}`;
  return [
    line("Account", payload.accountType),
    line("Name", [payload.firstName, payload.middleName, payload.surname].filter(Boolean).join(" ")),
    ...((payload as ApplicationPayload & { title?: string }).title ? [line("Title", (payload as ApplicationPayload & { title?: string }).title || "")] : []),
    ...((payload as ApplicationPayload & { selectedOffer?: string }).selectedOffer ? [line("Selected CD", (payload as ApplicationPayload & { selectedOffer?: string }).selectedOffer || "")] : []),
    line("Email", payload.email),
    line("Phone", `${payload.phoneCountry} ${payload.phone}`),
    line("Date of birth", [payload.dobDay, payload.dobMonth, payload.dobYear].filter(Boolean).join(" ")),
    line("Nationality", payload.nationality),
    line("Residence", payload.residence),
    line("Occupation", payload.occupation),
    line("Address", [payload.street, payload.apt, payload.city, payload.region, payload.postal, payload.country].filter(Boolean).join(", ")),
    line("Tax residence", payload.taxResidence),
    line("Tax ID", payload.taxId),
    line("Source of wealth", payload.sourceOfWealth),
    line("Source of funds", payload.sourceOfFunds),
    line("Purpose", payload.investmentPurpose),
    line("Net worth", payload.netWorth),
    line("Preferred amount", payload.preferredAmount || "—"),
    line("Preferred term", payload.preferredTerm ? `${payload.preferredTerm}-month` : "—"),
    ...(payload.exclusiveApy ? [line("Exclusive rate", payload.exclusiveApy)] : []),
    ...(payload.cdarsApy ? [line("CDARS rate", payload.cdarsApy)] : []),
    ...(payload.cdarsExclusions ? [line("Banks to exclude", payload.cdarsExclusions)] : []),
    line("Promotional code", payload.promoCode || "—"),
    line("Identity document", `${payload.idType}${(payload as ApplicationPayload & { idNumber?: string }).idNumber ? ` ${ (payload as ApplicationPayload & { idNumber?: string }).idNumber }` : ""}${payload.idFileName ? ` · ${payload.idFileName}` : " · not attached"}`),
    line("Address document", `${payload.addressDocType}${payload.addressFileName ? ` · ${payload.addressFileName}` : " · not attached"}`),
    line("Bank", payload.bankName),
    line("Account holder", payload.accountHolder),
    line("Bank address", [payload.bankStreet, payload.bankLine2, payload.bankCity, payload.bankState, payload.bankZip].filter(Boolean).join(", ")),
    line("Routing number", payload.routingNumber),
    line("Account number", payload.accountNumber),
    line("Information is accurate", payload.d1 ? "Yes" : "No"),
    line("Beneficial owner", payload.d2 ? "Yes" : "No"),
    line("Portfolio stays unavailable until approval", payload.d3 ? "Yes" : "No"),
    line("Agrees to account terms", payload.d4 ? "Yes" : "No"),
    ...((payload as ApplicationPayload & { jointName?: string }).jointName ? [line("Joint account holder", (payload as ApplicationPayload & { jointName?: string }).jointName || "")] : []),
    ...((payload as ApplicationPayload & { pep?: string }).pep ? [line("PEP disclosure", (payload as ApplicationPayload & { pep?: string }).pep || "")] : []),
    line("Signature", payload.signature.startsWith("data:image/") ? "Attached" : "Not attached"),
  ].join("\n");
}

function applicationFiles(payload: ApplicationPayload) {
  return [
    dataFile(payload.idFileName ? `identity-${payload.idFileName}` : "identity-document", payload.idFile),
    dataFile(payload.addressFileName ? `address-${payload.addressFileName}` : "address-document", payload.addressFile),
    dataFile("signature.png", payload.signature),
  ].filter((file): file is { filename: string; content: string } => Boolean(file));
}

function dataFile(name: string, value: string) {
  const match = value.match(/^data:([^;]+);base64,([a-zA-Z0-9+/=\s]+)$/);
  if (!match) return null;
  const content = match[2].replace(/\s/g, "");
  if (!content) return null;
  const filename = name.trim() || "document";
  return { filename, content, contentType: match[1] };
}

async function sendStep(sql: Sql, input: { step: MailStep; clientEmail: string; clientName: string; detail: string; adminDetail?: string; attachments?: { filename: string; content: string }[]; clientAttachments?: { filename: string; content: string }[]; relatedId?: string; skipAdmin?: boolean; extraHtml?: string; replyTo?: string; replyName?: string; fromAddress?: string; subject?: string; advisorId?: string; cc?: string[]; copy?: { subject?: string; lead?: string; next?: string } }) {
  const { notifyStep } = await import("@/lib/mail.server");
  const result = await notifyStep(sql, input);
  if (result.delivery !== "sent") throw new Error(result.error || "The email was not sent. Save the SMTP2GO API key and from address in Settings.");
  return result;
}

export type NotificationRow = {
  id: string;
  createdAt: string;
  audience: "client" | "admin";
  recipient: string;
  step: string;
  subject: string;
  body: string;
  html: string;
  delivery: string;
  resendId: string;
  mailStatus: string;
  mailProvider: string;
  link: string;
  expiresAt: string;
  usedAt: string;
  leadId: string;
  applicationId: string;
  applicationStatus: string;
};

export const listNotifications = createServerFn({ method: "GET" }).handler(async () => {
  const actor = await requireDesk();
  const { getSql } = await import("@/lib/db");
  const { ensureMailColumn } = await import("@/lib/mail.server");
  const sql = await getSql();
  await ensureMailColumn(sql);
  await ensureCrmLeads(sql);
  const inbox = await sql<{ ok: string | null }>`select to_regclass('inbox_messages')::text as ok`;
  if (inbox[0]?.ok) {
    const missing = actor.role === "advisor"
      ? await sql<{ id: string; received_at: string; to_email: string; subject: string; body_text: string; advisor_id: string }>`
          select m.id, m.received_at::text as received_at, m.to_email, m.subject, m.body_text, coalesce(m.advisor_id, '') as advisor_id
          from inbox_messages m
          where m.direction = 'out' and m.to_email <> '' and m.advisor_id = ${actor.advisorId}
            and not exists (select 1 from notifications n where n.step = 'inbox_note' and n.related_id = m.id)
        `
      : await sql<{ id: string; received_at: string; to_email: string; subject: string; body_text: string; advisor_id: string }>`
          select m.id, m.received_at::text as received_at, m.to_email, m.subject, m.body_text, coalesce(m.advisor_id, '') as advisor_id
          from inbox_messages m
          where m.direction = 'out' and m.to_email <> ''
            and not exists (select 1 from notifications n where n.step = 'inbox_note' and n.related_id = m.id)
        `;
    for (const row of missing) {
      await sql`
        insert into notifications (id, created_at, audience, recipient, step, subject, body, html, related_id, delivery, resend_id, mail_status, mail_provider, advisor_id)
        values (${crypto.randomUUID()}, ${row.received_at}::timestamptz, 'client', ${row.to_email}, 'inbox_note', ${row.subject || "(no subject)"}, ${row.body_text || ""}, '', ${row.id}, 'sent', '', 'sent', 'smtp2go', ${row.advisor_id})
      `;
    }
  }
  const leads = await sql<{ id: string; email: string }>`select id, lower(email) as email from crm_leads where email <> '' order by received_at desc`;
  const applications = await sql<{ id: string; email: string; status: string }>`
    select distinct on (lower(email)) id, lower(email) as email, status
    from applications
    order by lower(email), submitted_at desc
  `;
  const leadByEmail = new Map<string, string>();
  for (const lead of leads) if (!leadByEmail.has(lead.email)) leadByEmail.set(lead.email, lead.id);
  const applicationByEmail = new Map(applications.map((row) => [row.email, row]));
  const notificationWhere = actor.role === "advisor"
    ? "where audience = 'client' and (advisor_id = $1 or lower(recipient) in (select lower(email) from crm_leads where advisor_id = $1 and email <> ''))"
    : "";
  const notificationParams = actor.role === "advisor" ? [actor.advisorId] : [];
  const rows = await sql.query<{
    id: string;
    created_at: string;
    audience: "client" | "admin";
    recipient: string;
    step: string;
    subject: string;
    body: string;
    html: string;
    delivery: string;
    resend_id: string;
    mail_status: string;
    mail_provider: string;
    related_id: string;
  }>(
    `select id, to_char(created_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI') as created_at,
           audience, recipient, step, subject, body, html, delivery, resend_id, mail_status, coalesce(mail_provider, '') as mail_provider, related_id
    from notifications
    ${notificationWhere}
    order by created_at desc
    limit 200`,
    notificationParams,
  );
  const settings = await sql<{ value: string }>`select value from site_settings where key = 'public_domain'`;
  const origin = (settings[0]?.value || "").trim().replace(/\/$/, "");
  const invites = await sql<{ token: string; expires_at: string | Date; used_at: string | Date | null }>`
    select token, expires_at, used_at from lead_invites
  `;
  const byToken = new Map(invites.map((invite) => [invite.token, invite]));
  return rows.map((row) => {
    const fromHtml = row.html?.match(/invite=([a-f0-9]{16,})/i)?.[1] || "";
    const invite = byToken.get(row.related_id) || byToken.get(fromHtml);
    const token = invite?.token || "";
    const link = token && /^https?:\/\//i.test(origin) ? `${origin}/application?invite=${token}` : "";
    const email = row.recipient.trim().toLowerCase();
    const application = applicationByEmail.get(email);
    return {
      id: row.id,
      createdAt: row.created_at,
      audience: row.audience,
      recipient: row.recipient,
      step: row.step,
      subject: row.subject,
      body: row.body,
      html: (row.html ?? "").replace(/src="cid:logo\.[a-z0-9]+"/gi, 'src="/email-logo"'),
      delivery: row.delivery,
      resendId: row.resend_id || "",
      mailStatus: row.mail_status || "",
      mailProvider: row.mail_provider || "",
      link,
      expiresAt: invite?.expires_at ? new Date(invite.expires_at).toISOString() : "",
      usedAt: invite?.used_at ? new Date(invite.used_at).toISOString() : "",
      leadId: leadByEmail.get(email) || "",
      applicationId: application?.id || "",
      applicationStatus: application?.status || "",
    };
  });
});

export const syncMailStatuses = createServerFn({ method: "POST" }).handler(async () => {
  await requireAdmin();
  const { getSql } = await import("@/lib/db");
  const { syncResendStatuses } = await import("@/lib/mail.server");
  return syncResendStatuses(await getSql());
});

export const listMyNotifications = createServerFn({ method: "GET" }).handler(async () => {
  const { getCookie } = await import("@tanstack/react-start/server");
  const email = getCookie("ah_investor");
  if (!email) throw new Error("Sign in required.");
  const { getSql } = await import("@/lib/db");
  const { ensureMailColumn } = await import("@/lib/mail.server");
  const sql = await getSql();
  await ensureMailColumn(sql);
  const rows = await sql<{ id: string; created_at: string; subject: string; read_at: string | null }>`
    select id, to_char(created_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI') as created_at, subject, read_at
    from notifications
    where audience = 'client' and lower(recipient) = ${email.toLowerCase()}
    order by created_at desc
    limit 50
  `;
  return rows.map((row) => ({ id: row.id, createdAt: row.created_at, subject: row.subject, unread: !row.read_at }));
});

export const markMyNotificationsRead = createServerFn({ method: "POST" }).handler(async () => {
  const { getCookie } = await import("@tanstack/react-start/server");
  const email = getCookie("ah_investor");
  if (!email) throw new Error("Sign in required.");
  const { getSql } = await import("@/lib/db");
  const { ensureMailColumn } = await import("@/lib/mail.server");
  const sql = await getSql();
  await ensureMailColumn(sql);
  await sql`
    update notifications
    set read_at = now()
    where audience = 'client' and lower(recipient) = ${email.toLowerCase()} and read_at is null
  `;
  return { ok: true };
});




