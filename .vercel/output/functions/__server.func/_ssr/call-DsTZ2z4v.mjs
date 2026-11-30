import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as getCallSchedule, gn as submitCallSchedule, o as SiteHeader, r as Route$10 } from "./router-DCvlaZMU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/call-DsTZ2z4v.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var controlClass = "w-full rounded-md border border-border bg-surface px-3.5 py-3 text-base text-fg outline-none transition focus:border-primary";
function CallPage() {
	const { token } = Route$10.useSearch();
	const [ready, setReady] = (0, import_react.useState)(null);
	const [phone, setPhone] = (0, import_react.useState)("");
	const [callOn, setCallOn] = (0, import_react.useState)("");
	const [callTime, setCallTime] = (0, import_react.useState)("");
	const [timeZone, setTimeZone] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!token) {
			setError("This call link is not valid.");
			return;
		}
		getCallSchedule({ data: { token } }).then((result) => {
			setReady(result);
			setPhone(result.phone || "");
			setCallOn(result.callOn || "");
			setCallTime(result.callTime || "");
			const zones = result.zones || [];
			const browser = Intl.DateTimeFormat().resolvedOptions().timeZone;
			setTimeZone(result.timeZone || (zones.some((zone) => zone.id === browser) ? browser : zones[0]?.id || ""));
			setNote(result.note || "");
			if (result.callOn) setDone(true);
		}).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "This call link is not valid."));
	}, [token]);
	async function submit(event) {
		event.preventDefault();
		setError("");
		setPending(true);
		try {
			const result = await submitCallSchedule({ data: {
				token,
				phone,
				callOn,
				callTime,
				timeZone,
				note
			} });
			setDone(true);
			if (result.preview) setError("");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The request could not be saved.");
		} finally {
			setPending(false);
		}
	}
	const zoneLabel = (ready?.zones || []).find((zone) => zone.id === timeZone)?.label || "";
	const day = callOn ? (/* @__PURE__ */ new Date(`${callOn}T12:00:00`)).toLocaleDateString("en-US", {
		weekday: "long",
		month: "long",
		day: "numeric",
		year: "numeric"
	}) : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, { eyebrow: "Request a call" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-xl px-4 py-10",
			children: [
				!ready && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Loading the form…" }) : null,
				error && !ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-danger",
					children: error
				}) : null,
				ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "rounded-lg border border-border bg-surface p-5",
					onSubmit: (event) => void submit(event),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-semibold text-primary",
							children: "Request an advisor call"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-fg",
							children: ready.preview ? "This is a preview. A request from this page is not saved." : `Choose a day and time${ready.name ? ` for ${ready.name}` : ""}. An advisor will call the number you enter.`
						}),
						done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 rounded-md border border-border bg-bg px-3 py-3 text-sm text-fg",
							children: ready.preview ? "Preview only. Nothing was sent to the desk." : `We have this request: ${day} at ${callTime}${zoneLabel ? ` ${zoneLabel}` : ""}. You can change it and send it again.`
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mb-1.5 block font-medium",
										children: "Phone number"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: controlClass,
										value: phone,
										inputMode: "tel",
										autoComplete: "tel",
										onChange: (event) => setPhone(event.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mb-1.5 block font-medium",
										children: "Day"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										className: controlClass,
										value: callOn,
										onChange: (event) => setCallOn(event.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mb-1.5 block font-medium",
										children: "Time"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: controlClass,
										value: callTime,
										onChange: (event) => setCallTime(event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Choose a time"
										}), (ready.times || []).map((time) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: time,
											children: time
										}, time))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mb-1.5 block font-medium",
										children: "Time zone"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: controlClass,
										value: timeZone,
										onChange: (event) => setTimeZone(event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Choose a time zone"
										}), (ready.zones || []).map((zone) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: zone.id,
											children: zone.label
										}, zone.id))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mb-1.5 block font-medium",
										children: "Note, optional"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										className: `${controlClass} min-h-24`,
										value: note,
										onChange: (event) => setNote(event.target.value)
									})]
								})
							]
						}),
						error && ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-danger",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "mt-4 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
							disabled: pending,
							children: pending ? "Sending…" : done && !ready.preview ? "Update request" : "Request the call"
						})
					]
				}) : null
			]
		})]
	});
}
//#endregion
export { CallPage as component };
