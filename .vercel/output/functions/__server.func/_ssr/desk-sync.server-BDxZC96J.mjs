//#region node_modules/.nitro/vite/services/ssr/assets/desk-sync.server-BDxZC96J.js
var GAP_MS = 5e4;
async function syncDeskMail(sql, options) {
	const rows = await sql`select value from site_settings where key = 'desk_sync_at'`;
	const last = Date.parse(rows[0]?.value || "");
	if (!options?.force && Number.isFinite(last) && Date.now() - last < GAP_MS) return { skipped: true };
	await sql`
    insert into site_settings (key, value) values ('desk_sync_at', ${(/* @__PURE__ */ new Date()).toISOString()})
    on conflict (key) do update set value = excluded.value
  `;
	const { syncInboxes } = await import("./inbox.server-D936IsGb.mjs");
	const { watchMailStatuses } = await import("./mail.server-xqRq18Ln.mjs");
	const [inbox, mail] = await Promise.all([syncInboxes(sql).catch((error) => ({ error: error instanceof Error ? error.message : "Inbox sync failed." })), watchMailStatuses().catch((error) => ({ error: error instanceof Error ? error.message : "Mail status sync failed." }))]);
	return {
		skipped: false,
		inbox,
		mail
	};
}
//#endregion
export { syncDeskMail };
