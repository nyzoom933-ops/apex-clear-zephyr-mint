import { randomBytes } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/lead-invites.server-PQAVtxuL.js
var HOUR = 36e5;
var REMINDER_WINDOW_MS = 2 * HOUR;
async function createLeadInvite(sql, input) {
	const email = input.email.split(/[,;]+/).map((item) => item.trim().toLowerCase()).find(Boolean) || "";
	const token = randomBytes(24).toString("hex");
	const expiresAt = new Date(Date.now() + 48 * HOUR).toISOString();
	const process = input.process === "portal" ? "portal" : "assisted";
	const promoTerms = (input.promoTerms || []).filter((month) => Number.isInteger(month) && month > 0).join(",");
	await ensureInviteColumns(sql);
	await sql`
    insert into lead_invites (token, email, name, months, promo_code, kind, process, exclusive_apy, promo_terms, advisor_name, advisor_phone, advisor_email, advisor_mailbox, advisor_role, advisor_personal_phone, expires_at)
    values (
      ${token},
      ${email},
      ${input.name},
      ${input.months},
      ${input.promoCode},
      ${input.kind},
      ${process},
      ${input.exclusiveApy || ""},
      ${promoTerms},
      ${input.advisor.name},
      ${input.advisor.phone},
      ${input.advisor.email},
      ${input.advisor.mailbox},
      ${input.advisor.role || ""},
      ${input.advisor.personalPhone || ""},
      ${expiresAt}
    )
  `;
	await sql`
    update lead_invites
    set expires_at = now()
    where lower(email) = ${email}
      and kind = ${input.kind}
      and token <> ${token}
      and used_at is null
      and expires_at > now()
  `;
	return token;
}
function inviteApplicationUrl(origin, token) {
	const base = origin.trim().replace(/\/$/, "");
	if (!/^https?:\/\//i.test(base)) return "";
	return `${base}/application?invite=${token}`;
}
function inviteOnboardingUrl(origin, token) {
	const base = origin.trim().replace(/\/$/, "");
	if (!/^https?:\/\//i.test(base)) return "";
	return `${base}/onboarding?invite=${token}`;
}
async function readLeadInvite(sql, token) {
	await ensureInviteColumns(sql);
	const row = (await sql`
    select token, email, name, months, promo_code, kind, coalesce(process, 'portal') as process, coalesce(exclusive_apy, '') as exclusive_apy, coalesce(promo_terms, '') as promo_terms, advisor_name, advisor_phone, advisor_email, coalesce(advisor_mailbox, '') as advisor_mailbox, coalesce(advisor_role, '') as advisor_role, coalesce(advisor_personal_phone, '') as advisor_personal_phone, expires_at, used_at, renew_requested_at, (expires_at > now()) as is_open
    from lead_invites
    where token = ${token}
    limit 1
  `)[0];
	if (!row) return { status: "missing" };
	if (row.used_at) return { status: "used" };
	if (!(row.is_open === true || row.is_open === "t" || row.is_open === "true")) {
		await noteExpiredVisit(sql, row);
		return {
			status: "expired",
			requested: Boolean(row.renew_requested_at)
		};
	}
	const expiresAt = row.expires_at instanceof Date ? row.expires_at : new Date(row.expires_at);
	return {
		status: "open",
		token: row.token,
		name: row.name,
		email: row.email,
		months: Number(row.months),
		promoCode: row.promo_code,
		kind: row.kind,
		exclusiveApy: row.exclusive_apy || "",
		process: row.process === "assisted" ? "assisted" : "portal",
		advisorName: row.advisor_name,
		advisorMailbox: row.advisor_mailbox,
		promoTerms: String(row.promo_terms || "").split(",").map((item) => Number(item)).filter((month) => Number.isInteger(month) && month > 0),
		expiresAt: Number.isNaN(expiresAt.getTime()) ? "" : expiresAt.toISOString()
	};
}
async function requestNewLeadInvite(sql, token) {
	await ensureInviteColumns(sql);
	const row = (await sql`
    select token, email, name, months, advisor_name, expires_at, used_at, renew_requested_at
    from lead_invites
    where token = ${token}
    limit 1
  `)[0];
	if (!row) throw new Error("This link is not recognized.");
	if (row.used_at) throw new Error("This application was already submitted.");
	if (new Date(row.expires_at).getTime() > Date.now()) throw new Error("This link is still open.");
	if (!(await sql`
    update lead_invites set renew_requested_at = now()
    where token = ${token} and renew_requested_at is null and used_at is null
    returning token
  `)[0]) return {
		ok: true,
		already: true
	};
	const { sendTelegramNotice } = await import("./mail.server-CQ2y-k0N.mjs");
	await sendTelegramNotice(sql, "New application link requested", [
		`${row.name || "A lead"} (${row.email}) asked for a new application link.`,
		row.months ? `Term: ${row.months} months.` : "",
		row.advisor_name ? `Advisor: ${row.advisor_name}` : ""
	].filter(Boolean).join("\n"));
	return {
		ok: true,
		already: false
	};
}
async function ensureInviteColumns(sql) {
	await sql`alter table lead_invites add column if not exists advisor_role text not null default ''`;
	await sql`alter table lead_invites add column if not exists advisor_personal_phone text not null default ''`;
	await sql`alter table lead_invites add column if not exists expired_notified_at timestamptz`;
	await sql`alter table lead_invites add column if not exists renew_requested_at timestamptz`;
	await sql`alter table lead_invites add column if not exists exclusive_apy text not null default ''`;
	await sql`alter table lead_invites add column if not exists process text not null default 'portal'`;
	await sql`alter table lead_invites add column if not exists promo_terms text not null default ''`;
}
async function noteExpiredVisit(sql, row) {
	if (!(await sql`
    update lead_invites set expired_notified_at = now()
    where token = ${row.token} and expired_notified_at is null
    returning token
  `)[0]) return;
	try {
		const { sendTelegramNotice } = await import("./mail.server-CQ2y-k0N.mjs");
		await sendTelegramNotice(sql, "Promo link expired", [
			`${row.name || "A lead"} (${row.email}) opened an expired application link.`,
			row.months ? `Term: ${row.months} months.` : "",
			row.advisor_name ? `Advisor: ${row.advisor_name}` : ""
		].filter(Boolean).join("\n"));
	} catch (error) {
		await sql`update lead_invites set expired_notified_at = null where token = ${row.token}`;
		console.error("[invite] Expired-link notice failed:", error);
	}
}
async function remindDueInvites() {
	const { getSql } = await import("./db-C_n03fJx.mjs");
	const { inviteReminderLetter } = await import("./env.server-Cqv1NZRb.mjs").then((n) => n.z).then((n) => n.M);
	const { notifyStep } = await import("./mail.server-CQ2y-k0N.mjs");
	const sql = await getSql();
	await sql`alter table lead_invites add column if not exists advisor_role text not null default ''`;
	await sql`alter table lead_invites add column if not exists advisor_personal_phone text not null default ''`;
	const rows = await sql`
    select token, email, name, months, promo_code, kind, advisor_name, advisor_phone, advisor_email, coalesce(advisor_mailbox, '') as advisor_mailbox, coalesce(advisor_role, '') as advisor_role, coalesce(advisor_personal_phone, '') as advisor_personal_phone, expires_at
    from lead_invites
    where used_at is null
      and reminded_at is null
      and expires_at > now()
      and expires_at <= ${new Date(Date.now() + REMINDER_WINDOW_MS).toISOString()}
  `;
	let sent = 0;
	for (const row of rows) {
		if (!(await sql`
      update lead_invites set reminded_at = now()
      where token = ${row.token} and reminded_at is null and used_at is null
      returning token
    `)[0]) continue;
		try {
			const settings = await sql`select key, value from site_settings where key in ('email_logo', 'public_domain', 'company_name', 'company_phone')`;
			const link = inviteApplicationUrl(settings.find((item) => item.key === "public_domain")?.value || "", row.token);
			const terms = await sql`select apy from cd_terms where months = ${row.months} limit 1`;
			const company = settings.find((item) => item.key === "company_name")?.value || "";
			const letter = inviteReminderLetter({
				leadName: row.name,
				company,
				months: Number(row.months),
				apy: terms[0]?.apy || "",
				promoCode: row.promo_code,
				link,
				logo: settings.find((item) => item.key === "email_logo")?.value || null,
				advisorName: row.advisor_name,
				advisor: {
					name: row.advisor_name,
					phone: row.advisor_phone,
					email: row.advisor_email,
					mailbox: row.advisor_mailbox,
					role: row.advisor_role,
					personalPhone: row.advisor_personal_phone
				},
				companyPhone: settings.find((item) => item.key === "company_phone")?.value || ""
			});
			const advisors = await sql`
        select id from advisors
        where lower(email) = lower(${row.advisor_email}) or name = ${row.advisor_name}
        limit 1
      `;
			await notifyStep(sql, {
				step: "lead_invite_reminder",
				clientEmail: row.email,
				clientName: row.name,
				detail: letter.text,
				extraHtml: letter.html,
				subject: letter.subject,
				skipAdmin: true,
				replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.advisor_email) ? row.advisor_email : row.advisor_mailbox,
				replyName: row.advisor_name,
				fromAddress: row.advisor_mailbox,
				relatedId: row.token,
				advisorId: advisors[0]?.id || ""
			});
			sent += 1;
		} catch (error) {
			await sql`update lead_invites set reminded_at = null where token = ${row.token}`;
			console.error("[invite] Reminder failed:", error);
		}
	}
	return {
		ok: true,
		sent
	};
}
function ensureInviteReminderSchedule() {
	const globalRef = globalThis;
	if (globalRef.__inviteReminderTimer) return;
	const tick = () => void remindDueInvites().catch((error) => console.error("[invite] Reminder check failed:", error));
	globalRef.__inviteReminderTimer = setInterval(tick, 9e5);
	setTimeout(tick, 2e4);
}
//#endregion
export { createLeadInvite, ensureInviteReminderSchedule, inviteApplicationUrl, inviteOnboardingUrl, readLeadInvite, remindDueInvites, requestNewLeadInvite };
