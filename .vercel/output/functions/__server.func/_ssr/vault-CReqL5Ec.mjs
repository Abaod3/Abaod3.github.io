import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { A as boolean, D as _enum, F as object, R as string } from "../_libs/@better-auth/core+[...].mjs";
import { a as newToken, i as newId, r as getSql } from "./seal-BCCNpuXM.mjs";
import { t as authMiddleware } from "./middleware-FVl9lEuP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/vault-CReqL5Ec.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var langSchema = _enum(["lua", "js"]);
var statusSchema = _enum([
	"live",
	"paused",
	"killed"
]);
function fail(message) {
	throw new Error(message);
}
function parse(schema, input) {
	const result = schema.safeParse(input);
	if (!result.success) fail("البيانات ناقصة أو أطول من المسموح.");
	return result.data;
}
function iso(value) {
	if (value instanceof Date) return value.toISOString();
	if (typeof value === "string" && value) {
		const date = new Date(value);
		if (!Number.isNaN(date.getTime())) return date.toISOString();
	}
	return (/* @__PURE__ */ new Date(0)).toISOString();
}
function isoOrNull(value) {
	if (value == null) return null;
	return iso(value);
}
var summarySelect = `
  select s.id, s.name, s.lang, s.status, s.version, s.notice, s.updated_at,
    (select count(*)::int from script_keys k
      where k.script_id = s.id and k.user_id = s.user_id and k.revoked = false) as active_keys,
    (select count(*)::int from runners r
      where r.script_id = s.id and r.user_id = s.user_id
        and r.last_seen > now() - interval '90 seconds') as live_runners
  from scripts s
`;
function toSummary(row) {
	return {
		id: row.id,
		name: row.name,
		lang: row.lang,
		status: row.status,
		version: Number(row.version),
		notice: row.notice,
		updatedAt: iso(row.updated_at),
		liveRunners: Number(row.live_runners),
		activeKeys: Number(row.active_keys)
	};
}
var listScripts_createServerFn_handler = createServerRpc({
	id: "cb5865af2d9d8128733bd96fab4f0832aa6c0dbd45e9d52da688a467fb98ac2d",
	name: "listScripts",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => listScripts.__executeServer(opts));
var listScripts = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listScripts_createServerFn_handler, async ({ context }) => {
	return (await (await getSql()).query(`${summarySelect} where s.user_id = $1 order by s.updated_at desc limit 40`, [context.userId])).map(toSummary);
});
var idSchema = object({ id: string().min(8).max(80) });
var getScript_createServerFn_handler = createServerRpc({
	id: "b11b06d6f1e52f43a8301d0aaac9cfd3bee10b6e65d0d507c60e5df8c0606737",
	name: "getScript",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => getScript.__executeServer(opts));
var getScript = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(idSchema, input)).handler(getScript_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	const row = (await sql.query(`${summarySelect.replace("from scripts s", ", s.body from scripts s")} where s.id = $1 and s.user_id = $2 limit 1`, [data.id, context.userId]))[0];
	if (!row) fail("ما لقيت السكربت.");
	const keys = await sql`
      select id, label, token, revoked, hwid, notice, last_used_at
      from script_keys
      where script_id = ${data.id} and user_id = ${context.userId}
      order by created_at asc
    `;
	const runners = await sql`
      select r.id, r.key_id, r.hwid, r.hits, r.last_seen,
             (r.last_seen > now() - interval '90 seconds') as live,
             k.label
      from runners r
      join script_keys k on k.id = r.key_id and k.user_id = r.user_id
      where r.script_id = ${data.id} and r.user_id = ${context.userId}
      order by r.last_seen desc
      limit 40
    `;
	const messages = await sql`
      select id, body, key_id, created_at
      from script_messages
      where script_id = ${data.id} and user_id = ${context.userId}
      order by created_at desc
      limit 12
    `;
	return {
		...toSummary(row),
		body: row.body,
		keys: keys.map((key) => ({
			id: key.id,
			label: key.label,
			token: key.token,
			revoked: Boolean(key.revoked),
			hwid: key.hwid,
			notice: key.notice,
			lastUsedAt: isoOrNull(key.last_used_at)
		})),
		runners: runners.map((runner) => ({
			id: runner.id,
			keyId: runner.key_id,
			label: runner.label,
			hwid: runner.hwid,
			hits: Number(runner.hits),
			lastSeen: iso(runner.last_seen),
			live: Boolean(runner.live)
		})),
		messages: messages.map((message) => ({
			id: message.id,
			body: message.body,
			keyId: message.key_id,
			createdAt: iso(message.created_at)
		}))
	};
});
var createSchema = object({
	name: string().trim().min(1).max(80),
	lang: langSchema,
	body: string().min(1).max(2e5)
});
var createScript_createServerFn_handler = createServerRpc({
	id: "a7f83f6e2f617e8994e821fceb70be2184bba03b0f50822452ecc15f55b8b3dd",
	name: "createScript",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => createScript.__executeServer(opts));
var createScript = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(createSchema, input)).handler(createScript_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	const count = await sql`
      select count(*)::int as n from scripts where user_id = ${context.userId}
    `;
	if (Number(count[0]?.n ?? 0) >= 40) fail("وصلت حد السكربتات.");
	const id = newId();
	const keyId = newId();
	const token = newToken();
	await sql`
      insert into scripts (id, user_id, name, lang, body)
      values (${id}, ${context.userId}, ${data.name}, ${data.lang}, ${data.body})
    `;
	await sql`
      insert into script_keys (id, user_id, script_id, token, label)
      values (${keyId}, ${context.userId}, ${id}, ${token}, ${"الأساسي"})
    `;
	return {
		id,
		token
	};
});
var updateSchema = object({
	id: string().min(8).max(80),
	name: string().trim().min(1).max(80),
	body: string().min(1).max(2e5)
});
var updateScript_createServerFn_handler = createServerRpc({
	id: "7318cfcdd9e9c38f522b499cc200a1069d2f239c401083acc5c4182f13a6fda1",
	name: "updateScript",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => updateScript.__executeServer(opts));
var updateScript = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(updateSchema, input)).handler(updateScript_createServerFn_handler, async ({ context, data }) => {
	const row = (await (await getSql())`
      update scripts set
        name = ${data.name},
        body = ${data.body},
        version = case when body is distinct from ${data.body} then version + 1 else version end,
        updated_at = now()
      where id = ${data.id} and user_id = ${context.userId}
      returning version
    `)[0];
	if (!row) fail("ما لقيت السكربت.");
	return { version: Number(row.version) };
});
var statusInput = object({
	id: string().min(8).max(80),
	status: statusSchema
});
var setStatus_createServerFn_handler = createServerRpc({
	id: "be2d33607e6054f7d935f3fcbfd09130f38db5b111428d1c784824cc79f7cfbd",
	name: "setStatus",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => setStatus.__executeServer(opts));
var setStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(statusInput, input)).handler(setStatus_createServerFn_handler, async ({ context, data }) => {
	if (!(await (await getSql())`
      update scripts set status = ${data.status}, updated_at = now()
      where id = ${data.id} and user_id = ${context.userId}
      returning id
    `)[0]) fail("ما لقيت السكربت.");
	return { ok: true };
});
var deleteScript_createServerFn_handler = createServerRpc({
	id: "68053edf63a9060fe308a15f5ab622d8400fcdf19e9d66276dae1e54d1f34b6c",
	name: "deleteScript",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => deleteScript.__executeServer(opts));
var deleteScript = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(idSchema, input)).handler(deleteScript_createServerFn_handler, async ({ context, data }) => {
	if (!(await (await getSql())`
      delete from scripts where id = ${data.id} and user_id = ${context.userId} returning id
    `)[0]) fail("ما لقيت السكربت.");
	return { ok: true };
});
var keyCreate = object({
	scriptId: string().min(8).max(80),
	label: string().trim().max(40).default("")
});
var createKey_createServerFn_handler = createServerRpc({
	id: "afdaf441a39626a7aa6b8be139004d19554bd206e7d7196e82cb557f72c8580c",
	name: "createKey",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => createKey.__executeServer(opts));
var createKey = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(keyCreate, input)).handler(createKey_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	if (!(await sql`
      select id from scripts where id = ${data.scriptId} and user_id = ${context.userId} limit 1
    `)[0]) fail("ما لقيت السكربت.");
	const count = await sql`
      select count(*)::int as n from script_keys
      where script_id = ${data.scriptId} and user_id = ${context.userId}
    `;
	if (Number(count[0]?.n ?? 0) >= 20) fail("وصلت حد المفاتيح.");
	const id = newId();
	const token = newToken();
	const label = data.label || `مفتاح ${Number(count[0]?.n ?? 0) + 1}`;
	await sql`
      insert into script_keys (id, user_id, script_id, token, label)
      values (${id}, ${context.userId}, ${data.scriptId}, ${token}, ${label})
    `;
	return {
		id,
		token
	};
});
var revokeSchema = object({
	id: string().min(8).max(80),
	revoked: boolean()
});
var setKeyRevoked_createServerFn_handler = createServerRpc({
	id: "cf0b2820fb1a4cc9a2df8707c334f6155c0675ff0158ceaf5f08e679e1fc26ed",
	name: "setKeyRevoked",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => setKeyRevoked.__executeServer(opts));
var setKeyRevoked = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(revokeSchema, input)).handler(setKeyRevoked_createServerFn_handler, async ({ context, data }) => {
	if (!(await (await getSql())`
      update script_keys set revoked = ${data.revoked}
      where id = ${data.id} and user_id = ${context.userId}
      returning id
    `)[0]) fail("ما لقيت المفتاح.");
	return { ok: true };
});
var hwidSchema = object({
	id: string().min(8).max(80),
	hwid: string().max(64)
});
var setKeyHwid_createServerFn_handler = createServerRpc({
	id: "f79ad30a926e8eb06ad89b861ef9882d3f46541701dd58e0a10e0e88887b888a",
	name: "setKeyHwid",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => setKeyHwid.__executeServer(opts));
var setKeyHwid = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(hwidSchema, input)).handler(setKeyHwid_createServerFn_handler, async ({ context, data }) => {
	const hwid = data.hwid.replace(/[^A-Za-z0-9_.:-]/g, "").slice(0, 64);
	if (!(await (await getSql())`
      update script_keys set hwid = ${hwid}
      where id = ${data.id} and user_id = ${context.userId}
      returning id
    `)[0]) fail("ما لقيت المفتاح.");
	return { ok: true };
});
var messageSchema = object({
	scriptId: string().min(8).max(80),
	keyId: string().min(8).max(80).nullable(),
	body: string().max(500)
});
var sendMessage_createServerFn_handler = createServerRpc({
	id: "edc4d771e4f8a04d994e481a65389057fbbac5c72ae33bdb9c1ca961ab005200",
	name: "sendMessage",
	filename: "src/lib/sitr/vault.ts"
}, (opts) => sendMessage.__executeServer(opts));
var sendMessage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(messageSchema, input)).handler(sendMessage_createServerFn_handler, async ({ context, data }) => {
	const body = data.body.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim();
	const sql = await getSql();
	if (!(await sql`
      select id from scripts where id = ${data.scriptId} and user_id = ${context.userId} limit 1
    `)[0]) fail("ما لقيت السكربت.");
	if (data.keyId) {
		if (!(await sql`
        update script_keys set notice = ${body}
        where id = ${data.keyId} and script_id = ${data.scriptId} and user_id = ${context.userId}
        returning id
      `)[0]) fail("ما لقيت المفتاح.");
	} else await sql`
        update scripts set notice = ${body}, updated_at = now()
        where id = ${data.scriptId} and user_id = ${context.userId}
      `;
	if (body) await sql`
        insert into script_messages (id, user_id, script_id, key_id, body)
        values (${newId()}, ${context.userId}, ${data.scriptId}, ${data.keyId}, ${body})
      `;
	return { ok: true };
});
//#endregion
export { createKey_createServerFn_handler, createScript_createServerFn_handler, deleteScript_createServerFn_handler, getScript_createServerFn_handler, listScripts_createServerFn_handler, sendMessage_createServerFn_handler, setKeyHwid_createServerFn_handler, setKeyRevoked_createServerFn_handler, setStatus_createServerFn_handler, updateScript_createServerFn_handler };
