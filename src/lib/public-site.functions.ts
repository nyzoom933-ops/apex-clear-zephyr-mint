import { createServerFn } from "@tanstack/react-start";

const SEED_ADVISORS = new Set(["adv_ellen", "adv_marcus"]);

export type PublicAdvisor = { id: string; name: string; role: string };

export const listPublicAdvisors = createServerFn({ method: "GET" }).handler(async (): Promise<PublicAdvisor[]> => {
  try {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ id: string; name: string; role: string }>`select id, name, coalesce(role, '') as role from advisors where name <> '' order by name`;
    return rows
      .filter((row) => !SEED_ADVISORS.has(row.id))
      .map((row) => ({ id: row.id, name: row.name, role: row.role.trim() || "Advisor" }));
  } catch {
    return [];
  }
});

export const submitPrivateInquiry = createServerFn({ method: "POST" })
  .validator((input: { name?: string; email?: string; phone?: string; message?: string; intent?: string; when?: string; advisorId?: string }) => {
    const name = String(input.name || "").trim().replace(/\s+/g, " ");
    const email = String(input.email || "").trim().toLowerCase();
    const phone = String(input.phone || "").trim().replace(/\s+/g, " ");
    const message = String(input.message || "").trim().replace(/\s+/g, " ");
    const when = String(input.when || "").trim().slice(0, 80);
    const advisorId = String(input.advisorId || "").trim().slice(0, 80);
    const intent = input.intent === "consultation" || input.intent === "conversation" ? input.intent : "inquiry";
    if (name.length < 2 || name.length > 120) throw new Error("Enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) throw new Error("Enter a valid email address.");
    if (phone.length > 40) throw new Error("Enter a shorter phone number.");
    if (message.length < 8 || message.length > 1000) throw new Error("Share a short note about what you would like to discuss.");
    return { name, email, phone, message, when, advisorId, intent };
  })
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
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
    await sql`alter table crm_leads add column if not exists notes text not null default ''`;
    await sql`alter table crm_leads add column if not exists status text not null default ''`;
    await sql`alter table crm_leads add column if not exists advisor_id text not null default ''`;
    await sql`alter table crm_leads add column if not exists process text not null default 'assisted'`;
    let advisorId = "";
    if (data.advisorId && !SEED_ADVISORS.has(data.advisorId)) {
      const found = await sql<{ id: string }>`select id from advisors where id = ${data.advisorId} limit 1`;
      advisorId = found[0]?.id || "";
    }
    const intentLabel = data.intent === "consultation" ? "Private consultation" : data.intent === "conversation" ? "Request a conversation" : "Private inquiry";
    const id = crypto.randomUUID();
    const note = [intentLabel, data.when ? `Preferred time: ${data.when}` : "", data.message].filter(Boolean).join("\n");
    await sql`
      insert into crm_leads (id, name, email, phone, amount, term, objective, liquidity, source, status, notes, advisor_id, process, received_at)
      values (
        ${id},
        ${data.name},
        ${data.email},
        ${data.phone},
        ${""},
        ${data.when.slice(0, 240)},
        ${data.message.slice(0, 240)},
        ${intentLabel},
        ${"Website"},
        ${"Inquiry"},
        ${note},
        ${advisorId},
        ${"assisted"},
        ${new Date().toISOString()}
      )
    `;
    return { ok: true as const };
  });
