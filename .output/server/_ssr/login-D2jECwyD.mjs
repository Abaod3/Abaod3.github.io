import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, b as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as signIn, t as authClient } from "./client-1vAx-gM_.mjs";
import { t as GROK_PROVIDERS } from "./server-CM-566t-.mjs";
import { r as useCurrentUserState, t as Mark } from "./mark-BSh-eytG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-D2jECwyD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const { user, isPending } = useCurrentUserState();
	const [mode, setMode] = (0, import_react.useState)("up");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
	async function onEmail(event) {
		event.preventDefault();
		setError("");
		setBusy(true);
		try {
			const result = mode === "up" ? await authClient.signUp.email({
				name: name.trim() || email.split("@")[0] || "owner",
				email: email.trim(),
				password,
				callbackURL: "/"
			}) : await authClient.signIn.email({
				email: email.trim(),
				password,
				callbackURL: "/"
			});
			if (result.error) {
				setError(result.error.message || "تعذر الدخول. تأكد من الإيميل والباسورد (٨ حروف على الأقل).");
				return;
			}
			window.location.assign("/");
		} catch {
			setError("تعذر الاتصال. جرّب مرة ثانية.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "sitr-grid grid min-h-screen place-items-center px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl border border-line bg-surface p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-10 text-brass" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 text-2xl font-semibold",
					children: "دخول الخزنة"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "سجّل بإيميل وباسورد. ما تحتاج اشتراك. حسابك يشوف سكربتاته بس."
				}),
				isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 h-40 rounded-xl bg-raised" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: onEmail,
					className: "mt-6 flex flex-col gap-2",
					children: [
						mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (event) => setName(event.target.value),
							placeholder: "الاسم",
							autoComplete: "name",
							className: "min-h-11 rounded-xl border border-line bg-raised px-3"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							type: "email",
							value: email,
							onChange: (event) => setEmail(event.target.value),
							placeholder: "الإيميل",
							autoComplete: "email",
							className: "min-h-11 rounded-xl border border-line bg-raised px-3"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							type: "password",
							minLength: 8,
							value: password,
							onChange: (event) => setPassword(event.target.value),
							placeholder: "الباسورد (٨ حروف)",
							autoComplete: mode === "up" ? "new-password" : "current-password",
							className: "min-h-11 rounded-xl border border-line bg-raised px-3"
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-brass",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: busy,
							className: "min-h-11 rounded-xl bg-brass px-4 font-semibold text-brass-ink disabled:opacity-60",
							children: busy ? "لحظة…" : mode === "up" ? "إنشاء الحساب" : "دخول"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setMode(mode === "up" ? "in" : "up");
								setError("");
							},
							className: "min-h-11 rounded-xl border border-line bg-raised px-4 text-sm",
							children: mode === "up" ? "عندي حساب" : "حساب جديد"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-col gap-2",
					children: GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => signIn(provider.providerId, { callbackURL: "/" }),
						className: "min-h-11 rounded-xl border border-line px-4 text-sm",
						children: ["أو الدخول عبر ", provider.label]
					}, provider.providerId))
				})] })
			]
		})
	});
}
//#endregion
export { Login as component };
