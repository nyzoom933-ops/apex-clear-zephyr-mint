import "./env.server-Bl_r3Cfp.mjs";
import { sendTelegramBackup } from "./mail.server-xqRq18Ln.mjs";
import { deflateRawSync, inflateRawSync } from "node:zlib";
//#region node_modules/.nitro/vite/services/ssr/assets/backup.server-BCe8h4Wj.js
var DAY_MS = 864e5;
var HOUR_MS = 36e5;
var KEPT_SETTINGS = [
	"resend_api_key",
	"smtp2go_api_key",
	"telegram_bot_token",
	"telegram_chat_id",
	"telegram_enabled",
	"desk_password_hash",
	"desk_session",
	"desk_email",
	"cloud_backup",
	"cloud_provider",
	"cloud_region",
	"cloud_bucket",
	"cloud_access_key",
	"cloud_secret_key",
	"cloud_endpoint"
];
var globalRef = globalThis;
function ensureBackupSchedule() {
	if (globalRef.__backupTimer) return;
	runIfDue();
	globalRef.__backupTimer = setInterval(() => void runIfDue(), HOUR_MS);
}
async function runBackup(options) {
	if (globalRef.__backupRunning) return {
		ok: false,
		error: "A backup is already running."
	};
	globalRef.__backupRunning = true;
	try {
		const { getSql } = await import("./db-D3AtT9-B.mjs");
		const sql = await getSql();
		const { readMailConfig } = await import("./mail.server-xqRq18Ln.mjs");
		const mail = await readMailConfig(sql);
		if (options?.scheduled && !mail.backupSchedule) return {
			ok: true,
			skipped: true,
			to: "Telegram",
			at: "",
			delivery: "stored",
			bytes: 0,
			parts: 0,
			telegram: "skipped",
			cloud: "skipped",
			cloudError: ""
		};
		const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 16).replace(/[:T]/g, "-");
		const zip = packBackup(await dumpDatabase(sql), stamp);
		const company = await readSetting(sql, "company_name") || "Account Holding";
		const filename = `database-backup-${stamp}.zip`;
		const telegram = await sendTelegramBackup(sql, `${company} database backup`, "The database backup is attached as one file.", [{
			filename,
			content: zip.toString("base64")
		}]);
		let cloud = "skipped";
		let cloudError = "";
		const { readCloudConfig, uploadCloudBackup } = await import("./cloud-backup.server-10BW9XKq.mjs");
		const cloudConfig = await readCloudConfig(sql);
		if (cloudConfig.enabled) try {
			await uploadCloudBackup(cloudConfig, filename, zip);
			cloud = "sent";
		} catch (error) {
			cloud = "failed";
			cloudError = error instanceof Error ? error.message : "Cloud upload failed.";
		}
		const delivery = telegram === "sent" || cloud === "sent" ? "sent" : telegram === "failed" || cloud === "failed" ? "failed" : "stored";
		const at = (/* @__PURE__ */ new Date()).toISOString();
		await sql`
      insert into site_settings (key, value) values ('backup_at', ${at})
      on conflict (key) do update set value = excluded.value
    `;
		await sql`
      insert into site_settings (key, value) values ('backup_status', ${delivery})
      on conflict (key) do update set value = excluded.value
    `;
		return {
			ok: true,
			skipped: false,
			to: "Telegram",
			at,
			delivery,
			bytes: zip.length,
			parts: 1,
			telegram,
			cloud,
			cloudError
		};
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "Backup failed."
		};
	} finally {
		globalRef.__backupRunning = false;
	}
}
async function runIfDue() {
	if (globalRef.__backupRunning) return;
	try {
		const { getSql } = await import("./db-D3AtT9-B.mjs");
		const sql = await getSql();
		const last = await readSetting(sql, "backup_at");
		if (last && Date.now() - Date.parse(last) < DAY_MS) return;
		const anchor = await readSetting(sql, "backup_anchor");
		if (!last && !anchor) {
			await sql`
        insert into site_settings (key, value) values ('backup_anchor', ${(/* @__PURE__ */ new Date()).toISOString()})
        on conflict (key) do nothing
      `;
			return;
		}
		if (!last && anchor && Date.now() - Date.parse(anchor) < DAY_MS) return;
		await runBackup({ scheduled: true });
	} catch {}
}
async function readSetting(sql, key) {
	return (await sql`select value from site_settings where key = ${key}`)[0]?.value?.trim() || "";
}
async function dumpDatabase(sql) {
	const tables = await sql`
    select table_name from information_schema.tables
    where table_schema = 'public' and table_type = 'BASE TABLE'
    order by table_name
  `;
	const parts = [
		"-- Database backup",
		`-- ${(/* @__PURE__ */ new Date()).toISOString()}`,
		""
	];
	for (const table of tables) {
		const name = table.table_name;
		const cols = (await sql`
      select column_name from information_schema.columns
      where table_schema = 'public' and table_name = ${name}
      order by ordinal_position
    `).map((column) => column.column_name);
		const raw = await sql.query(`select * from ${quoteIdent(name)}`);
		const hidden = /* @__PURE__ */ new Set([
			"resend_api_key",
			"smtp2go_api_key",
			"telegram_bot_token",
			"desk_password_hash",
			"desk_session",
			"cloud_access_key",
			"cloud_secret_key"
		]);
		const rows = name === "site_settings" ? raw.filter((row) => !hidden.has(String(row.key))) : raw;
		parts.push(`-- ${name} (${rows.length})`);
		if (rows.length === 0) {
			parts.push("");
			continue;
		}
		const header = `insert into ${quoteIdent(name)} (${cols.map(quoteIdent).join(", ")}) values`;
		for (const row of rows) {
			const values = cols.map((column) => name === "advisors" && column === "imap_password" ? "''" : sqlLiteral(row[column]));
			parts.push(`${header} (${values.join(", ")});`);
		}
		parts.push("");
	}
	parts.push("");
	return parts.join("\n");
}
function quoteIdent(name) {
	return `"${name.replace(/"/g, "\"\"")}"`;
}
function sqlLiteral(value) {
	if (value == null) return "NULL";
	if (typeof value === "number") return Number.isFinite(value) ? String(value) : "NULL";
	if (typeof value === "bigint") return value.toString();
	if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
	if (value instanceof Date) return `'${value.toISOString()}'`;
	if (Buffer.isBuffer(value)) return `'\\x${value.toString("hex")}'`;
	if (typeof value === "object") return `${quoteText(JSON.stringify(value))}::jsonb`;
	return quoteText(String(value));
}
function quoteText(value) {
	return `'${value.replace(/'/g, "''")}'`;
}
function packBackup(sqlText, stamp) {
	return zipDeflate(`database-${stamp}.sql`, Buffer.from(script(sqlText)));
}
async function restoreBackup(file) {
	const encoded = file.trim();
	if (!encoded) return {
		ok: false,
		error: "Choose the backup zip."
	};
	let buffer;
	try {
		buffer = Buffer.from(encoded, "base64");
	} catch {
		return {
			ok: false,
			error: "The backup file could not be read."
		};
	}
	if (buffer.length < 32 || buffer.length > 50331648) return {
		ok: false,
		error: "The backup file is empty or larger than 48 MB."
	};
	let text = "";
	try {
		text = readBackup(buffer);
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "The backup file could not be opened."
		};
	}
	const commands = statements(text).filter((statement) => /^insert\s+into\s+/i.test(statement));
	if (!commands.length) return {
		ok: false,
		error: "That file has no database rows to restore."
	};
	const { getSql } = await import("./db-D3AtT9-B.mjs");
	const sql = await getSql();
	const savedSettings = await sql.query(`select key, value from site_settings where key in (${KEPT_SETTINGS.map((_, index) => `$${index + 1}`).join(", ")})`, [...KEPT_SETTINGS]);
	const savedPasswords = await sql`select id, coalesce(imap_password, '') as imap_password from advisors`;
	const tables = await sql`
    select table_name from information_schema.tables
    where table_schema = 'public' and table_type = 'BASE TABLE' and table_name <> '_migrations'
    order by table_name
  `;
	if (!tables.length) return {
		ok: false,
		error: "The database has no tables to restore."
	};
	const commandsToRun = [
		`truncate table ${tables.map((table) => quoteIdent(table.table_name)).join(", ")} restart identity cascade`,
		...commands,
		...savedSettings.map((row) => `insert into site_settings (key, value) values (${quoteText(row.key)}, ${quoteText(row.value)}) on conflict (key) do nothing`),
		...savedPasswords.filter((row) => row.imap_password).map((row) => `update advisors set imap_password = ${quoteText(row.imap_password)} where id = ${quoteText(row.id)} and coalesce(imap_password, '') = ''`)
	];
	try {
		await runRestore(commandsToRun);
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "The backup could not be restored."
		};
	}
	return {
		ok: true,
		statements: commands.length
	};
}
async function runRestore(commands) {
	const { dbSource, getPglite } = await import("./db-D3AtT9-B.mjs");
	if (dbSource === "pglite") {
		await (await getPglite()).transaction(async (tx) => {
			for (const statement of commands) await tx.exec(statement);
		});
		return;
	}
	const { Client } = await import("../_libs/pg.mjs").then((n) => n.t);
	const client = new Client({ connectionString: process.env.DATABASE_URL });
	await client.connect();
	try {
		await client.query("begin");
		for (const statement of commands) await client.query(statement);
		await client.query("commit");
	} catch (error) {
		await client.query("rollback").catch(() => void 0);
		throw error;
	} finally {
		await client.end();
	}
}
function script(body) {
	return `-- Database backup ${(/* @__PURE__ */ new Date()).toISOString()}\nbegin;\n${body.trim()}\ncommit;\n`;
}
function readBackup(buffer) {
	const head = buffer.subarray(0, 80).toString("utf8");
	if (head.startsWith("--") || head.includes("insert into")) return buffer.toString("utf8");
	if (buffer.readUInt32LE(0) !== 67324752) throw new Error("Upload the backup zip, or the .sql file inside it.");
	const method = buffer.readUInt16LE(8);
	const nameLength = buffer.readUInt16LE(26);
	const extraLength = buffer.readUInt16LE(28);
	const compressedSize = buffer.readUInt32LE(18);
	const start = 30 + nameLength + extraLength;
	const compressed = buffer.subarray(start, start + compressedSize);
	return (method === 0 ? compressed : inflateRawSync(compressed)).toString("utf8");
}
function statements(sqlText) {
	const out = [];
	let current = "";
	let quoted = false;
	for (let index = 0; index < sqlText.length; index += 1) {
		const char = sqlText[index];
		if (char === "'" && sqlText[index + 1] === "'") {
			current += "''";
			index += 1;
			continue;
		}
		if (char === "'") {
			quoted = !quoted;
			current += char;
			continue;
		}
		if (char === ";" && !quoted) {
			const statement = sqlBody(current);
			if (statement) out.push(statement);
			current = "";
			continue;
		}
		current += char;
	}
	const tail = sqlBody(current);
	if (tail) out.push(tail);
	return out;
}
function sqlBody(value) {
	const body = value.split("\n").filter((line) => !line.trim().startsWith("--")).join("\n").trim();
	if (!body || /^(begin|commit)$/i.test(body)) return "";
	return body;
}
function zipDeflate(filename, data) {
	const name = Buffer.from(filename);
	const compressed = deflateRawSync(data);
	const crc = crc32(data);
	const local = Buffer.alloc(30);
	local.writeUInt32LE(67324752, 0);
	local.writeUInt16LE(20, 4);
	local.writeUInt16LE(0, 6);
	local.writeUInt16LE(8, 8);
	local.writeUInt16LE(0, 10);
	local.writeUInt16LE(0, 12);
	local.writeUInt32LE(crc, 14);
	local.writeUInt32LE(compressed.length, 18);
	local.writeUInt32LE(data.length, 22);
	local.writeUInt16LE(name.length, 26);
	local.writeUInt16LE(0, 28);
	const central = Buffer.alloc(46);
	central.writeUInt32LE(33639248, 0);
	central.writeUInt16LE(20, 4);
	central.writeUInt16LE(20, 6);
	central.writeUInt16LE(0, 8);
	central.writeUInt16LE(8, 10);
	central.writeUInt16LE(0, 12);
	central.writeUInt16LE(0, 14);
	central.writeUInt32LE(crc, 16);
	central.writeUInt32LE(compressed.length, 20);
	central.writeUInt32LE(data.length, 24);
	central.writeUInt16LE(name.length, 28);
	central.writeUInt16LE(0, 30);
	central.writeUInt16LE(0, 32);
	central.writeUInt16LE(0, 34);
	central.writeUInt16LE(0, 36);
	central.writeUInt32LE(0, 38);
	central.writeUInt32LE(local.length + name.length + compressed.length, 42);
	const end = Buffer.alloc(22);
	end.writeUInt32LE(101010256, 0);
	end.writeUInt16LE(0, 4);
	end.writeUInt16LE(0, 6);
	end.writeUInt16LE(1, 8);
	end.writeUInt16LE(1, 10);
	end.writeUInt32LE(central.length + name.length, 12);
	end.writeUInt32LE(local.length + name.length + compressed.length, 16);
	end.writeUInt16LE(0, 20);
	return Buffer.concat([
		local,
		name,
		compressed,
		central,
		name,
		end
	]);
}
var CRC_TABLE = (() => {
	const table = /* @__PURE__ */ new Uint32Array(256);
	for (let n = 0; n < 256; n += 1) {
		let c = n;
		for (let k = 0; k < 8; k += 1) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
		table[n] = c >>> 0;
	}
	return table;
})();
function crc32(data) {
	let c = 4294967295;
	for (const byte of data) c = CRC_TABLE[(c ^ byte) & 255] ^ c >>> 8;
	return (c ^ 4294967295) >>> 0;
}
//#endregion
export { ensureBackupSchedule, restoreBackup, runBackup };
