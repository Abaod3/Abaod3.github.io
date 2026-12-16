import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { A as boolean, D as _enum, F as object, R as string } from "../_libs/@better-auth/core+[...].mjs";
import { i as signOut, r as signIn } from "./client-1vAx-gM_.mjs";
import { o as openSeal } from "./seal-BCCNpuXM.mjs";
import { a as hasGateSessionMarker, t as GROK_PROVIDERS } from "./server-BjAkeVfa.mjs";
import { n as useCurrentUser, r as useCurrentUserState, t as Mark } from "./mark-BSh-eytG.mjs";
import { a as Send, c as Play, d as KeyRound, f as Copy, i as Shield, l as Pause, n as Trash2, o as Radio, r as Square, s as Plus, u as Lock } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as previewPathPrefix } from "./router-BDM9lAMj.mjs";
import { t as authMiddleware } from "./middleware-FVl9lEuP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DbUnuv5B.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
var runtime_default = "local function mask32(n)\n  return n & 0xffffffff\nend\n\nlocal function rotr(x, n)\n  x = mask32(x)\n  return mask32((x >> n) | (x << (32 - n)))\nend\n\nlocal KHEX = \"428a2f9871374491b5c0fbcfe9b5dba53956c25b59f111f1923f82a4ab1c5ed5d807aa9812835b01243185be550c7dc372be5d7480deb1fe9bdc06a7c19bf174e49b69c1efbe47860fc19dc6240ca1cc2de92c6f4a7484aa5cb0a9dc76f988da983e5152a831c66db00327c8bf597fc7c6e00bf3d5a7914706ca63511429296727b70a852e1b21384d2c6dfc53380d13650a7354766a0abb81c2c92e92722c85a2bfe8a1a81a664bc24b8b70c76c51a3d192e819d6990624f40e3585106aa07019a4c1161e376c082748774c34b0bcb5391c0cb34ed8aa4a5b9cca4f682e6ff3748f82ee78a5636f84c878148cc7020890befffaa4506cebbef9a3f7c67178f2\"\nlocal K = {}\nfor i = 1, 64 do\n  K[i] = tonumber(KHEX:sub((i - 1) * 8 + 1, i * 8), 16)\nend\n\nlocal function sha256(msg)\n  local bitlen = #msg * 8\n  msg = msg .. string.char(0x80)\n  while (#msg % 64) ~= 56 do\n    msg = msg .. string.char(0)\n  end\n  local hi = math.floor(bitlen / 4294967296)\n  local lo = bitlen % 4294967296\n  msg = msg\n    .. string.char(\n      (hi >> 24) & 0xff,\n      (hi >> 16) & 0xff,\n      (hi >> 8) & 0xff,\n      hi & 0xff,\n      (lo >> 24) & 0xff,\n      (lo >> 16) & 0xff,\n      (lo >> 8) & 0xff,\n      lo & 0xff\n    )\n\n  local h0, h1, h2, h3 = 0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a\n  local h4, h5, h6, h7 = 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19\n\n  for chunk = 1, #msg, 64 do\n    local w = {}\n    for i = 0, 15 do\n      local j = chunk + i * 4\n      local a, b, c, d = msg:byte(j, j + 3)\n      w[i] = mask32((a << 24) | (b << 16) | (c << 8) | d)\n    end\n    for i = 16, 63 do\n      local x = w[i - 15]\n      local y = w[i - 2]\n      local s0 = mask32(rotr(x, 7) ~ rotr(x, 18) ~ (x >> 3))\n      local s1 = mask32(rotr(y, 17) ~ rotr(y, 19) ~ (y >> 10))\n      w[i] = mask32((w[i - 16] + s0 + w[i - 7] + s1))\n    end\n    local a, b, c, d, e, f, g, h = h0, h1, h2, h3, h4, h5, h6, h7\n    for i = 0, 63 do\n      local s1 = mask32(rotr(e, 6) ~ rotr(e, 11) ~ rotr(e, 25))\n      local ch = mask32((e & f) ~ ((~e) & g))\n      local t1 = mask32(h + s1 + ch + K[i + 1] + w[i])\n      local s0 = mask32(rotr(a, 2) ~ rotr(a, 13) ~ rotr(a, 22))\n      local maj = mask32((a & b) ~ (a & c) ~ (b & c))\n      local t2 = mask32(s0 + maj)\n      h = g\n      g = f\n      f = e\n      e = mask32(d + t1)\n      d = c\n      c = b\n      b = a\n      a = mask32(t1 + t2)\n    end\n    h0 = mask32(h0 + a)\n    h1 = mask32(h1 + b)\n    h2 = mask32(h2 + c)\n    h3 = mask32(h3 + d)\n    h4 = mask32(h4 + e)\n    h5 = mask32(h5 + f)\n    h6 = mask32(h6 + g)\n    h7 = mask32(h7 + h)\n  end\n\n  local function pack(n)\n    n = mask32(n)\n    return string.char((n >> 24) & 0xff, (n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff)\n  end\n  return pack(h0) .. pack(h1) .. pack(h2) .. pack(h3) .. pack(h4) .. pack(h5) .. pack(h6) .. pack(h7)\nend\n\nlocal B64 = \"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/\"\nlocal B64I = {}\nfor i = 1, #B64 do\n  B64I[B64:sub(i, i)] = i - 1\nend\n\nlocal function b64dec(data)\n  data = (data or \"\"):gsub(\"%s\", \"\")\n  if data == \"\" then\n    return \"\"\n  end\n  local out = {}\n  local n = 0\n  local acc = 0\n  local bits = 0\n  for i = 1, #data do\n    local ch = data:sub(i, i)\n    if ch ~= \"=\" then\n      local v = B64I[ch]\n      if v == nil then\n        return nil\n      end\n      acc = (acc << 6) | v\n      bits = bits + 6\n      if bits >= 8 then\n        bits = bits - 8\n        n = n + 1\n        out[n] = string.char((acc >> bits) & 0xff)\n      end\n    end\n  end\n  return table.concat(out)\nend\n\nlocal function xor_stream(key, nonce, data)\n  local out = {}\n  local i = 1\n  local total = #data\n  local counter = 0\n  while i <= total do\n    local ctr = string.char(\n      (counter >> 24) & 0xff,\n      (counter >> 16) & 0xff,\n      (counter >> 8) & 0xff,\n      counter & 0xff\n    )\n    local block = sha256(key .. nonce .. ctr)\n    for b = 1, 32 do\n      if i > total then\n        break\n      end\n      out[i] = string.char(data:byte(i) ~ block:byte(b))\n      i = i + 1\n    end\n    counter = counter + 1\n  end\n  return table.concat(out)\nend\n\nlocal function unseal(key, b64)\n  local raw = b64dec(b64)\n  if not raw or #raw < 17 then\n    error(\"رد ناقص\")\n  end\n  local plain = xor_stream(key, raw:sub(1, 16), raw:sub(17))\n  if #plain < 9 then\n    error(\"رد ناقص\")\n  end\n  local mac = plain:sub(1, 8)\n  local body = plain:sub(9)\n  if sha256(body):sub(1, 8) ~= mac then\n    error(\"الختم ما طابق\")\n  end\n  return body\nend\n";
function luaQuote(value) {
	return `"${value.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\r/g, "\\r").replace(/\n/g, "\\n")}"`;
}
var REASONS = `local REASON = {
  DENY = "المفتاح ما يشتغل.",
  REVOKED = "المفتاح مسحوب.",
  HWID = "هذا الجهاز مو مقفول له.",
}`;
function buildLuaLoader(base, token) {
	return `-- سِتر | لودر
-- ما فيه سورس. يجيب نسخة مختومة ويفكها وقت التشغيل بس.
local KEY = ${luaQuote(token)}
local BASE = ${luaQuote(base.replace(/\/$/, ""))}
${REASONS}
${runtime_default}
local function sitr_http(url)
  local g = rawget(_G, "game")
  if type(g) == "userdata" or type(g) == "table" then
    if g.HttpGet then
      return g:HttpGet(url, true)
    end
  end
  if type(request) == "function" then
    local res = request({ Url = url, Method = "GET" })
    return res.Body or res.body
  end
  if type(http_request) == "function" then
    local res = http_request({ Url = url, Method = "GET" })
    return res.Body or res.body
  end
  if type(syn) == "table" and type(syn.request) == "function" then
    local res = syn.request({ Url = url, Method = "GET" })
    return res.Body or res.body
  end
  error("ما لقيت طلب HTTP")
end
local function sitr_hwid()
  local id = "anon"
  pcall(function()
    if type(gethwid) == "function" then id = gethwid() end
  end)
  pcall(function()
    if id == "anon" then
      local g = rawget(_G, "game")
      if g and g.GetService then
        id = g:GetService("RbxAnalyticsService"):GetClientId()
      end
    end
  end)
  id = tostring(id or "anon"):gsub("[^%w%._:%-]", ""):sub(1, 64)
  if id == "" then id = "anon" end
  return id
end
local HWID = sitr_hwid()
_G.__SITR_PULL = function()
  return sitr_http(BASE .. "/api/gate/pulse?k=" .. KEY .. "&h=" .. HWID)
end
local ok, body = pcall(function()
  return sitr_http(BASE .. "/api/gate/boot?k=" .. KEY .. "&h=" .. HWID .. "&raw=1")
end)
if not ok or type(body) ~= "string" then
  warn("[سِتر] تعذر الوصول للخزنة")
  return
end
if body:sub(1, 6) ~= "SITR1." then
  local code = body:match("^SITR0%.(%u+)") or "DENY"
  warn("[سِتر] " .. (REASON[code] or REASON.DENY))
  return
end
local opened, src = pcall(unseal, KEY, body:sub(7))
if not opened then
  warn("[سِتر] " .. tostring(src))
  return
end
local loadfn = loadstring or load
local fn, err = loadfn(src)
if not fn then
  warn("[سِتر] " .. tostring(err))
  return
end
fn()
`;
}
function buildJsLoader(base, token) {
	const root = base.replace(/\/$/, "");
	return `// سِتر | لودر
// ما فيه سورس. يجيب نسخة مختومة ويفكها وقت التشغيل بس.
const KEY = ${JSON.stringify(token)};
const BASE = ${JSON.stringify(root)};
const REASON = { DENY: "المفتاح ما يشتغل.", REVOKED: "المفتاح مسحوب.", HWID: "هذا الجهاز مو مقفول له." };
const concat = (parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
};
const sha256 = async (data) => {
  const copy = new Uint8Array(data.byteLength);
  copy.set(data);
  return new Uint8Array(await crypto.subtle.digest("SHA-256", copy));
};
const b64ToBytes = (value) => {
  const bin = atob(String(value).replace(/\\s/g, ""));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
const keystream = async (key, nonce, length) => {
  const keyBytes = new TextEncoder().encode(key);
  const out = new Uint8Array(length);
  let offset = 0;
  let counter = 0;
  while (offset < length) {
    const ctr = new Uint8Array([(counter >>> 24) & 255, (counter >>> 16) & 255, (counter >>> 8) & 255, counter & 255]);
    const block = await sha256(concat([keyBytes, nonce, ctr]));
    const take = Math.min(32, length - offset);
    out.set(block.subarray(0, take), offset);
    offset += take;
    counter += 1;
  }
  return out;
};
const openSeal = async (payload, key) => {
  const raw = b64ToBytes(payload);
  if (raw.length < 17) throw new Error("رد ناقص");
  const nonce = raw.subarray(0, 16);
  const enc = raw.subarray(16);
  const stream = await keystream(key, nonce, enc.length);
  const plain = new Uint8Array(enc.length);
  for (let i = 0; i < enc.length; i++) plain[i] = enc[i] ^ stream[i];
  const mac = plain.subarray(0, 8);
  const body = plain.subarray(8);
  const expect = (await sha256(body)).subarray(0, 8);
  for (let i = 0; i < 8; i++) if (mac[i] !== expect[i]) throw new Error("الختم ما طابق");
  return new TextDecoder().decode(body);
};
const hwid = "web";
globalThis.__SITR_PULL = async () => {
  const res = await fetch(BASE + "/api/gate/pulse?k=" + encodeURIComponent(KEY) + "&h=" + hwid, {
    cache: "no-store",
    headers: { Accept: "text/plain" },
  });
  return res.text();
};
const boot = await fetch(BASE + "/api/gate/boot?k=" + encodeURIComponent(KEY) + "&h=" + hwid + "&raw=1", {
  cache: "no-store",
  headers: { Accept: "text/plain" },
});
const text = await boot.text();
if (!text.startsWith("SITR1.")) {
  const code = (text.match(/^SITR0\\.(\\w+)/) || [])[1] || "DENY";
  console.warn("[سِتر] " + (REASON[code] || REASON.DENY));
} else {
  const src = await openSeal(text.slice(6), KEY);
  const fn = new Function(src);
  fn();
}
`;
}
function buildLoader(lang, base, token) {
	return lang === "js" ? buildJsLoader(base, token) : buildLuaLoader(base, token);
}
/** Public origin the loader must call, including a path-based preview prefix. */
function publicBase() {
	if (typeof window === "undefined") return "";
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
	return `${window.location.origin}${prefix}`;
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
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
var listScripts = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("cb5865af2d9d8128733bd96fab4f0832aa6c0dbd45e9d52da688a467fb98ac2d"));
var idSchema = object({ id: string().min(8).max(80) });
var getScript = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(idSchema, input)).handler(createSsrRpc("b11b06d6f1e52f43a8301d0aaac9cfd3bee10b6e65d0d507c60e5df8c0606737"));
var createSchema = object({
	name: string().trim().min(1).max(80),
	lang: langSchema,
	body: string().min(1).max(2e5)
});
var createScript = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(createSchema, input)).handler(createSsrRpc("a7f83f6e2f617e8994e821fceb70be2184bba03b0f50822452ecc15f55b8b3dd"));
var updateSchema = object({
	id: string().min(8).max(80),
	name: string().trim().min(1).max(80),
	body: string().min(1).max(2e5)
});
var updateScript = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(updateSchema, input)).handler(createSsrRpc("7318cfcdd9e9c38f522b499cc200a1069d2f239c401083acc5c4182f13a6fda1"));
var statusInput = object({
	id: string().min(8).max(80),
	status: statusSchema
});
var setStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(statusInput, input)).handler(createSsrRpc("be2d33607e6054f7d935f3fcbfd09130f38db5b111428d1c784824cc79f7cfbd"));
var deleteScript = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(idSchema, input)).handler(createSsrRpc("68053edf63a9060fe308a15f5ab622d8400fcdf19e9d66276dae1e54d1f34b6c"));
var keyCreate = object({
	scriptId: string().min(8).max(80),
	label: string().trim().max(40).default("")
});
var createKey = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(keyCreate, input)).handler(createSsrRpc("afdaf441a39626a7aa6b8be139004d19554bd206e7d7196e82cb557f72c8580c"));
var revokeSchema = object({
	id: string().min(8).max(80),
	revoked: boolean()
});
var setKeyRevoked = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(revokeSchema, input)).handler(createSsrRpc("cf0b2820fb1a4cc9a2df8707c334f6155c0675ff0158ceaf5f08e679e1fc26ed"));
var hwidSchema = object({
	id: string().min(8).max(80),
	hwid: string().max(64)
});
var setKeyHwid = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(hwidSchema, input)).handler(createSsrRpc("f79ad30a926e8eb06ad89b861ef9882d3f46541701dd58e0a10e0e88887b888a"));
var messageSchema = object({
	scriptId: string().min(8).max(80),
	keyId: string().min(8).max(80).nullable(),
	body: string().max(500)
});
var sendMessage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parse(messageSchema, input)).handler(createSsrRpc("edc4d771e4f8a04d994e481a65389057fbbac5c72ae33bdb9c1ca961ab005200"));
var SAMPLE_LUA = `print("[سِتر] السكربت اشتغل")
pcall(function()
  game:GetService("StarterGui"):SetCore("SendNotification", {
    Title = "سِتر",
    Text = "اللودر اشتغل، والسّورس ما انعرض.",
    Duration = 6,
  })
end)
`;
var SAMPLE_JS = `console.info("[سِتر] السكربت اشتغل");
`;
var STATUS_LABEL = {
	live: "شغّال",
	paused: "واقف",
	killed: "موقوف"
};
function messageOf(error) {
	if (error instanceof Error && error.message) return error.message;
	return "صار خطأ. حاول مرة ثانية.";
}
async function copyText(value) {
	await navigator.clipboard.writeText(value);
	toast.success("اننسخ");
}
function maskToken(token) {
	if (token.length < 12) return "••••";
	return `${token.slice(0, 4)}····${token.slice(-4)}`;
}
function ago(iso) {
	const seconds = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1e3);
	if (seconds < 20) return "الآن";
	if (seconds < 60) return `قبل ${Math.floor(seconds)} ث`;
	if (seconds < 3600) return `قبل ${Math.floor(seconds / 60)} د`;
	if (seconds < 86400) return `قبل ${Math.floor(seconds / 3600)} س`;
	return `قبل ${Math.floor(seconds / 86400)} ي`;
}
function SitrApp() {
	const { user, isPending } = useCurrentUserState();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sitr-grid min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-9 text-brass" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-brass",
						children: "SITR"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-semibold leading-none",
						children: "سِتر"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ms-auto flex min-w-0 items-center",
					children: user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {}) : null
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "mx-auto w-full max-w-6xl px-4 pb-16",
			children: isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pending, {}) : user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vault, { userId: user.id }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pitch, {})
		})]
	});
}
function Pending() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		"aria-busy": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-48 rounded-lg bg-raised" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 rounded-2xl bg-surface" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 rounded-2xl bg-surface" })
		]
	});
}
function Pitch() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sitr-rise mx-auto max-w-xl pt-6 sm:pt-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold leading-tight sm:text-4xl",
				children: "خزّن السكربت. وزّع اللودر. السورس يبقى عندك."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-pretty text-base leading-relaxed text-muted",
				children: "تضيف السكربت من اللوحة، وسينسخ لك لودر جاهز. اللي يشغّله ما يشوف السورس في الصفحة ولا في الرابط — الرد يجي مختوم. وتقدر توقفه أو ترسل له رسالة بأي وقت."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-8 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-5" }),
						title: "السورس ما ينعرض",
						children: "الرابط العام يرجّع نص مشفّر. الصفحة ما فيها الكود."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "size-5" }),
						title: "تحكم كامل",
						children: "تشغيل، إيقاف مؤقت، إيقاف نهائي، وسحب المفتاح يقطع اللودر."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-5" }),
						title: "رسالة للمنفّذين",
						children: "توصل أول ما يشغّلون، وخلال التشغيل كل عشرين ثانية."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-col gap-2",
				children: GROK_PROVIDERS.map((provider, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => signIn(provider.providerId, { callbackURL: "/" }),
					className: index === 0 ? "min-h-11 rounded-xl bg-brass px-4 font-semibold text-brass-ink" : "min-h-11 rounded-xl border border-line bg-raised px-4 font-medium text-fg",
					children: ["الدخول عبر ", provider.label]
				}, provider.providerId))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "الدخول يربط الخزنة في حسابك، مو في أي زائر يفتح الصفحة."
			})
		]
	});
}
function Feature({ icon, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex gap-3 rounded-2xl border border-line bg-surface p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-0.5 text-brass",
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block font-medium",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm text-muted",
			children
		})] })]
	});
}
function Vault({ userId }) {
	const [scripts, setScripts] = (0, import_react.useState)(null);
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [detail, setDetail] = (0, import_react.useState)(null);
	const [loadingDetail, setLoadingDetail] = (0, import_react.useState)(false);
	const [composer, setComposer] = (0, import_react.useState)(false);
	const reloadList = (0, import_react.useCallback)(async () => {
		const rows = await listScripts();
		setScripts(rows);
		return rows;
	}, []);
	const openScript = (0, import_react.useCallback)(async (id) => {
		setSelected(id);
		setLoadingDetail(true);
		try {
			const next = await getScript({ data: { id } });
			setDetail(next);
		} catch (error) {
			toast.error(messageOf(error));
		} finally {
			setLoadingDetail(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		let gone = false;
		reloadList().then((rows) => {
			if (gone) return;
			if (rows[0]) openScript(rows[0].id);
		}).catch((error) => {
			if (!gone) {
				setScripts([]);
				toast.error(messageOf(error));
			}
		});
		return () => {
			gone = true;
		};
	}, [
		userId,
		reloadList,
		openScript
	]);
	(0, import_react.useEffect)(() => {
		if (!selected) return;
		const timer = window.setInterval(() => {
			if (document.visibilityState !== "visible") return;
			getScript({ data: { id: selected } }).then((next) => {
				setDetail((current) => current && current.id === next.id ? {
					...next,
					body: current.body
				} : next);
			}).catch(() => void 0);
		}, 15e3);
		return () => window.clearInterval(timer);
	}, [selected]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold",
					children: "لوحة التحكم"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "سكربتاتك، مفاتيحها، واللي شغّالهم الحين."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setComposer((open) => !open),
					className: "inline-flex min-h-11 items-center gap-2 rounded-xl bg-brass px-4 font-semibold text-brass-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "سكربت جديد"]
				})]
			}),
			composer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, {
				onClose: () => setComposer(false),
				onCreated: async (id) => {
					setComposer(false);
					await reloadList();
					await openScript(id);
					toast.success("اللودر جاهز — انسخه من تحت");
				}
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-4 lg:grid-cols-[18rem_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: scripts === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl bg-surface" }) : scripts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-2xl border border-line bg-surface p-4 text-sm text-muted",
						children: "ما عندك سكربتات بعد. أول ما تضيف واحد، يطلع اللودر جاهز."
					}) : scripts.map((script) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void openScript(script.id),
						className: `w-full rounded-2xl border border-line bg-surface p-3 text-start ${script.id === selected ? "is-current" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate font-medium",
								children: script.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-brass",
								children: STATUS_LABEL[script.status]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block text-xs tabular-nums text-muted",
							children: [
								"ن",
								script.version,
								" · ",
								script.activeKeys,
								" مفاتيح · ",
								script.liveRunners,
								" متصل"
							]
						})]
					}, script.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: loadingDetail && !detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 rounded-3xl bg-surface" }) : detail && detail.id === selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScriptPanel, {
					detail,
					onChanged: async () => {
						await reloadList();
						await openScript(detail.id);
					},
					onDeleted: async () => {
						setDetail(null);
						setSelected(null);
						const rows = await reloadList();
						if (rows[0]) await openScript(rows[0].id);
					}
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl border border-line bg-surface p-4 text-sm text-muted",
					children: "اختر سكربت من القائمة، أو أضف واحد جديد."
				}) })]
			})
		]
	});
}
function Composer({ onClose, onCreated }) {
	const [name, setName] = (0, import_react.useState)("سكربت جديد");
	const [lang, setLang] = (0, import_react.useState)("lua");
	const [body, setBody] = (0, import_react.useState)(SAMPLE_LUA);
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "sitr-rise rounded-3xl border border-line bg-surface p-4",
		onSubmit: (event) => {
			event.preventDefault();
			setBusy(true);
			createScript({ data: {
				name,
				lang,
				body
			} }).then((created) => onCreated(created.id)).catch((error) => toast.error(messageOf(error))).finally(() => setBusy(false));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1 block text-muted",
						children: "الاسم"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (event) => setName(event.target.value),
						maxLength: 80,
						required: true,
						className: "min-h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg outline-none focus-visible:outline-2 focus-visible:outline-brass"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1 block text-muted",
						children: "اللغة"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: lang,
						onChange: (event) => {
							const next = event.target.value === "js" ? "js" : "lua";
							setLang(next);
							setBody(next === "js" ? SAMPLE_JS : SAMPLE_LUA);
						},
						className: "min-h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg outline-none focus-visible:outline-2 focus-visible:outline-brass",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "lua",
							children: "Luau / روبلوكس"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "js",
							children: "JavaScript"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1 block text-muted",
					children: "السورس — يظهر لك أنت فقط"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: body,
					onChange: (event) => setBody(event.target.value),
					dir: "ltr",
					required: true,
					spellCheck: false,
					className: "min-h-48 w-full rounded-xl border border-line bg-bg p-3 font-mono text-sm text-fg outline-none focus-visible:outline-2 focus-visible:outline-brass"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: busy,
						className: "min-h-11 rounded-xl bg-brass px-4 font-semibold text-brass-ink disabled:opacity-60",
						children: busy ? "نحفظ..." : "احفظ واطلع اللودر"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setBody(lang === "js" ? SAMPLE_JS : SAMPLE_LUA),
						className: "min-h-11 rounded-xl border border-line px-4",
						children: "مثال جاهز"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-11 rounded-xl px-4 text-muted",
						children: "إلغاء"
					})
				]
			})
		]
	});
}
function ScriptPanel({ detail, onChanged, onDeleted }) {
	const [name, setName] = (0, import_react.useState)(detail.name);
	const [body, setBody] = (0, import_react.useState)(detail.body);
	const [showSource, setShowSource] = (0, import_react.useState)(false);
	const [keyId, setKeyId] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)("");
	const [target, setTarget] = (0, import_react.useState)("all");
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [seen, setSeen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setName(detail.name);
		setBody(detail.body);
		setShowSource(false);
		setConfirmDelete(false);
		setTarget("all");
		setNotice("");
		const first = detail.keys.find((key) => !key.revoked) ?? detail.keys[0];
		setKeyId(first?.id ?? null);
	}, [detail.id, detail.version]);
	(0, import_react.useEffect)(() => {
		setSeen(true);
	}, []);
	const activeKey = (0, import_react.useMemo)(() => {
		return detail.keys.find((key) => key.id === keyId) ?? detail.keys.find((key) => !key.revoked);
	}, [detail.keys, keyId]);
	const loader = activeKey ? buildLoader(detail.lang, publicBase(), activeKey.token) : "";
	async function act(work, ok) {
		setBusy(true);
		try {
			await work();
			toast.success(ok);
			await onChanged();
		} catch (error) {
			toast.error(messageOf(error));
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sitr-rise space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-3xl border border-line bg-surface p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-semibold",
						children: detail.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm tabular-nums text-muted",
						children: [
							"نسخة ",
							detail.version,
							" · ",
							STATUS_LABEL[detail.status],
							" · ",
							detail.liveRunners,
							" متصل"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusButton, {
								label: "تشغيل",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }),
								on: detail.status === "live",
								disabled: busy,
								onClick: () => void act(() => setStatus({ data: {
									id: detail.id,
									status: "live"
								} }), "شغّال")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusButton, {
								label: "إيقاف مؤقت",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }),
								on: detail.status === "paused",
								disabled: busy,
								onClick: () => void act(() => setStatus({ data: {
									id: detail.id,
									status: "paused"
								} }), "واقف. التشغيل الجاي يتوقف")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusButton, {
								label: "إيقاف نهائي",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" }),
								on: detail.status === "killed",
								disabled: busy,
								onClick: () => void act(() => setStatus({ data: {
									id: detail.id,
									status: "killed"
								} }), "موقوف. السورس ما يرجع")
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-surface p-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: "اللودر الجاهز"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !loader,
							onClick: () => void copyText(loader),
							className: "inline-flex min-h-11 items-center gap-2 rounded-xl bg-brass px-4 font-semibold text-brass-ink disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), "انسخ اللودر"]
						})]
					}),
					detail.keys.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block px-3 pb-2 text-sm text-muted",
						children: ["المفتاح داخل اللودر", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: activeKey?.id ?? "",
							onChange: (event) => setKeyId(event.target.value),
							className: "mt-1 min-h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg",
							children: detail.keys.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: key.id,
								children: [key.label || "بدون اسم", key.revoked ? " — مسحوب" : ""]
							}, key.id))
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						dir: "ltr",
						className: "max-h-72 overflow-auto rounded-2xl bg-bg p-4 font-mono text-xs leading-relaxed text-fg",
						children: loader || "أضف مفتاح عشان يطلع اللودر."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 px-3 py-3 text-sm text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4 text-brass" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-prose text-pretty",
							children: "الرابط ما يرجّع السورس، يرجّع ختم واللودر يفكّه وقت التشغيل. بعد النشر يشتغل عند اللي ترسله لهم. سحب المفتاح أو الإيقاف يقطع النسخة الجاية."
						})]
					}),
					activeKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 pb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-xl border border-line px-4 text-sm",
							onClick: () => {
								const hwid = activeKey.hwid || "panel";
								fetch(`${publicBase()}/api/gate/boot?k=${encodeURIComponent(activeKey.token)}&h=${encodeURIComponent(hwid)}&raw=1`, {
									headers: { Accept: "text/plain" },
									cache: "no-store"
								}).then(async (res) => {
									const raw = await res.text();
									if (!raw.startsWith("SITR1.")) {
										toast.error("الختم رفض الطلب");
										return;
									}
									const opened = await openSeal(raw.slice(6), activeKey.token);
									if (detail.body.length > 20 && raw.includes(detail.body.slice(0, 24))) toast.error("السورس ظاهر في الرد الخام");
									else toast.success(`الختم سليم. الرد مشفّر، وانفك بطول ${opened.length} بدون ما نعرضه.`);
								}).catch((error) => toast.error(messageOf(error)));
							},
							children: "افحص الختم"
						})
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "رسالة للمنفّذين"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: ["الرسالة العامة الحالية: ", detail.notice ? detail.notice : "ما فيه."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1 block text-muted",
							children: "توصل لمين"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: target,
							onChange: (event) => setTarget(event.target.value),
							className: "min-h-11 w-full rounded-xl border border-line bg-bg px-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "كل اللي يشغّلون هذا السكربت"
							}), detail.keys.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: key.id,
								children: ["مفتاح: ", key.label || maskToken(key.token)]
							}, key.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: notice,
						onChange: (event) => setNotice(event.target.value),
						maxLength: 500,
						placeholder: "مثال: في تحديث، أعد تشغيل اللودر.",
						className: "mt-3 min-h-24 w-full rounded-xl border border-line bg-bg p-3 text-fg outline-none focus-visible:outline-2 focus-visible:outline-brass"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busy,
							onClick: () => void act(() => sendMessage({ data: {
								scriptId: detail.id,
								keyId: target === "all" ? null : target,
								body: notice
							} }), notice.trim() ? "الرسالة انرسلت" : "الرسالة انمسحت"),
							className: "inline-flex min-h-11 items-center gap-2 rounded-xl bg-brass px-4 font-semibold text-brass-ink disabled:opacity-60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), "إرسال"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							onClick: () => void act(() => sendMessage({ data: {
								scriptId: detail.id,
								keyId: target === "all" ? null : target,
								body: ""
							} }), "انمسحت"),
							className: "min-h-11 rounded-xl border border-line px-4",
							children: "امسح الرسالة"
						})]
					}),
					detail.messages.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2 text-sm",
						children: detail.messages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-t border-line pt-2 text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: message.body
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ms-2 tabular-nums",
								children: seen ? ago(message.createdAt) : ""
							})]
						}, message.id))
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "inline-flex items-center gap-2 font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4 text-brass" }), "المفاتيح"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: () => void act(() => createKey({ data: {
							scriptId: detail.id,
							label: ""
						} }), "مفتاح جديد. انسخ لودره من فوق"),
						className: "min-h-11 rounded-xl border border-line px-4 text-sm",
						children: "مفتاح جديد"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-3",
					children: detail.keys.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl bg-bg p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: key.label || "بدون اسم"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: key.revoked ? "مسحوب" : "فعّال"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "ltr",
								className: "mt-1 font-mono text-xs text-muted",
								children: maskToken(key.token)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted",
								children: [key.hwid ? `مقفول على ${key.hwid}` : "يشتغل من أي جهاز", key.lastUsedAt && seen ? ` · آخر استخدام ${ago(key.lastUsedAt)}` : ""]
							}),
							key.notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm",
								children: ["رسالة خاصة: ", key.notice]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 rounded-xl border border-line px-3 text-sm",
									onClick: () => void act(() => setKeyRevoked({ data: {
										id: key.id,
										revoked: !key.revoked
									} }), key.revoked ? "رجع المفتاح" : "انسحب المفتاح"),
									children: key.revoked ? "تفعيل" : "سحب"
								}), key.hwid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 rounded-xl border border-line px-3 text-sm",
									onClick: () => void act(() => setKeyHwid({ data: {
										id: key.id,
										hwid: ""
									} }), "انفك القفل"),
									children: "فك القفل"
								}) : null]
							})
						]
					}, key.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-semibold",
					children: "المتصلون"
				}), detail.runners.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "ما حد شغّل اللودر بعد. أول تشغيل يبان هنا."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: detail.runners.map((runner) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-bg px-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium",
							children: [
								runner.live ? "متصل" : "آخر ظهور",
								" · ",
								runner.label || "مفتاح"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							dir: "ltr",
							className: "font-mono text-xs text-muted",
							children: [
								runner.hwid || "بدون معرّف",
								" · ",
								runner.hits,
								" تشغيل",
								seen ? ` · ${ago(runner.lastSeen)}` : ""
							]
						})] }), runner.hwid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-xl border border-line px-3 text-sm",
							onClick: () => void act(() => setKeyHwid({ data: {
								id: runner.keyId,
								hwid: runner.hwid
							} }), "المفتاح تقفل على هذا الجهاز"),
							children: "اقفل عليه"
						}) : null]
					}, runner.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "السورس"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowSource((open) => !open),
						className: "min-h-11 rounded-xl border border-line px-4 text-sm",
						children: showSource ? "إخفاء" : "عرض للتعديل"
					})]
				}), showSource ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (event) => setName(event.target.value),
							className: "min-h-11 w-full rounded-xl border border-line bg-bg px-3"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: body,
							onChange: (event) => setBody(event.target.value),
							dir: "ltr",
							spellCheck: false,
							className: "min-h-56 w-full rounded-xl border border-line bg-bg p-3 font-mono text-sm outline-none focus-visible:outline-2 focus-visible:outline-brass"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							onClick: () => void act(() => updateScript({ data: {
								id: detail.id,
								name,
								body
							} }), "انحفظ. اللودر الجاي ياخذ النسخة الجديدة"),
							className: "min-h-11 rounded-xl bg-brass px-4 font-semibold text-brass-ink disabled:opacity-60",
							children: "حفظ السورس"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "مخفي. حتى في لوحتك ما يفضل مفتوح إلا إذا تبي تعدّل."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end",
				children: confirmDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: busy,
					onClick: () => {
						setBusy(true);
						deleteScript({ data: { id: detail.id } }).then(async () => {
							toast.success("انحذف");
							await onDeleted();
						}).catch((error) => toast.error(messageOf(error))).finally(() => setBusy(false));
					},
					className: "inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "تأكيد الحذف"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setConfirmDelete(true),
					className: "min-h-11 rounded-xl px-4 text-sm text-muted",
					children: "احذف السكربت"
				})
			})
		]
	});
}
function StatusButton({ label, icon, on, disabled, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		disabled,
		onClick,
		className: `inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm ${on ? "bg-brass font-semibold text-brass-ink" : "border border-line text-fg"}`,
		children: [icon, label]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitrApp, {});
}
//#endregion
export { Home as component };
