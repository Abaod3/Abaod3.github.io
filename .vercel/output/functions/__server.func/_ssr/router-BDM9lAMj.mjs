import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, _ as lazyRouteComponent, f as Scripts, g as Outlet, h as createRouter, p as HeadContent, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as __exportAll } from "./ssr.mjs";
import { F as object, M as literal, P as number, R as string, z as union } from "../_libs/@better-auth/core+[...].mjs";
import { r as getSql, s as seal } from "./seal-BCCNpuXM.mjs";
import { n as auth } from "./server-BjAkeVfa.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BDM9lAMj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK_MESSAGE = "صار خطأ غير متوقع. حدّث الصفحة.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-bg px-6 text-center text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-brass",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "تعذر إكمال العملية"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-muted",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-B3E__Jp7.css";
var APP_NAME = "سِتر";
var Route$5 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "خزنة سكربتات. لودر جاهز، وتحكم باللي يشغّله، بدون عرض السورس."
			},
			{
				name: "theme-color",
				content: "#10140f"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "ar",
		dir: "rtl",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
				theme: "dark",
				position: "top-center"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$1 = () => import("./routes-DbUnuv5B.mjs");
var Route$4 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./login-D6evJntv.mjs");
var Route$3 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route$2 = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
function luaQuote(value) {
	let out = "\"";
	for (const ch of value) {
		const code = ch.codePointAt(0) ?? 0;
		if (ch === "\\") out += "\\\\";
		else if (ch === "\"") out += "\\\"";
		else if (ch === "\n") out += "\\n";
		else if (ch === "\r") out += "\\r";
		else if (code < 32 || code === 127) out += `\\x${code.toString(16).padStart(2, "0")}`;
		else out += ch;
	}
	return `${out}"`;
}
function stoppedLine(status, message) {
	if (message.trim()) return message.trim();
	if (status === "paused") return "السكربت واقف مؤقتاً من المالك.";
	return "المالك أوقف هذا اللودر.";
}
/** Wrapper first, owner source only when live — and only as a quoted string so a syntax error still shows the notice. */
function buildPayload(input) {
	const message = input.status === "live" ? input.message.trim() : stoppedLine(input.status, input.message);
	if (input.lang === "js") return buildJs(input.status, message, input.title, input.body);
	return buildLua(input.status, message, input.title, input.body);
}
function buildLua(status, message, title, body) {
	const user = status === "live" ? `
local __src = ${luaQuote(body)}
local __load = loadstring or load
local __fn, __err = __load(__src)
if not __fn then
  warn("[سِتر] " .. tostring(__err))
  return
end
__fn()
` : "\nreturn\n";
	return `local __sitr_status = ${luaQuote(status)}
local __sitr_message = ${luaQuote(message)}
local __sitr_title = ${luaQuote(title)}
local function __sitr_note(text)
  if text == nil or text == "" then return end
  print("[سِتر] " .. tostring(text))
  pcall(function()
    local g = rawget(_G, "game")
    if type(g) == "userdata" or type(g) == "table" then
      local starter = g:GetService("StarterGui")
      starter:SetCore("SendNotification", {
        Title = __sitr_title,
        Text = tostring(text),
        Duration = 8,
      })
    end
  end)
end
if __sitr_status ~= "live" then
  __sitr_note(__sitr_message)
  return
end
if __sitr_message ~= "" then __sitr_note(__sitr_message) end
local __spawn = (task and task.spawn) or rawget(_G, "spawn")
if __spawn then
  __spawn(function()
    while not rawget(_G, "__SITR_STOP") do
      if task and task.wait then task.wait(20) else break end
      local ok, res = pcall(function()
        local pull = rawget(_G, "__SITR_PULL")
        if type(pull) == "function" then return pull() end
      end)
      if ok and type(res) == "string" then
        local nl = string.find(res, "\\n", 1, true)
        local kind = nl and res:sub(1, nl - 1) or res
        local note = nl and res:sub(nl + 1) or ""
        if kind == "KILL" or kind == "PAUSE" then
          __sitr_note(note ~= "" and note or "المالك أوقف التشغيل.")
          _G.__SITR_STOP = true
          break
        elseif kind == "LIVE" and note ~= "" then
          __sitr_note(note)
        end
      end
    end
  end)
end
${user}`;
}
function buildJs(status, message, title, body) {
	const user = status === "live" ? `
try {
  const __fn = new Function(${JSON.stringify(body)});
  __fn();
} catch (__err) {
  console.warn("[سِتر] " + __err);
}
` : "";
	return `const __sitr = ${JSON.stringify({
		status,
		message,
		title
	})};
const __sitrNote = (text) => { if (text) console.info("[سِتر] " + text); };
if (__sitr.status !== "live") {
  __sitrNote(__sitr.message);
  throw new Error("SITR_STOPPED");
}
if (__sitr.message) __sitrNote(__sitr.message);
if (typeof globalThis.__SITR_PULL === "function") {
  const __timer = setInterval(async () => {
    try {
      const res = await globalThis.__SITR_PULL();
      if (typeof res !== "string") return;
      const nl = res.indexOf("\\n");
      const kind = nl === -1 ? res : res.slice(0, nl);
      const note = nl === -1 ? "" : res.slice(nl + 1);
      if (kind === "KILL" || kind === "PAUSE") {
        __sitrNote(note || "المالك أوقف التشغيل.");
        clearInterval(__timer);
      } else if (kind === "LIVE" && note) __sitrNote(note);
    } catch (__e) {}
  }, 20000);
}
${user}`;
}
var TOKEN = /^[A-Za-z0-9_-]{20,80}$/;
var hits = /* @__PURE__ */ new Map();
function limited(token) {
	const now = Date.now();
	const row = hits.get(token);
	if (!row || now > row.reset) {
		hits.set(token, {
			n: 1,
			reset: now + 6e4
		});
		return false;
	}
	row.n += 1;
	return row.n > 60;
}
function cleanHwid(value) {
	return (value ?? "").replace(/[^A-Za-z0-9_.:-]/g, "").slice(0, 64);
}
function text(body, status = 200, type = "text/plain; charset=utf-8") {
	return new Response(body, {
		status,
		headers: {
			"content-type": type,
			"cache-control": "no-store"
		}
	});
}
function sealedPage() {
	return text(`<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>سِتر — الرابط مختوم</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #10140f; color: #ece6d6; font-family: "IBM Plex Sans Arabic", Tahoma, sans-serif; }
  main { max-width: 28rem; padding: 2rem 1.25rem; text-align: center; }
  .seal { width: 3.5rem; height: 3.5rem; margin: 0 auto 1rem; border: 1.5px solid #e0a24a; border-radius: 1rem; display: grid; place-items: center; }
  .seal span { width: 0.45rem; height: 1.6rem; background: #e0a24a; border-radius: 999px; }
  h1 { font-size: 1.6rem; margin: 0 0 0.5rem; font-weight: 600; }
  p { margin: 0; color: #8f8a7c; line-height: 1.6; }
</style>
</head>
<body>
<main>
  <div class="seal" aria-hidden="true"><span></span></div>
  <h1>الرابط مختوم</h1>
  <p>سورس السكربت ما ينعرض هنا. التشغيل يصير من اللودر فقط، والنص اللي يرجعه الخادم مشفّر.</p>
</main>
</body>
</html>`, 200, "text/html; charset=utf-8");
}
function browserDocument(request, url) {
	if (url.searchParams.get("raw") === "1") return false;
	if (request.headers.get("sec-fetch-dest") === "document") return true;
	return (request.headers.get("accept") ?? "").includes("text/html");
}
async function lookup(token) {
	return (await (await getSql())`
    select k.id as key_id, k.user_id, k.script_id, k.revoked,
           k.hwid as hwid_lock, k.notice as key_notice,
           s.name, s.lang, s.body, s.status, s.notice
    from script_keys k
    join scripts s on s.id = k.script_id and s.user_id = k.user_id
    where k.token = ${token}
    limit 1
  `)[0] ?? null;
}
async function touch(row, hwid) {
	const sql = await getSql();
	const runnerId = crypto.randomUUID();
	await sql`
    update script_keys set last_used_at = now()
    where id = ${row.key_id} and user_id = ${row.user_id}
  `;
	await sql`
    insert into runners (id, user_id, script_id, key_id, hwid, hits, last_seen)
    values (${runnerId}, ${row.user_id}, ${row.script_id}, ${row.key_id}, ${hwid}, 1, now())
    on conflict (key_id, hwid) do update
      set hits = runners.hits + 1, last_seen = now()
  `;
}
function noticeFor(row) {
	const own = row.key_notice.trim();
	if (own) return own;
	return row.notice.trim();
}
async function handleBoot(request) {
	const url = new URL(request.url);
	if (browserDocument(request, url)) return sealedPage();
	const token = url.searchParams.get("k") ?? "";
	if (!TOKEN.test(token)) return text("SITR0.DENY");
	if (limited(token)) return text("SITR0.DENY");
	try {
		const row = await lookup(token);
		if (!row || row.revoked) return text(row?.revoked ? "SITR0.REVOKED" : "SITR0.DENY");
		const hwid = cleanHwid(url.searchParams.get("h"));
		if (row.hwid_lock && row.hwid_lock !== hwid) return text("SITR0.HWID");
		await touch(row, hwid);
		const payload = buildPayload({
			lang: row.lang,
			status: row.status,
			message: noticeFor(row),
			title: row.name,
			body: row.status === "live" ? row.body : ""
		});
		return text(`SITR1.${await seal(payload, token)}`);
	} catch {
		console.error("[sitr] boot failed");
		return text("SITR0.DENY");
	}
}
async function handlePulse(request) {
	const url = new URL(request.url);
	const token = url.searchParams.get("k") ?? "";
	if (!TOKEN.test(token) || limited(token)) return text("DENY");
	try {
		const row = await lookup(token);
		if (!row || row.revoked) return text("DENY");
		const hwid = cleanHwid(url.searchParams.get("h"));
		if (row.hwid_lock && row.hwid_lock !== hwid) return text("HWID");
		await touch(row, hwid);
		const message = noticeFor(row);
		if (row.status === "killed") return text(`KILL\n${message || "المالك أوقف هذا اللودر."}`);
		if (row.status === "paused") return text(`PAUSE\n${message || "السكربت واقف مؤقتاً."}`);
		return text(message ? `LIVE\n${message}` : "LIVE");
	} catch {
		return text("DENY");
	}
}
var Route$1 = createFileRoute("/api/gate/boot")({ server: { handlers: { GET: ({ request }) => handleBoot(request) } } });
var Route = createFileRoute("/api/gate/pulse")({ server: { handlers: { GET: ({ request }) => handlePulse(request) } } });
var rootRouteChildren = {
	IndexRoute: Route$4.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$5
	}),
	LoginRoute: Route$3.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$5
	}),
	ApiAuthSplatRoute: Route$2.update({
		id: "/api/auth/$",
		path: "/api/auth/$",
		getParentRoute: () => Route$5
	}),
	ApiGateBootRoute: Route$1.update({
		id: "/api/gate/boot",
		path: "/api/gate/boot",
		getParentRoute: () => Route$5
	}),
	ApiGatePulseRoute: Route.update({
		id: "/api/gate/pulse",
		path: "/api/gate/pulse",
		getParentRoute: () => Route$5
	})
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { previewPathPrefix as n, router_exports as t };
