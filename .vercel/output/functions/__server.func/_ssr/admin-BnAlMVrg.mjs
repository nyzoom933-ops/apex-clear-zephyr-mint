import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as defaultExclusiveCopy, B as exclusiveLetter, F as defaultLeadCopy, G as htrLetter, H as followupLetter, I as defaultPromoReminderCopy, J as mailStepLabel, L as dollarInputError, M as defaultFollowupCopy, N as defaultHtrCopy, S as cdarsLetter, U as formatBonus, V as extensionLetter, X as matchTier, Y as makePromoCode, _ as applyInvoicePreset, a as DEFAULT_TRUST_BLOCKS, at as promoMonths, c as EMAIL_STYLES, d as accountReadyLetter, f as advisorNoteLetter, g as applyEmailStyle, h as applicationLetter, i as DEFAULT_EMAIL_COLORS, j as defaultExtensionCopy, k as defaultApplicationCopy, lt as templateCatalog, m as applicationApprovedDefaults, o as EMAIL_COLOR_FIELDS, ot as promoReminderLetter, q as leadLetter, rt as parseApy, s as EMAIL_FONTS, st as renderStep, t as ADVISOR_MAIL_STEPS, ut as wealthIntroLetter, x as cdarsIntroLetter, y as cdUpdateLetter } from "./env.server-Cqv1NZRb.mjs";
import { S as Check, f as Menu, t as X, x as ChevronDown } from "../_libs/lucide-react.mjs";
import { $ as getPerfexSetup, $t as saveEmailStyles, A as deleteFunding, An as sendPortalAccess, At as previewCrmLeadImport, C as correctApplicationName, Cn as sendLeadFollowup, Ct as listTrashOpens, D as deleteAdvisor, Dn as sendLeadWealth, E as createManualPortalLogin, En as sendLeadPromoReminder, Et as markInboxMessageRead, F as downloadOpensReport, Fn as setDeskSwitch, Ft as previewTransferReceived, G as getInboxFiles, Gn as testCloudSetup, Gt as runDatabaseBackup, H as getCdarsRates, Ht as resendOpenApplication, I as downloadPaymentReceipt, In as setSiteBrand, It as pulseDeskSync, Jn as updateFunding, Jt as saveCarrierTrunk, K as getInvestmentTypes, Kn as trashIntroOpen, Kt as saveAdvisor, L as exportCrmLeads, Lt as rejectPayment, M as deleteSipTrunk, Mn as sendTelegramTest, Mt as previewPaymentReceipt, Nn as sendTransferReceived, Nt as previewPortalLetter, O as deleteApplication, On as sendManualPortalLogin, Ot as previewAdvisorInboxMail, P as downloadInvoicePdf, Pn as setApplicationStatus, Pt as previewReceiptFile, Q as getPaymentFile, Qt as saveDeskLogin, R as getAdminSession, Rn as signInAsClient, Rt as removeIntroOpen, S as correctApplicationAddress, Sn as sendLeadExtension, St as listTransactions, T as createDeskLogin, Tn as sendLeadIntro, Tt as lookupTelegramChats, U as getCloudSetup, Un as syncInboxNow, Ut as restoreDatabaseBackup, V as getCdTerms, W as getEmailStyles, Wn as syncMailStatuses, Wt as restoreIntroOpen, X as getMailSetup, Xt as saveCloudSetup, Yt as saveCdTerms, Zt as saveCrmLead, _ as approvePayment, _n as sendLeadApplication, _t as listInvoicePresets, an as saveMailSetup, at as importCrmLeads, b as clearDatabase, bn as sendLeadExclusive, bt as listNotifications, c as useBrand, cn as saveSipTrunk, d as adminLogout, dn as sendActiveCdUpdate, dt as listCallRequests, en as saveExistingActiveCd, et as getPhoneSwitch, fn as sendAdvisorInboxMail, ft as listCrmLeads, g as approveInvoice, gn as sendLeadAccountReady, gt as listInvoiceMail, h as applicationLeadContact, hn as sendEmailedReceipt, ht as listIntroOpens, i as Route$13, in as saveInvoicePreset, j as deleteInvoicePreset, jn as sendPortalLetter, jt as previewEmailedReceipt, k as deleteCrmLead, kn as sendPaymentReceipt, kt as previewAdvisorInvoice, l as DEFAULT_THEME, ln as saveSmtpSetup, lt as listAdvisors, m as applicationAccountTerms, mn as sendApplicationApproved, mt as listInboxMessages, nn as saveInvestmentType, nt as getSipTrunk, o as SiteHeader, on as savePerfexSetup, ot as importPerfexLeads, p as adoptDeskLine, pn as sendAdvisorInvoice, pt as listFundings, qn as updateActiveCdReferences, qt as saveBrokeredOffers, rn as saveInvoiceBilling, s as headerActionClass, sn as savePromo, tn as saveExistingClientCds, tt as getPromo, u as adminLogin, un as saveTelegramSetup, ut as listApplications, vn as sendLeadCdars, vt as listManualCdClients, w as createClientFunding, wn as sendLeadHtr, wt as lookupInboundLead, x as confirmApplicationDocuments, xn as sendLeadExclusiveApplication, xt as listSipTrunks, yn as sendLeadCdarsIntro, z as getBrokeredOffers, zt as requestApplicationDocuments } from "./router-CP0lhfYJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-BnAlMVrg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyCall = {
	direction: "out",
	peer: "",
	lead: "",
	line: "",
	status: "",
	active: false
};
var answerOptions = {
	mediaConstraints: {
		audio: true,
		video: false
	},
	pcConfig: { iceServers: [{ urls: ["stun:stun.l.google.com:19302"] }] }
};
var keys = [
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9",
	"*",
	"0",
	"#"
];
var PhoneContext = (0, import_react.createContext)(null);
function usePhone() {
	return (0, import_react.useContext)(PhoneContext);
}
function dialable(raw) {
	const trimmed = (raw || "").trim();
	const plus = trimmed.startsWith("+");
	const digits = trimmed.replace(/\D/g, "").slice(0, 15);
	if (digits.length < 3) return "";
	return (plus ? `+${digits}` : digits).slice(0, 16);
}
function peerLabel(session) {
	const identity = session.remote_identity;
	return identity?.display_name || identity?.uri?.user || (session.direction === "incoming" ? "Incoming call" : "Outgoing call");
}
function attachAudio(session, audio) {
	const useConnection = (connection) => {
		if (!connection || !audio) return;
		const stream = new MediaStream();
		connection.getReceivers().forEach((receiver) => {
			if (receiver.track) stream.addTrack(receiver.track);
		});
		connection.addEventListener("track", (event) => {
			audio.srcObject = event.streams[0] || new MediaStream([event.track]);
			audio.play().catch(() => void 0);
		});
		if (stream.getTracks().length) {
			audio.srcObject = stream;
			audio.play().catch(() => void 0);
		}
	};
	useConnection(session.connection);
	session.on("peerconnection", (data) => useConnection(data?.peerconnection));
}
function PhoneProvider({ canManage, children }) {
	const audioRef = (0, import_react.useRef)(null);
	const slots = (0, import_react.useRef)({});
	const trunksRef = (0, import_react.useRef)([]);
	const lineRef = (0, import_react.useRef)("");
	const sessionLine = (0, import_react.useRef)("");
	const pendingDial = (0, import_react.useRef)("");
	const pendingLine = (0, import_react.useRef)("");
	const trunksLoaded = (0, import_react.useRef)(false);
	const labelRef = (0, import_react.useRef)("");
	const sessionRef = (0, import_react.useRef)(null);
	const ringRef = (0, import_react.useRef)(null);
	const audioCtx = (0, import_react.useRef)(null);
	const [trunks, setTrunks] = (0, import_react.useState)([]);
	const [lines, setLines] = (0, import_react.useState)({});
	const [lineId, setLineId] = (0, import_react.useState)("");
	const [number, setNumber] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("The phone is not connected.");
	const [error, setError] = (0, import_react.useState)("");
	const [call, setCall] = (0, import_react.useState)(emptyCall);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [tones, setTones] = (0, import_react.useState)("");
	const [pageOpen, setPageOpen] = (0, import_react.useState)(false);
	const [dockOpen, setDockOpen] = (0, import_react.useState)(false);
	function stopRing() {
		if (ringRef.current == null) return;
		window.clearInterval(ringRef.current);
		ringRef.current = null;
	}
	function startRing() {
		stopRing();
		if (!audioCtx.current) audioCtx.current = new AudioContext();
		const ctx = audioCtx.current;
		ctx.resume().catch(() => void 0);
		const burst = () => {
			if (ctx.state !== "running") return;
			const now = ctx.currentTime;
			[440, 480].forEach((freq) => {
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				osc.frequency.value = freq;
				gain.gain.setValueAtTime(1e-4, now);
				gain.gain.exponentialRampToValueAtTime(.04, now + .02);
				gain.gain.setValueAtTime(.04, now + .9);
				gain.gain.exponentialRampToValueAtTime(1e-4, now + 1);
				osc.connect(gain);
				gain.connect(ctx.destination);
				osc.start(now);
				osc.stop(now + 1.05);
			});
		};
		burst();
		ringRef.current = window.setInterval(burst, 3e3);
	}
	function clearCall() {
		stopRing();
		sessionRef.current = null;
		sessionLine.current = "";
		setMuted(false);
		setTones("");
		setCall(emptyCall);
	}
	function watchSession(session, incoming, remote, trunkId, lineName) {
		if (sessionRef.current) {
			session.terminate({
				status_code: 486,
				reason_phrase: "Busy Here"
			});
			return;
		}
		sessionRef.current = session;
		sessionLine.current = trunkId;
		setMuted(false);
		setTones("");
		setDockOpen(true);
		setCall({
			direction: incoming ? "in" : "out",
			peer: incoming ? remote : labelRef.current || remote,
			lead: "",
			line: lineName,
			status: incoming ? "Ringing" : "Calling",
			active: true
		});
		attachAudio(session, audioRef.current);
		if (incoming) startRing();
		session.on("accepted", () => {
			stopRing();
			setCall((current) => ({
				...current,
				status: "On call"
			}));
		});
		session.on("confirmed", () => {
			stopRing();
			setCall((current) => ({
				...current,
				status: "On call"
			}));
		});
		session.on("ended", clearCall);
		session.on("failed", clearCall);
		session.on("getusermediafailed", () => setError("Allow the microphone to use the phone."));
		if (!incoming) return;
		const caller = remote.replace(/\D/g, "");
		lookupInboundLead({ data: { number: caller } }).then((result) => {
			const match = result.match;
			if (!match || sessionRef.current !== session) return;
			setCall((current) => ({
				...current,
				lead: match.name || "",
				peer: match.phone || current.peer
			}));
		}).catch(() => void 0);
	}
	function patchLine(id, patch) {
		setLines((current) => ({
			...current,
			[id]: {
				registered: false,
				pending: false,
				status: "Not connected.",
				error: "",
				...current[id],
				...patch
			}
		}));
	}
	async function connect(id) {
		const trunkId = id || lineRef.current || lineId;
		if (!trunkId) {
			setDockOpen(true);
			if (!trunksLoaded.current) {
				setStatus("Waiting for the phone lines…");
				return;
			}
			pendingDial.current = "";
			pendingLine.current = "";
			setError(canManage ? "Add a phone line before calling." : "No phone line is set up yet.");
			return;
		}
		const slot = slots.current[trunkId] || {
			gen: 0,
			phone: null,
			domain: "",
			callerId: "",
			registered: false
		};
		const token = ++slot.gen;
		slot.phone?.stop();
		slot.phone = null;
		slot.registered = false;
		slots.current[trunkId] = slot;
		if (sessionLine.current === trunkId) clearCall();
		patchLine(trunkId, {
			registered: false,
			pending: true,
			status: "Connecting to the phone server…",
			error: ""
		});
		if (lineRef.current === trunkId) setError("");
		try {
			const account = await getSipTrunk({ data: { id: trunkId } });
			if (slot.gen !== token) return;
			slot.domain = account.domain;
			slot.callerId = (account.callerId || "").replace(/[^\d+]/g, "");
			const { UA, WebSocketInterface } = await import("../_libs/jssip+sdp-transform.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
			if (slot.gen !== token) return;
			const phone = new UA({
				sockets: [new WebSocketInterface(account.wss)],
				uri: `sip:${account.user}@${account.domain}`,
				authorization_user: account.authUser || account.user,
				password: account.password,
				display_name: account.callerId || account.name,
				register: true,
				session_timers: false
			});
			phone.on("registered", () => {
				if (slot.gen !== token) return;
				slot.registered = true;
				patchLine(trunkId, {
					registered: true,
					pending: false,
					status: `Ready${account.callerId ? ` · ${account.callerId}` : ""}.`,
					error: ""
				});
				if (pendingLine.current !== trunkId || !pendingDial.current) return;
				const next = pendingDial.current;
				pendingDial.current = "";
				pendingLine.current = "";
				phone.call(`sip:${next}@${account.domain}`, callOptions(slot.callerId));
			});
			phone.on("unregistered", () => {
				if (slot.gen !== token) return;
				slot.registered = false;
				patchLine(trunkId, {
					registered: false,
					pending: false,
					status: "Signed out of this line.",
					error: ""
				});
			});
			phone.on("registrationFailed", (event) => {
				if (slot.gen !== token) return;
				slot.registered = false;
				if (pendingLine.current === trunkId) {
					pendingDial.current = "";
					pendingLine.current = "";
				}
				const message = event?.cause || "Registration failed. Check the WebSocket address, domain, username, and password.";
				patchLine(trunkId, {
					registered: false,
					pending: false,
					status: "The phone server refused this line.",
					error: message
				});
				if (lineRef.current === trunkId) setDockOpen(true);
			});
			phone.on("disconnected", () => {
				if (slot.gen !== token) return;
				slot.registered = false;
				patchLine(trunkId, {
					registered: false,
					pending: false,
					status: "The phone server disconnected.",
					error: ""
				});
			});
			phone.on("newRTCSession", (data) => {
				if (slot.gen !== token || !data?.session) return;
				const session = data.session;
				watchSession(session, session.direction === "incoming", peerLabel(session), trunkId, account.name);
			});
			phone.start();
			if (slot.gen !== token) {
				phone.stop();
				return;
			}
			slot.phone = phone;
		} catch (caught) {
			if (slot.gen !== token) return;
			if (pendingLine.current === trunkId) {
				pendingDial.current = "";
				pendingLine.current = "";
			}
			const message = caught instanceof Error && caught.message ? caught.message : "The phone could not connect.";
			patchLine(trunkId, {
				registered: false,
				pending: false,
				status: "Not connected.",
				error: message
			});
			if (lineRef.current === trunkId) {
				setError(message);
				setDockOpen(true);
			}
		}
	}
	async function connectAll() {
		const ids = trunksRef.current.map((trunk) => trunk.id);
		await Promise.all(ids.map((trunkId) => connect(trunkId)));
	}
	function disconnect(id) {
		const trunkId = id || lineRef.current;
		if (!trunkId) return;
		const slot = slots.current[trunkId];
		if (slot) {
			slot.gen += 1;
			slot.registered = false;
			slot.phone?.stop();
			slot.phone = null;
		}
		if (pendingLine.current === trunkId) {
			pendingDial.current = "";
			pendingLine.current = "";
		}
		if (sessionLine.current === trunkId) clearCall();
		patchLine(trunkId, {
			registered: false,
			pending: false,
			status: "Signed out of this line.",
			error: ""
		});
	}
	function place(target, label = "") {
		if (!/^[+\d*#]{3,16}$/.test(target)) {
			setError("That number cannot be called.");
			setDockOpen(true);
			return;
		}
		if (sessionRef.current) {
			setError("Finish the current call first.");
			setDockOpen(true);
			return;
		}
		const trunkId = lineRef.current;
		const slot = trunkId ? slots.current[trunkId] : void 0;
		setError("");
		setNumber(target);
		labelRef.current = label;
		setDockOpen(true);
		if (!slot?.phone || !slot.registered) {
			pendingDial.current = target;
			pendingLine.current = trunkId;
			connect(trunkId);
			return;
		}
		slot.phone.call(`sip:${target}@${slot.domain}`, callOptions(slot.callerId));
	}
	function dial() {
		place(dialable(number) || number.trim());
	}
	function callNumber(raw, label = "") {
		const target = dialable(raw);
		if (!target) {
			setError("That lead has no phone number to call.");
			setDockOpen(true);
			return;
		}
		place(target, label);
	}
	function press(digit) {
		if (sessionRef.current && call.status === "On call") {
			try {
				sessionRef.current.sendDTMF?.(digit, {
					duration: 160,
					interToneGap: 70
				});
			} catch {
				setError("That tone could not be sent.");
			}
			setTones((current) => `${current}${digit}`.slice(-16));
			return;
		}
		if (sessionRef.current) return;
		setNumber((current) => `${current}${digit}`.replace(/[^\d+*#]/g, "").slice(0, 16));
	}
	function backspace() {
		if (sessionRef.current) return;
		setNumber((current) => current.slice(0, -1));
	}
	function answer() {
		const session = sessionRef.current;
		if (!session) return;
		setError("");
		stopRing();
		session.answer(answerOptions);
		audioRef.current?.play().catch(() => void 0);
	}
	function hangUp() {
		sessionRef.current?.terminate();
		clearCall();
	}
	function toggleMute() {
		const session = sessionRef.current;
		if (!session) return;
		if (muted) session.unmute({ audio: true });
		else session.mute({ audio: true });
		setMuted((current) => !current);
	}
	async function reloadTrunks() {
		const rows = await listSipTrunks();
		trunksRef.current = rows;
		setTrunks(rows);
		const ids = new Set(rows.map((row) => row.id));
		for (const [id, slot] of Object.entries(slots.current)) {
			if (ids.has(id)) continue;
			slot.gen += 1;
			slot.registered = false;
			slot.phone?.stop();
			slot.phone = null;
			delete slots.current[id];
			if (sessionLine.current === id) clearCall();
		}
		setLines((current) => {
			const next = {};
			for (const [id, live] of Object.entries(current)) if (ids.has(id)) next[id] = live;
			return next;
		});
		setLineId((current) => {
			const next = rows.some((row) => row.id === current) ? current : rows[0]?.id || "";
			lineRef.current = next;
			return next;
		});
	}
	(0, import_react.useEffect)(() => {
		const unlock = () => {
			if (!audioCtx.current) audioCtx.current = new AudioContext();
			audioCtx.current.resume().catch(() => void 0);
		};
		window.addEventListener("pointerdown", unlock);
		return () => window.removeEventListener("pointerdown", unlock);
	}, []);
	(0, import_react.useEffect)(() => {
		let dead = false;
		listSipTrunks().then((rows) => {
			if (dead) return;
			trunksLoaded.current = true;
			const list = rows;
			trunksRef.current = list;
			setTrunks(list);
			const first = list[0]?.id || "";
			setLineId(first);
			lineRef.current = first;
			if (!list.length) {
				const waiting = pendingDial.current;
				pendingDial.current = "";
				pendingLine.current = "";
				setStatus(canManage ? "Add a phone line below, then connect." : "No phone line is set up yet.");
				if (waiting) setError(canManage ? "Add a phone line before calling." : "No phone line is set up yet.");
				return;
			}
			if (pendingDial.current) pendingLine.current = pendingLine.current || first;
			setStatus(list.length > 1 ? "Connecting every line…" : "Connecting to the phone server…");
			for (const row of list) connect(row.id);
		}).catch(() => {
			trunksLoaded.current = true;
			setError("The phone lines could not be loaded.");
		});
		return () => {
			dead = true;
			for (const slot of Object.values(slots.current)) {
				slot.gen += 1;
				slot.phone?.stop();
				slot.phone = null;
				slot.registered = false;
			}
			stopRing();
		};
	}, []);
	const live = lines[lineId];
	const api = {
		canManage,
		trunks,
		lines,
		lineId,
		setLineId: (id) => {
			lineRef.current = id;
			setLineId(id);
			setError("");
		},
		number,
		setNumber,
		status: live?.status || status,
		registered: Boolean(live?.registered),
		pending: Boolean(live?.pending),
		error: error || live?.error || "",
		call,
		muted,
		tones,
		pageOpen,
		setPageOpen,
		dockOpen,
		setDockOpen,
		connect,
		connectAll,
		disconnect,
		callNumber,
		press,
		backspace,
		dial,
		answer,
		hangUp,
		toggleMute,
		reloadTrunks
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PhoneContext.Provider, {
		value: api,
		children: [
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audioRef,
				autoPlay: true,
				className: "hidden"
			}),
			pageOpen ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneDock, {})
		]
	});
}
function callOptions(callerId) {
	return {
		...answerOptions,
		...callerId ? {
			fromUserName: callerId.replace(/^\+/, ""),
			fromDisplayName: callerId
		} : {}
	};
}
function Keypad({ phone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-3 gap-2",
		children: keys.map((digit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "min-h-12 rounded-md border border-border bg-bg text-lg font-semibold text-primary",
			onClick: () => phone.press(digit),
			children: digit
		}, digit))
	});
}
function CallBar({ phone }) {
	if (!phone.call.active) return null;
	const who = phone.call.lead ? `${phone.call.lead} · ${phone.call.peer}` : phone.call.peer;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border bg-bg px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm font-semibold text-primary",
				children: [
					phone.call.status,
					" · ",
					who || "Unknown caller"
				]
			}),
			phone.call.line ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-fg",
				children: ["On ", phone.call.line]
			}) : null,
			phone.tones ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm tracking-widest text-fg",
				children: phone.tones
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [
					phone.call.direction === "in" && phone.call.status === "Ringing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary",
						onClick: phone.answer,
						children: "Answer"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
						onClick: phone.toggleMute,
						children: phone.muted ? "Unmute" : "Mute"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
						onClick: phone.hangUp,
						children: phone.call.status === "Ringing" && phone.call.direction === "in" ? "Decline" : "Hang up"
					})
				]
			})
		]
	});
}
function PhoneDock() {
	const phone = usePhone();
	if (!phone) return null;
	const ringing = phone.call.active && phone.call.status === "Ringing";
	const open = phone.dockOpen || ringing || phone.call.active;
	const label = ringing ? "Ringing" : phone.call.active ? phone.call.status : phone.registered ? "Phone · Ready" : "Phone";
	if (!open) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "fixed right-4 bottom-4 z-50 min-h-11 rounded-full bg-action px-4 py-2 text-sm font-semibold text-on-primary shadow-lg",
		onClick: () => phone.setDockOpen(true),
		children: label
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed right-4 bottom-4 z-50 w-[min(100%-2rem,320px)] rounded-lg border border-border bg-surface p-4 shadow-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-primary",
					children: label
				}), phone.call.active ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 px-2 text-sm font-semibold text-primary",
					onClick: () => phone.setDockOpen(false),
					children: "Hide"
				})]
			}),
			phone.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-danger",
				children: phone.error
			}) : null,
			phone.trunks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-2 block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Outbound line"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: "mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-fg outline-none",
					value: phone.lineId,
					onChange: (event) => phone.setLineId(event.target.value),
					children: phone.trunks.map((trunk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: trunk.id,
						children: [
							trunk.name,
							trunk.callerId ? ` · ${trunk.callerId}` : "",
							phone.lines[trunk.id]?.registered ? " · Ready" : ""
						]
					}, trunk.id))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: phone.trunks.length > 1 ? `${phone.trunks.filter((trunk) => phone.lines[trunk.id]?.registered).length} of ${phone.trunks.length} lines ready. ${phone.status}` : phone.status
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallBar, { phone }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Number"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-lg tracking-wide text-fg outline-none focus:border-primary",
					value: phone.number,
					inputMode: "tel",
					readOnly: phone.call.active,
					placeholder: "Number",
					onChange: (event) => phone.setNumber(event.target.value.replace(/[^\d+*#]/g, "").slice(0, 16))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keypad, { phone })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 text-sm font-semibold text-primary",
					onClick: phone.backspace,
					children: "Delete"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 flex-1 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: Boolean(phone.call.active),
					onClick: phone.dial,
					children: "Call"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 text-sm font-semibold text-primary disabled:opacity-60",
					disabled: phone.pending || !phone.lineId,
					onClick: () => void phone.connect(),
					children: phone.pending ? "Connecting…" : phone.registered ? "Reconnect" : "Connect"
				}), phone.registered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 text-sm font-semibold text-primary",
					onClick: phone.disconnect,
					children: "Disconnect"
				}) : null]
			})
		]
	});
}
var controlClass$1 = "mt-1 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-fg outline-none focus:border-primary";
var emptyTrunk = {
	id: "",
	name: "",
	wss: "",
	domain: "",
	user: "",
	authUser: "",
	password: "",
	callerId: "",
	hasPassword: false
};
function PhoneSwitch({ onLineAdded }) {
	const [info, setInfo] = (0, import_react.useState)(null);
	const [host, setHost] = (0, import_react.useState)("");
	const [user, setUser] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [authUser, setAuthUser] = (0, import_react.useState)("");
	const [fromUser, setFromUser] = (0, import_react.useState)("");
	const [callerId, setCallerId] = (0, import_react.useState)("");
	const [transport, setTransport] = (0, import_react.useState)("udp");
	const [port, setPort] = (0, import_react.useState)("");
	const [match, setMatch] = (0, import_react.useState)("");
	const [qualify, setQualify] = (0, import_react.useState)("0");
	const [noRegister, setNoRegister] = (0, import_react.useState)(false);
	const [pending, setPending] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	function applyInfo(next) {
		setInfo(next);
		setHost(next.trunkHost || "");
		setUser(next.trunkUser || "");
		setAuthUser(next.trunkAuthUser || "");
		setFromUser(next.trunkFromUser || "");
		setCallerId(next.trunkCallerId || "");
		setTransport(next.trunkTransport === "tls" ? "tls" : "udp");
		setPort(next.trunkPort || "");
		setMatch(next.trunkMatch || "");
		setQualify(next.trunkQualify || "0");
		setNoRegister(next.trunkRegister === false);
		setPassword("");
	}
	(0, import_react.useEffect)(() => {
		getPhoneSwitch().then((next) => applyInfo(next)).catch(() => setInfo({ installed: false }));
	}, []);
	if (!info) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-6 text-sm text-fg",
		children: "Checking the phone switch…"
	});
	if (!info.installed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-6 max-w-2xl text-sm text-fg",
		children: [
			"The phone switch is not installed on this server. SSH is needed only once, to run ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-primary",
				children: "deploy/asterisk/install.sh"
			}),
			". After that, the line and the carrier trunk are saved here."
		]
	});
	const state = info.trunkState === "Registered" ? "Registered" : info.trunkState === "Off" ? "No registration. The carrier must send calls to this server." : info.trunkState === "Unregistered" ? "Not registered" : "Not configured";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 grid max-w-xl gap-3 rounded-lg border border-border bg-surface p-4 sm:grid-cols-2",
		onSubmit: (event) => {
			event.preventDefault();
			setError("");
			setNotice("");
			setPending("trunk");
			saveCarrierTrunk({ data: {
				host,
				user,
				password,
				authUser,
				fromUser,
				callerId,
				transport,
				port,
				match,
				qualify,
				noRegister
			} }).then((next) => {
				applyInfo(next);
				setNotice("Carrier trunk saved on this server.");
			}).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The trunk could not be saved.")).finally(() => setPending(""));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-primary sm:col-span-2",
				children: "Phone switch on this server"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg sm:col-span-2",
				children: "Asterisk is on this VPS. Add its browser line, then save the carrier trunk. Nothing else needs SSH."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-fg sm:col-span-2",
				children: [
					info.running ? "Asterisk is running." : "Asterisk is not running.",
					" ",
					info.deskReady ? `Desk line ${info.domain || ""} is loaded.` : "Desk line is not loaded.",
					" Trunk: ",
					state
				]
			}),
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg sm:col-span-2",
				children: notice
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-danger sm:col-span-2",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sm:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
					disabled: pending !== "",
					onClick: () => {
						setError("");
						setNotice("");
						setPending("line");
						adoptDeskLine().then(() => onLineAdded()).then(() => setNotice("This server’s phone line was added. Connect it above.")).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The phone line could not be added.")).finally(() => setPending(""));
					},
					children: pending === "line" ? "Adding…" : "Add this server’s phone line"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Carrier host"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass$1,
					value: host,
					placeholder: "sip.carrier.example",
					onChange: (event) => setHost(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "SIP username"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass$1,
					value: user,
					onChange: (event) => setUser(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Caller ID"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass$1,
					value: callerId,
					placeholder: "+18005551212",
					onChange: (event) => setCallerId(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Authorization username"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass$1,
					value: authUser,
					placeholder: "Blank if it matches the username",
					onChange: (event) => setAuthUser(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "From user"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass$1,
					value: fromUser,
					placeholder: "Blank to use the caller ID",
					onChange: (event) => setFromUser(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Transport"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: controlClass$1,
					value: transport,
					onChange: (event) => setTransport(event.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "udp",
						children: "UDP"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "tls",
						children: "TLS"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Port"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass$1,
					value: port,
					placeholder: transport === "tls" ? "5061" : "5060",
					onChange: (event) => setPort(event.target.value.replace(/\D/g, "").slice(0, 5))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Inbound match"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass$1,
					value: match,
					placeholder: "Blank to use the carrier host",
					onChange: (event) => setMatch(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Qualify, seconds"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass$1,
					value: qualify,
					onChange: (event) => setQualify(event.target.value.replace(/\D/g, "").slice(0, 4))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Trunk password"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "password",
					autoComplete: "new-password",
					className: controlClass$1,
					value: password,
					placeholder: info.trunkHasPassword ? "Saved on the server. Enter a new password to replace it." : "Carrier password",
					onChange: (event) => setPassword(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-2 text-sm text-fg sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1",
					checked: noRegister,
					onChange: (event) => setNoRegister(event.target.checked)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Do not register. The carrier authenticates this server by IP." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sm:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: pending !== "",
					children: pending === "trunk" ? "Saving…" : "Save carrier trunk"
				})
			})
		]
	});
}
function DeskPhone() {
	const phone = usePhone();
	const [trunkDraft, setTrunkDraft] = (0, import_react.useState)(emptyTrunk);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [formError, setFormError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!phone) return;
		phone.setPageOpen(true);
		return () => phone.setPageOpen(false);
	}, [phone?.setPageOpen]);
	if (!phone) return null;
	const line = phone.trunks.find((trunk) => trunk.id === phone.lineId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Phone"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-fg",
			children: phone.canManage ? "Add more than one hosted SIP line. This browser registers every line you connect, so a call to any of them rings here. Outbound calls use the line you select, including that line’s caller ID. A second browser signed into the same line can take that line’s calls." : "Every office line that is connected rings in this browser. Outbound calls use the line you select. A second browser signed into the same line can take that line’s calls."
		}),
		phone.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: phone.error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid max-w-md gap-3 rounded-lg border border-border bg-surface p-4",
			children: [
				phone.trunks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-primary",
							children: "Lines"
						}),
						phone.trunks.map((trunk) => {
							const live = phone.lines[trunk.id];
							const selected = trunk.id === phone.lineId;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: `flex min-h-11 w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm ${selected ? "border-primary bg-bg" : "border-border"}`,
								onClick: () => phone.setLineId(trunk.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-fg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-primary",
										children: trunk.name
									}), trunk.callerId ? ` · ${trunk.callerId}` : ""]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-fg",
									children: live?.registered ? "Ready" : live?.pending ? "Connecting" : "Off"
								})]
							}), live?.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-danger",
								children: live.error
							}) : null] }, trunk.id);
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg",
							children: "Outbound calls use the highlighted line. Incoming calls ring on every line that is ready."
						})
					]
				}) : line ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: line.name
					}), line.callerId ? ` · ${line.callerId}` : ""]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg",
					children: phone.canManage ? "Add a phone line below." : "Ask an administrator to add a phone line."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg",
					children: phone.status
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
							disabled: phone.pending || !phone.lineId,
							onClick: () => void phone.connect(),
							children: phone.pending ? "Connecting…" : phone.registered ? "Reconnect" : "Connect"
						}),
						phone.registered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
							onClick: () => phone.disconnect(),
							children: phone.trunks.length > 1 ? "Disconnect this line" : "Disconnect"
						}) : null,
						phone.trunks.length > 1 && phone.trunks.some((trunk) => !phone.lines[trunk.id]?.registered) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
							disabled: phone.trunks.every((trunk) => phone.lines[trunk.id]?.pending),
							onClick: () => void phone.connectAll(),
							children: "Connect all"
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallBar, { phone }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Number"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass$1 + " text-lg tracking-wide",
						value: phone.number,
						inputMode: "tel",
						readOnly: phone.call.active,
						placeholder: "Number",
						onChange: (event) => phone.setNumber(event.target.value.replace(/[^\d+*#]/g, "").slice(0, 16))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keypad, { phone }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
						onClick: phone.backspace,
						children: "Delete"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
						disabled: Boolean(phone.call.active),
						onClick: phone.dial,
						children: "Call"
					})]
				})
			]
		}),
		phone.canManage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneSwitch, { onLineAdded: phone.reloadTrunks }) : null,
		phone.canManage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6 grid max-w-xl gap-3 rounded-lg border border-border bg-surface p-4 sm:grid-cols-2",
			onSubmit: (event) => {
				event.preventDefault();
				setFormError("");
				setSaving(true);
				const edited = trunkDraft.id;
				const previous = new Set(phone.trunks.map((trunk) => trunk.id));
				saveSipTrunk({ data: trunkDraft }).then(async (saved) => {
					setTrunkDraft(emptyTrunk);
					await phone.reloadTrunks();
					const added = saved.find((trunk) => !previous.has(trunk.id));
					const id = edited || added?.id || "";
					if (id) {
						phone.setLineId(id);
						await phone.connect(id);
					}
				}).catch((caught) => setFormError(caught instanceof Error && caught.message ? caught.message : "The phone line could not be saved.")).finally(() => setSaving(false));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary sm:col-span-2",
					children: trunkDraft.id ? "Edit hosted SIP line" : "Hosted SIP lines"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg sm:col-span-2",
					children: "Save each hosted SIP account the browser should register. The office phone switch is one of these: WebSocket address wss://sip.yourdomain.com/ws, SIP domain sip.yourdomain.com, username desk, and the extension password. Leave authorization username blank. A server name on port 5060 cannot be opened from the browser. Up to 12 lines."
				}),
				formError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-danger sm:col-span-2",
					children: formError
				}) : null,
				phone.trunks.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-2 sm:col-span-2",
					children: phone.trunks.map((trunk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-md border border-border px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm text-fg",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-primary",
										children: trunk.name
									}),
									` · ${trunk.user}@${trunk.domain}`,
									trunk.callerId ? ` · ${trunk.callerId}` : "",
									` · ${phone.lines[trunk.id]?.registered ? "Ready" : phone.lines[trunk.id]?.pending ? "Connecting" : "Off"}`
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 px-2 text-sm font-semibold text-primary",
										onClick: () => {
											phone.setLineId(trunk.id);
											if (!phone.lines[trunk.id]?.registered) phone.connect(trunk.id);
										},
										children: "Use"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 px-2 text-sm font-semibold text-primary",
										onClick: () => setTrunkDraft({
											...trunk,
											authUser: trunk.authUser || "",
											password: ""
										}),
										children: "Edit"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 px-2 text-sm font-semibold text-primary",
										onClick: () => {
											setFormError("");
											deleteSipTrunk({ data: { id: trunk.id } }).then(() => phone.reloadTrunks()).catch(() => setFormError("The phone line could not be removed."));
										},
										children: "Remove"
									})
								]
							})]
						}), phone.lines[trunk.id]?.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-danger",
							children: phone.lines[trunk.id]?.error
						}) : null]
					}, trunk.id))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass$1,
						value: trunkDraft.name,
						placeholder: "Office",
						onChange: (event) => setTrunkDraft({
							...trunkDraft,
							name: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Caller ID"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass$1,
						value: trunkDraft.callerId,
						placeholder: "+18005551212",
						onChange: (event) => setTrunkDraft({
							...trunkDraft,
							callerId: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm sm:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "WebSocket address"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass$1,
							value: trunkDraft.wss,
							placeholder: "wss://sip.yourdomain.com/ws",
							onChange: (event) => setTrunkDraft({
								...trunkDraft,
								wss: event.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-fg",
							children: "From the office phone switch, or another host that speaks secure WebSocket. Must start with wss://."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "SIP domain"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass$1,
						value: trunkDraft.domain,
						placeholder: "sip.yourdomain.com",
						onChange: (event) => setTrunkDraft({
							...trunkDraft,
							domain: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "SIP username"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass$1,
						value: trunkDraft.user,
						placeholder: "desk",
						onChange: (event) => setTrunkDraft({
							...trunkDraft,
							user: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Authorization username"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass$1,
						value: trunkDraft.authUser,
						placeholder: "Leave blank if it matches the SIP username",
						onChange: (event) => setTrunkDraft({
							...trunkDraft,
							authUser: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "SIP password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						autoComplete: "new-password",
						className: controlClass$1,
						value: trunkDraft.password,
						placeholder: trunkDraft.hasPassword ? "Saved. Enter a new password to replace it." : "Line password",
						onChange: (event) => setTrunkDraft({
							...trunkDraft,
							password: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2 sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
						disabled: saving,
						children: trunkDraft.id ? "Save phone line" : phone.trunks.length ? "Add another line" : "Add phone line"
					}), trunkDraft.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
						onClick: () => setTrunkDraft(emptyTrunk),
						children: "Cancel"
					}) : null]
				})
			]
		}) : null
	] });
}
var controlClass = "w-full rounded-md border border-border bg-surface px-3.5 py-3 text-base text-fg outline-none focus:border-primary";
function AdminPage() {
	const initial = Route$13.useLoaderData();
	const [session, setSession] = (0, import_react.useState)(initial);
	(0, import_react.useEffect)(() => {
		const timer = window.setTimeout(() => {
			setSession((current) => current ?? {
				signedIn: false,
				needsSetup: false
			});
		}, 4e3);
		getAdminSession().then((next) => setSession(next)).catch(() => setSession({
			signedIn: false,
			needsSetup: false
		})).finally(() => window.clearTimeout(timer));
	}, []);
	if (session === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-md px-6 py-24 text-center text-sm text-fg",
		children: "Checking the desk…"
	});
	if (!session.signedIn) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminLogin, {
		needsSetup: session.needsSetup,
		onSuccess: (result) => {
			const advisor = result?.role === "advisor";
			setSession({
				signedIn: true,
				needsSetup: false,
				role: advisor ? "advisor" : "admin",
				advisorId: advisor ? result.advisorId || "" : "",
				advisorName: advisor ? result.advisorName || "" : ""
			});
			getAdminSession().then((next) => {
				if (next?.signedIn) setSession(next);
			}).catch(() => void 0);
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cabinet, {
		actor: session,
		onSignOut: () => setSession({
			signedIn: false,
			needsSetup: false,
			role: "",
			advisorId: "",
			advisorName: ""
		})
	});
}
function AdminLogin({ needsSetup, onSuccess }) {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	async function onSubmit(event) {
		event.preventDefault();
		setError("");
		if (needsSetup && password !== confirm) {
			setError("Passwords do not match.");
			return;
		}
		setPending(true);
		try {
			onSuccess(needsSetup ? await createDeskLogin({ data: {
				email,
				password
			} }) : await adminLogin({ data: {
				email,
				password
			} }));
		} catch {
			setError(needsSetup ? "The desk login could not be created." : "Those credentials are not recognized.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {
			eyebrow: "Operations",
			action: null
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "mx-auto flex min-h-[calc(100vh-4.5rem)] w-full max-w-md flex-col justify-center px-4 py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-border bg-surface px-6 py-10 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-4xl font-semibold tracking-tight",
						children: needsSetup ? "Create the desk login" : "Desk sign in"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-fg",
						children: needsSetup ? "This server has no desk password yet. Create one before reviewing applications." : "Use the main desk login, or the email and password saved on an advisor."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-8 grid gap-5",
						onSubmit,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mb-1.5 block text-sm font-medium",
									children: "Email address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									type: "email",
									autoComplete: "username",
									value: email,
									onChange: (event) => setEmail(event.target.value),
									className: controlClass
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mb-1.5 block text-sm font-medium",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										required: true,
										type: showPassword ? "text" : "password",
										autoComplete: needsSetup ? "new-password" : "current-password",
										value: password,
										onChange: (event) => setPassword(event.target.value),
										className: controlClass + " pr-16"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "absolute top-1/2 right-3 -translate-y-1/2 text-sm font-semibold text-primary",
										onClick: () => setShowPassword((value) => !value),
										children: showPassword ? "Hide" : "Show"
									})]
								})]
							}),
							needsSetup ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mb-1.5 block text-sm font-medium",
									children: "Confirm password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									type: showPassword ? "text" : "password",
									autoComplete: "new-password",
									value: confirm,
									onChange: (event) => setConfirm(event.target.value),
									className: controlClass
								})]
							}) : null,
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-danger",
								role: "alert",
								children: error
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: pending,
								className: "min-h-12 rounded-md bg-action py-3 font-semibold text-on-primary hover:bg-action-deep disabled:opacity-60",
								children: pending ? "Saving…" : needsSetup ? "Create login" : "Sign in"
							})
						]
					})
				]
			})
		})]
	});
}
function Cabinet({ onSignOut, actor }) {
	const advisorDesk = actor?.role === "advisor";
	const menu = advisorDesk ? ADVISOR_MENU : DESK_MENU;
	const [tab, setTab] = (0, import_react.useState)(advisorDesk ? "pipeline-leads" : "dashboard");
	const [emailFocus, setEmailFocus] = (0, import_react.useState)(null);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [mailReady, setMailReady] = (0, import_react.useState)(true);
	async function refresh() {
		const next = await listApplications();
		setRows(next);
		setSelectedId((current) => current && next.some((row) => row.id === current) ? current : next[0]?.id ?? null);
	}
	(0, import_react.useEffect)(() => {
		if (advisorDesk) return;
		refresh().catch(() => setError("Applications could not be loaded."));
		getMailSetup().then((setup) => setMailReady(Boolean(setup.hasSmtpKey && setup.mailFrom))).catch(() => setMailReady(false));
	}, []);
	(0, import_react.useEffect)(() => {
		let stopped = false;
		const run = () => {
			if (stopped || document.visibilityState === "hidden") return;
			pulseDeskSync().then((result) => {
				if (!stopped && result && !result.skipped) window.dispatchEvent(new Event("desk-mail-sync"));
			}).catch(() => void 0);
		};
		const first = window.setTimeout(run, 3e3);
		const timer = window.setInterval(run, 6e4);
		const onVisible = () => {
			if (document.visibilityState === "visible") run();
		};
		document.addEventListener("visibilitychange", onVisible);
		return () => {
			stopped = true;
			window.clearTimeout(first);
			window.clearInterval(timer);
			document.removeEventListener("visibilitychange", onVisible);
		};
	}, []);
	const stats = (0, import_react.useMemo)(() => {
		const list = rows ?? [];
		return {
			total: list.length,
			pending: list.filter((row) => row.status === "pending").length,
			approved: list.filter((row) => row.status === "approved").length,
			hold: list.filter((row) => row.status === "hold").length
		};
	}, [rows]);
	const applications = rows ?? [];
	const clients = applications.filter((row) => row.status === "approved");
	const visible = applications.filter((row) => filter === "all" || row.status === filter);
	const selected = visible.find((row) => row.id === selectedId) ?? null;
	async function signOut() {
		await adminLogout();
		onSignOut();
	}
	async function removeApplication(id) {
		if (!window.confirm("Remove this client? The application, investments, and invoices will be deleted. No email will be sent.")) return;
		setError("");
		setNotice("");
		try {
			await deleteApplication({ data: { id } });
			setNotice("Client removed. The application, investments, and invoices were deleted. No email was sent.");
			await refresh();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The application could not be removed.");
		}
	}
	function noteApproval(email, mode, already, portal = true) {
		setNotice(already ? `Letter sent to ${email}.` : portal ? `Sign-in created for ${email}. ${mode === "advisor" ? "Sent from the advisor." : "Transactional email sent."}` : `Approved ${email}. No portal sign-in. Sent from the advisor.`);
		refresh();
	}
	async function updateStatus(id, status, silent = false) {
		setError("");
		setNotice("");
		try {
			const result = await setApplicationStatus({ data: {
				id,
				status,
				silent
			} });
			if (silent && status === "approved") setNotice(result.assisted ? "Approved. No portal sign-in. No email was sent." : `Approved. Sign-in is active for ${result.loginEmail}. No email was sent.`);
			else if (result.assisted) setNotice(status === "approved" ? "Approved. No portal sign-in. No email was sent." : "Status updated. No email was sent.");
			else if (result.loginEmail) setNotice(`Sign-in created for ${result.loginEmail}.`);
			else if (status !== "approved") setNotice("Investor sign-in removed.");
			await refresh();
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Could not update this application.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneProvider, {
		canManage: !advisorDesk,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {
				eyebrow: advisorDesk ? actor.advisorName || "Advisor desk" : "Operations desk",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: headerActionClass,
					onClick: () => void signOut(),
					children: "Sign out"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[220px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskNav, {
						tab,
						menu,
						onSelect: setTab
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 lg:hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-border bg-surface px-3",
								"aria-expanded": menuOpen,
								"aria-label": menuOpen ? "Close menu" : "Open menu",
								onClick: () => setMenuOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-semibold text-primary",
									children: menu.flatMap((group) => group.items).find((item) => item.id === tab)?.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
									className: "size-5 text-primary",
									"aria-hidden": "true"
								})]
							})
						}),
						menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "fixed inset-0 z-40 lg:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "absolute inset-0 bg-primary/30",
								"aria-label": "Close menu",
								onClick: () => setMenuOpen(false)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute inset-y-0 left-0 w-[min(100%,280px)] overflow-y-auto bg-surface p-4 shadow-xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-4 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-primary",
										children: "Desk"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "flex size-11 items-center justify-center rounded-lg border border-border",
										"aria-label": "Close menu",
										onClick: () => setMenuOpen(false),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskNav, {
									tab,
									menu,
									onSelect: (id) => {
										setTab(id);
										setMenuOpen(false);
									}
								})]
							})]
						}) : null,
						mailReady ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-4 rounded-md border border-border bg-surface px-4 py-3 text-sm text-fg",
							children: "Mail is not sending yet. Open Settings and save the SMTP2GO API key and the transactional from address."
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-4 text-sm text-danger",
							children: error
						}) : null,
						notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-4 text-sm text-fg",
							children: notice
						}) : null,
						tab === "dashboard" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-3xl font-semibold",
								children: "Dashboard"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-fg",
								children: "Investor applications waiting on the compliance desk."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 grid gap-3 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Submitted",
										value: stats.total
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Pending",
										value: stats.pending
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Approved",
										value: stats.approved
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-8 text-lg font-semibold text-primary",
								children: "Latest submissions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationTable, {
								rows: (rows ?? []).slice(0, 5),
								selectedId,
								onSelect: (id) => {
									setSelectedId(id);
									const row = (rows ?? []).find((item) => item.id === id);
									setTab(row?.status === "approved" ? "clients" : "applications");
								}
							})
						] }) : tab === "applications" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-3xl font-semibold",
								children: "Submitted applications"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-fg",
								children: "Select a row to open the full application, including the identity and address documents."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: [
									"all",
									"pending",
									"approved",
									"hold"
								].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (filter === key ? "border-action bg-action text-on-primary" : "border-border text-primary"),
									onClick: () => setFilter(key),
									children: key === "all" ? "All" : key === "hold" ? "On hold" : key[0].toUpperCase() + key.slice(1)
								}, key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationTable, {
								rows: visible,
								selectedId,
								onSelect: setSelectedId
							}),
							selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationDetail, {
								row: selected,
								onSaved: () => void refresh(),
								onStatus: (status, silent) => updateStatus(selected.id, status, silent),
								onMailed: (email, mode, already) => noteApproval(email, mode, already),
								onRemove: () => void removeApplication(selected.id)
							}) : null
						] }) : tab === "pipeline-leads" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PipelineLeadsPanel, { lockedAdvisorId: advisorDesk ? actor.advisorId : "" }) : tab === "pipeline-opens" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntroOpensPanel, { onApplication: (lead) => {
							setEmailFocus({
								lead,
								kind: "promo"
							});
							setTab("leads");
						} }) : tab === "pipeline-assisted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntroOpensPanel, {
							assistedOnly: true,
							onApplication: (lead) => {
								setEmailFocus({
									lead,
									kind: "promo"
								});
								setTab("leads");
							}
						}) : tab === "clients" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientsPanel, {
							rows: clients,
							onRefresh: () => refresh(),
							onStatus: (id, status, silent) => updateStatus(id, status, silent),
							onMailed: noteApproval,
							onRemove: (id) => void removeApplication(id)
						}) : tab === "investments" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatesAndPromo, {}) : tab === "brokered" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrokeredOffersPanel, {}) : tab === "funding" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundingDesk, {}) : tab === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActiveCdsDesk, {}) : tab === "invoices" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoicesDesk, {}) : tab === "transactions" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransactionsDesk, {}) : tab === "advisors" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvisorsPanel, {}) : tab === "phone" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskPhone, {}) : tab === "inbox" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InboxPanel, { lockedAdvisorId: advisorDesk ? actor.advisorId : "" }) : tab === "leads" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsPanel, {
							focus: emailFocus,
							lockedAdvisorId: advisorDesk ? actor.advisorId : "",
							onFocusUsed: () => setEmailFocus(null)
						}) : tab === "mail-status" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailStatusPanel, {}) : tab === "sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentMailPanel, { locked: advisorDesk }) : tab === "emails" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailsPanel, {}) : tab === "settings-presets" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoicePresetsSettings, {}) : tab === "settings-logos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPanel, { section: "logos" }) : tab === "settings-appearance" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPanel, { section: "appearance" }) : tab === "settings-misc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPanel, { section: "misc" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPanel, { section: "general" })
					]
				})]
			})]
		})
	});
}
function LetterPreview({ html, title, height = "h-[640px]", meta }) {
	const frame = (0, import_react.useRef)(null);
	const head = (0, import_react.useRef)(null);
	const [status, setStatus] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 overflow-hidden rounded-xl border border-border bg-[#e8e8e8] shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-border bg-white px-5 py-4 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-[#8c8c8c] uppercase",
						children: "Letter preview"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-9 rounded-md border border-border px-3 text-sm font-semibold text-primary",
						onClick: () => void copyLetterImage(frame.current, setStatus, head.current),
						children: "Copy screenshot"
					})]
				}),
				status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-fg",
					children: status
				}) : null,
				meta ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: head,
					children: meta
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			ref: frame,
			title: title || "Letter preview",
			sandbox: "allow-same-origin",
			className: height + " w-full bg-[#f2f5f8]",
			srcDoc: html
		})]
	});
}
async function copyLetterImage(frame, setStatus, head) {
	setStatus("Copying…");
	let restore = () => {};
	try {
		const doc = frame?.contentDocument;
		const root = doc?.body;
		if (!root) throw new Error("The preview is not ready.");
		restore = await inlineLetterImages(root);
		const width = Math.max(frame.clientWidth, root.clientWidth, 320);
		const height = Math.max(root.scrollHeight, doc.documentElement.scrollHeight);
		const { default: html2canvas } = await import("../_libs/html2canvas.mjs").then((n) => n.t);
		const letter = await html2canvas(root, {
			foreignObjectRendering: true,
			backgroundColor: "#f2f5f8",
			scale: 2,
			width,
			height,
			windowWidth: width,
			windowHeight: height,
			x: 0,
			y: 0,
			useCORS: true,
			scrollX: 0,
			scrollY: 0
		});
		const header = head ? await html2canvas(head, {
			backgroundColor: "#ffffff",
			scale: 2,
			width,
			windowWidth: width,
			useCORS: true
		}) : null;
		const canvas = document.createElement("canvas");
		canvas.width = letter.width;
		canvas.height = letter.height + (header ? header.height : 0);
		const context = canvas.getContext("2d");
		if (!context) throw new Error("Could not make the image.");
		if (header) context.drawImage(header, 0, 0, letter.width, header.height);
		context.drawImage(letter, 0, header ? header.height : 0);
		const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
		if (!blob) throw new Error("Could not make the image.");
		if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") throw new Error("Copy the image from an HTTPS address. This page is not a secure page.");
		await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
		setStatus("Screenshot copied.");
	} catch (caught) {
		setStatus(caught instanceof Error && caught.message ? caught.message : "Could not copy the screenshot.");
	} finally {
		restore();
	}
}
async function inlineLetterImages(root) {
	const images = [...root.querySelectorAll("img")];
	const saved = images.map((img) => [img, img.getAttribute("src")]);
	await Promise.all(images.map(async (img) => {
		try {
			const src = img.currentSrc || img.src;
			if (!src || src.startsWith("data:")) return;
			const local = letterImageUrl(src);
			const response = await fetch(local, { credentials: "same-origin" });
			if (!response.ok) return;
			const blob = await response.blob();
			const encoded = await new Promise((resolve) => {
				const reader = new FileReader();
				reader.onload = () => resolve(String(reader.result || ""));
				reader.onerror = () => resolve("");
				reader.readAsDataURL(blob);
			});
			if (!encoded) return;
			img.setAttribute("src", encoded);
			if (img.decode) await img.decode().catch(() => void 0);
		} catch {
			return;
		}
	}));
	return () => {
		saved.forEach(([img, src]) => {
			if (src == null) img.removeAttribute("src");
			else img.setAttribute("src", src);
		});
	};
}
function letterImageUrl(src) {
	try {
		const url = new URL(src, window.location.href);
		if (url.pathname === "/email-logo") return `${window.location.origin}/email-logo${url.search}`;
	} catch {
		return src;
	}
	return src;
}
function EmailsPanel() {
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [signatureId, setSignatureId] = (0, import_react.useState)("");
	const [audience, setAudience] = (0, import_react.useState)("all");
	const [origin, setOrigin] = (0, import_react.useState)("");
	const brand = useBrand();
	const [emailStyles, setEmailStyles] = (0, import_react.useState)({
		advisor: "classic",
		transactional: "classic",
		font: "style",
		buttonText: "",
		headerText: "",
		colors: { ...DEFAULT_EMAIL_COLORS },
		trust: DEFAULT_TRUST_BLOCKS
	});
	const [styleStatus, setStyleStatus] = (0, import_react.useState)("");
	const signature = advisors.find((item) => item.id === signatureId) ?? advisors[0];
	const templates = templateCatalog(brand.companyName, brand.emailLogo, brand.publicDomain || origin, signature, brand.companyPhone, emailStyles).filter((item) => audience === "all" || item.audience === audience);
	(0, import_react.useEffect)(() => {
		setOrigin(window.location.origin);
	}, []);
	(0, import_react.useEffect)(() => {
		getEmailStyles().then(setEmailStyles).catch(() => void 0);
	}, []);
	function chooseStyle(key, value) {
		const next = {
			...emailStyles,
			[key]: value
		};
		setEmailStyles(next);
		setStyleStatus("Saving…");
		saveEmailStyles({ data: next }).then(() => setStyleStatus("Saved.")).catch(() => setStyleStatus("Could not save the letter style."));
	}
	function chooseColor(id, value) {
		const next = {
			...emailStyles,
			colors: {
				...emailStyles.colors,
				[id]: value
			}
		};
		setEmailStyles(next);
		setStyleStatus("Saving…");
		saveEmailStyles({ data: next }).then(() => setStyleStatus("Saved.")).catch(() => setStyleStatus("Could not save the letter colors."));
	}
	function resetColors() {
		const next = {
			...emailStyles,
			buttonText: "",
			headerText: "",
			colors: { ...DEFAULT_EMAIL_COLORS }
		};
		setEmailStyles(next);
		setStyleStatus("Saving…");
		saveEmailStyles({ data: next }).then(() => setStyleStatus("Email colors reset.")).catch(() => setStyleStatus("Could not save the letter colors."));
	}
	function chooseTrust(index, key, value) {
		const trust = (emailStyles.trust || DEFAULT_TRUST_BLOCKS).map((block, item) => item === index ? {
			...block,
			[key]: value
		} : block);
		const next = {
			...emailStyles,
			trust
		};
		setEmailStyles(next);
		setStyleStatus("Saving…");
		saveEmailStyles({ data: next }).then(() => setStyleStatus("Saved.")).catch(() => setStyleStatus("Could not save the trust blocks."));
	}
	function resetTrust() {
		const next = {
			...emailStyles,
			trust: DEFAULT_TRUST_BLOCKS
		};
		setEmailStyles(next);
		setStyleStatus("Saving…");
		saveEmailStyles({ data: next }).then(() => setStyleStatus("Trust blocks restored.")).catch(() => setStyleStatus("Could not save the trust blocks."));
	}
	(0, import_react.useEffect)(() => {
		listAdvisors().then((people) => {
			setAdvisors(people);
			setSignatureId((current) => current || people[people.length - 1]?.id || "");
		}).catch(() => void 0);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Email templates"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-fg",
			children: "Client letters are email. Desk copies of those steps are sent to Telegram. Lead letters sign off with the advisor you select."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-4 block max-w-md text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-primary",
				children: "Signature"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				className: `${controlClass} mt-1`,
				value: signature?.id ?? "",
				onChange: (event) => setSignatureId(event.target.value),
				children: [advisors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "No advisors yet"
				}) : null, advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
					value: item.id,
					children: [
						item.name,
						item.role ? ` · ${item.role}` : "",
						item.email ? ` · ${item.email}` : ""
					]
				}, item.id))]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-3 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Advisor letters"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: `${controlClass} mt-1`,
							value: emailStyles.advisor,
							onChange: (event) => chooseStyle("advisor", event.target.value),
							children: EMAIL_STYLES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.label
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-fg",
							children: EMAIL_STYLES.find((item) => item.id === emailStyles.advisor)?.note
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Transactional notes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: `${controlClass} mt-1`,
							value: emailStyles.transactional,
							onChange: (event) => chooseStyle("transactional", event.target.value),
							children: EMAIL_STYLES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.label
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-fg",
							children: EMAIL_STYLES.find((item) => item.id === emailStyles.transactional)?.note
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm sm:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Email body font"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: `${controlClass} mt-1`,
							value: emailStyles.font || "style",
							onChange: (event) => chooseStyle("font", event.target.value),
							children: EMAIL_FONTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.label
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-fg",
							children: "Used for the letter text. Match the letter style keeps Arial, or Georgia on Letterhead and Counsel."
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid max-w-3xl gap-3 sm:grid-cols-2",
			children: [
				EMAIL_COLOR_FIELDS.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
					label: field.label,
					value: emailStyles.colors?.[field.id] || DEFAULT_EMAIL_COLORS[field.id],
					onChange: (value) => chooseColor(field.id, value)
				}, field.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
					label: "Header text",
					value: emailStyles.headerText || "#ffffff",
					onChange: (value) => chooseStyle("headerText", value)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-1 text-xs font-semibold text-primary",
					onClick: () => chooseStyle("headerText", ""),
					children: "Use automatic header text"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
					label: "Button text",
					value: emailStyles.buttonText || "#ffffff",
					onChange: (value) => chooseStyle("buttonText", value)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-1 text-xs font-semibold text-primary",
					onClick: () => chooseStyle("buttonText", ""),
					children: "Use automatic button text"
				})] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "mt-3 text-sm font-semibold text-primary",
			onClick: resetColors,
			children: "Reset email colors"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary",
					children: "Trust blocks"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-fg",
					children: "These three cards sit above the help bar. Each heading stays on the top row and each paragraph on the row below."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-4",
					children: (emailStyles.trust || DEFAULT_TRUST_BLOCKS).map((block, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 rounded-md border border-border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-primary",
								children: ["Heading ", index + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								value: block.title,
								onChange: (event) => chooseTrust(index, "title", event.target.value)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-primary",
								children: ["Text ", index + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${controlClass} mt-1 min-h-20`,
								value: block.body,
								onChange: (event) => chooseTrust(index, "body", event.target.value)
							})]
						})]
					}, index))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-3 text-sm font-semibold text-primary",
					onClick: resetTrust,
					children: "Restore trust block text"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-2xl text-xs text-fg",
			children: "A color left at its starting value follows the letter style. Header text covers the company name, Member FDIC, and the other words in the colored header. Button text and header text stay automatic until you pick a color."
		}),
		styleStatus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-fg",
			children: styleStatus
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [
				"all",
				"client",
				"admin"
			].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (audience === key ? "border-action bg-action text-on-primary" : "border-border text-primary"),
				onClick: () => setAudience(key),
				children: key === "all" ? "All" : key === "client" ? "Client" : "Admin"
			}, key))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-4",
			children: templates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-md border border-border bg-surface px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold uppercase tracking-wide text-action",
						children: [
							item.audience === "admin" ? "Desk" : "Client",
							" · ",
							item.label
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-semibold text-primary",
						children: item.subject
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
						html: item.html,
						title: item.subject,
						height: "h-[640px]"
					})
				]
			}, `${item.step}-${item.audience}`))
		})
	] });
}
var MAIL_STATUS_LABEL = {
	opened: "Opened",
	clicked: "Clicked",
	delivered: "Delivered",
	sent: "Sent",
	bounced: "Bounced",
	complained: "Complained",
	delivery_delayed: "Delayed"
};
function inviteExpiry(expiresAt, usedAt) {
	if (!expiresAt) return "—";
	if (usedAt) return "Used";
	const remaining = new Date(expiresAt).getTime() - Date.now();
	if (!Number.isFinite(remaining) || remaining <= 0) return "Expired";
	const hours = Math.floor(remaining / 36e5);
	const minutes = Math.floor(remaining % 36e5 / 6e4);
	if (hours >= 1) return `Expires in ${hours}h ${minutes}m`;
	return `Expires in ${Math.max(minutes, 1)}m`;
}
function MailStatusPanel() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	function load() {
		return listNotifications().then(setRows);
	}
	(0, import_react.useEffect)(() => {
		load().catch(() => setError("Email status could not be loaded."));
		const onSync = () => {
			load().catch(() => void 0);
		};
		window.addEventListener("desk-mail-sync", onSync);
		return () => window.removeEventListener("desk-mail-sync", onSync);
	}, []);
	async function sync() {
		setPending(true);
		setError("");
		setNotice("");
		try {
			const result = await syncMailStatuses();
			await load();
			setNotice(`Synced ${result.updated} of ${result.checked}. ${result.opened} opened or clicked.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Mail status could not be synced.");
		} finally {
			setPending(false);
		}
	}
	const needle = query.trim().toLowerCase();
	const shown = (rows ?? []).filter((row) => {
		if (!needle) return true;
		const status = MAIL_STATUS_LABEL[row.mailStatus] || (row.resendId ? "Waiting" : "Not tracked");
		const delivery = row.delivery === "sent" ? "Sent" : row.delivery === "failed" ? "Failed" : "Logged";
		return [
			row.recipient,
			row.subject,
			row.step,
			row.link,
			status,
			delivery,
			row.createdAt
		].join(" ").toLowerCase().includes(needle);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold",
				children: "Email status"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-fg",
				children: "Advisor letters are sent through SMTP2GO, which records when they are opened. Other desk mail still uses Resend. Status refreshes on its own while this desk is open. Use Sync status to check immediately."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
				disabled: pending,
				onClick: () => void sync(),
				children: pending ? "Syncing…" : "Sync status"
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-4 block max-w-md text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-primary",
				children: "Search"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: `${controlClass} mt-1`,
				value: query,
				placeholder: "Email, subject, or status",
				onChange: (event) => setQuery(event.target.value)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 overflow-x-auto rounded-lg border border-border bg-surface",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[980px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-border text-xs tracking-wide text-primary uppercase",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "When"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "To"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Subject"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Sent"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Opened"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Link"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Expires"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: shown.map((row) => {
					const opened = row.mailStatus === "opened" || row.mailStatus === "clicked";
					const expiry = inviteExpiry(row.expiresAt, row.usedAt);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border last:border-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-4 py-3 whitespace-nowrap",
								children: [row.createdAt, " UTC"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block",
									children: row.recipient
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-[#8c8c8c]",
									children: row.mailProvider === "telegram" ? "Telegram" : row.audience === "admin" ? "Desk" : "Client"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: row.subject
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: row.delivery === "sent" ? "Sent" : row.delivery === "failed" ? "Failed" : "Logged"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: MAIL_STATUS_LABEL[row.mailStatus] || (row.resendId ? "Waiting" : "Not tracked")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: opened ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-[#0d6e4f]",
									children: "Opened"
								}) : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: row.link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "block max-w-[220px] truncate font-semibold text-action",
									href: row.link,
									title: row.link,
									target: "_blank",
									rel: "noreferrer",
									children: row.link.replace(/^https?:\/\/[^/]+/, "")
								}) : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 whitespace-nowrap " + (expiry === "Expired" ? "font-semibold text-danger" : ""),
								children: expiry
							})
						]
					}, row.id);
				}) })]
			}), rows && shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-4 py-6 text-sm text-fg",
				children: needle ? "No emails match that search." : "No emails yet."
			}) : null]
		})
	] });
}
function newRowId() {
	try {
		if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
	} catch {}
	return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function alignPromoTerms(offer, terms) {
	const allowed = new Set((terms ?? []).map((term) => Number(term.months)).filter((month) => month > 0));
	return {
		...offer,
		tiers: offer.tiers.map((tier) => ({
			...tier,
			months: tier.months.filter((month) => allowed.has(Number(month)))
		}))
	};
}
function RatesAndPromo() {
	const [terms, setTerms] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvestmentTypesPanel, { onTerms: setTerms }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromoPanel, { terms })]
	});
}
function BrokeredOffersPanel() {
	const [offers, setOffers] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		getBrokeredOffers().then(setOffers).catch(() => setError("Brokered offers could not be loaded."));
	}, []);
	async function save() {
		setPending(true);
		setNotice("");
		setError("");
		try {
			setOffers(await saveBrokeredOffers({ data: { offers: offers || [] } }));
			setNotice("Brokered offers saved. The Brokered CD email uses this list.");
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The offers could not be saved.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Brokered CDs"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-fg",
			children: "Rates from other banks shown on the Brokered CD email. Add a bank or edit one already listed."
		}),
		!offers ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "Loading…"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrokeredOfferFields, {
				offers,
				onChange: setOffers
			})
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			disabled: pending || !offers,
			className: "mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary disabled:opacity-60",
			onClick: () => void save(),
			children: pending ? "Saving…" : "Save brokered offers"
		})
	] });
}
function BrokeredOfferFields({ offers, onChange }) {
	function patch(id, key, value) {
		onChange(offers.map((item) => item.id === id ? {
			...item,
			[key]: value
		} : item));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3",
		children: [offers.map((offer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 rounded-md border border-border bg-surface p-3 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Bank",
					value: offer.bank,
					onChange: (value) => patch(offer.id, "bank", value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Badge",
					value: offer.badge,
					onChange: (value) => patch(offer.id, "badge", value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Member line",
					value: offer.member,
					onChange: (value) => patch(offer.id, "member", value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Term",
					value: offer.term,
					onChange: (value) => patch(offer.id, "term", value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Minimum",
					value: offer.minimum,
					onChange: (value) => patch(offer.id, "minimum", value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "APY",
					value: offer.apy,
					onChange: (value) => patch(offer.id, "apy", value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 text-left text-sm font-semibold text-primary sm:col-span-3",
					onClick: () => onChange(offers.filter((item) => item.id !== offer.id)),
					children: "Remove"
				})
			]
		}, offer.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "text-sm font-semibold text-primary",
			onClick: () => onChange([...offers, {
				id: `bank-${Date.now().toString(36)}`,
				badge: "Brokered CD",
				bank: "",
				member: "Member FDIC",
				term: "12 Month CD",
				minimum: "$100,000 minimum",
				apy: ""
			}]),
			children: "Add bank"
		})]
	});
}
function InvestmentTypesPanel({ onTerms }) {
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [terms, setTerms] = (0, import_react.useState)([]);
	const [notice, setNotice] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		Promise.all([getInvestmentTypes(), getCdTerms()]).then(([next, nextTerms]) => {
			setDraft(next[0] ?? null);
			setTerms(nextTerms);
			onTerms?.(nextTerms);
		}).catch(() => setError("Certificates could not be loaded."));
	}, []);
	function patch(key, value) {
		setDraft((current) => current ? {
			...current,
			[key]: value
		} : current);
	}
	async function save() {
		if (!draft) return;
		setPending(true);
		setNotice("");
		setError("");
		try {
			await saveInvestmentType({ data: draft });
			await saveCdTerms({ data: terms });
			const [next, nextTerms] = await Promise.all([getInvestmentTypes(), getCdTerms()]);
			setDraft(next[0] ?? draft);
			setTerms(nextTerms);
			onTerms?.(nextTerms);
			setNotice("Certificate saved. Promotional offers now use these terms.");
		} catch {
			setError("Could not save this certificate.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Certificates of deposit"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-fg",
			children: "Investors browse these terms when they fund a certificate."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 rounded-lg border border-border bg-surface p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold tracking-widest text-primary uppercase",
					children: "Available terms"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3",
					children: terms.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 rounded-md border border-border p-3 sm:grid-cols-[1fr_120px_auto_auto] sm:items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
								label: "APY",
								value: term.apy,
								onChange: (value) => setTerms((current) => current.map((item) => item.id === term.id ? {
									...item,
									apy: value
								} : item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
								label: "Months",
								value: String(term.months),
								onChange: (value) => setTerms((current) => current.map((item) => item.id === term.id ? {
									...item,
									months: Number(value) || 0
								} : item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-h-11 items-center gap-2 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: term.featured,
									onChange: (event) => {
										const featured = event.currentTarget.checked;
										setTerms((current) => current.map((item) => item.id === term.id ? {
											...item,
											featured
										} : item));
									}
								}), "Featured"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 text-sm font-semibold text-primary",
								onClick: () => setTerms((current) => current.filter((item) => item.id !== term.id)),
								children: "Remove"
							})
						]
					}, term.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 text-sm font-semibold text-primary",
					onClick: () => setTerms((current) => [...current, {
						id: newRowId(),
						apy: "",
						months: 12,
						featured: false
					}]),
					children: "Add term"
				})
			]
		}),
		draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border bg-surface p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold tracking-widest text-primary uppercase",
						children: "Certificate overview"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
							label: "Issuer",
							value: draft.issuer,
							onChange: (value) => patch("issuer", value)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
							label: "Structure",
							value: draft.structure,
							onChange: (value) => patch("structure", value)
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border bg-surface p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold tracking-widest text-primary uppercase",
						children: "Key terms"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
							label: "Minimum investment",
							value: draft.minimumInvestment,
							onChange: (value) => patch("minimumInvestment", value)
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block rounded-lg border border-border bg-surface p-5 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Capital protection"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: controlClass + " min-h-24",
						value: draft.capitalProtection,
						onChange: (event) => patch("capitalProtection", event.target.value)
					})]
				})
			]
		}) : null,
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			disabled: pending || !draft,
			className: "mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary hover:bg-action-deep disabled:opacity-60",
			onClick: () => void save(),
			children: pending ? "Saving…" : "Save"
		})
	] });
}
function PromoPanel({ terms }) {
	const [offer, setOffer] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [bonusDraft, setBonusDraft] = (0, import_react.useState)({});
	const termsRef = (0, import_react.useRef)(terms);
	termsRef.current = terms;
	(0, import_react.useEffect)(() => {
		getPromo().then((next) => setOffer(termsRef.current ? alignPromoTerms(next, termsRef.current) : next)).catch(() => setError("The promotional offer could not be loaded."));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!terms) return;
		setOffer((current) => current ? alignPromoTerms(current, terms) : current);
	}, [terms]);
	function patchOffer(key, value) {
		setOffer((current) => current ? {
			...current,
			[key]: value
		} : current);
	}
	function patchTier(id, patch) {
		setOffer((current) => current ? {
			...current,
			tiers: current.tiers.map((tier) => tier.id === id ? {
				...tier,
				...patch
			} : tier)
		} : current);
	}
	function toggleMonth(tier, month) {
		const months = tier.months.includes(month) ? tier.months.filter((item) => item !== month) : [...tier.months, month].sort((a, b) => a - b);
		patchTier(tier.id, { months });
	}
	function setBonus(id, value) {
		if (!/^\d*\.?\d*$/.test(value)) return;
		setBonusDraft((current) => ({
			...current,
			[id]: value
		}));
		if (value === "" || value === ".") return;
		const parsed = Number(value);
		if (Number.isFinite(parsed)) patchTier(id, { bonusPercent: parsed });
	}
	async function save() {
		if (!offer) return;
		setPending(true);
		setNotice("");
		setError("");
		try {
			const tiers = offer.tiers.map((tier) => {
				const text = bonusDraft[tier.id];
				if (text == null) return tier;
				const parsed = Number(text);
				if (text === "" || text === "." || !Number.isFinite(parsed)) throw new Error("Enter a bonus percent, such as 0.75.");
				return {
					...tier,
					bonusPercent: parsed
				};
			});
			await savePromo({ data: {
				...offer,
				tiers
			} });
			setBonusDraft({});
			setOffer(alignPromoTerms(await getPromo(), terms ?? []));
			setNotice("Promotional offer saved.");
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "Could not save the promotional offer.");
		} finally {
			setPending(false);
		}
	}
	function addBand() {
		if (!terms || terms.length === 0) {
			setNotice("");
			setError("Add a certificate term above and save it before creating a promotional offer.");
			return;
		}
		setError("");
		setOffer((current) => current ? {
			...current,
			tiers: [...current.tiers, {
				id: newRowId(),
				minAmount: 1e5,
				maxAmount: 174999,
				bonusPercent: .75,
				months: []
			}]
		} : current);
	}
	if (!offer) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-fg",
		children: error || "Opening the promotional offer…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-2xl font-semibold text-primary",
			children: "Promotional offers"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-fg",
			children: "Set the offer copy, dates, and which certificate terms earn a bonus at each amount."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Introduction"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: controlClass + " min-h-24",
						value: offer.intro,
						onChange: (event) => patchOffer("intro", event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Protection line",
					value: offer.protection,
					onChange: (value) => patchOffer("protection", value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Starts"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							type: "date",
							value: offer.startsOn,
							onChange: (event) => patchOffer("startsOn", event.target.value)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Ends"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							type: "date",
							value: offer.endsOn,
							onChange: (event) => patchOffer("endsOn", event.target.value)
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Fine print"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: controlClass + " min-h-20",
						value: offer.finePrint,
						onChange: (event) => patchOffer("finePrint", event.target.value)
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 grid gap-4",
			children: offer.tiers.map((tier, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-[1fr_1fr_140px_auto] sm:items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
								label: "Minimum",
								value: String(tier.minAmount),
								onChange: (value) => patchTier(tier.id, { minAmount: Number(value) || 0 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
								label: "Maximum",
								value: tier.maxAmount == null ? "" : String(tier.maxAmount),
								onChange: (value) => patchTier(tier.id, { maxAmount: value.trim() === "" ? null : Number(value) || 0 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
								label: "Bonus %",
								value: bonusDraft[tier.id] ?? String(tier.bonusPercent),
								onChange: (value) => setBonus(tier.id, value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 text-sm font-semibold text-primary",
								onClick: () => setOffer({
									...offer,
									tiers: offer.tiers.filter((item) => item.id !== tier.id)
								}),
								children: "Remove"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm font-medium",
						children: ["Current terms for band ", index + 1]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-3",
						children: !terms ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg",
							children: "Loading certificate terms…"
						}) : terms.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg",
							children: "No certificate terms yet. Add one above and save the certificate."
						}) : terms.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "inline-flex min-h-11 items-center gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: tier.months.map(Number).includes(Number(term.months)),
									onChange: () => toggleMonth(tier, Number(term.months))
								}),
								term.months,
								"-month"
							]
						}, term.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-fg",
						children: "Only the terms listed above can be used. Leave maximum empty for an open-ended band, such as $500,000+."
					})
				]
			}, tier.id))
		}),
		offer.tiers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-sm text-fg",
			children: "No amount bands yet. Add one, then tick the current certificate terms."
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "mt-4 text-sm font-semibold text-primary",
			onClick: addBand,
			children: "Add amount band"
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			disabled: pending,
			className: "mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary disabled:opacity-60",
			onClick: () => void save(),
			children: pending ? "Saving…" : "Save offer"
		})
	] });
}
function DeskLoginSettings() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [currentPassword, setCurrentPassword] = (0, import_react.useState)("");
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	async function onSubmit(event) {
		event.preventDefault();
		setError("");
		setNotice("");
		setPending(true);
		try {
			await saveDeskLogin({ data: {
				email,
				currentPassword,
				newPassword
			} });
			setCurrentPassword("");
			setNewPassword("");
			setNotice("Desk login updated.");
		} catch {
			setError("Could not update the desk login. Check the current password.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 max-w-xl rounded-lg border border-border bg-surface p-4",
		onSubmit: (event) => void onSubmit(event),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-primary",
				children: "Desk login"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: "Change the email and password for this desk. Leave the new password blank to keep the current one."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block text-sm font-medium",
					children: "Desk email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "email",
					className: controlClass,
					value: email,
					onChange: (event) => setEmail(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block text-sm font-medium",
					children: "Current password"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "password",
					autoComplete: "current-password",
					className: controlClass,
					value: currentPassword,
					onChange: (event) => setCurrentPassword(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block text-sm font-medium",
					children: "New password"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "password",
					autoComplete: "new-password",
					className: controlClass,
					value: newPassword,
					onChange: (event) => setNewPassword(event.target.value)
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null,
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: pending,
				className: "mt-4 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
				children: pending ? "Saving…" : "Update desk login"
			})
		]
	});
}
function AdminField({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1.5 block text-sm font-medium",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: controlClass,
			value,
			onChange: (event) => onChange(event.target.value)
		})]
	});
}
function SettingsPanel({ section }) {
	const brand = useBrand();
	const [logo, setLogo] = (0, import_react.useState)(brand.logo);
	const [favicon, setFavicon] = (0, import_react.useState)(brand.favicon);
	const [companyName, setCompanyName] = (0, import_react.useState)(brand.companyName);
	const [companyPhone, setCompanyPhone] = (0, import_react.useState)(brand.companyPhone);
	const [companyAddress, setCompanyAddress] = (0, import_react.useState)(brand.companyAddress);
	const [cloudflareCode, setCloudflareCode] = (0, import_react.useState)(brand.cloudflareCode);
	const [cover, setCover] = (0, import_react.useState)(brand.cover);
	const [socialBanner, setSocialBanner] = (0, import_react.useState)(brand.socialBanner);
	const [emailLogo, setEmailLogo] = (0, import_react.useState)(brand.emailLogo);
	const [footerLogo, setFooterLogo] = (0, import_react.useState)(brand.footerLogo);
	const [pdfLogo, setPdfLogo] = (0, import_react.useState)(brand.pdfLogo);
	const [footerText, setFooterText] = (0, import_react.useState)(brand.footerText);
	const [backupEmail, setBackupEmail] = (0, import_react.useState)(brand.backupEmail);
	const [publicDomain, setPublicDomain] = (0, import_react.useState)(brand.publicDomain);
	const [colorAction, setColorAction] = (0, import_react.useState)(brand.colorAction);
	const [colorActionText, setColorActionText] = (0, import_react.useState)(brand.colorActionText || "#ffffff");
	const [colorHeading, setColorHeading] = (0, import_react.useState)(brand.colorHeading);
	const [colorText, setColorText] = (0, import_react.useState)(brand.colorText);
	const [colorLabel, setColorLabel] = (0, import_react.useState)(brand.colorLabel);
	const [colorBorder, setColorBorder] = (0, import_react.useState)(brand.colorBorder);
	const [colorBackground, setColorBackground] = (0, import_react.useState)(brand.colorBackground);
	const [pageBackground, setPageBackground] = (0, import_react.useState)(brand.pageBackground);
	const [wantImage, setWantImage] = (0, import_react.useState)(Boolean(brand.pageBackground?.startsWith("data:image/")));
	const [lastBackupAt, setLastBackupAt] = (0, import_react.useState)(brand.lastBackupAt);
	const [backupPending, setBackupPending] = (0, import_react.useState)(false);
	const [restorePending, setRestorePending] = (0, import_react.useState)(false);
	const [resendKey, setResendKey] = (0, import_react.useState)("");
	const [mailFrom, setMailFrom] = (0, import_react.useState)("");
	const [keyHint, setKeyHint] = (0, import_react.useState)("");
	const [hasKey, setHasKey] = (0, import_react.useState)(false);
	const [smtpKey, setSmtpKey] = (0, import_react.useState)("");
	const [smtpHint, setSmtpHint] = (0, import_react.useState)("");
	const [hasSmtpKey, setHasSmtpKey] = (0, import_react.useState)(false);
	const [smtpPending, setSmtpPending] = (0, import_react.useState)(false);
	const [telegramToken, setTelegramToken] = (0, import_react.useState)("");
	const [telegramChat, setTelegramChat] = (0, import_react.useState)("");
	const [telegramHint, setTelegramHint] = (0, import_react.useState)("");
	const [hasTelegram, setHasTelegram] = (0, import_react.useState)(false);
	const [telegramEnabled, setTelegramEnabled] = (0, import_react.useState)(true);
	const [telegramChats, setTelegramChats] = (0, import_react.useState)([]);
	const [backupSchedule, setBackupSchedule] = (0, import_react.useState)(true);
	const [statusWatch, setStatusWatch] = (0, import_react.useState)(true);
	const [cloudEnabled, setCloudEnabled] = (0, import_react.useState)(false);
	const [cloudProvider, setCloudProvider] = (0, import_react.useState)("r2");
	const [cloudRegion, setCloudRegion] = (0, import_react.useState)("");
	const [cloudBucket, setCloudBucket] = (0, import_react.useState)("");
	const [cloudEndpoint, setCloudEndpoint] = (0, import_react.useState)("");
	const [cloudAccess, setCloudAccess] = (0, import_react.useState)("");
	const [cloudSecret, setCloudSecret] = (0, import_react.useState)("");
	const [cloudAccessHint, setCloudAccessHint] = (0, import_react.useState)("");
	const [cloudSecretHint, setCloudSecretHint] = (0, import_react.useState)("");
	const [hasCloudKeys, setHasCloudKeys] = (0, import_react.useState)(false);
	const [cloudPending, setCloudPending] = (0, import_react.useState)(false);
	const [telegramPending, setTelegramPending] = (0, import_react.useState)(false);
	const [perfexUrl, setPerfexUrl] = (0, import_react.useState)("");
	const [perfexToken, setPerfexToken] = (0, import_react.useState)("");
	const [perfexHint, setPerfexHint] = (0, import_react.useState)("");
	const [hasPerfexToken, setHasPerfexToken] = (0, import_react.useState)(false);
	const [perfexPending, setPerfexPending] = (0, import_react.useState)(false);
	const [mailPending, setMailPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setLogo(brand.logo);
		setFavicon(brand.favicon);
		setCompanyName(brand.companyName);
		setCompanyPhone(brand.companyPhone);
		setCompanyAddress(brand.companyAddress);
		setCloudflareCode(brand.cloudflareCode);
		setCover(brand.cover);
		setSocialBanner(brand.socialBanner);
		setEmailLogo(brand.emailLogo);
		setFooterLogo(brand.footerLogo);
		setPdfLogo(brand.pdfLogo);
		setFooterText(brand.footerText);
		setBackupEmail(brand.backupEmail);
		setPublicDomain(brand.publicDomain);
		setColorAction(brand.colorAction);
		setColorActionText(brand.colorActionText || "#ffffff");
		setColorHeading(brand.colorHeading);
		setColorText(brand.colorText);
		setColorLabel(brand.colorLabel);
		setColorBorder(brand.colorBorder);
		setColorBackground(brand.colorBackground);
		setPageBackground(brand.pageBackground);
		setWantImage(Boolean(brand.pageBackground?.startsWith("data:image/")));
		setLastBackupAt(brand.lastBackupAt);
	}, [
		brand.logo,
		brand.favicon,
		brand.companyName,
		brand.companyPhone,
		brand.companyAddress,
		brand.cloudflareCode,
		brand.cover,
		brand.socialBanner,
		brand.emailLogo,
		brand.footerLogo,
		brand.pdfLogo,
		brand.footerText,
		brand.backupEmail,
		brand.publicDomain,
		brand.lastBackupAt,
		brand.colorAction,
		brand.colorActionText,
		brand.colorHeading,
		brand.colorText,
		brand.colorLabel,
		brand.colorBorder,
		brand.colorBackground,
		brand.pageBackground
	]);
	(0, import_react.useEffect)(() => {
		getMailSetup().then((setup) => {
			setMailFrom(setup.mailFrom);
			setKeyHint(setup.keyHint);
			setHasKey(setup.hasKey);
			setSmtpHint(setup.smtpKeyHint);
			setHasSmtpKey(setup.hasSmtpKey);
			setTelegramHint(setup.telegramHint);
			setTelegramChat(setup.telegramChat);
			setHasTelegram(setup.hasTelegram);
			setTelegramEnabled(setup.telegramEnabled);
			setBackupSchedule(setup.backupSchedule);
			setStatusWatch(setup.statusWatch);
		}).catch(() => void 0);
		getPerfexSetup().then((setup) => {
			setPerfexUrl(setup.url);
			setPerfexHint(setup.tokenHint);
			setHasPerfexToken(setup.hasToken);
		}).catch(() => void 0);
		getCloudSetup().then((setup) => {
			setCloudEnabled(setup.enabled);
			setCloudProvider(setup.provider);
			setCloudRegion(setup.region);
			setCloudBucket(setup.bucket);
			setCloudEndpoint(setup.endpoint);
			setCloudAccessHint(setup.accessHint);
			setCloudSecretHint(setup.secretHint);
			setHasCloudKeys(setup.ready);
		}).catch(() => void 0);
	}, []);
	async function onFile(file, kind) {
		setError("");
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setError("Choose an image file.");
			return;
		}
		const share = kind === "cover" || kind === "socialBanner" || kind === "pageBackground";
		const pdf = kind === "pdfLogo";
		if (!(pdf && (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg"))) && (share || pdf) && file.type !== "image/png" && file.type !== "image/jpeg") {
			setError(pdf ? "Use an SVG, PNG, or JPEG for the PDF logo." : "Use a JPEG or PNG for the cover, social banner, and background.");
			return;
		}
		if (file.size > (share || pdf ? 1e6 : 4e5)) {
			setError(share || pdf ? "Use a JPEG or PNG under 1 MB." : "Use an image under 400 KB.");
			return;
		}
		const dataUrl = await new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve(String(reader.result));
			reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read that file."));
			reader.readAsDataURL(file);
		});
		if (kind === "logo") setLogo(dataUrl);
		else if (kind === "favicon") setFavicon(dataUrl);
		else if (kind === "cover") setCover(dataUrl);
		else if (kind === "emailLogo") setEmailLogo(dataUrl);
		else if (kind === "footerLogo") setFooterLogo(dataUrl);
		else if (kind === "pdfLogo") setPdfLogo(dataUrl);
		else if (kind === "pageBackground") setPageBackground(dataUrl);
		else setSocialBanner(dataUrl);
	}
	async function save() {
		setError("");
		setNotice("");
		setPending(true);
		try {
			await setSiteBrand({ data: {
				logo,
				favicon,
				companyName,
				companyPhone,
				companyAddress,
				cloudflareCode,
				cover,
				socialBanner,
				emailLogo,
				footerLogo,
				pdfLogo,
				footerText,
				backupEmail,
				lastBackupAt,
				publicDomain,
				colorAction,
				colorActionText,
				colorHeading,
				colorText,
				colorLabel,
				colorBorder,
				colorBackground,
				pageBackground
			} });
			await brand.refresh();
			setNotice("Settings updated.");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Could not save settings.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: section === "logos" ? "Logos" : section === "appearance" ? "Appearance" : section === "misc" ? "Misc" : "General"
		}),
		section === "general" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-fg",
				children: "The company name is used in the header, page titles, emails, and certificates."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block text-sm font-medium",
					children: "Company name"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass,
					value: companyName,
					onChange: (event) => setCompanyName(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Company phone"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: companyPhone,
						placeholder: "1-800-000-0000",
						onChange: (event) => setCompanyPhone(event.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-fg",
						children: "Shown in the “We’re here to help” bar on client and lead emails."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block max-w-xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Company address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: controlClass + " min-h-24",
						value: companyAddress,
						placeholder: "123 Market Street\nNew York, NY 10001",
						onChange: (event) => setCompanyAddress(event.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-fg",
						children: "Printed on invoices, receipts, and certificate PDFs."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Public domain"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: publicDomain,
						placeholder: "https://www.example.com",
						onChange: (event) => setPublicDomain(event.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-fg",
						children: "Client emails use this for the Open the investor portal button. Use the public site, not the Vercel address."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskLoginSettings, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-xl rounded-lg border border-danger/40 bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-primary",
						children: "Clear database"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "Deletes applications, clients, leads, investments, invoices, active CDs, and notifications. Settings, rates, advisors, and the desk login stay."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-3 min-h-11 rounded-md border border-danger px-4 py-2 text-sm font-semibold text-danger",
						onClick: () => {
							if (!window.confirm("Clear the database? Applications, clients, investments, invoices, active CDs, and notifications will be deleted. This cannot be undone.")) return;
							setError("");
							setNotice("");
							setPending(true);
							clearDatabase().then(() => setNotice("Database cleared. Settings and the desk login were kept.")).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The database could not be cleared.")).finally(() => setPending(false));
						},
						children: pending ? "Clearing…" : "Clear database"
					})
				]
			})
		] }) : null,
		section === "misc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-fg",
				children: "Mail delivery, the daily database backup, Perfex lead sync, and site analytics."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-xl rounded-lg border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-primary",
						children: "Database backup"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-fg",
						children: [
							"The zip goes to the Telegram chat",
							cloudEnabled ? " and to cloud storage" : "",
							backupSchedule ? " every day at 12:00 UTC on the published server" : "",
							". It is one file and it is not emailed.",
							lastBackupAt ? ` Last backup: ${lastBackupAt.replace("T", " ").slice(0, 16)} UTC.` : " No backup has been sent yet."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 flex min-h-11 items-center gap-2 text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: backupSchedule,
							onChange: (event) => {
								const enabled = event.target.checked;
								setBackupSchedule(enabled);
								setDeskSwitch({ data: {
									key: "backup",
									enabled
								} }).catch(() => {
									setBackupSchedule(!enabled);
									setError("Could not save the backup switch.");
								});
							}
						}), "Send a backup every day"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: backupPending,
						className: "mt-3 min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
						onClick: () => {
							setError("");
							setNotice("");
							setBackupPending(true);
							runDatabaseBackup().then(async (result) => {
								setLastBackupAt(result.at);
								await brand.refresh();
								setNotice(result.cloud === "sent" && result.telegram === "sent" ? "Backup sent to Telegram and cloud storage." : result.cloud === "sent" ? "Backup uploaded to cloud storage." : result.telegram === "sent" ? "Backup sent to Telegram as one file." : result.cloud === "failed" ? result.cloudError || "Cloud storage did not accept the backup." : result.telegram === "failed" ? "Telegram did not accept the backup." : "Save the Telegram bot token and chat id, or turn on cloud storage.");
							}).catch(() => setError("The backup could not be sent.")).finally(() => setBackupPending(false));
						},
						children: backupPending ? "Preparing backup…" : "Send backup now"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Restore a backup"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: ".zip,.sql,application/zip,text/plain",
							className: `${controlClass} mt-1`,
							disabled: restorePending,
							onChange: (event) => {
								const file = event.target.files?.[0];
								event.target.value = "";
								if (!file) return;
								if (!window.confirm("Restore this backup? Current applications, leads, investments, and other saved rows are replaced. The desk login, API keys, and mailbox passwords already on this server stay.")) return;
								setError("");
								setNotice("");
								setRestorePending(true);
								const reader = new FileReader();
								reader.onload = () => {
									const encoded = String(reader.result || "").split(",")[1] || "";
									restoreDatabaseBackup({ data: { file: encoded } }).then((result) => setNotice(`Backup restored. ${result.statements} rows were loaded.`)).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The backup could not be restored.")).finally(() => setRestorePending(false));
								};
								reader.onerror = () => {
									setRestorePending(false);
									setError("The backup file could not be read.");
								};
								reader.readAsDataURL(file);
							}
						})]
					}),
					restorePending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-fg",
						children: "Restoring the backup…"
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-xl rounded-lg border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-primary",
						children: "Cloud storage"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "The same daily zip is uploaded to a private backups folder. Pick the service, paste the bucket and keys, save, then test. Nothing else is installed."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 flex min-h-11 items-center gap-2 text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: cloudEnabled,
							onChange: (event) => {
								const enabled = event.target.checked;
								setCloudEnabled(enabled);
								setDeskSwitch({ data: {
									key: "cloud",
									enabled
								} }).catch(() => {
									setCloudEnabled(!enabled);
									setError("Could not save the cloud backup switch.");
								});
							}
						}), "Upload each backup to cloud storage"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Service"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: controlClass,
							value: cloudProvider,
							onChange: (event) => setCloudProvider(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "r2",
									children: "Cloudflare R2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "spaces",
									children: "DigitalOcean Spaces"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "s3",
									children: "Amazon S3"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "b2",
									children: "Backblaze B2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "wasabi",
									children: "Wasabi"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "github",
									children: "Private GitHub repo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "custom",
									children: "Other S3-compatible"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-fg",
						children: cloudProvider === "github" ? "Create a private repository. GitHub → Settings → Developer settings → Fine-grained tokens. Give that token Contents: Read and write on this repo only, then paste owner/name and the token." : cloudProvider === "r2" ? "R2 → Manage API tokens → Object Read & Write. Paste the Access Key ID, Secret, Account ID, and bucket name." : cloudProvider === "spaces" ? "Spaces → Create a Space, then API → Spaces keys. The region is the one in the Space URL, such as nyc3." : cloudProvider === "s3" ? "Create an IAM user that can put objects in the bucket, then paste the access key and secret." : cloudProvider === "b2" ? "Buckets → App keys. The region is the one in the endpoint, such as us-west-004." : cloudProvider === "wasabi" ? "Wasabi → Access keys. Use the region shown on the bucket, such as us-east-1." : "Use any store that accepts S3 uploads. The endpoint is the host only, like https://s3.example.com."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: cloudProvider === "github" ? "Branch" : cloudProvider === "r2" ? "Account ID" : "Region"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: cloudRegion,
							placeholder: cloudProvider === "github" ? "main" : cloudProvider === "r2" ? "account id" : cloudProvider === "spaces" ? "nyc3" : cloudProvider === "b2" ? "us-west-004" : "us-east-1",
							onChange: (event) => setCloudRegion(event.target.value)
						})]
					}),
					cloudProvider === "custom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Endpoint"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: cloudEndpoint,
							placeholder: "https://s3.example.com",
							onChange: (event) => setCloudEndpoint(event.target.value)
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: cloudProvider === "github" ? "Repository" : "Bucket"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: cloudBucket,
							placeholder: cloudProvider === "github" ? "owner/private-backups" : "account-holding-backups",
							onChange: (event) => setCloudBucket(event.target.value)
						})]
					}),
					cloudProvider === "github" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Access key"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							autoComplete: "off",
							className: controlClass,
							value: cloudAccess,
							placeholder: cloudAccessHint ? `Saved ${cloudAccessHint}` : "Access key",
							onChange: (event) => setCloudAccess(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: cloudProvider === "github" ? "Personal access token" : "Secret key"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							autoComplete: "off",
							className: controlClass,
							value: cloudSecret,
							placeholder: cloudSecretHint ? `Saved ${cloudSecretHint}` : cloudProvider === "github" ? "github_pat_…" : "Secret key",
							onChange: (event) => setCloudSecret(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: cloudPending,
								className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
								onClick: () => {
									setError("");
									setNotice("");
									setCloudPending(true);
									saveCloudSetup({ data: {
										provider: cloudProvider,
										region: cloudRegion,
										bucket: cloudBucket,
										endpoint: cloudEndpoint,
										accessKey: cloudAccess,
										secretKey: cloudSecret
									} }).then((setup) => {
										setCloudProvider(setup.provider);
										setCloudRegion(setup.region);
										setCloudBucket(setup.bucket);
										setCloudEndpoint(setup.endpoint);
										setCloudAccess("");
										setCloudSecret("");
										setCloudAccessHint(setup.accessHint);
										setCloudSecretHint(setup.secretHint);
										setHasCloudKeys(setup.ready);
										setNotice(setup.ready ? "Cloud storage saved. Test the connection before the next backup." : "Cloud storage saved. Finish the fields for this service.");
									}).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "Could not save cloud storage.")).finally(() => setCloudPending(false));
								},
								children: cloudPending ? "Saving…" : "Save connection"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: cloudPending || !hasCloudKeys,
								className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								onClick: () => {
									setError("");
									setNotice("");
									setCloudPending(true);
									testCloudSetup().then(() => setNotice("Connected. A test file was written to backups/connection-test.txt.")).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The connection failed.")).finally(() => setCloudPending(false));
								},
								children: "Test connection"
							}),
							hasCloudKeys ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: cloudPending,
								className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								onClick: () => {
									setError("");
									setNotice("");
									setCloudPending(true);
									saveCloudSetup({ data: {
										provider: cloudProvider,
										region: cloudRegion,
										bucket: cloudBucket,
										endpoint: cloudEndpoint,
										clear: true
									} }).then((setup) => {
										setCloudBucket(setup.bucket);
										setCloudRegion(setup.region);
										setCloudEndpoint(setup.endpoint);
										setCloudAccess("");
										setCloudSecret("");
										setCloudAccessHint(setup.accessHint);
										setCloudSecretHint(setup.secretHint);
										setHasCloudKeys(false);
										setNotice("Cloud keys removed.");
									}).catch(() => setError("Could not remove the cloud keys.")).finally(() => setCloudPending(false));
								},
								children: "Remove keys"
							}) : null
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-xl rounded-lg border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-primary",
						children: "Resend"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "Not used for sending. Client mail goes through SMTP2GO. Desk notices and database backups go to Telegram."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "API key"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							autoComplete: "off",
							className: controlClass,
							value: resendKey,
							placeholder: hasKey ? `Saved ${keyHint}` : "re_...",
							onChange: (event) => setResendKey(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: mailPending,
							className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
							onClick: () => {
								setError("");
								setNotice("");
								setMailPending(true);
								saveMailSetup({ data: {
									apiKey: resendKey,
									mailFrom,
									clearKey: false
								} }).then((setup) => {
									setResendKey("");
									setMailFrom(setup.mailFrom);
									setKeyHint(setup.keyHint);
									setHasKey(setup.hasKey);
									setNotice(setup.hasKey ? "Resend settings saved." : "Resend key cleared. Add an API key only if you still want a backup sender.");
								}).catch(() => setError("Could not save Resend settings. Check the key and from address.")).finally(() => setMailPending(false));
							},
							children: mailPending ? "Saving…" : "Save Resend"
						}), hasKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: mailPending,
							className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
							onClick: () => {
								setError("");
								setNotice("");
								setMailPending(true);
								saveMailSetup({ data: {
									apiKey: "",
									mailFrom,
									clearKey: true
								} }).then((setup) => {
									setResendKey("");
									setKeyHint(setup.keyHint);
									setHasKey(setup.hasKey);
									setNotice("Resend API key removed.");
								}).catch(() => setError("Could not remove the Resend key.")).finally(() => setMailPending(false));
							},
							children: "Remove key"
						}) : null]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-xl rounded-lg border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-primary",
						children: "SMTP2GO"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "Sends advisor letters from each advisor’s verified mailbox, and transactional mail from the company address below. That address must be a verified sender in SMTP2GO. Open tracking uses the same API key."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "API key"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							autoComplete: "off",
							className: controlClass,
							value: smtpKey,
							placeholder: hasSmtpKey ? `Saved ${smtpHint}` : "api-...",
							onChange: (event) => setSmtpKey(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Transactional from address"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: mailFrom,
							placeholder: "Account Holding <notifications@yourdomain.com>",
							onChange: (event) => setMailFrom(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-fg",
						children: "Used for application updates, invoices, payment receipts, desk copies, and the daily backup."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 flex min-h-11 items-center gap-2 text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: statusWatch,
							onChange: (event) => {
								const enabled = event.target.checked;
								setStatusWatch(enabled);
								setDeskSwitch({ data: {
									key: "status",
									enabled
								} }).catch(() => {
									setStatusWatch(!enabled);
									setError("Could not save the status check switch.");
								});
							}
						}), "Check statuses every few minutes"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg",
						children: "SMTP2GO is checked every 5 minutes. A Telegram notice is sent only when a status changes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: smtpPending,
							className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
							onClick: () => {
								setError("");
								setNotice("");
								setSmtpPending(true);
								saveSmtpSetup({ data: {
									apiKey: smtpKey,
									mailFrom,
									clearKey: false
								} }).then((setup) => {
									setSmtpKey("");
									setMailFrom(setup.mailFrom);
									setSmtpHint(setup.smtpKeyHint);
									setHasSmtpKey(setup.hasSmtpKey);
									setNotice(setup.hasSmtpKey ? "SMTP2GO settings saved." : "From address saved. Add the API key to send mail.");
								}).catch(() => setError("Could not save the SMTP2GO API key.")).finally(() => setSmtpPending(false));
							},
							children: smtpPending ? "Saving…" : "Save SMTP2GO"
						}), hasSmtpKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: smtpPending,
							className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
							onClick: () => {
								setError("");
								setNotice("");
								setSmtpPending(true);
								saveSmtpSetup({ data: {
									apiKey: "",
									mailFrom,
									clearKey: true
								} }).then((setup) => {
									setSmtpKey("");
									setSmtpHint(setup.smtpKeyHint);
									setHasSmtpKey(setup.hasSmtpKey);
									setNotice("SMTP2GO API key removed.");
								}).catch(() => setError("Could not remove the SMTP2GO key.")).finally(() => setSmtpPending(false));
							},
							children: "Remove key"
						}) : null]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-xl rounded-lg border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-primary",
						children: "Telegram"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "Desk notices go here instead of email, including a message when an advisor mailbox receives a new email. Database backups are sent here and are not emailed. Create a bot with BotFather, then send the bot a message in the chat that should receive them. The chat id is the number Telegram shows for that chat. Files from an application, a receipt, or a backup are sent with the message."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 flex min-h-11 items-center gap-2 text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: telegramEnabled,
							onChange: (event) => {
								const enabled = event.target.checked;
								setTelegramEnabled(enabled);
								setDeskSwitch({ data: {
									key: "telegram",
									enabled
								} }).catch(() => {
									setTelegramEnabled(!enabled);
									setError("Could not save the Telegram switch.");
								});
							}
						}), "Send desk notices"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Bot token"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							autoComplete: "off",
							className: controlClass,
							value: telegramToken,
							placeholder: hasTelegram ? `Saved ${telegramHint}` : "123456:ABC…",
							onChange: (event) => setTelegramToken(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1.5 block text-sm font-medium",
								children: "Chat id"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: controlClass,
								value: telegramChat,
								placeholder: "-1001234567890",
								onChange: (event) => setTelegramChat(event.target.value)
							}),
							telegramChats.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 flex flex-wrap gap-2",
								children: telegramChats.map((chat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "min-h-9 rounded-full border border-border px-3 text-sm font-semibold text-primary",
									onClick: () => setTelegramChat(chat.id),
									children: [
										chat.label,
										" · ",
										chat.id
									]
								}, chat.id))
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: telegramPending,
								className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
								onClick: () => {
									setError("");
									setNotice("");
									setTelegramPending(true);
									saveTelegramSetup({ data: {
										token: telegramToken,
										chatId: telegramChat,
										clear: false
									} }).then((setup) => {
										setTelegramToken("");
										setTelegramHint(setup.telegramHint);
										setTelegramChat(setup.telegramChat);
										setHasTelegram(setup.hasTelegram);
										setNotice(setup.hasTelegram ? "Telegram settings saved." : "Chat id saved. Add the bot token to send notices.");
									}).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "Could not save Telegram.")).finally(() => setTelegramPending(false));
								},
								children: telegramPending ? "Saving…" : "Save Telegram"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: telegramPending,
								className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								onClick: () => {
									setError("");
									setNotice("");
									setTelegramPending(true);
									lookupTelegramChats({ data: { token: telegramToken } }).then((result) => {
										setTelegramChats(result.chats);
										if (result.chats.length === 1) setTelegramChat(result.chats[0].id);
										setNotice(result.chats.length === 1 ? `Chat id ${result.chats[0].id} is filled in. Press Save Telegram.` : "Press the chat you want, then Save Telegram.");
									}).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The chat id could not be found.")).finally(() => setTelegramPending(false));
								},
								children: "Find chat id"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: telegramPending,
								className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								onClick: () => {
									setError("");
									setNotice("");
									setTelegramPending(true);
									sendTelegramTest().then(() => setNotice("Test message sent to Telegram.")).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The test message could not be sent.")).finally(() => setTelegramPending(false));
								},
								children: "Send test"
							}),
							hasTelegram ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: telegramPending,
								className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								onClick: () => {
									setError("");
									setNotice("");
									setTelegramPending(true);
									saveTelegramSetup({ data: {
										token: "",
										chatId: telegramChat,
										clear: true
									} }).then((setup) => {
										setTelegramToken("");
										setTelegramHint(setup.telegramHint);
										setHasTelegram(setup.hasTelegram);
										setNotice("Telegram bot token removed.");
									}).catch(() => setError("Could not remove the Telegram token.")).finally(() => setTelegramPending(false));
								},
								children: "Remove token"
							}) : null
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-xl rounded-lg border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-primary",
						children: "Perfex API"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "Used by Sync from Perfex on the Leads tab. In Perfex, open Setup → Settings → API and create a token that can read leads."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Site address"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: perfexUrl,
							placeholder: "https://crm.example.com",
							onChange: (event) => setPerfexUrl(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "API token"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							autoComplete: "off",
							className: controlClass,
							value: perfexToken,
							placeholder: hasPerfexToken ? `Saved ${perfexHint}` : "Paste the Perfex API token",
							onChange: (event) => setPerfexToken(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: perfexPending,
							className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
							onClick: () => {
								setError("");
								setNotice("");
								setPerfexPending(true);
								savePerfexSetup({ data: {
									url: perfexUrl,
									token: perfexToken,
									clearToken: false
								} }).then((setup) => {
									setPerfexUrl(setup.url);
									setPerfexToken("");
									setPerfexHint(setup.tokenHint);
									setHasPerfexToken(setup.hasToken);
									setNotice("Perfex API settings saved.");
								}).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "Could not save the Perfex API settings.")).finally(() => setPerfexPending(false));
							},
							children: perfexPending ? "Saving…" : "Save Perfex"
						}), hasPerfexToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: perfexPending,
							className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
							onClick: () => {
								setError("");
								setNotice("");
								setPerfexPending(true);
								savePerfexSetup({ data: {
									url: perfexUrl,
									token: "",
									clearToken: true
								} }).then((setup) => {
									setPerfexUrl(setup.url);
									setPerfexToken("");
									setPerfexHint(setup.tokenHint);
									setHasPerfexToken(setup.hasToken);
									setNotice("Perfex API token removed.");
								}).catch(() => setError("Could not remove the Perfex API token.")).finally(() => setPerfexPending(false));
							},
							children: "Remove token"
						}) : null]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block max-w-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block text-sm font-medium",
					children: "Cloudflare code"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: controlClass + " min-h-28 font-mono text-sm",
					value: cloudflareCode,
					placeholder: "Paste the Cloudflare Web Analytics snippet or token",
					onChange: (event) => setCloudflareCode(event.target.value)
				})]
			})
		] }) : null,
		section === "appearance" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-fg",
				children: "These colors are used for buttons, the words on buttons, headings, text, labels, borders, and the page behind the background picture."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid max-w-3xl gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
						label: "Button",
						value: colorAction,
						onChange: setColorAction
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
						label: "Button text",
						value: colorActionText,
						onChange: setColorActionText
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
						label: "Headings",
						value: colorHeading,
						onChange: setColorHeading
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
						label: "Text",
						value: colorText,
						onChange: setColorText
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
						label: "Labels",
						value: colorLabel,
						onChange: setColorLabel
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
						label: "Borders",
						value: colorBorder,
						onChange: setColorBorder
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSetting, {
						label: "Page background",
						value: colorBackground,
						onChange: setColorBackground
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-xl rounded-lg border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-primary",
						children: "Background picture"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							["pattern", "Built-in pattern"],
							["none", "No background"],
							["image", "Custom picture"]
						].map(([id, label]) => {
							const mode = pageBackground === "none" ? "none" : pageBackground?.startsWith("data:image/") || wantImage ? "image" : "pattern";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (mode === id ? "border-action bg-action text-on-primary" : "border-border text-primary"),
								onClick: () => {
									if (id === "none") {
										setWantImage(false);
										setPageBackground("none");
									} else if (id === "pattern") {
										setWantImage(false);
										setPageBackground(null);
									} else {
										setWantImage(true);
										if (pageBackground === "none") setPageBackground(null);
									}
								},
								children: label
							}, id);
						})
					}),
					pageBackground === "none" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-fg",
						children: "Pages use only the page background color. No picture and no light overlay."
					}) : pageBackground?.startsWith("data:image/") || wantImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSetting, {
							label: "Custom picture",
							hint: "Repeats behind every page, with a light overlay so text stays readable.",
							value: pageBackground?.startsWith("data:image/") ? pageBackground : null,
							wide: true,
							accept: "image/png,image/jpeg",
							onFile: (file) => void onFile(file, "pageBackground"),
							onClear: () => {
								setWantImage(false);
								setPageBackground(null);
							}
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-fg",
						children: "The built-in grey pattern repeats behind every page."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 text-sm font-semibold text-primary",
				onClick: () => {
					setColorAction(DEFAULT_THEME.colorAction);
					setColorActionText(DEFAULT_THEME.colorActionText);
					setColorHeading(DEFAULT_THEME.colorHeading);
					setColorText(DEFAULT_THEME.colorText);
					setColorLabel(DEFAULT_THEME.colorLabel);
					setColorBorder(DEFAULT_THEME.colorBorder);
					setColorBackground(DEFAULT_THEME.colorBackground);
					setPageBackground(null);
					setWantImage(false);
				},
				children: "Reset appearance"
			})
		] }) : null,
		section === "logos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-fg",
				children: "These images replace the wordmark, browser icon, email header, footer, PDF letterhead, application cover, and shared-link image."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSetting, {
						label: "Website logo",
						value: logo,
						onFile: (file) => void onFile(file, "logo"),
						onClear: () => setLogo(null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSetting, {
						label: "PDF logo",
						hint: "Printed on invoices, receipts, and certificate PDFs. Use an SVG so the background stays transparent.",
						value: pdfLogo,
						accept: "image/svg+xml,image/png,image/jpeg",
						onFile: (file) => void onFile(file, "pdfLogo"),
						onClear: () => setPdfLogo(null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSetting, {
						label: "Email header logo",
						hint: "Shown in the email header from your public domain. Use a PNG or JPEG, and set the public domain in General.",
						value: emailLogo,
						onFile: (file) => void onFile(file, "emailLogo"),
						onClear: () => setEmailLogo(null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSetting, {
						label: "Footer logo",
						hint: "Shown in the portal footer. The company name is used if this is empty.",
						value: footerLogo,
						onFile: (file) => void onFile(file, "footerLogo"),
						onClear: () => setFooterLogo(null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSetting, {
						label: "Favicon",
						value: favicon,
						onFile: (file) => void onFile(file, "favicon"),
						onClear: () => setFavicon(null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSetting, {
						label: "App cover",
						hint: "Shown on the application. Also used for the shared link if no banner is set.",
						value: cover,
						wide: true,
						accept: "image/png,image/jpeg",
						onFile: (file) => void onFile(file, "cover"),
						onClear: () => setCover(null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSetting, {
						label: "Social link banner",
						hint: "Image shown when the site link is shared.",
						value: socialBanner,
						wide: true,
						accept: "image/png,image/jpeg",
						onFile: (file) => void onFile(file, "socialBanner"),
						onClear: () => setSocialBanner(null)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block max-w-xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Footer text"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: controlClass + " min-h-28",
						value: footerText,
						placeholder: "FDIC insurance covers the first $250,000 per individual or $500,000 per joint account. Rates and calculator results are illustrations. Early withdrawal penalties may apply.",
						onChange: (event) => setFooterText(event.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-fg",
						children: "Shown under the footer logo. Leave blank to use the standard note."
					})
				]
			})
		] }) : null,
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			disabled: pending,
			className: "mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary hover:bg-action-deep disabled:opacity-60",
			onClick: () => void save(),
			children: pending ? "Saving…" : "Save"
		})
	] });
}
function ColorSetting({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-semibold text-primary",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "color",
				className: "size-9 cursor-pointer rounded border border-border bg-white",
				value: /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#006fcf",
				onChange: (event) => onChange(event.target.value)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: controlClass + " w-28 font-mono",
				value,
				onChange: (event) => onChange(event.target.value)
			})]
		})]
	});
}
function ImageSetting({ label, hint, value, onFile, onClear, wide = false, accept = "image/png,image/jpeg,image/svg+xml,image/webp,image/x-icon" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-border bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-primary",
				children: label
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: hint
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex items-center justify-center overflow-hidden rounded-md border border-border bg-bg " + (wide ? "h-36" : "h-16"),
				children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: value,
					alt: "",
					className: "max-w-full " + (wide ? "h-full w-full object-cover" : "max-h-12 object-contain")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-fg",
					children: "No image"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept,
				className: "mt-3 block w-full text-sm",
				onChange: (event) => onFile(event.target.files?.[0])
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-3 text-sm font-semibold text-primary",
				onClick: onClear,
				children: "Remove"
			})
		]
	});
}
function TransactionsDesk() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [openId, setOpenId] = (0, import_react.useState)("");
	const [fileId, setFileId] = (0, import_react.useState)("");
	const [letter, setLetter] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)("");
	function load() {
		return listTransactions().then(setRows).catch(() => setError("Transactions could not be loaded."));
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	async function preview(id) {
		setError("");
		setNotice("");
		setPending("preview");
		setOpenId(id);
		setLetter(null);
		try {
			setLetter({
				...await previewPaymentReceipt({ data: { id } }),
				kind: "receipt"
			});
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The receipt could not be prepared.");
		} finally {
			setPending("");
		}
	}
	async function previewPortal(id) {
		setError("");
		setNotice("");
		setPending("portal");
		setOpenId(id);
		setLetter(null);
		try {
			setLetter({
				...await previewPortalLetter({ data: { id } }),
				kind: "portal"
			});
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The portal email could not be prepared.");
		} finally {
			setPending("");
		}
	}
	async function send(id) {
		setError("");
		setNotice("");
		setPending("send");
		try {
			await (letter?.kind === "portal" ? sendPortalLetter({ data: { id } }) : sendPaymentReceipt({ data: { id } }));
			setNotice(letter?.kind === "portal" ? "The portal sign-in was sent." : "The receipt was sent.");
			setLetter(null);
			setOpenId("");
			await load();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The receipt could not be sent.");
		} finally {
			setPending("");
		}
	}
	async function openFile(id) {
		setError("");
		setNotice("");
		setPending("file");
		setFileId(id);
		try {
			const { pdf } = await downloadPaymentReceipt({ data: { id } });
			const bytes = Uint8Array.from(atob(pdf), (char) => char.charCodeAt(0));
			const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
			window.open(url, "_blank", "noopener");
			window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The receipt file could not be opened.");
		} finally {
			setPending("");
			setFileId("");
		}
	}
	const open = rows?.find((row) => row.id === openId) || null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Transactions"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-fg",
			children: "Paid certificates. Preview the receipt from the advisor, then send it."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		!rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "Loading…"
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "No paid certificates yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 overflow-x-auto rounded-lg border border-border bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[720px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-border text-xs tracking-wide text-primary uppercase",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Deposit code"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Amount"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Receipt"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-border last:border-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold text-primary",
								children: row.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: row.email
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: row.depositCode || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: row.amount
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
										disabled: pending !== "",
										onClick: () => void openFile(row.id),
										children: pending === "file" && fileId === row.id ? "Opening…" : "Preview receipt file"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
										disabled: pending !== "",
										onClick: () => void preview(row.id),
										children: pending === "preview" && openId === row.id ? "Preparing…" : "Preview receipt"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
										disabled: pending !== "",
										onClick: () => void previewPortal(row.id),
										children: pending === "portal" && openId === row.id ? "Preparing…" : "Preview portal email"
									})
								]
							}), row.receiptSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-fg",
								children: "Already sent"
							}) : null]
						})
					]
				}, row.id)) })]
			})
		}),
		open && letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
				html: letter.html,
				title: letter.subject,
				height: "h-[720px]",
				meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-16 text-[#8c8c8c]",
								children: "From"
							}),
							letter.fromName,
							letter.fromEmail ? ` <${letter.fromEmail}>` : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-16 text-[#8c8c8c]",
							children: "To"
						}), letter.to]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-semibold text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-16 font-normal text-[#8c8c8c]",
							children: "Subject"
						}), letter.subject]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-fg",
						children: letter.attachment ? `Attachment: ${letter.attachment}` : "No attachment"
					})
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: pending !== "",
					onClick: () => void send(open.id),
					children: pending === "send" ? "Sending…" : letter.kind === "portal" ? "Send portal email" : "Send receipt"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
					onClick: () => {
						setLetter(null);
						setOpenId("");
					},
					children: "Close"
				})]
			})]
		}) : null
	] });
}
function InvoicesDesk() {
	const [view, setView] = (0, import_react.useState)("open");
	const [rows, setRows] = (0, import_react.useState)(null);
	const [sent, setSent] = (0, import_react.useState)(null);
	const [presets, setPresets] = (0, import_react.useState)([]);
	const [openId, setOpenId] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	function load() {
		return listFundings().then((next) => setRows(next.filter((row) => row.signed && (row.status === "approved_phone" || row.status === "instructions_sent")))).catch(() => setError("Invoices could not be loaded."));
	}
	function loadSent() {
		return listInvoiceMail().then((next) => setSent(next)).catch(() => setError("Sent invoice emails could not be loaded."));
	}
	function loadPresets() {
		return listInvoicePresets().then(setPresets).catch(() => setPresets([]));
	}
	(0, import_react.useEffect)(() => {
		load();
		loadSent();
		loadPresets();
	}, []);
	async function removeInvoice(id) {
		if (!window.confirm("Remove this invoice and its investment? No email will be sent.")) return;
		setError("");
		try {
			await deleteFunding({ data: { id } });
			await load();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The invoice could not be removed.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold",
				children: "Invoices"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-fg",
				children: "Approve an invoice to generate it and send the transactional email. Preview the advisor letter before it is sent from the advisor mailbox."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border px-4 py-2 text-sm font-semibold " + (view === "open" ? "border-action bg-action text-on-primary" : "border-border text-primary"),
					onClick: () => setView("open"),
					children: "To send"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "min-h-11 rounded-md border px-4 py-2 text-sm font-semibold " + (view === "sent" ? "border-action bg-action text-on-primary" : "border-border text-primary"),
					onClick: () => {
						setView("sent");
						loadSent();
					},
					children: ["Sent", sent ? ` (${sent.length})` : ""]
				})]
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		view === "sent" ? !sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "Loading…"
		}) : sent.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "No invoice emails have been sent yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-3",
			children: sent.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-lg border border-border bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex w-full flex-wrap items-baseline justify-between gap-2 text-left",
					onClick: () => setOpenId((current) => current === item.id ? "" : item.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold text-primary",
						children: item.subject || "Invoice email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-fg",
						children: [
							item.recipient,
							" · ",
							item.createdAt,
							" UTC"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-semibold tracking-wide text-primary uppercase",
						children: [
							item.step === "invoice_advisor" ? "Advisor letter" : "Transactional",
							" · ",
							item.delivery === "sent" ? item.mailStatus || "Sent" : item.delivery || "Logged"
						]
					})]
				}), openId === item.id && item.html ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: item.subject || "Sent letter",
					sandbox: "allow-same-origin",
					className: "mt-4 h-[720px] w-full rounded-md border border-border bg-[#f2f5f8]",
					srcDoc: item.html
				}) : null]
			}, item.id))
		}) : !rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "Loading…"
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "No certificates are waiting for an invoice."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-4",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceCard, {
				row,
				presets,
				onApproved: () => {
					load();
					loadSent();
				},
				onRemove: () => void removeInvoice(row.id),
				onPresetSaved: setPresets
			}, row.id))
		})
	] });
}
function InvoicePresetsSettings() {
	const [presets, setPresets] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		listInvoicePresets().then(setPresets).catch(() => setPresets([]));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Invoice accounts"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-fg",
			children: "Bank accounts used on payment invoices. On an invoice, choose one of these to fill the bank and account fields."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceAccountPresets, {
			presets,
			onChange: setPresets
		})
	] });
}
function blankPreset() {
	return {
		id: "",
		name: "",
		brand: "",
		bankName: "",
		accountName: "",
		beneficiaryAddress: "",
		accountNumber: "",
		routingNumber: ""
	};
}
function InvoiceAccountPresets({ presets, onChange }) {
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	function edit(preset) {
		setError("");
		setDraft({ ...preset });
	}
	async function save(event) {
		event.preventDefault();
		setError("");
		setPending(true);
		try {
			onChange(await saveInvoicePreset({ data: draft }));
			setDraft(null);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The preset could not be saved.");
		} finally {
			setPending(false);
		}
	}
	async function remove(id) {
		setError("");
		setPending(true);
		try {
			onChange(await deleteInvoicePreset({ data: { id } }));
			if (draft?.id === id) setDraft(null);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The preset could not be removed.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 rounded-lg border border-border bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary",
					children: "Saved accounts"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
					onClick: () => edit(blankPreset()),
					children: draft ? "New preset" : "Add account"
				})]
			}),
			presets.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid gap-2",
				children: presets.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold text-primary",
						children: preset.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-fg",
						children: [
							preset.bankName,
							" · ",
							preset.accountNumber
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
							onClick: () => edit(preset),
							children: "Edit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-danger",
							disabled: pending,
							onClick: () => void remove(preset.id),
							children: "Delete"
						})]
					})]
				}, preset.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: "No saved accounts yet."
			}),
			draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				onSubmit: (event) => void save(event),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Preset name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: draft.name,
							placeholder: "American Express",
							onChange: (event) => setDraft((current) => ({
								...current,
								name: event.target.value
							}))
						})]
					}),
					BILLING_FIELDS.filter((field) => [
						"brand",
						"bankName",
						"accountName",
						"beneficiaryAddress",
						"accountNumber",
						"routingNumber"
					].includes(field.key)).map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: field.wide ? "block text-sm sm:col-span-2" : "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: field.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: draft[field.key],
							onChange: (event) => setDraft((current) => ({
								...current,
								[field.key]: event.target.value
							}))
						})]
					}, field.key)),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-danger sm:col-span-2",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
							disabled: pending,
							children: pending ? "Saving…" : draft.id ? "Update preset" : "Save preset"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
							onClick: () => setDraft(null),
							children: "Cancel"
						})]
					})
				]
			}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null
		]
	});
}
var BILLING_FIELDS = [
	{
		key: "brand",
		label: "Header name"
	},
	{
		key: "bankName",
		label: "Bank name"
	},
	{
		key: "accountName",
		label: "Account name"
	},
	{
		key: "beneficiaryAddress",
		label: "Beneficiary address",
		wide: true
	},
	{
		key: "accountNumber",
		label: "Account number"
	},
	{
		key: "routingNumber",
		label: "Routing number"
	},
	{
		key: "crn",
		label: "CRN"
	},
	{
		key: "purpose",
		label: "Purpose of wire"
	},
	{
		key: "contactName",
		label: "Contact name"
	},
	{
		key: "phone",
		label: "Phone"
	},
	{
		key: "fdic",
		label: "FDIC certificate"
	},
	{
		key: "contactAddress",
		label: "Contact address",
		wide: true
	}
];
function InvoiceCard({ row, presets, onApproved, onRemove, onPresetSaved }) {
	const [billing, setBilling] = (0, import_react.useState)(row.billing);
	const [letter, setLetter] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [skipEmail, setSkipEmail] = (0, import_react.useState)(false);
	const [presetName, setPresetName] = (0, import_react.useState)("");
	function setField(key, value) {
		setBilling((current) => ({
			...current,
			[key]: value
		}));
	}
	async function save() {
		setError("");
		setNotice("");
		setPending("save");
		try {
			const result = await saveInvoiceBilling({ data: {
				id: row.id,
				billing
			} });
			setBilling(result.billing);
			setNotice("Billing saved.");
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "Billing could not be saved.");
		} finally {
			setPending("");
		}
	}
	async function approve() {
		setError("");
		setNotice("");
		setPending("approve");
		try {
			await approveInvoice({ data: {
				id: row.id,
				billing,
				skipEmail
			} });
			setNotice(row.status === "instructions_sent" ? "Billing saved." : skipEmail || row.origin === "desk" ? "Invoice generated. No payment invoice email was sent." : "Invoice generated. The client was emailed.");
			onApproved();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The invoice could not be approved.");
		} finally {
			setPending("");
		}
	}
	const generated = row.status === "instructions_sent";
	async function download() {
		setError("");
		setNotice("");
		setPending("pdf");
		try {
			await saveInvoiceBilling({ data: {
				id: row.id,
				billing
			} });
			const { pdf } = await downloadInvoicePdf({ data: { id: row.id } });
			const bytes = Uint8Array.from(atob(pdf), (char) => char.charCodeAt(0));
			const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
			const link = document.createElement("a");
			link.href = url;
			link.download = `payment-invoice-${row.email}.pdf`;
			link.click();
			URL.revokeObjectURL(url);
			setNotice("Preview uses the billing details above. The client does not see it until you approve the invoice.");
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The invoice could not be created.");
		} finally {
			setPending("");
		}
	}
	async function emailAdvisor() {
		setError("");
		setNotice("");
		setPending("preview");
		try {
			const next = await previewAdvisorInvoice({ data: {
				id: row.id,
				billing
			} });
			setLetter(next);
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The letter could not be prepared.");
		} finally {
			setPending("");
		}
	}
	async function sendAdvisorLetter() {
		setError("");
		setNotice("");
		setPending("advisor");
		try {
			await sendAdvisorInvoice({ data: {
				id: row.id,
				billing
			} });
			setLetter(null);
			setNotice("The advisor letter was sent with a link to the invoice PDF.");
			onApproved();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The advisor letter could not be sent.");
		} finally {
			setPending("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-lg border border-border bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold text-primary",
					children: row.signerName || row.email
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg",
					children: [
						row.termLabel || "Certificate",
						" · ",
						row.amount
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg",
				children: row.email
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg",
				children: generated ? "Invoice generated" : "Waiting for approval"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block max-w-xl text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Account preset"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: `${controlClass} mt-1`,
					value: "",
					onChange: (event) => {
						const preset = presets.find((item) => item.id === event.target.value);
						if (preset) setBilling((current) => applyInvoicePreset(current, preset));
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose an account"
					}), presets.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: preset.id,
						children: [
							preset.name,
							" · ",
							preset.bankName,
							" · ",
							preset.accountNumber
						]
					}, preset.id))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: BILLING_FIELDS.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: field.wide ? "block sm:col-span-2" : "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: field.label
					}), field.key === "contactAddress" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: controlClass,
						rows: 2,
						value: billing[field.key],
						onChange: (event) => setField(field.key, event.target.value)
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: billing[field.key],
						onChange: (event) => setField(field.key, event.target.value)
					})]
				}, field.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block min-w-56 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Save these details as a preset"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${controlClass} mt-1`,
						value: presetName,
						placeholder: "Preset name",
						onChange: (event) => setPresetName(event.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
					disabled: pending !== "" || !presetName.trim(),
					onClick: () => {
						setError("");
						setPending("preset");
						saveInvoicePreset({ data: {
							name: presetName,
							...billing
						} }).then((next) => {
							onPresetSaved(next);
							setPresetName("");
							setNotice(`Saved the ${presetName.trim()} account.`);
						}).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The preset could not be saved.")).finally(() => setPending(""));
					},
					children: "Save preset"
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null,
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
						disabled: pending !== "",
						onClick: () => void save(),
						children: pending === "save" ? "Saving…" : "Save billing"
					}),
					!generated && row.origin !== "desk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: skipEmail,
							onChange: (event) => setSkipEmail(event.target.checked)
						}), "Do not send transactional email"]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
						disabled: pending !== "",
						onClick: () => void approve(),
						children: pending === "approve" ? "Saving…" : generated ? "Update invoice" : "Approve invoice"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
						disabled: pending !== "",
						onClick: () => void download(),
						children: pending === "pdf" ? "Creating…" : "Preview PDF"
					}),
					generated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
						disabled: pending !== "",
						onClick: () => void emailAdvisor(),
						children: pending === "preview" ? "Preparing…" : "Preview advisor email"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-danger disabled:opacity-60",
						disabled: pending !== "",
						onClick: onRemove,
						children: "Remove"
					})
				]
			}),
			letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
					html: letter.html,
					title: letter.subject,
					height: "h-[720px]",
					meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block w-16 text-[#8c8c8c]",
									children: "From"
								}),
								letter.fromName,
								letter.fromEmail ? ` <${letter.fromEmail}>` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-16 text-[#8c8c8c]",
								children: "To"
							}), letter.to]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-semibold text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-16 font-normal text-[#8c8c8c]",
								children: "Subject"
							}), letter.subject]
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
						disabled: pending !== "",
						onClick: () => void sendAdvisorLetter(),
						children: pending === "advisor" ? "Sending…" : "Send"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
						onClick: () => setLetter(null),
						children: "Close"
					})]
				})]
			}) : null,
			row.paymentFileName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentReview, {
				id: row.id,
				name: row.paymentFileName,
				canReview: generated,
				onChanged: onApproved
			}) : generated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailPaymentApproval, {
				id: row.id,
				onChanged: onApproved
			}) : null
		]
	});
}
function ActiveCdsDesk() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [offer, setOffer] = (0, import_react.useState)(null);
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	function load() {
		return Promise.all([listFundings(), getPromo()]).then(([next, promo]) => {
			setRows(next.filter((row) => row.status === "payment_approved"));
			setOffer(promo);
		});
	}
	(0, import_react.useEffect)(() => {
		load().catch(() => setError("Active CDs could not be loaded."));
		listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
			className: "text-3xl font-semibold",
			children: ["Active CDs", rows ? ` (${rows.length})` : ""]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-fg",
			children: "Certificates whose payment the advisor confirmed. Add a client who already holds an active CD. An active CD is removed only when the client is deleted."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddExistingCd, {
			rows: rows || [],
			onSaved: (message) => {
				setNotice(message);
				setError("");
				return load();
			}
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		!rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "Loading…"
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "No active certificates yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-3",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActiveCdDeskRow, {
				row,
				offer,
				rows,
				advisors,
				onSent: (message) => setNotice(message),
				onChanged: () => load()
			}, row.id))
		})
	] });
}
function AddExistingCd({ rows, onSaved }) {
	const brand = useBrand();
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [leadQuery, setLeadQuery] = (0, import_react.useState)("");
	const [leads, setLeads] = (0, import_react.useState)([]);
	const [leadId, setLeadId] = (0, import_react.useState)("");
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [advisorId, setAdvisorId] = (0, import_react.useState)(rememberedAdvisor());
	const [openedOn, setOpenedOn] = (0, import_react.useState)("");
	const [asOf, setAsOf] = (0, import_react.useState)(() => localDateInput());
	const [amount, setAmount] = (0, import_react.useState)("");
	const [apy, setApy] = (0, import_react.useState)("");
	const [months, setMonths] = (0, import_react.useState)("");
	const [depositCode, setDepositCode] = (0, import_react.useState)("");
	const [depositNumber, setDepositNumber] = (0, import_react.useState)("");
	const [accountNumber, setAccountNumber] = (0, import_react.useState)("");
	const [referenceNumber, setReferenceNumber] = (0, import_react.useState)("");
	const [savedId, setSavedId] = (0, import_react.useState)("");
	const [styles, setStyles] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
		getEmailStyles().then(setStyles).catch(() => setStyles(null));
	}, []);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	(0, import_react.useEffect)(() => {
		const query = leadQuery.trim();
		const handle = window.setTimeout(() => {
			listCrmLeads({ data: {
				query,
				withEmail: true,
				page: 1
			} }).then((page) => setLeads(page.rows || [])).catch(() => setLeads([]));
		}, 250);
		return () => window.clearTimeout(handle);
	}, [leadQuery]);
	const lead = picked && picked.id === leadId ? picked : leads.find((item) => item.id === leadId) || null;
	const advisor = advisors.find((item) => item.id === advisorId) || null;
	const principal = Number(String(amount).replace(/[^0-9.]/g, ""));
	const ready = lead && advisor && openedOn && asOf && Number.isFinite(principal) && principal > 0 && apy.trim() && Number(months) > 0;
	const holdings = ready ? portfolioHoldings(rows, lead.email, savedId, {
		months: Number(months),
		openedOn,
		apy,
		principal
	}) : [];
	const letter = ready ? cdUpdateLetter({
		leadName: lead.name,
		company: brand.companyName,
		asOf,
		holdings,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone
	}) : null;
	const previewHtml = letter ? applyEmailStyle(letter.html, styles?.advisor || "classic", styles?.colors || null) : "";
	function chooseLead(id) {
		const next = leads.find((item) => item.id === id) || null;
		setLeadId(id);
		setPicked(next);
		setSavedId("");
		if (!next) return;
		setAdvisorId((current) => current || next.advisorId || rememberedAdvisor());
		setAmount((current) => current || next.amount || "");
		const term = String(next.term || "").match(/\d+/)?.[0] || "";
		setMonths((current) => current || term);
	}
	async function save(send) {
		setError("");
		setPending(send ? "send" : "save");
		try {
			const result = await saveExistingActiveCd({ data: {
				id: savedId,
				leadId,
				advisorId,
				openedOn,
				asOf,
				amount,
				apy,
				months: Number(months),
				depositCode,
				depositNumber,
				accountNumber,
				referenceNumber,
				send
			} });
			setSavedId(result.id);
			await onSaved(send ? `Portfolio update sent to ${result.email}.` : `Active CD added for ${result.email}. No email was sent.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The certificate could not be saved.");
		} finally {
			setPending("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-4 rounded-lg border border-border bg-surface p-4",
		onSubmit: (event) => {
			event.preventDefault();
			save(false);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-primary",
				children: "Add an existing client"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: "Use this for someone who is already a client and already holds an active CD. The update lists every active CD for that client. Current value compounds daily from the open date through the as-of date."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Find a lead"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: leadQuery,
							placeholder: "Name or email",
							onChange: (event) => setLeadQuery(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Lead"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: leadId,
							onChange: (event) => chooseLead(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Choose a lead"
								}),
								lead && !leads.some((item) => item.id === lead.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: lead.id,
									children: [
										lead.name,
										" · ",
										lead.email
									]
								}) : null,
								leads.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: item.id,
									children: [
										item.name,
										" · ",
										item.email
									]
								}, item.id))
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Advisor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: advisorId,
							onChange: (event) => setAdvisorId(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Choose an advisor"
							}), advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.name
							}, item.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Date CD opened"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							className: `${controlClass} mt-1`,
							value: openedOn,
							onChange: (event) => setOpenedOn(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "As of"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							className: `${controlClass} mt-1`,
							value: asOf,
							onChange: (event) => setAsOf(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Principal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							inputMode: "decimal",
							placeholder: "575,470.95",
							value: amount,
							onChange: (event) => setAmount(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Rate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							placeholder: "5.125%",
							value: apy,
							onChange: (event) => setApy(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Term, months"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							inputMode: "numeric",
							placeholder: "60",
							value: months,
							onChange: (event) => setMonths(event.target.value.replace(/[^\d]/g, "").slice(0, 3))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Deposit code"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: depositCode,
							onChange: (event) => setDepositCode(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Deposit number"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: depositNumber,
							onChange: (event) => setDepositNumber(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Account number"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: accountNumber,
							onChange: (event) => setAccountNumber(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Reference number"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: referenceNumber,
							onChange: (event) => setReferenceNumber(event.target.value)
						})]
					})
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null,
			letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
				html: previewHtml,
				title: letter.subject,
				height: "h-[640px]",
				meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-14 text-[#8c8c8c]",
							children: "From"
						}), advisor?.mailbox ? `${advisor.name} <${advisor.mailbox}>` : advisor?.name || "Advisor"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-14 text-[#8c8c8c]",
							children: "To"
						}), `${lead.name} <${lead.email}>`]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-semibold text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-14 font-normal text-[#8c8c8c]",
							children: "Subject"
						}), letter.subject]
					})
				] })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: "Choose the lead, advisor, open date, principal, rate, and term to preview the update."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
					disabled: Boolean(pending),
					children: pending === "save" ? "Saving…" : savedId ? "Update active CD" : "Add active CD"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: Boolean(pending) || !letter,
					onClick: () => void save(true),
					children: pending === "send" ? "Sending…" : "Send current update"
				})]
			})
		]
	});
}
function localDateInput() {
	const now = /* @__PURE__ */ new Date();
	return (/* @__PURE__ */ new Date(now.getTime() - now.getTimezoneOffset() * 6e4)).toISOString().slice(0, 10);
}
function portfolioHoldings(rows, email, savedId, current) {
	const address = String(email || "").trim().toLowerCase();
	return [...(rows || []).flatMap((row) => {
		if (String(row.email || "").trim().toLowerCase() !== address || row.id === savedId) return [];
		const term = Number(String(row.termLabel || "").match(/(\d+)-month/)?.[1] || 0);
		const principal = Number(String(row.amount || "").replace(/[^0-9.]/g, ""));
		const rate = row.finalApy || String(row.termLabel || "").match(/([\d.]+)%/)?.[1] || "";
		if (!term || !Number.isFinite(principal) || principal <= 0) return [];
		return [{
			months: term,
			openedOn: row.createdAt,
			apy: rate,
			principal
		}];
	}), ...current ? [current] : []].sort((a, b) => String(a.openedOn).localeCompare(String(b.openedOn)));
}
function ActiveCdDeskRow({ row, offer, rows, advisors, onSent, onChanged }) {
	const brand = useBrand();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [review, setReview] = (0, import_react.useState)(false);
	const [asOf, setAsOf] = (0, import_react.useState)(localDateInput);
	const [advisorId, setAdvisorId] = (0, import_react.useState)(row.advisorId || rememberedAdvisor());
	const [depositCode, setDepositCode] = (0, import_react.useState)(row.depositCode || "");
	const [depositNumber, setDepositNumber] = (0, import_react.useState)(row.depositNumber || "");
	const [accountNumber, setAccountNumber] = (0, import_react.useState)(row.accountNumber || "");
	const [referenceNumber, setReferenceNumber] = (0, import_react.useState)(row.referenceNumber || "");
	const [codesError, setCodesError] = (0, import_react.useState)("");
	const [codesPending, setCodesPending] = (0, import_react.useState)(false);
	const [styles, setStyles] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (review) getEmailStyles().then(setStyles).catch(() => setStyles(null));
	}, [review]);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	const months = Number(row.termLabel.match(/(\d+)-month/)?.[1] ?? 0);
	const base = parseApy(row.termLabel);
	const amount = Number(row.amount.replace(/[^0-9.]/g, ""));
	const bonus = !row.finalApy && offer ? matchTier(offer, months, amount) : null;
	const finalRate = row.finalApy ? parseApy(row.finalApy) : base + (bonus ? bonus.bonusPercent / 100 : 0);
	const finalPercent = finalRate * 100;
	const finalApy = row.finalApy || (base ? `${finalPercent.toFixed(Math.round(finalPercent * 1e3) % 10 === 0 ? 2 : 3)}%` : "—");
	const promo = row.promoApy || (bonus ? formatBonus(bonus.bonusPercent) : "—");
	const payout = Number.isFinite(amount) && months ? amount * Math.pow(1 + finalRate, months / 12) : 0;
	const matures = addMonths(row.createdAt, months);
	const facts = [
		["Client", row.signerName || row.email],
		["Email", row.email],
		["Issuer", row.issuer],
		["Structure", row.structure],
		["Amount", row.amount],
		["Term", months ? `${months} months` : row.termLabel],
		["Base APY", row.termLabel.match(/([\d.]+%)/)?.[1] ?? "—"],
		["Promo APY", promo],
		["Final APY", finalApy],
		["Expected payout", payout ? payout.toLocaleString("en-US", {
			style: "currency",
			currency: "USD",
			maximumFractionDigits: 0
		}) : "—"],
		["Issue date", row.createdAt],
		["Matures", matures],
		["Confirmation date", row.confirmedOn],
		["Deposit code", row.depositCode],
		["Deposit number", row.depositNumber],
		["Account number", row.accountNumber],
		["Reference number", row.referenceNumber],
		["Interest rate", "Fixed"],
		["Compounding", "Daily"],
		["Callable feature", "Non-callable"],
		["Minimum", row.minimumInvestment],
		["Capital protection", row.capitalProtection],
		["Advisor", row.advisorName ? `${row.advisorName}${row.advisorPhone ? ` · ${row.advisorPhone}` : ""}` : "—"],
		["Signed", row.signerName ? `${row.signerName}${row.signedOn ? ` · ${row.signedOn}` : ""}` : "Not signed"],
		["Contact", row.contactBy === "email" ? "Email only" : row.contactPhone || "—"],
		["Wire confirmation", row.paymentFileName || "—"]
	];
	const advisor = advisors.find((item) => item.id === (advisorId || row.advisorId)) || null;
	const holdings = review ? portfolioHoldings(rows, row.email, "", null) : [];
	const letter = review && advisor && holdings.length ? cdUpdateLetter({
		leadName: row.signerName || row.email,
		company: brand.companyName,
		asOf,
		holdings,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone
	}) : null;
	const previewHtml = letter ? applyEmailStyle(letter.html, styles?.advisor || "classic", styles?.colors || null) : "";
	async function sendUpdate() {
		setError("");
		setPending(true);
		try {
			const result = await sendActiveCdUpdate({ data: {
				id: row.id,
				asOf,
				advisorId: advisor?.id || row.advisorId || ""
			} });
			setReview(false);
			onSent(`Portfolio update sent to ${result.email}.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The update could not be sent.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-lg border border-border bg-surface",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex w-full items-center gap-3 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex min-w-0 flex-1 items-center gap-3 text-left",
					"aria-expanded": open,
					onClick: () => setOpen((value) => !value),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold text-primary",
								children: row.signerName || row.email
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-0.5 block text-sm text-fg",
								children: [
									row.termLabel || row.name,
									" · ",
									row.amount,
									" · opened ",
									row.createdAt
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden text-sm text-fg sm:block",
							children: row.advisorName || "No advisor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
							className: "size-4 shrink-0 text-primary transition-transform " + (open ? "rotate-180" : ""),
							"aria-hidden": "true"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 shrink-0 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
					onClick: () => {
						setReview((value) => !value);
						setError("");
					},
					children: review ? "Hide update" : "Send update"
				})]
			}),
			review ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "As of"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								className: `${controlClass} mt-1`,
								value: asOf,
								onChange: (event) => setAsOf(event.target.value)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Advisor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: `${controlClass} mt-1`,
								value: advisorId || row.advisorId || "",
								onChange: (event) => setAdvisorId(event.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Choose an advisor"
								}), advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: item.id,
									children: item.name
								}, item.id))]
							})]
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-danger",
						children: error
					}) : null,
					letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
						html: previewHtml,
						title: letter.subject,
						height: "h-[640px]",
						meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block w-14 text-[#8c8c8c]",
									children: "From"
								}), advisor.mailbox ? `${advisor.name} <${advisor.mailbox}>` : advisor.name]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block w-14 text-[#8c8c8c]",
									children: "To"
								}), `${row.signerName || row.email} <${row.email}>`]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-semibold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block w-14 font-normal text-[#8c8c8c]",
									children: "Subject"
								}), letter.subject]
							})
						] })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-fg",
						children: "Choose an advisor to preview the portfolio update."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
						disabled: pending || !letter,
						onClick: () => void sendUpdate(),
						children: pending ? "Sending…" : "Send current update"
					})
				]
			}) : null,
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "Deposit code"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: `${controlClass} mt-1`,
									value: depositCode,
									onChange: (event) => setDepositCode(event.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "Deposit number"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: `${controlClass} mt-1`,
									value: depositNumber,
									onChange: (event) => setDepositNumber(event.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "Account number"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: `${controlClass} mt-1`,
									value: accountNumber,
									onChange: (event) => setAccountNumber(event.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "Reference number"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: `${controlClass} mt-1`,
									value: referenceNumber,
									onChange: (event) => setReferenceNumber(event.target.value)
								})]
							})
						]
					}),
					codesError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-danger",
						children: codesError
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-3 min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
						disabled: codesPending,
						onClick: () => {
							setCodesError("");
							setCodesPending(true);
							updateActiveCdReferences({ data: {
								id: row.id,
								depositCode,
								depositNumber,
								accountNumber,
								referenceNumber
							} }).then(() => onChanged()).catch((caught) => setCodesError(caught instanceof Error && caught.message ? caught.message : "The reference numbers could not be saved.")).finally(() => setCodesPending(false));
						},
						children: codesPending ? "Saving…" : "Save reference numbers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-4 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3",
						children: facts.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b border-border px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-[11px] font-semibold tracking-wide text-heading uppercase",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm text-fg",
								children: value || "—"
							})]
						}, label))
					})
				]
			}) : null
		]
	});
}
function addMonths(iso, months) {
	const [year, month, day] = iso.split("-").map(Number);
	if (!year || !month || !day || !months) return "—";
	return new Date(Date.UTC(year, month - 1 + months, day)).toISOString().slice(0, 10);
}
function CreateClientInvestment({ advisors, onCreated }) {
	const [clients, setClients] = (0, import_react.useState)([]);
	const [terms, setTerms] = (0, import_react.useState)([]);
	const [offer, setOffer] = (0, import_react.useState)(null);
	const [email, setEmail] = (0, import_react.useState)("");
	const [termId, setTermId] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [advisorId, setAdvisorId] = (0, import_react.useState)(rememberedAdvisor());
	const [skipEmail, setSkipEmail] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		Promise.all([
			listApplications(),
			getCdTerms(),
			getPromo()
		]).then(([applications, nextTerms, promo]) => {
			const choices = [];
			const seen = /* @__PURE__ */ new Set();
			for (const row of applications) {
				if (row.status !== "approved" && row.status !== "pending" && row.status !== "hold") continue;
				const address = (row.email || "").trim().toLowerCase();
				if (!address || seen.has(address)) continue;
				seen.add(address);
				choices.push(row);
			}
			choices.sort((a, b) => (a.applicantName || "").localeCompare(b.applicantName || ""));
			setClients(choices);
			setTerms(nextTerms);
			setOffer(promo);
		}).catch(() => setError("Clients and terms could not be loaded."));
	}, []);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	const promoSet = new Set(promoMonths(offer || { tiers: [] }));
	const selected = terms.find((term) => term.id === termId);
	async function create() {
		setError("");
		if (!email) {
			setError("Choose a client.");
			return;
		}
		if (!selected) {
			setError("Choose a certificate term.");
			return;
		}
		const message = dollarInputError(amount, promoSet.has(selected.months));
		if (message) {
			setError(message);
			return;
		}
		setPending(true);
		try {
			const result = await createClientFunding({ data: {
				email,
				termId,
				amount,
				advisorId,
				skipEmail
			} });
			setAmount("");
			onCreated(`${result.term} · ${result.amount} opened for ${result.email}. Ready for an invoice. ${result.emailed ? "The client was emailed." : "No email was sent."}`);
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The investment could not be created.");
		}
		setPending(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-4 rounded-lg border border-border bg-surface p-4",
		onSubmit: (event) => {
			event.preventDefault();
			create();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-primary",
				children: "Create an investment"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: "Opens a certificate and marks it ready for an invoice. A submitted application can be invoiced before it is approved. A signature on the application is used when one exists, and is not required. The client is emailed from the advisor, not the transactional mailbox."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Client"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: email,
							onChange: (event) => setEmail(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Choose a client"
							}), clients.map((client) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: client.email,
								children: [
									client.applicantName,
									" · ",
									client.email,
									client.status === "approved" ? "" : " · Submitted"
								]
							}, client.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Term"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: termId,
							onChange: (event) => setTermId(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Choose a term"
							}), terms.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: term.id,
								children: [
									term.months,
									"-month · ",
									term.apy,
									promoSet.has(term.months) ? " · promotional" : ""
								]
							}, term.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Amount"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								inputMode: "decimal",
								placeholder: "100,000",
								value: amount,
								onChange: (event) => setAmount(event.target.value)
							}),
							selected && promoSet.has(selected.months) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-xs text-fg",
								children: "Promotional certificates start at $100,000. Enter 100000 or 100,000."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-xs text-fg",
								children: "Enter 100000 or 100,000. A comma must separate thousands."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Advisor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: advisorId,
							onChange: (event) => setAdvisorId(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Unassigned"
							}), advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: advisor.id,
								children: advisor.name
							}, advisor.id))]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 flex items-start gap-2 text-sm text-fg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1",
					checked: skipEmail,
					onChange: (event) => setSkipEmail(event.target.checked)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Do not send the advisor email" })]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
				disabled: pending,
				children: pending ? "Creating…" : "Create investment"
			})
		]
	});
}
function FundingDesk() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	function load() {
		return Promise.all([listFundings(), listAdvisors()]).then(([nextRows, nextAdvisors]) => {
			setRows(nextRows);
			setAdvisors(nextAdvisors);
		});
	}
	(0, import_react.useEffect)(() => {
		load().catch((caught) => setError(caught instanceof Error ? caught.message : "Investments could not be loaded."));
	}, []);
	async function save(row, status, advisorId, codes) {
		setError("");
		setNotice("");
		try {
			await updateFunding({ data: {
				id: row.id,
				status,
				advisorId,
				...codes
			} });
			await load();
			setNotice("Investment updated.");
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "Could not update this investment.");
		}
	}
	async function remove(id) {
		if (!window.confirm("Remove this investment and its invoice? No email will be sent.")) return;
		setError("");
		setNotice("");
		try {
			await deleteFunding({ data: { id } });
			await load();
			setNotice("Investment removed. No email was sent.");
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The investment could not be removed.");
		}
	}
	async function reload() {
		setError("");
		try {
			await load();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "Investments could not be loaded.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Client investments"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-fg",
			children: "Create a signed certificate for an approved client, or update one already in progress."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateClientInvestment, {
			advisors,
			onCreated: (message) => {
				setNotice(message);
				load();
			}
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		!rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "Loading…"
		}) : rows.filter((row) => row.status !== "payment_approved" && row.status !== "cancelled" && (row.signed || row.origin === "desk")).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "No investments in progress."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-3",
			children: rows.filter((row) => row.status !== "payment_approved" && row.status !== "cancelled" && (row.signed || row.origin === "desk")).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundingRow, {
				row,
				advisors,
				onSave: save,
				onReload: () => void reload(),
				onRemove: () => void remove(row.id)
			}, row.id))
		})
	] });
}
function FundingRow({ row, advisors, onSave, onReload, onRemove }) {
	const [status, setStatus] = (0, import_react.useState)(row.status);
	const [advisorId, setAdvisorId] = (0, import_react.useState)(row.advisorId);
	const [depositCode, setDepositCode] = (0, import_react.useState)(row.depositCode);
	const [depositNumber, setDepositNumber] = (0, import_react.useState)(row.depositNumber);
	const [accountNumber, setAccountNumber] = (0, import_react.useState)(row.accountNumber);
	const [referenceNumber, setReferenceNumber] = (0, import_react.useState)(row.referenceNumber);
	const [amount, setAmount] = (0, import_react.useState)(row.amount);
	const [openedOn, setOpenedOn] = (0, import_react.useState)(row.createdAt);
	(0, import_react.useEffect)(() => {
		setStatus(row.status);
		setAdvisorId(row.advisorId);
		setDepositCode(row.depositCode);
		setDepositNumber(row.depositNumber);
		setAccountNumber(row.accountNumber);
		setReferenceNumber(row.referenceNumber);
		setAmount(row.amount);
		setOpenedOn(row.createdAt);
	}, [row]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-md border border-border bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold text-primary",
				children: row.signerName || row.email
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-fg",
				children: [
					row.signerName ? row.email : "",
					row.signerName ? " · " : "",
					row.termLabel || row.name
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-fg",
				children: [
					row.amount,
					" · ",
					row.createdAt,
					row.origin === "desk" ? " · Opened from the desk" : "",
					!row.signed ? " · Terms not signed" : row.status === "pending" ? " · Pending call/email" : " · Terms signed",
					row.contactBy === "email" ? " · Do not call. Use email." : ""
				]
			}),
			row.contactBy === "email" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm font-semibold text-primary",
				children: "Do not call. Use email."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-fg",
				children: ["Call ", row.contactPhone || "the number on the application"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Advisor"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${controlClass} mt-1`,
						value: advisorId,
						onChange: (event) => setAdvisorId(event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Unassigned"
						}), advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: advisor.id,
							children: [advisor.name, advisor.phone ? ` · ${advisor.phone}` : ""]
						}, advisor.id))]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${controlClass} mt-1`,
						value: status,
						onChange: (event) => setStatus(event.target.value),
						children: [
							row.status === "instructions_sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "instructions_sent",
								children: "Invoice created"
							}) : null,
							row.status === "pending" || row.status === "approved_phone" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "pending",
								children: "Pending call/email"
							}) : null,
							row.status === "pending" || row.status === "approved_phone" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "approved_phone",
								children: "Approved by phone"
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "cancelled",
								children: "Cancelled"
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
						label: "Amount",
						value: amount,
						onChange: setAmount
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							type: "date",
							value: openedOn,
							onChange: (event) => setOpenedOn(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
						label: "Deposit code",
						value: depositCode,
						onChange: setDepositCode
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
						label: "Deposit number",
						value: depositNumber,
						onChange: setDepositNumber
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
						label: "Account number",
						value: accountNumber,
						onChange: setAccountNumber
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
						label: "Reference number",
						value: referenceNumber,
						onChange: setReferenceNumber
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-fg",
				children: "Deposit code is CD- plus 4 letters and 4 digits. Deposit number is DN, the date, and 4 letters. Account number is 12 digits. Reference is W plus 4 letters and 3 digits."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary",
					onClick: () => onSave(row, status, advisorId, {
						depositCode,
						depositNumber,
						accountNumber,
						referenceNumber,
						amount,
						openedOn
					}),
					children: "Save"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-danger",
					onClick: onRemove,
					children: "Remove"
				})]
			}),
			row.paymentFileName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentReview, {
				id: row.id,
				name: row.paymentFileName,
				canReview: row.status === "instructions_sent",
				onChanged: onReload
			}) : row.status === "instructions_sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailPaymentApproval, {
				id: row.id,
				onChanged: onReload
			}) : null
		]
	});
}
function TransferReceivedMail({ id }) {
	const [letter, setLetter] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)("");
	async function preview() {
		setPending("preview");
		setError("");
		try {
			setLetter(await previewTransferReceived({ data: { id } }));
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The letter could not be prepared.");
		} finally {
			setPending("");
		}
	}
	async function send() {
		setPending("send");
		setError("");
		try {
			await sendTransferReceived({ data: { id } });
			setLetter(null);
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The transfer-received email could not be sent.");
		} finally {
			setPending("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary disabled:opacity-60",
			disabled: pending !== "",
			onClick: () => void preview(),
			children: pending === "preview" ? "Preparing…" : "Preview transfer email"
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 basis-full text-danger",
			children: error
		}) : null,
		letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "basis-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
				html: letter.html,
				title: letter.subject,
				height: "h-[720px]",
				meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-16 text-[#8c8c8c]",
								children: "From"
							}),
							letter.fromName,
							letter.fromEmail ? ` <${letter.fromEmail}>` : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-16 text-[#8c8c8c]",
							children: "To"
						}), letter.to]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-semibold text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-16 font-normal text-[#8c8c8c]",
							children: "Subject"
						}), letter.subject]
					})
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary disabled:opacity-60",
					disabled: pending !== "",
					onClick: () => void send(),
					children: pending === "send" ? "Sending…" : "Send"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary",
					onClick: () => setLetter(null),
					children: "Close"
				})]
			})]
		}) : null
	] });
}
function EmailPaymentApproval({ id, onChanged }) {
	const [letter, setLetter] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)("");
	async function preview() {
		setPending("preview");
		setError("");
		try {
			setLetter({
				...await previewEmailedReceipt({ data: { id } }),
				kind: "receipt",
				attachment: "payment-receipt.pdf"
			});
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The receipt could not be prepared.");
		} finally {
			setPending("");
		}
	}
	async function previewFile() {
		setPending("file");
		setError("");
		try {
			const { pdf } = await previewReceiptFile({ data: { id } });
			const bytes = Uint8Array.from(atob(pdf), (char) => char.charCodeAt(0));
			const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
			window.open(url, "_blank", "noopener");
			window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The receipt file could not be opened.");
		} finally {
			setPending("");
		}
	}
	async function previewPortal() {
		setPending("portal");
		setError("");
		setLetter(null);
		try {
			setLetter({
				...await previewPortalLetter({ data: { id } }),
				kind: "portal"
			});
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The portal email could not be prepared.");
		} finally {
			setPending("");
		}
	}
	async function send() {
		setPending("send");
		setError("");
		try {
			if (letter?.kind === "portal") await sendPortalLetter({ data: { id } });
			else await sendEmailedReceipt({ data: { id } });
			setLetter(null);
			if (letter?.kind !== "portal") onChanged();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The email could not be sent.");
		} finally {
			setPending("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 border-t border-border pt-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-fg",
			children: "No portal upload yet. Preview the receipt, then send it from the advisor. The certificate becomes active when the receipt is sent."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex flex-wrap gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransferReceivedMail, { id }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary disabled:opacity-60",
					disabled: pending !== "",
					onClick: () => void previewFile(),
					children: pending === "file" ? "Opening…" : "Preview receipt file"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary disabled:opacity-60",
					disabled: pending !== "",
					onClick: () => void preview(),
					children: pending === "preview" ? "Preparing…" : "Preview receipt"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary disabled:opacity-60",
					disabled: pending !== "",
					onClick: () => void previewPortal(),
					children: pending === "portal" ? "Preparing…" : "Preview portal email"
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 basis-full text-danger",
					children: error
				}) : null,
				letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "basis-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
						html: letter.html,
						title: letter.subject,
						height: "h-[720px]",
						meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block w-16 text-[#8c8c8c]",
										children: "From"
									}),
									letter.fromName,
									letter.fromEmail ? ` <${letter.fromEmail}>` : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block w-16 text-[#8c8c8c]",
									children: "To"
								}), letter.to]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-semibold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block w-16 font-normal text-[#8c8c8c]",
									children: "Subject"
								}), letter.subject]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-fg",
								children: letter.attachment ? `Attachment: ${letter.attachment}` : "No attachment. Sending this does not mark the certificate paid."
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary disabled:opacity-60",
							disabled: pending !== "",
							onClick: () => void send(),
							children: pending === "send" ? "Sending…" : letter.kind === "portal" ? "Send portal email" : "Send receipt"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary",
							onClick: () => setLetter(null),
							children: "Close"
						})]
					})]
				}) : null
			]
		})]
	});
}
function openDataFile(file, name) {
	const [meta, data] = file.split(",");
	const mime = meta.match(/data:(.*);base64/)?.[1] ?? "application/octet-stream";
	const bytes = Uint8Array.from(atob(data), (char) => char.charCodeAt(0));
	const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
	const link = document.createElement("a");
	link.href = url;
	link.target = "_blank";
	link.download = name;
	link.click();
	window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function PaymentReview({ id, name, canReview, onChanged }) {
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)("");
	async function open() {
		setError("");
		try {
			const file = await getPaymentFile({ data: { id } });
			openDataFile(file.file, file.fileName);
		} catch {
			setError("The confirmation could not be opened.");
		}
	}
	async function approve() {
		setPending("approve");
		setError("");
		try {
			await approvePayment({ data: { id } });
			onChanged();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The payment could not be approved.");
			setPending("");
		}
	}
	async function reject() {
		if (!window.confirm("Reject this wire confirmation? The client is asked to upload another file.")) return;
		setPending("reject");
		setError("");
		try {
			await rejectPayment({ data: { id } });
			onChanged();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The confirmation could not be rejected.");
			setPending("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 border-t border-border pt-3 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-fg",
				children: ["Wire confirmation: ", name]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary",
					onClick: () => void open(),
					children: "View confirmation"
				}), canReview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransferReceivedMail, { id }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary disabled:opacity-60",
						disabled: pending !== "",
						onClick: () => void approve(),
						children: pending === "approve" ? "Approving…" : "Approve payment"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-danger disabled:opacity-60",
						disabled: pending !== "",
						onClick: () => void reject(),
						children: pending === "reject" ? "Rejecting…" : "Reject file"
					})
				] }) : null]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-danger",
				children: error
			}) : null
		]
	});
}
function PromoRateChecks({ terms, selected, onToggle }) {
	if (!terms.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-fg",
		children: "No promotional terms are set."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		className: "grid gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
			className: "text-sm font-semibold text-primary",
			children: "Promotional terms in this email"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-x-4 gap-y-1",
			children: terms.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex min-h-11 items-center gap-2 text-sm text-fg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: selected.includes(term.months),
						onChange: () => onToggle(term.months)
					}),
					term.months,
					"-month · ",
					term.apy
				]
			}, term.months))
		})]
	});
}
function rememberedAdvisor() {
	try {
		return sessionStorage.getItem("desk-last-advisor") || "";
	} catch {
		return "";
	}
}
function rememberAdvisor(id) {
	const value = String(id || "").trim();
	if (!value) return;
	try {
		sessionStorage.setItem("desk-last-advisor", value);
	} catch {}
}
function LeadsPanel({ focus, onFocusUsed, lockedAdvisorId = "" }) {
	const brand = useBrand();
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [terms, setTerms] = (0, import_react.useState)([]);
	const [offer, setOffer] = (0, import_react.useState)(null);
	const [advisorId, setAdvisorId] = (0, import_react.useState)(lockedAdvisorId || rememberedAdvisor());
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [cc, setCc] = (0, import_react.useState)("");
	const [leadQuery, setLeadQuery] = (0, import_react.useState)("");
	const [leadOptions, setLeadOptions] = (0, import_react.useState)([]);
	const [pickedLeads, setPickedLeads] = (0, import_react.useState)([]);
	const [previewIndex, setPreviewIndex] = (0, import_react.useState)(0);
	const previewFrame = (0, import_react.useRef)(null);
	const mailHead = (0, import_react.useRef)(null);
	const [shotStatus, setShotStatus] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [copy, setCopy] = (0, import_react.useState)(null);
	const [ratePick, setRatePick] = (0, import_react.useState)(null);
	const [kind, setKind] = (0, import_react.useState)("rates");
	const [dealProcess, setDealProcess] = (0, import_react.useState)("assisted");
	const [termMonths, setTermMonths] = (0, import_react.useState)("");
	const [exclusiveMonths, setExclusiveMonths] = (0, import_react.useState)("");
	const [exclusiveRate, setExclusiveRate] = (0, import_react.useState)("");
	const [cdarsRates, setCdarsRates] = (0, import_react.useState)([
		{
			months: 1,
			apy: ""
		},
		{
			months: 3,
			apy: ""
		},
		{
			months: 6,
			apy: ""
		},
		{
			months: 12,
			apy: ""
		}
	]);
	const [brokeredOffers, setBrokeredOffers] = (0, import_react.useState)([]);
	const [appCopy, setAppCopy] = (0, import_react.useState)(null);
	const [extCopy, setExtCopy] = (0, import_react.useState)(null);
	const [exclusiveCopy, setExclusiveCopy] = (0, import_react.useState)(null);
	const [htrCopy, setHtrCopy] = (0, import_react.useState)(null);
	const [followCopy, setFollowCopy] = (0, import_react.useState)(null);
	const [reminderCopy, setReminderCopy] = (0, import_react.useState)(null);
	const [promoCode] = (0, import_react.useState)(makePromoCode);
	const [origin, setOrigin] = (0, import_react.useState)("");
	const [emailStyles, setEmailStyles] = (0, import_react.useState)({
		advisor: "classic",
		transactional: "classic",
		colors: { ...DEFAULT_EMAIL_COLORS }
	});
	(0, import_react.useEffect)(() => {
		if (!focus) return;
		setKind(focus.kind || "promo");
		setName(focus.lead.name || "");
		setEmail(focus.lead.email || "");
		const months = String(focus.lead.term || "").match(/\d+/)?.[0] || "";
		if (months) setTermMonths(months);
		if (focus.lead.advisorId) setAdvisorId(focus.lead.advisorId);
		setDealProcess(focus.lead.process === "portal" ? "portal" : "assisted");
		setAppCopy(null);
		setEditing(false);
		onFocusUsed?.();
	}, [focus]);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	(0, import_react.useEffect)(() => {
		setOrigin(window.location.origin);
		getEmailStyles().then(setEmailStyles).catch(() => void 0);
		Promise.all([
			listAdvisors(),
			getCdTerms(),
			getPromo()
		]).then(([people, nextTerms, promo]) => {
			setAdvisors(people);
			setTerms(nextTerms);
			setOffer(promo);
			if (lockedAdvisorId) setAdvisorId(lockedAdvisorId);
		}).catch(() => setError("Lead email could not be prepared."));
	}, []);
	(0, import_react.useEffect)(() => {
		getCdarsRates().then((rates) => {
			if (rates?.length) setCdarsRates(rates);
		}).catch(() => void 0);
		getBrokeredOffers().then((offers) => {
			if (offers?.length) setBrokeredOffers(offers);
		}).catch(() => void 0);
	}, []);
	(0, import_react.useEffect)(() => {
		const query = leadQuery.trim();
		if (query.length < 2) {
			setLeadOptions([]);
			return;
		}
		const timer = window.setTimeout(() => {
			listCrmLeads({ data: {
				query,
				page: 1,
				withEmail: true
			} }).then((page) => setLeadOptions((page.rows || []).filter(leadHasEmail))).catch(() => setLeadOptions([]));
		}, 250);
		return () => window.clearTimeout(timer);
	}, [leadQuery]);
	(0, import_react.useEffect)(() => {
		const addresses = email.split(/[,;]+/).map((item) => item.trim().toLowerCase()).filter((item) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item));
		if (!addresses.length) return;
		const owns = (value) => addresses.some((address) => String(value || "").split(/[,;]+/).some((part) => part.trim().toLowerCase() === address));
		const known = leadOptions.find((item) => owns(item.email));
		if (known) {
			setDealProcess(known.process === "portal" ? "portal" : "assisted");
			return;
		}
		const timer = window.setTimeout(() => {
			listCrmLeads({ data: {
				query: addresses[addresses.length - 1],
				page: 1,
				withEmail: true
			} }).then((page) => {
				const found = (page.rows || []).find((item) => owns(item.email));
				setDealProcess(found?.process === "portal" ? "portal" : "assisted");
			}).catch(() => void 0);
		}, 250);
		return () => window.clearTimeout(timer);
	}, [email]);
	const bulk = kind === "rates" || kind === "extension" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "htr" || kind === "htr-call" || kind === "followup" || kind === "reminder" || kind === "cdars" || kind === "cdars-intro" || kind === "wealth";
	const previewAt = pickedLeads.length ? Math.min(previewIndex, pickedLeads.length - 1) : 0;
	const previewLead = pickedLeads[previewAt] || null;
	const activeName = bulk ? previewLead?.name || "" : name;
	const activeEmail = bulk ? previewLead?.email || "" : email;
	const advisor = advisors.find((item) => item.id === advisorId);
	const protection = offer?.protection.trim() || "";
	const standard = defaultLeadCopy({
		leadName: activeName.trim() || "Client",
		company: brand.companyName,
		advisorName: advisor?.name,
		offerIntro: offer?.intro,
		protection
	});
	const letterCopy = copy ?? standard;
	const promoSet = new Set(promoMonths(offer ?? {
		intro: "",
		protection: "",
		finePrint: "",
		startsOn: "",
		endsOn: "",
		tiers: []
	}));
	const termChoices = terms.filter((term) => kind === "promo" ? promoSet.has(term.months) : kind === "custom" ? !promoSet.has(term.months) : false);
	const promoTermList = terms.filter((term) => promoSet.has(term.months)).sort((a, b) => a.months - b.months);
	const selectedRates = (ratePick ?? promoTermList.map((term) => term.months)).filter((month) => promoSet.has(month));
	function toggleRate(month) {
		setRatePick((current) => {
			const base = current ?? promoTermList.map((term) => term.months);
			return base.includes(month) ? base.filter((item) => item !== month) : [...base, month].sort((a, b) => a - b);
		});
	}
	const selectedTerm = termChoices.find((term) => String(term.months) === termMonths) ?? termChoices[0];
	const variant = kind === "private" ? "exclusive" : kind === "promo" ? "promo" : "custom";
	const privateMonths = Math.round(Number(exclusiveMonths));
	const appStandard = {
		...defaultApplicationCopy({
			leadName: name.trim() || "Client",
			company: brand.companyName,
			months: kind === "private" ? privateMonths || 0 : kind === "promo" ? 0 : selectedTerm?.months ?? 0,
			advisorName: advisor?.name,
			variant
		}),
		promoCode: kind === "promo" ? promoCode : "",
		...kind === "promo" ? dealProcess === "portal" ? { instruction: "Please use the button below to access your application and create a password. Once submitted, you can continue in the investor portal." } : {} : dealProcess === "assisted" ? {
			instruction: "Use the button below before the link expires. Your advisor completes the certificate.",
			followUp: "Please finish within 48 hours. Your advisor handles the certificate after you submit. If the link expires, ask for a new one."
		} : {}
	};
	const applicationCopy = appCopy ?? appStandard;
	const previewOrigin = /^https?:\/\//i.test(brand.publicDomain.trim()) ? brand.publicDomain.trim().replace(/\/$/, "") : origin;
	const previewLink = previewOrigin ? `${previewOrigin}/application?invite=preview` : "";
	const ratesLetter = offer ? leadLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		terms,
		offer,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		copy: letterCopy,
		months: selectedRates
	}) : null;
	const formLetter = kind === "private" || offer && (kind === "promo" || selectedTerm) ? applicationLetter({
		leadName: name.trim() || "there",
		company: brand.companyName,
		months: kind === "private" ? privateMonths || 0 : kind === "promo" ? 0 : selectedTerm.months,
		apy: kind === "private" ? exclusiveRate : kind === "promo" ? "" : selectedTerm.apy,
		terms: kind === "promo" ? termChoices.filter((term) => selectedRates.includes(term.months)) : void 0,
		offer: offer || {
			intro: "",
			protection: "",
			finePrint: "",
			startsOn: "",
			endsOn: "",
			tiers: []
		},
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		link: previewLink,
		companyPhone: brand.companyPhone,
		variant,
		copy: applicationCopy
	}) : null;
	const extensionStandard = defaultExtensionCopy();
	const extensionCopy = extCopy ?? extensionStandard;
	const extensionMail = extensionLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		copy: extensionCopy,
		link: previewLink || "#",
		promoCode
	});
	const exclusiveStandard = defaultExclusiveCopy(kind === "exclusive-fdic" ? "Promo rates" : "Promo rates 250+");
	const exclusiveText = exclusiveCopy ?? exclusiveStandard;
	const exclusiveMail = exclusiveLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		terms,
		offer: offer ?? {
			intro: "",
			protection: "",
			finePrint: "",
			startsOn: "",
			endsOn: "",
			tiers: []
		},
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		minimum: "$100,000",
		copy: exclusiveText,
		months: selectedRates,
		trustCopy: emailStyles.trust
	});
	const exclusiveFdicMail = exclusiveLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		terms,
		offer: offer ?? {
			intro: "",
			protection: "",
			finePrint: "",
			startsOn: "",
			endsOn: "",
			tiers: []
		},
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		minimum: "$100,000",
		copy: exclusiveText,
		months: selectedRates,
		fdicStyle: "standard",
		trustCopy: emailStyles.trust
	});
	const htrStandard = defaultHtrCopy();
	const htrText = htrCopy ?? htrStandard;
	const htrMail = htrLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		copy: htrText
	});
	const htrCallMail = htrLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		copy: htrText,
		schedule: true,
		link: `${previewOrigin || "https://preview.local"}/call?token=preview`
	});
	const followStandard = {
		...defaultFollowupCopy(),
		promoCode
	};
	const followText = followCopy ?? followStandard;
	const followMail = followupLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		copy: followText,
		promoCode: followText.promoCode || promoCode,
		link: previewLink || "#"
	});
	const reminderStandard = {
		...defaultPromoReminderCopy(),
		promoCode
	};
	const reminderText = reminderCopy ?? reminderStandard;
	const reminderMail = promoReminderLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		copy: reminderText,
		promoCode: reminderText.promoCode || promoCode,
		link: previewLink || "#",
		trustCopy: emailStyles.trust
	});
	const cdarsMail = cdarsLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		terms: cdarsRates,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		link: previewLink || "#"
	});
	const cdarsIntroMail = cdarsIntroLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		terms: cdarsRates,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone
	});
	const wealthMail = wealthIntroLetter({
		leadName: activeName.trim() || "there",
		company: brand.companyName,
		advisor,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone,
		logo: brand.emailLogo,
		link: previewOrigin ? `${previewOrigin}/onboarding?invite=preview` : "",
		callLink: previewOrigin ? `${previewOrigin}/call?token=preview` : "https://preview.local/call?token=preview",
		offers: brokeredOffers,
		terms,
		promo: offer
	});
	const letter = kind === "wealth" ? wealthMail : kind === "cdars-intro" ? cdarsIntroMail : kind === "cdars" ? cdarsMail : kind === "reminder" ? reminderMail : kind === "followup" ? followMail : kind === "exclusive-fdic" ? exclusiveFdicMail : kind === "exclusive" ? exclusiveMail : kind === "htr-call" ? htrCallMail : kind === "htr" ? htrMail : kind === "extension" ? extensionMail : kind === "rates" ? ratesLetter : formLetter;
	const preview = letter ? renderStep(kind === "promo" ? "lead_promo" : kind === "custom" || kind === "private" ? "lead_application" : kind === "extension" ? "lead_extension" : kind === "htr-call" ? "lead_htr_call" : kind === "htr" ? "lead_htr" : kind === "followup" ? "lead_followup" : kind === "reminder" ? "lead_promo_reminder" : kind === "cdars" ? "lead_cdars" : kind === "cdars-intro" ? "lead_cdars_intro" : kind === "wealth" ? "lead_wealth" : kind === "exclusive-fdic" ? "lead_exclusive_fdic" : kind === "exclusive" ? "lead_exclusive" : "lead_intro", "client", {
		name: activeName.trim() || "there",
		email: activeEmail.trim() || "lead@example.com",
		detail: letter.text,
		companyName: brand.companyName,
		emailLogo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		extraHtml: letter.html,
		advisorStyle: emailStyles.advisor,
		emailColors: emailStyles.colors
	}) : null;
	const subject = kind === "rates" ? letterCopy.subject : kind === "extension" ? extensionCopy.subject : kind === "exclusive-fdic" ? exclusiveFdicMail.subject : kind === "exclusive" ? exclusiveMail.subject : kind === "htr" || kind === "htr-call" ? htrText.subject : kind === "followup" ? followText.subject : kind === "reminder" ? reminderMail.subject : kind === "cdars" ? cdarsMail.subject : kind === "cdars-intro" ? cdarsIntroMail.subject : kind === "wealth" ? wealthMail.subject : applicationCopy.subject;
	async function send(event) {
		event.preventDefault();
		setError("");
		setNotice("");
		setPending(true);
		try {
			if ((kind === "rates" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "promo") && !selectedRates.length) throw new Error("Select at least one promotional term.");
			if (kind === "extension" || kind === "rates" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "htr" || kind === "htr-call" || kind === "followup" || kind === "reminder" || kind === "cdars" || kind === "cdars-intro" || kind === "wealth") {
				if (!pickedLeads.length) throw new Error("Choose at least one lead.");
				let sent = 0;
				const failed = [];
				for (const lead of pickedLeads) try {
					if (kind === "wealth") await sendLeadWealth({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc
					} });
					else if (kind === "cdars-intro") await sendLeadCdarsIntro({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc,
						rates: cdarsRates
					} });
					else if (kind === "cdars") await sendLeadCdars({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc,
						rates: cdarsRates
					} });
					else if (kind === "reminder") await sendLeadPromoReminder({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc,
						copy: reminderCopy
					} });
					else if (kind === "followup") await sendLeadFollowup({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc,
						copy: followText
					} });
					else if (kind === "htr" || kind === "htr-call") await sendLeadHtr({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc,
						copy: htrCopy,
						schedule: kind === "htr-call"
					} });
					else if (kind === "exclusive" || kind === "exclusive-fdic") await sendLeadExclusive({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc,
						copy: exclusiveCopy,
						rateMonths: selectedRates,
						fdicStyle: kind === "exclusive-fdic" ? "standard" : "added"
					} });
					else if (kind === "extension") await sendLeadExtension({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc,
						copy: extCopy
					} });
					else await sendLeadIntro({ data: {
						advisorId,
						name: lead.name,
						email: lead.email,
						cc,
						copy,
						rateMonths: selectedRates
					} });
					sent += 1;
				} catch (caught) {
					failed.push(`${lead.name}: ${caught instanceof Error && caught.message ? caught.message : "could not be sent"}`);
				}
				if (failed.length) throw new Error(sent ? `Sent ${sent}. ${failed.join(" ")}` : failed.join(" "));
				setNotice(sent === 1 ? `Sent to ${pickedLeads[0]?.email || "the lead"}.` : `Sent to ${sent} leads.`);
				setPickedLeads([]);
				setPreviewIndex(0);
				if (kind === "reminder") setReminderCopy(null);
				else if (kind === "followup") setFollowCopy(null);
				else if (kind === "exclusive" || kind === "exclusive-fdic") setExclusiveCopy(null);
				else if (kind === "htr" || kind === "htr-call") setHtrCopy(null);
				else if (kind === "extension") setExtCopy(null);
				else setCopy(null);
			} else if (kind === "private") {
				await sendLeadExclusiveApplication({ data: {
					advisorId,
					name,
					email,
					cc,
					months: Number(exclusiveMonths),
					apy: exclusiveRate,
					process: dealProcess
				} });
				setNotice(`Exclusive application sent to ${email.trim()}. Only this client can use the term and rate. The link expires in 48 hours.`);
				setExclusiveMonths("");
				setExclusiveRate("");
			} else if (kind !== "rates") {
				if (kind === "custom" && !selectedTerm) throw new Error("Choose a term that is not on promotion.");
				if (kind === "promo" && !selectedRates.length) throw new Error("Select at least one promotional term.");
				await sendLeadApplication({ data: {
					advisorId,
					name,
					email,
					cc,
					months: kind === "promo" ? 0 : selectedTerm.months,
					kind,
					process: dealProcess,
					copy: applicationCopy,
					rateMonths: kind === "promo" ? selectedRates : []
				} });
				setNotice(`${kind === "promo" ? "Promotional" : "Custom term"} email sent to ${email.trim()}. The link expires in 48 hours.`);
				setAppCopy(null);
			} else {
				await sendLeadIntro({ data: {
					advisorId,
					name,
					email,
					cc,
					copy: letterCopy,
					rateMonths: selectedRates
				} });
				setNotice(`Intro sent to ${email.trim()}.`);
				setCopy(null);
			}
			setName("");
			setEmail("");
			setEditing(false);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The email could not be sent.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Lead emails"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-fg",
			children: "Send the rates introduction, Promo rates, Promo rates 250+, a promo application reminder, the November 6 rate extension, an HTR follow-up, a 10 and 22 month application follow-up, a custom-term application, an exclusive application for one client, a brokered CD introduction, a CDARS introduction, a CDARS application, or a promotional application. Application links expire after 48 hours. A reminder goes out about two hours before then."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [
				["rates", "Rates introduction"],
				["exclusive", "Promo rates 250+"],
				["exclusive-fdic", "Promo rates"],
				["reminder", "Promo reminder"],
				["extension", "Rate extension"],
				["htr", "HTR"],
				["htr-call", "HTR with form"],
				["followup", "Promo follow-up"],
				["custom", "Custom term"],
				["private", "Exclusive application"],
				["wealth", "Brokered CD"],
				["cdars-intro", "CDARS intro"],
				["cdars", "CDARS application"],
				["promo", "Promo term"]
			].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (kind === id ? "border-action bg-action text-on-primary" : "border-border text-primary"),
				onClick: () => {
					setKind(id);
					setEditing(false);
					setAppCopy(null);
					setExtCopy(null);
					setExclusiveCopy(null);
					setHtrCopy(null);
					setFollowCopy(null);
					setReminderCopy(null);
					setTermMonths("");
				},
				children: label
			}, id))
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6 grid max-w-3xl gap-3",
			onSubmit: (event) => void send(event),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Advisor"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${controlClass} mt-1`,
						value: advisorId,
						disabled: Boolean(lockedAdvisorId),
						onChange: (event) => {
							setAdvisorId(event.target.value);
							setCopy(null);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Select an advisor"
						}), advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: item.id,
							children: [item.name, item.email ? ` · ${item.email}` : ""]
						}, item.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "CC"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${controlClass} mt-1`,
						value: cc,
						placeholder: "Optional. Separate addresses with commas",
						onChange: (event) => setCc(event.target.value)
					})]
				}),
				kind === "followup" || kind === "reminder" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg",
					children: "One application covers every promotional term. Each lead gets a single link and chooses 10-month or 22-month on the form. The link expires in 48 hours. The path, advisor-assisted or portal, comes from the lead."
				}) : null,
				kind === "custom" || kind === "promo" || kind === "private" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg",
					children: dealProcess === "assisted" ? "This lead is advisor-assisted. Set that on the lead in Leads. The application will not ask for a password." : "This lead uses the portal. Set that on the lead in Leads. The application will ask for a password."
				}) : null,
				bulk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Leads"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: leadQuery,
							placeholder: "Search name or email",
							onChange: (event) => setLeadQuery(event.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-2`,
							value: "",
							onChange: (event) => {
								const next = leadOptions.find((item) => item.id === event.target.value);
								if (!next || pickedLeads.some((item) => item.id === next.id)) return;
								setPickedLeads((current) => [...current, next]);
								setPreviewIndex(pickedLeads.length);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: leadQuery.trim().length < 2 ? "Type at least 2 letters, then add a lead" : leadOptions.length ? "Add a lead" : "No matching leads"
							}), leadOptions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: item.id,
								disabled: pickedLeads.some((picked) => picked.id === item.id),
								children: [
									pickedLeads.some((picked) => picked.id === item.id) ? "Added · " : "",
									item.name,
									" · ",
									item.email,
									item.term ? ` · ${item.term}` : ""
								]
							}, item.id))]
						}),
						pickedLeads.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 flex flex-wrap gap-2",
							children: pickedLeads.map((lead, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-sm " + (index === previewAt ? "border-action bg-action text-on-primary" : "border-border text-primary"),
								onClick: () => setPreviewIndex(index),
								children: [lead.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									onClick: (event) => {
										event.stopPropagation();
										setPickedLeads((current) => current.filter((item) => item.id !== lead.id));
										setPreviewIndex(0);
									},
									children: "×"
								})]
							}) }, lead.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-fg",
							children: "Search the pipeline and add every lead who should get this letter."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Search lead"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								value: leadQuery,
								placeholder: "Search name or email",
								onChange: (event) => setLeadQuery(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: `${controlClass} mt-2`,
								value: "",
								onChange: (event) => {
									const next = leadOptions.find((item) => item.id === event.target.value);
									if (!next) return;
									setName(next.name || "");
									setEmail(next.email || "");
									if (next.advisorId) setAdvisorId(next.advisorId);
									setDealProcess(next.process === "portal" ? "portal" : "assisted");
									const months = String(next.term || "").match(/\d+/)?.[0] || "";
									if (months) setTermMonths(months);
									setAppCopy(null);
									setLeadQuery("");
									setLeadOptions([]);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: leadQuery.trim().length < 2 ? "Type at least 2 letters" : leadOptions.length ? "Choose a lead" : "No matching leads"
								}), leadOptions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: item.id,
									children: [
										item.name,
										" · ",
										item.email
									]
								}, item.id))]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Lead name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: name,
							onChange: (event) => setName(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Lead email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: email,
							placeholder: "name@email.com, second@email.com",
							onChange: (event) => setEmail(event.target.value)
						})]
					})
				] }),
				kind === "promo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg",
					children: "One application includes the promotional terms you check. The client chooses one of those terms on the form."
				}) : null,
				kind === "rates" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "promo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromoRateChecks, {
					terms: promoTermList,
					selected: selectedRates,
					onToggle: toggleRate
				}) : null,
				kind === "custom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Custom term"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${controlClass} mt-1`,
						value: selectedTerm ? String(selectedTerm.months) : "",
						onChange: (event) => {
							setTermMonths(event.target.value);
							setAppCopy(null);
						},
						children: [termChoices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "No terms in this group"
						}) : null, termChoices.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: term.months,
							children: [
								term.months,
								"-month · ",
								term.apy
							]
						}, term.id))]
					})]
				}) : null,
				kind === "private" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Exclusive term, months"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								inputMode: "numeric",
								value: exclusiveMonths,
								placeholder: "18",
								onChange: (event) => setExclusiveMonths(event.target.value.replace(/[^\d]/g, "").slice(0, 3))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Exclusive rate"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								value: exclusiveRate,
								placeholder: "5.25%",
								onChange: (event) => setExclusiveRate(event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg sm:col-span-2",
							children: "This term and rate appear only on this client's application. They are not added to the public certificate list."
						})
					]
				}) : null,
				kind === "wealth" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg",
					children: "Brokered CD rates from other banks, plus the promotional bonus table. Edit the bank cards under Pricing, Brokered CDs. Each Apply now button opens this lead's application. The link expires in 48 hours."
				}) : null,
				kind === "cdars" || kind === "cdars-intro" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg sm:col-span-4",
						children: kind === "cdars-intro" ? "This introduction explains CDARS and does not include an application link. Filled rates appear in the letter. Blank rates are left out." : "CDARS places $500,000 to $50 million across FDIC-insured banks. Set the rate for each term. The client chooses 1, 3, 6, or 12 months on the application. The link expires in 48 hours."
					}), cdarsRates.map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-primary",
							children: [rate.months, "-month APY"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: rate.apy,
							placeholder: "4.25%",
							onChange: (event) => setCdarsRates((current) => current.map((item) => item.months === rate.months ? {
								...item,
								apy: event.target.value
							} : item))
						})]
					}, rate.months))]
				}) : null,
				preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 overflow-hidden rounded-xl border border-border bg-[#e8e8e8] shadow-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b border-border bg-white px-5 py-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold tracking-widest text-[#8c8c8c] uppercase",
									children: "Letter preview"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										bulk && pickedLeads.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Previous letter",
												className: "inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-lg font-semibold text-primary",
												onClick: () => setPreviewIndex((index) => (index - 1 + pickedLeads.length) % pickedLeads.length),
												children: "‹"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-16 text-center text-sm text-primary",
												children: [
													previewAt + 1,
													" of ",
													pickedLeads.length
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Next letter",
												className: "inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-lg font-semibold text-primary",
												onClick: () => setPreviewIndex((index) => (index + 1) % pickedLeads.length),
												children: "›"
											})
										] }) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-9 rounded-md border border-border px-3 text-sm font-semibold text-primary",
											onClick: () => void copyLetterImage(previewFrame.current, setShotStatus, mailHead.current),
											children: "Copy screenshot"
										}),
										shotStatus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-fg",
											children: shotStatus
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-9 rounded-md border border-border px-3 text-sm font-semibold text-primary" + (kind === "cdars" || kind === "cdars-intro" || kind === "wealth" ? " hidden" : ""),
											onClick: () => {
												if (kind === "cdars" || kind === "cdars-intro" || kind === "wealth") return;
												if (kind === "reminder") setReminderCopy((current) => current ?? reminderStandard);
												else if (kind === "followup") setFollowCopy((current) => current ?? followStandard);
												else if (kind === "exclusive" || kind === "exclusive-fdic") setExclusiveCopy((current) => current ?? exclusiveStandard);
												else if (kind === "htr" || kind === "htr-call") setHtrCopy((current) => current ?? htrStandard);
												else if (kind === "extension") setExtCopy((current) => current ?? extensionStandard);
												else if (kind !== "rates") setAppCopy((current) => current ?? appStandard);
												else setCopy((current) => current ?? standard);
												setEditing((open) => !open);
											},
											children: editing ? "Hide editor" : "Edit text"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: mailHead,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "inline-block w-14 text-[#8c8c8c]",
												children: "From"
											}),
											advisor?.name || brand.companyName,
											advisor?.email ? ` <${advisor.email}>` : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "inline-block w-14 text-[#8c8c8c]",
												children: "To"
											}),
											activeName.trim() || "Lead",
											activeEmail.trim() ? ` <${activeEmail.trim()}>` : ""
										]
									}),
									cc.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block w-14 text-[#8c8c8c]",
											children: "CC"
										}), cc.trim()]
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 font-semibold text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block w-14 font-normal text-[#8c8c8c]",
											children: "Subject"
										}), subject]
									})
								]
							})]
						}),
						editing && kind === "rates" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 border-b border-border bg-white px-5 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Subject",
									value: letterCopy.subject,
									onChange: (next) => setCopy({
										...letterCopy,
										subject: next
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Headline",
									value: letterCopy.headline,
									onChange: (headline) => setCopy({
										...letterCopy,
										headline
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Welcome",
									value: letterCopy.welcome,
									onChange: (welcome) => setCopy({
										...letterCopy,
										welcome
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Certificate",
									value: letterCopy.certificate,
									onChange: (certificate) => setCopy({
										...letterCopy,
										certificate
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Promotional offer",
									value: letterCopy.offer,
									onChange: (next) => setCopy({
										...letterCopy,
										offer: next
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "FDIC coverage",
									value: letterCopy.protection,
									onChange: (next) => setCopy({
										...letterCopy,
										protection: next
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Ready to get started",
									value: letterCopy.ready,
									onChange: (ready) => setCopy({
										...letterCopy,
										ready
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Thank you",
									value: letterCopy.thanks,
									onChange: (thanks) => setCopy({
										...letterCopy,
										thanks
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "w-fit text-sm font-semibold text-action",
									onClick: () => setCopy(null),
									children: "Restore the standard text"
								})
							]
						}) : null,
						editing && kind === "extension" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 border-b border-border bg-white px-5 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Subject",
									value: extensionCopy.subject,
									onChange: (next) => setExtCopy({
										...extensionCopy,
										subject: next
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Opening",
									value: extensionCopy.announce,
									onChange: (announce) => setExtCopy({
										...extensionCopy,
										announce
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Extension",
									value: extensionCopy.base,
									onChange: (base) => setExtCopy({
										...extensionCopy,
										base
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Funding time",
									value: extensionCopy.flexibility,
									onChange: (flexibility) => setExtCopy({
										...extensionCopy,
										flexibility
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Application note",
									value: extensionCopy.opportunity,
									onChange: (opportunity) => setExtCopy({
										...extensionCopy,
										opportunity
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Promo code note",
									value: extensionCopy.contact,
									onChange: (contact) => setExtCopy({
										...extensionCopy,
										contact
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "After you apply",
									value: extensionCopy.urgency,
									onChange: (urgency) => setExtCopy({
										...extensionCopy,
										urgency
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Closing",
									value: extensionCopy.closing,
									onChange: (closing) => setExtCopy({
										...extensionCopy,
										closing
									}),
									rows: 2
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-fg",
									children: "Wrap words in **double asterisks** to make them bold."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "w-fit text-sm font-semibold text-action",
									onClick: () => setExtCopy(null),
									children: "Restore the standard text"
								})
							]
						}) : null,
						editing && (kind === "exclusive" || kind === "exclusive-fdic") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 border-b border-border bg-white px-5 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Subject",
									value: exclusiveText.subject,
									onChange: (subject) => setExclusiveCopy({
										...exclusiveText,
										subject
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Title",
									value: exclusiveText.title,
									onChange: (title) => setExclusiveCopy({
										...exclusiveText,
										title
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Yield line",
									value: exclusiveText.yieldLine,
									onChange: (yieldLine) => setExclusiveCopy({
										...exclusiveText,
										yieldLine
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Opening",
									value: exclusiveText.intro,
									onChange: (intro) => setExclusiveCopy({
										...exclusiveText,
										intro
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Terms",
									value: exclusiveText.both,
									onChange: (both) => setExclusiveCopy({
										...exclusiveText,
										both
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Rate enhancements",
									value: exclusiveText.enhance,
									onChange: (enhance) => setExclusiveCopy({
										...exclusiveText,
										enhance
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Offer window",
									value: exclusiveText.windowNote,
									onChange: (windowNote) => setExclusiveCopy({
										...exclusiveText,
										windowNote
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "FDIC",
									value: exclusiveText.fdic,
									onChange: (fdic) => setExclusiveCopy({
										...exclusiveText,
										fdic
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Ready heading",
									value: exclusiveText.readyTitle,
									onChange: (readyTitle) => setExclusiveCopy({
										...exclusiveText,
										readyTitle
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Ready",
									value: exclusiveText.ready,
									onChange: (ready) => setExclusiveCopy({
										...exclusiveText,
										ready
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "How to start",
									value: exclusiveText.start,
									onChange: (start) => setExclusiveCopy({
										...exclusiveText,
										start
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Availability",
									value: exclusiveText.urge,
									onChange: (urge) => setExclusiveCopy({
										...exclusiveText,
										urge
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Closing",
									value: exclusiveText.closing,
									onChange: (closing) => setExclusiveCopy({
										...exclusiveText,
										closing
									}),
									rows: 2
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Disclosures",
									value: exclusiveText.disclosures,
									onChange: (disclosures) => setExclusiveCopy({
										...exclusiveText,
										disclosures
									}),
									rows: 8
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-fg",
									children: "Wrap words in **double asterisks** to make them bold. {{company}}, {{apy}}, {{terms}}, {{termChoice}}, {{window}}, and {{minimum}} fill in from the account."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "w-fit text-sm font-semibold text-action",
									onClick: () => setExclusiveCopy(null),
									children: "Restore the standard text"
								})
							]
						}) : null,
						editing && (kind === "htr" || kind === "htr-call") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 border-b border-border bg-white px-5 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Subject",
									value: htrText.subject,
									onChange: (next) => setHtrCopy({
										...htrText,
										subject: next
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Opening",
									value: htrText.opening,
									onChange: (opening) => setHtrCopy({
										...htrText,
										opening
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Still interested",
									value: htrText.offer,
									onChange: (offer) => setHtrCopy({
										...htrText,
										offer
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "No longer interested",
									value: htrText.decline,
									onChange: (decline) => setHtrCopy({
										...htrText,
										decline
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Closing",
									value: htrText.closing,
									onChange: (closing) => setHtrCopy({
										...htrText,
										closing
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "w-fit text-sm font-semibold text-action",
									onClick: () => setHtrCopy(null),
									children: "Restore the standard text"
								})
							]
						}) : null,
						editing && kind === "reminder" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FollowLetterEditor, {
							text: reminderText,
							onChange: setReminderCopy,
							onRestore: () => setReminderCopy(null)
						}) : null,
						editing && kind === "followup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 border-b border-border bg-white px-5 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Subject",
									value: followText.subject,
									onChange: (next) => setFollowCopy({
										...followText,
										subject: next
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Opening",
									value: followText.opening,
									onChange: (opening) => setFollowCopy({
										...followText,
										opening
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Move forward",
									value: followText.proceed,
									onChange: (proceed) => setFollowCopy({
										...followText,
										proceed
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Application heading",
									value: followText.formTitle,
									onChange: (formTitle) => setFollowCopy({
										...followText,
										formTitle
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Promotional code",
									value: followText.promoCode,
									onChange: (promoCode) => setFollowCopy({
										...followText,
										promoCode
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Code note",
									value: followText.codeNote,
									onChange: (codeNote) => setFollowCopy({
										...followText,
										codeNote
									}),
									rows: 2
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Expiration heading",
									value: followText.expireTitle,
									onChange: (expireTitle) => setFollowCopy({
										...followText,
										expireTitle
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Expiration",
									value: followText.expire,
									onChange: (expire) => setFollowCopy({
										...followText,
										expire
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "More time",
									value: followText.time,
									onChange: (time) => setFollowCopy({
										...followText,
										time
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Assistance",
									value: followText.assist,
									onChange: (assist) => setFollowCopy({
										...followText,
										assist
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Complete soon",
									value: followText.urge,
									onChange: (urge) => setFollowCopy({
										...followText,
										urge
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Different term heading",
									value: followText.changeTitle,
									onChange: (changeTitle) => setFollowCopy({
										...followText,
										changeTitle
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Different term",
									value: followText.change,
									onChange: (change) => setFollowCopy({
										...followText,
										change
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Not proceeding",
									value: followText.other,
									onChange: (other) => setFollowCopy({
										...followText,
										other
									}),
									rows: 4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Thank you",
									value: followText.thanks,
									onChange: (thanks) => setFollowCopy({
										...followText,
										thanks
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-fg",
									children: "Wrap words in **double asterisks** to make them bold."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "w-fit text-sm font-semibold text-action",
									onClick: () => setFollowCopy(null),
									children: "Restore the standard text"
								})
							]
						}) : null,
						editing && kind !== "rates" && kind !== "extension" && kind !== "exclusive" && kind !== "htr" && kind !== "followup" && kind !== "reminder" && kind !== "cdars" && kind !== "cdars-intro" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 border-b border-border bg-white px-5 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Subject",
									value: applicationCopy.subject,
									onChange: (next) => setAppCopy({
										...applicationCopy,
										subject: next
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Headline",
									value: applicationCopy.headline,
									onChange: (headline) => setAppCopy({
										...applicationCopy,
										headline
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Opening",
									value: applicationCopy.hope,
									onChange: (hope) => setAppCopy({
										...applicationCopy,
										hope
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Application is ready",
									value: applicationCopy.ready,
									onChange: (ready) => setAppCopy({
										...applicationCopy,
										ready
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Button instruction",
									value: applicationCopy.instruction,
									onChange: (instruction) => setAppCopy({
										...applicationCopy,
										instruction
									}),
									rows: 2
								}),
								kind === "promo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Promotional code",
									value: applicationCopy.promoCode,
									onChange: (next) => setAppCopy({
										...applicationCopy,
										promoCode: next
									})
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Code note",
									value: applicationCopy.codeNote,
									onChange: (codeNote) => setAppCopy({
										...applicationCopy,
										codeNote
									}),
									rows: 2
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Follow up",
									value: applicationCopy.followUp,
									onChange: (followUp) => setAppCopy({
										...applicationCopy,
										followUp
									}),
									rows: 3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
									label: "Thank you",
									value: applicationCopy.thanks,
									onChange: (thanks) => setAppCopy({
										...applicationCopy,
										thanks
									}),
									rows: 2
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "w-fit text-sm font-semibold text-action",
									onClick: () => setAppCopy(null),
									children: "Restore the standard text"
								})
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							ref: previewFrame,
							title: "Letter preview",
							sandbox: "allow-same-origin",
							className: "h-[1100px] w-full bg-[#f2f5f8]",
							srcDoc: preview.html
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 w-fit rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: pending,
					children: pending ? "Sending…" : kind === "promo" ? "Send promo email" : kind === "custom" ? "Send custom term email" : kind === "private" ? "Send exclusive application" : kind === "wealth" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} brokered CD emails` : "Send brokered CD email" : kind === "cdars" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} CDARS emails` : "Send CDARS email" : kind === "cdars-intro" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} introductions` : "Send CDARS introduction" : kind === "extension" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} extensions` : "Send extension" : kind === "exclusive" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} Promo rates 250+` : "Send Promo rates 250+" : kind === "exclusive-fdic" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} Promo rates` : "Send Promo rates" : kind === "htr" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} HTR emails` : "Send HTR email" : kind === "htr-call" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} HTR with form emails` : "Send HTR with form" : kind === "reminder" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} reminders` : "Send reminder" : kind === "followup" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} follow-ups` : "Send follow-up" : pickedLeads.length > 1 ? `Send ${pickedLeads.length} intros` : "Send intro"
				})
			]
		})
	] });
}
function LetterField({ label, value, onChange, rows = 1 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-semibold text-primary",
			children: label
		}), rows > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			className: `${controlClass} mt-1 min-h-20`,
			rows,
			value,
			onChange: (event) => onChange(event.target.value)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: `${controlClass} mt-1`,
			value,
			onChange: (event) => onChange(event.target.value)
		})]
	});
}
function FollowLetterEditor({ text, onChange, onRestore }) {
	const set = (key) => (value) => onChange({
		...text,
		[key]: value
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 border-b border-border bg-white px-5 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Subject",
				value: text.subject,
				onChange: set("subject")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Opening",
				value: text.opening,
				onChange: set("opening"),
				rows: 3
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Move forward",
				value: text.proceed,
				onChange: set("proceed"),
				rows: 4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Application heading",
				value: text.formTitle,
				onChange: set("formTitle")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Promotional code",
				value: text.promoCode,
				onChange: set("promoCode")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Code note",
				value: text.codeNote,
				onChange: set("codeNote"),
				rows: 2
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Expiration heading",
				value: text.expireTitle,
				onChange: set("expireTitle")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Expiration",
				value: text.expire,
				onChange: set("expire"),
				rows: 3
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "More time",
				value: text.time,
				onChange: set("time"),
				rows: 3
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Assistance",
				value: text.assist,
				onChange: set("assist"),
				rows: 3
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Encouragement",
				value: text.urge,
				onChange: set("urge"),
				rows: 3
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Different term heading",
				value: text.changeTitle,
				onChange: set("changeTitle")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Different term",
				value: text.change,
				onChange: set("change"),
				rows: 4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Not proceeding",
				value: text.other,
				onChange: set("other"),
				rows: 4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterField, {
				label: "Thanks",
				value: text.thanks,
				onChange: set("thanks"),
				rows: 2
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-fg",
				children: "Wrap words in **double asterisks** to make them bold. Leave the promotional code blank to create a different code for each lead."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "w-fit text-sm font-semibold text-action",
				onClick: onRestore,
				children: "Restore the standard text"
			})
		]
	});
}
function AdvisorsPanel() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)({
		id: "",
		name: "",
		phone: "",
		email: "",
		mailbox: "",
		role: "",
		personalPhone: "",
		imapHost: "",
		imapPort: 993,
		imapUser: "",
		imapPassword: "",
		imapSecure: true,
		deskEmail: "",
		deskPassword: ""
	});
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	function load() {
		return listAdvisors().then(setRows);
	}
	(0, import_react.useEffect)(() => {
		load().catch(() => setError("Advisors could not be loaded."));
	}, []);
	async function save(event) {
		event.preventDefault();
		setError("");
		setNotice("");
		try {
			await saveAdvisor({ data: draft });
			setDraft({
				id: "",
				name: "",
				phone: "",
				email: "",
				mailbox: "",
				role: "",
				personalPhone: "",
				imapHost: "",
				imapPort: 993,
				imapUser: "",
				imapPassword: "",
				imapSecure: true,
				deskEmail: "",
				deskPassword: ""
			});
			await load();
			setNotice("Advisor saved.");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Could not save this advisor.");
		}
	}
	async function remove(id) {
		setError("");
		try {
			await deleteAdvisor({ data: { id } });
			await load();
		} catch {
			setError("Could not remove this advisor.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Advisors"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-fg",
			children: "Assign one of these advisors when a client investment needs a call. The role, such as Senior Advisor, is the last line of that advisor’s email signature. The verified mailbox is the SMTP2GO address the letters are sent from."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-3",
			children: (rows ?? []).map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold text-primary",
					children: advisor.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg",
					children: [
						advisor.role || "No role",
						" · ",
						advisor.phone || "No phone",
						advisor.email ? ` · ${advisor.email}` : "",
						advisor.mailbox ? ` · ${advisor.mailbox}` : " · No verified mailbox",
						advisor.imapHost ? ` · IMAP ${advisor.imapHost}` : "",
						advisor.deskEmail ? ` · Desk ${advisor.deskEmail}` : " · No desk login"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 px-3 text-sm font-semibold text-primary",
						onClick: () => setDraft(advisor),
						children: "Edit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 px-3 text-sm font-semibold text-primary",
						onClick: () => void remove(advisor.id),
						children: "Remove"
					})]
				})]
			}, advisor.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6 grid gap-3 rounded-md border border-border bg-surface p-4 sm:grid-cols-2",
			onSubmit: (event) => void save(event),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary sm:col-span-2",
					children: draft.id ? "Edit advisor" : "Add advisor"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Name",
					value: draft.name,
					onChange: (name) => setDraft({
						...draft,
						name
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Role",
					value: draft.role,
					onChange: (role) => setDraft({
						...draft,
						role
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Phone",
					value: draft.phone,
					onChange: (phone) => setDraft({
						...draft,
						phone
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Email",
					value: draft.email,
					onChange: (email) => setDraft({
						...draft,
						email
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block sm:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Verified mailbox"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: draft.mailbox,
							placeholder: "advisor@yourdomain.com",
							onChange: (event) => setDraft({
								...draft,
								mailbox: event.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-fg",
							children: "SMTP2GO address this advisor’s letters are sent from. It must already be verified there."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "IMAP host"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: draft.imapHost || "",
						placeholder: "mail.yourdomain.com",
						onChange: (event) => setDraft({
							...draft,
							imapHost: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "IMAP port"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						inputMode: "numeric",
						value: draft.imapPort || 993,
						onChange: (event) => setDraft({
							...draft,
							imapPort: Number(event.target.value) || 993
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "IMAP username"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: draft.imapUser || "",
						placeholder: "advisor@yourdomain.com",
						onChange: (event) => setDraft({
							...draft,
							imapUser: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "IMAP password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						autoComplete: "new-password",
						className: controlClass,
						value: draft.imapPassword || "",
						placeholder: draft.hasImapPassword ? "Saved. Enter a new password to replace it." : "Mailbox password",
						onChange: (event) => setDraft({
							...draft,
							imapPassword: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 text-sm font-medium sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: draft.imapSecure !== false,
						onChange: (event) => setDraft({
							...draft,
							imapSecure: event.target.checked
						})
					}), "Use a secure IMAP connection (port 993)"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Desk login email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						autoComplete: "off",
						className: controlClass,
						value: draft.deskEmail || "",
						placeholder: "advisor@yourdomain.com",
						onChange: (event) => setDraft({
							...draft,
							deskEmail: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Desk password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							autoComplete: "new-password",
							className: controlClass,
							value: draft.deskPassword || "",
							placeholder: draft.hasDeskPassword ? "Saved. Enter a new password to replace it." : "At least 8 characters",
							onChange: (event) => setDraft({
								...draft,
								deskPassword: event.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-fg",
							children: "This advisor signs in with this email and password and sees assigned leads, the phone, lead emails, their inbox, and their sent mail."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary",
						children: "Save advisor"
					})
				})
			]
		})
	] });
}
function emptyLead() {
	const now = /* @__PURE__ */ new Date();
	now.setSeconds(0, 0);
	return {
		id: "",
		name: "",
		email: "",
		phone: "",
		amount: "",
		term: "",
		objective: "",
		liquidity: "",
		source: "",
		status: "",
		advisorId: "",
		process: "assisted",
		leadNumber: "",
		receivedAt: now.toISOString()
	};
}
function leadTimeInput(value) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";
	const pad = (part) => String(part).padStart(2, "0");
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function leadHasEmail(lead) {
	return String(lead.email || "").split(/[,;]+/).some((item) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.trim()));
}
var LEAD_IMPORT_HEADERS = {
	name: [
		"name",
		"full name",
		"fullname",
		"client",
		"client name",
		"lead",
		"lead name",
		"contact",
		"contact name"
	],
	first: [
		"first name",
		"firstname",
		"first",
		"given name"
	],
	last: [
		"last name",
		"lastname",
		"last",
		"surname"
	],
	email: [
		"email",
		"e-mail",
		"email address",
		"mail"
	],
	phone: [
		"phone",
		"telephone",
		"mobile",
		"cell",
		"phone number"
	],
	leadNumber: [
		"lead #",
		"#",
		"number",
		"lead number",
		"lead no"
	],
	amount: [
		"amount",
		"deposit",
		"preferred amount",
		"preferred deposit",
		"investment",
		"deposit amount"
	],
	term: [
		"term",
		"cd term",
		"months",
		"term months"
	],
	objective: ["objective", "goal"],
	liquidity: ["liquidity"],
	source: ["source", "lead source"],
	advisor: [
		"advisor",
		"advisor name",
		"advisor email"
	],
	process: [
		"process",
		"deal",
		"path"
	],
	status: ["status"],
	receivedAt: [
		"received",
		"received at",
		"date",
		"date received",
		"received on"
	]
};
function leadImportKey(label) {
	const clean = String(label || "").trim().toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ");
	return Object.entries(LEAD_IMPORT_HEADERS).find(([, names]) => names.includes(clean))?.[0] || "";
}
async function readLeadWorkbook(file) {
	if (file.size > 2e6) throw new Error("Use a file smaller than 2 MB.");
	const XLSX = await import("../_libs/xlsx.mjs").then((n) => n.t);
	const book = XLSX.read(await file.arrayBuffer(), {
		type: "array",
		cellDates: true
	});
	const sheet = book.Sheets[book.SheetNames[0]];
	if (!sheet) throw new Error("The workbook has no sheet.");
	const grid = XLSX.utils.sheet_to_json(sheet, {
		header: 1,
		defval: "",
		raw: false
	});
	const headerIndex = grid.findIndex((row) => row.some((cell) => leadImportKey(cell)));
	if (headerIndex < 0) throw new Error("Put column names in the first row. Name and Email are the ones that matter.");
	const keys = grid[headerIndex].map(leadImportKey);
	if (!keys.includes("name") && !(keys.includes("first") && keys.includes("last")) && !keys.includes("first")) throw new Error("Add a Name column, or First name and Last name.");
	const leads = [];
	for (const row of grid.slice(headerIndex + 1)) {
		const record = {};
		keys.forEach((key, index) => {
			if (!key || key === "name") return;
			const value = String(row[index] ?? "").trim();
			if (value) record[key] = value;
		});
		const name = ((keys.includes("name") ? String(row[keys.indexOf("name")] ?? "").trim() : "") || [record.first, record.last].filter(Boolean).join(" ")).replace(/\s+/g, " ").trim();
		if (!name && !record.email) continue;
		leads.push({
			...record,
			name
		});
	}
	if (!leads.length) throw new Error("No leads were found under the column names.");
	if (leads.length > 500) throw new Error("Import up to 500 leads at a time. Split the file and import the rest next.");
	return leads;
}
async function downloadLeadTemplate() {
	const XLSX = await import("../_libs/xlsx.mjs").then((n) => n.t);
	const sheet = XLSX.utils.aoa_to_sheet([[
		"#",
		"Name",
		"Email",
		"Phone",
		"Amount",
		"Term",
		"Objective",
		"Liquidity",
		"Source",
		"Advisor",
		"Process"
	], [
		"1042",
		"Jane Hale",
		"jane@example.com",
		"555-0100",
		"250,000",
		"10 months",
		"Income",
		"At maturity",
		"Website",
		"Advisor name",
		"assisted"
	]]);
	const book = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(book, sheet, "Leads");
	XLSX.writeFile(book, "lead-import.xlsx");
}
var QUICK_MAIL = [
	[
		"rates",
		"Rates introduction",
		"lead_intro"
	],
	[
		"exclusive",
		"Promo rates 250+",
		"lead_exclusive"
	],
	[
		"exclusive-fdic",
		"Promo rates",
		"lead_exclusive_fdic"
	],
	[
		"promo",
		"Promo application",
		"lead_promo"
	],
	[
		"reminder",
		"Promo reminder",
		"lead_promo_reminder"
	],
	[
		"followup",
		"Promo follow-up",
		"lead_followup"
	],
	[
		"extension",
		"Rate extension",
		"lead_extension"
	],
	[
		"htr",
		"HTR",
		"lead_htr"
	],
	[
		"htr-call",
		"HTR with form",
		"lead_htr_call"
	],
	[
		"cdars-intro",
		"CDARS intro",
		"lead_cdars_intro"
	],
	[
		"cdars",
		"CDARS application",
		"lead_cdars"
	],
	[
		"wealth",
		"Brokered CD",
		"lead_wealth"
	]
];
function LeadQuickMail({ leads, advisors, onClose, onSent, lockedAdvisorId = "" }) {
	const brand = useBrand();
	const sharedAdvisor = lockedAdvisorId || (leads.every((lead) => lead.advisorId && lead.advisorId === leads[0].advisorId) ? leads[0].advisorId : "") || rememberedAdvisor();
	const [kind, setKind] = (0, import_react.useState)("rates");
	const [promoCode] = (0, import_react.useState)(makePromoCode);
	const [advisorId, setAdvisorId] = (0, import_react.useState)(sharedAdvisor);
	const [cc, setCc] = (0, import_react.useState)("");
	const [previewAt, setPreviewAt] = (0, import_react.useState)(0);
	const [terms, setTerms] = (0, import_react.useState)([]);
	const [offer, setOffer] = (0, import_react.useState)(null);
	const [cdarsRates, setCdarsRates] = (0, import_react.useState)([]);
	const [brokeredOffers, setBrokeredOffers] = (0, import_react.useState)([]);
	const [emailStyles, setEmailStyles] = (0, import_react.useState)({
		advisor: "classic",
		colors: { ...DEFAULT_EMAIL_COLORS }
	});
	const [origin, setOrigin] = (0, import_react.useState)("");
	const [ratePick, setRatePick] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const advisor = advisors.find((item) => item.id === advisorId);
	const lead = leads[Math.min(previewAt, leads.length - 1)];
	const blankOffer = {
		intro: "",
		protection: "",
		finePrint: "",
		startsOn: "",
		endsOn: "",
		tiers: []
	};
	const promoSet = new Set(promoMonths(offer ?? blankOffer));
	const promoTerms = terms.filter((term) => promoSet.has(Number(term.months)));
	const promoTermList = [...promoTerms].sort((a, b) => a.months - b.months);
	const selectedRates = (ratePick ?? promoTermList.map((term) => term.months)).filter((month) => promoSet.has(month));
	function toggleRate(month) {
		setRatePick((current) => {
			const base = current ?? promoTermList.map((term) => term.months);
			return base.includes(month) ? base.filter((item) => item !== month) : [...base, month].sort((a, b) => a - b);
		});
	}
	const previewOrigin = /^https?:\/\//i.test(brand.publicDomain.trim()) ? brand.publicDomain.trim().replace(/\/$/, "") : origin;
	const previewLink = previewOrigin ? `${previewOrigin}/application?invite=preview` : "";
	(0, import_react.useEffect)(() => {
		setOrigin(window.location.origin);
		getEmailStyles().then(setEmailStyles).catch(() => void 0);
		Promise.all([
			getCdTerms(),
			getPromo(),
			getCdarsRates(),
			getBrokeredOffers()
		]).then(([nextTerms, promo, rates, banks]) => {
			setTerms(nextTerms);
			setOffer(promo);
			if (rates?.length) setCdarsRates(rates);
			if (banks?.length) setBrokeredOffers(banks);
		}).catch(() => setError("This email could not be prepared."));
	}, []);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	const letter = (0, import_react.useMemo)(() => {
		if (!lead) return null;
		const name = lead.name.trim() || "there";
		const common = {
			leadName: name,
			company: brand.companyName,
			advisor,
			logo: brand.emailLogo,
			portalUrl: brand.publicDomain,
			companyPhone: brand.companyPhone
		};
		if (kind === "rates") return offer ? leadLetter({
			...common,
			terms,
			offer,
			months: selectedRates
		}) : null;
		if (kind === "exclusive") return exclusiveLetter({
			...common,
			terms,
			offer: offer ?? blankOffer,
			minimum: "$100,000",
			months: selectedRates,
			trustCopy: emailStyles.trust
		});
		if (kind === "exclusive-fdic") return exclusiveLetter({
			...common,
			terms,
			offer: offer ?? blankOffer,
			minimum: "$100,000",
			months: selectedRates,
			fdicStyle: "standard",
			trustCopy: emailStyles.trust
		});
		if (kind === "extension") return extensionLetter({
			...common,
			link: previewLink || "#",
			promoCode
		});
		if (kind === "htr") return htrLetter(common);
		if (kind === "htr-call") return htrLetter({
			...common,
			schedule: true,
			link: `${previewOrigin || "https://preview.local"}/call?token=preview`
		});
		if (kind === "followup") return followupLetter({
			...common,
			link: previewLink || "#",
			promoCode: ""
		});
		if (kind === "reminder") return promoReminderLetter({
			...common,
			link: previewLink || "#",
			promoCode,
			trustCopy: emailStyles.trust
		});
		if (kind === "cdars") return cdarsLetter({
			...common,
			terms: cdarsRates,
			link: previewLink || "#"
		});
		if (kind === "cdars-intro") return cdarsIntroLetter({
			...common,
			terms: cdarsRates
		});
		if (kind === "wealth") return wealthIntroLetter({
			leadName: name,
			company: brand.companyName,
			advisor,
			logo: brand.emailLogo,
			portalUrl: brand.publicDomain,
			companyPhone: brand.companyPhone,
			link: previewOrigin ? `${previewOrigin}/onboarding?invite=preview` : "",
			callLink: previewOrigin ? `${previewOrigin}/call?token=preview` : "https://preview.local/call?token=preview",
			offers: brokeredOffers,
			terms,
			promo: offer
		});
		const copy = defaultApplicationCopy({
			leadName: name,
			company: brand.companyName,
			months: 0,
			advisorName: advisor?.name,
			variant: "promo"
		});
		if (lead.process === "portal") copy.instruction = "Please use the button below to access your application and create a password. Once submitted, you can continue in the investor portal.";
		return applicationLetter({
			...common,
			months: 0,
			apy: "",
			terms: promoTerms.filter((term) => selectedRates.includes(term.months)),
			offer: offer ?? blankOffer,
			link: previewLink,
			variant: "promo",
			copy
		});
	}, [
		lead,
		kind,
		advisor,
		brand,
		terms,
		offer,
		cdarsRates,
		brokeredOffers,
		previewLink,
		previewOrigin,
		promoTerms,
		selectedRates,
		emailStyles,
		promoCode
	]);
	const step = QUICK_MAIL.find((item) => item[0] === kind)?.[2] || "lead_intro";
	const preview = letter ? renderStep(step, "client", {
		name: lead?.name?.trim() || "there",
		email: lead?.email?.trim() || "lead@example.com",
		detail: letter.text,
		companyName: brand.companyName,
		emailLogo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		extraHtml: letter.html,
		advisorStyle: emailStyles.advisor,
		emailColors: emailStyles.colors
	}) : null;
	async function send(event) {
		event.preventDefault();
		setError("");
		if (!advisorId) {
			setError("Select an advisor.");
			return;
		}
		if ((kind === "rates" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "promo") && !selectedRates.length) {
			setError("Select at least one promotional term.");
			return;
		}
		setPending(true);
		let sent = 0;
		const failed = [];
		for (const item of leads) {
			const data = {
				advisorId,
				name: item.name,
				email: item.email,
				cc
			};
			try {
				if (kind === "wealth") await sendLeadWealth({ data });
				else if (kind === "cdars-intro") await sendLeadCdarsIntro({ data });
				else if (kind === "cdars") await sendLeadCdars({ data });
				else if (kind === "reminder") await sendLeadPromoReminder({ data });
				else if (kind === "followup") await sendLeadFollowup({ data });
				else if (kind === "htr" || kind === "htr-call") await sendLeadHtr({ data: {
					...data,
					schedule: kind === "htr-call"
				} });
				else if (kind === "exclusive" || kind === "exclusive-fdic") await sendLeadExclusive({ data: {
					...data,
					rateMonths: selectedRates,
					fdicStyle: kind === "exclusive-fdic" ? "standard" : "added"
				} });
				else if (kind === "extension") await sendLeadExtension({ data });
				else if (kind === "promo") {
					const copy = defaultApplicationCopy({
						leadName: item.name,
						company: brand.companyName,
						months: 0,
						advisorName: advisor?.name,
						variant: "promo"
					});
					if (item.process === "portal") copy.instruction = "Please use the button below to access your application and create a password. Once submitted, you can continue in the investor portal.";
					await sendLeadApplication({ data: {
						...data,
						months: 0,
						kind: "promo",
						process: item.process === "portal" ? "portal" : "assisted",
						copy,
						rateMonths: selectedRates
					} });
				} else await sendLeadIntro({ data: kind === "rates" ? {
					...data,
					rateMonths: selectedRates
				} : data });
				sent += 1;
			} catch (caught) {
				failed.push(`${item.name}: ${caught instanceof Error && caught.message ? caught.message : "could not be sent"}`);
			}
		}
		setPending(false);
		if (failed.length) {
			setError(sent ? `Sent ${sent}. ${failed.join(" ")}` : failed.join(" "));
			return;
		}
		onSent(sent === 1 ? `Sent to ${leads[0]?.email || "the lead"}.` : `Sent to ${sent} leads.`, leads.map((item) => item.id));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-4 rounded-lg border border-border bg-surface p-4",
		onSubmit: (event) => void send(event),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary",
					children: leads.length === 1 ? `Email ${leads[0].name}` : `Email ${leads.length} leads`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-fg",
					children: "Each person receives their own letter. Application links are created when you send."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 px-3 text-sm font-semibold text-primary",
					onClick: onClose,
					children: "Close"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: `${controlClass} mt-1`,
							value: kind,
							onChange: (event) => setKind(event.target.value),
							children: QUICK_MAIL.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: id,
								children: label
							}, id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "From"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: advisorId,
							disabled: Boolean(lockedAdvisorId),
							onChange: (event) => setAdvisorId(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Select an advisor"
							}), advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: item.id,
								children: [item.name, item.mailbox ? ` · ${item.mailbox}` : ""]
							}, item.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "CC"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: cc,
							placeholder: "Optional. Separate addresses with commas",
							onChange: (event) => setCc(event.target.value)
						})]
					})
				]
			}),
			kind === "rates" || kind === "exclusive" || kind === "promo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromoRateChecks, {
					terms: promoTermList,
					selected: selectedRates,
					onToggle: toggleRate
				})
			}) : null,
			leads.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: leads.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-9 rounded-full border px-3 text-sm " + (index === Math.min(previewAt, leads.length - 1) ? "border-action bg-action text-on-primary" : "border-border text-primary"),
					onClick: () => setPreviewAt(index),
					children: item.name
				}, item.id))
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null,
			preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
				html: preview.html,
				title: letter.subject,
				height: "h-[640px]",
				meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-14 text-[#8c8c8c]",
							children: "From"
						}), advisor?.mailbox ? `${advisor.name} <${advisor.mailbox}>` : advisor?.name || "Advisor"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-14 text-[#8c8c8c]",
							children: "To"
						}), `${lead.name} <${lead.email}>`]
					}),
					cc.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-14 text-[#8c8c8c]",
							children: "CC"
						}), cc.trim()]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-semibold text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block w-14 font-normal text-[#8c8c8c]",
							children: "Subject"
						}), letter.subject]
					})
				] })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: "Loading the letter…"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "mt-4 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
				disabled: pending || !preview,
				children: pending ? "Sending…" : leads.length > 1 ? `Send ${leads.length} emails` : "Send email"
			})
		]
	});
}
function PipelineLeadsPanel({ lockedAdvisorId = "" }) {
	const [page, setPage] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(emptyLead);
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [query, setQuery] = (0, import_react.useState)("");
	const [source, setSource] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("");
	const [advisorId, setAdvisorId] = (0, import_react.useState)(lockedAdvisorId || "");
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [withEmail, setWithEmail] = (0, import_react.useState)(false);
	const [pageNumber, setPageNumber] = (0, import_react.useState)(1);
	const [syncing, setSyncing] = (0, import_react.useState)(false);
	const [importOpen, setImportOpen] = (0, import_react.useState)(false);
	const [importing, setImporting] = (0, import_react.useState)(false);
	const [sheetLeads, setSheetLeads] = (0, import_react.useState)([]);
	const [sheetName, setSheetName] = (0, import_react.useState)("");
	const [importReport, setImportReport] = (0, import_react.useState)(null);
	const [importAdvisorId, setImportAdvisorId] = (0, import_react.useState)("");
	const [importProcess, setImportProcess] = (0, import_react.useState)("assisted");
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const [openId, setOpenId] = (0, import_react.useState)("");
	const [picked, setPicked] = (0, import_react.useState)([]);
	const [mailLeads, setMailLeads] = (0, import_react.useState)(null);
	const [sort, setSort] = (0, import_react.useState)("");
	const [direction, setDirection] = (0, import_react.useState)("asc");
	const [calls, setCalls] = (0, import_react.useState)([]);
	const phone = usePhone();
	function load(nextPage = pageNumber) {
		return listCrmLeads({ data: {
			page: nextPage,
			query,
			source,
			status,
			advisorId,
			from,
			to,
			withEmail,
			sort,
			direction
		} }).then((result) => {
			setPage(result);
			setPageNumber(result.page);
			listCallRequests().then(setCalls).catch(() => setCalls([]));
			return result;
		});
	}
	(0, import_react.useEffect)(() => {
		listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
	}, []);
	(0, import_react.useEffect)(() => {
		const timer = window.setTimeout(() => {
			load(1).catch(() => setError("Leads could not be loaded."));
		}, 250);
		return () => window.clearTimeout(timer);
	}, [
		query,
		source,
		status,
		advisorId,
		from,
		to,
		withEmail,
		sort,
		direction
	]);
	function chooseSort(next) {
		if (sort === next) setDirection((current) => current === "asc" ? "desc" : "asc");
		else {
			setSort(next);
			setDirection("asc");
		}
	}
	async function save(event) {
		event.preventDefault();
		setError("");
		setNotice("");
		try {
			await saveCrmLead({ data: draft });
			setDraft(emptyLead());
			await load();
			setNotice("Lead saved.");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Could not save this lead.");
		}
	}
	async function setAdvisor(lead, nextAdvisorId) {
		setError("");
		setNotice("");
		try {
			await saveCrmLead({ data: {
				...lead,
				advisorId: nextAdvisorId
			} });
			if (draft.id === lead.id) setDraft({
				...draft,
				advisorId: nextAdvisorId
			});
			await load();
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Could not update this lead.");
		}
	}
	async function remove(id) {
		setError("");
		try {
			await deleteCrmLead({ data: { id } });
			if (draft.id === id) setDraft(emptyLead());
			await load();
		} catch {
			setError("Could not remove this lead.");
		}
	}
	async function syncLeads() {
		setSyncing(true);
		setError("");
		setNotice("");
		try {
			const result = await importPerfexLeads();
			await load(1);
			setNotice(`Sync finished. ${result.created} new, ${result.updated} updated, ${result.skipped} already here with the same email.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Leads could not be synced.");
		} finally {
			setSyncing(false);
		}
	}
	const rows = page?.rows ?? [];
	const selectable = rows.filter(leadHasEmail);
	const allPicked = selectable.length > 0 && selectable.every((lead) => picked.some((item) => item.id === lead.id));
	function toggleLead(lead) {
		setPicked((current) => current.some((item) => item.id === lead.id) ? current.filter((item) => item.id !== lead.id) : [...current, lead]);
	}
	function togglePage(checked) {
		setPicked((current) => {
			const ids = new Set(selectable.map((lead) => lead.id));
			const rest = current.filter((item) => !ids.has(item.id));
			return checked ? [...rest, ...selectable] : rest;
		});
	}
	function openMail(list) {
		const ready = [];
		let skipped = 0;
		for (const lead of list) {
			const fresh = rows.find((item) => item.id === lead.id) || lead;
			if (leadHasEmail(fresh)) ready.push(fresh);
			else skipped += 1;
		}
		if (!ready.length) {
			setError("Choose a lead that has an email address.");
			setMailLeads(null);
			return;
		}
		setError("");
		if (skipped) setNotice(`Skipped ${skipped} ${skipped === 1 ? "lead" : "leads"} without an email.`);
		setMailLeads(ready);
	}
	async function reviewSheet(leads, advisor = importAdvisorId, process = importProcess) {
		if (!leads.length) {
			setImportReport(null);
			return;
		}
		const report = await previewCrmLeadImport({ data: {
			leads,
			advisorId: advisor,
			process
		} });
		setImportReport(report);
	}
	async function chooseSheet(file) {
		setError("");
		setNotice("");
		if (!file) return;
		try {
			const leads = await readLeadWorkbook(file);
			setSheetLeads(leads);
			setSheetName(file.name);
			setImportReport(null);
			setImportOpen(true);
			await reviewSheet(leads);
		} catch (caught) {
			setSheetLeads([]);
			setSheetName("");
			setImportReport(null);
			setError(caught instanceof Error && caught.message ? caught.message : "The spreadsheet could not be read.");
		}
	}
	async function importSheet() {
		if (!sheetLeads.length) return;
		setImporting(true);
		setError("");
		setNotice("");
		try {
			const result = await importCrmLeads({ data: {
				leads: sheetLeads,
				advisorId: importAdvisorId,
				process: importProcess
			} });
			await load(1);
			const skipped = result.skipped ? ` ${result.skipped} already had the same email and were left as they are.` : "";
			const updated = result.updated ? ` Updated the # on ${result.updated} existing ${result.updated === 1 ? "lead" : "leads"}.` : "";
			const problems = result.problems?.length ? ` ${result.problems.join(" ")}` : "";
			setNotice(`Added ${result.created} ${result.created === 1 ? "lead" : "leads"}.${updated}${skipped}${problems}`);
			setImportOpen(false);
			setSheetLeads([]);
			setSheetName("");
			setImportReport(null);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The leads could not be imported.");
		} finally {
			setImporting(false);
		}
	}
	async function exportSheet() {
		setExporting(true);
		setError("");
		setNotice("");
		try {
			const result = await exportCrmLeads({ data: {
				query,
				source,
				status,
				advisorId,
				from,
				to,
				withEmail,
				sort,
				direction
			} });
			if (!result.rows.length) throw new Error("No leads match these filters.");
			const XLSX = await import("../_libs/xlsx.mjs").then((n) => n.t);
			const sheet = XLSX.utils.json_to_sheet(result.rows.map((lead) => ({
				"#": lead.leadNumber,
				Name: lead.name,
				Email: lead.email,
				Phone: lead.phone,
				Amount: lead.amount,
				Term: lead.term,
				Objective: lead.objective,
				Liquidity: lead.liquidity,
				Source: lead.source,
				Status: lead.status,
				Advisor: lead.advisor,
				Process: lead.process,
				Received: lead.receivedAt ? new Date(lead.receivedAt).toLocaleString() : ""
			})));
			const book = XLSX.utils.book_new();
			XLSX.utils.book_append_sheet(book, sheet, "Leads");
			XLSX.writeFile(book, "leads.xlsx");
			setNotice(`Exported ${result.rows.length} ${result.rows.length === 1 ? "lead" : "leads"}.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The leads could not be exported.");
		} finally {
			setExporting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold",
				children: "Leads"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-fg",
				children: lockedAdvisorId ? "These are the leads assigned to you. Use Email to open a letter, or switch to Lead emails to send one." : "Search the pipeline, then filter by source, status, advisor, or when the lead arrived. Add many leads at once from an Excel file."
			})] }), lockedAdvisorId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
						onClick: () => setImportOpen((current) => !current),
						children: importOpen ? "Close import" : "Import Excel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
						disabled: exporting,
						onClick: () => void exportSheet(),
						children: exporting ? "Exporting…" : "Export"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
						disabled: syncing,
						onClick: () => void syncLeads(),
						children: syncing ? "Syncing…" : "Sync leads"
					})
				]
			})]
		}),
		importOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 rounded-lg border border-border bg-surface p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary",
					children: "Add leads from Excel"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-2xl text-sm text-fg",
					children: "Use one row per lead. The first row must be the column names. Name is required for a new lead. #, email, phone, amount, term, objective, liquidity, source, advisor, and process are optional. If the email is already here and the row has a #, that number is saved on the existing lead."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
						onClick: () => void downloadLeadTemplate(),
						children: "Download template"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "min-h-11 cursor-pointer rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
						children: ["Choose file", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: ".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv",
							className: "sr-only",
							onChange: (event) => {
								const file = event.target.files?.[0];
								event.target.value = "";
								chooseSheet(file);
							}
						})]
					})]
				}),
				sheetName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-fg",
					children: [
						sheetName,
						" · ",
						sheetLeads.length,
						" ",
						sheetLeads.length === 1 ? "row" : "rows",
						" in the file",
						importReport ? "" : " · checking who is already here…"
					]
				}) : null,
				importReport ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-fg",
						children: [
							importReport.created,
							" new · ",
							importReport.existing,
							" already in · ",
							importReport.updated,
							" number ",
							importReport.updated === 1 ? "update" : "updates",
							" · ",
							importReport.duplicates,
							" repeated in the file · ",
							importReport.problems,
							" ",
							importReport.problems === 1 ? "problem" : "problems"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 max-h-96 overflow-auto rounded-md border border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "min-w-full text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "sticky top-0 bg-[#f7f7f7] text-xs uppercase tracking-wide text-heading",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2",
										children: "Row"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2",
										children: "Result"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2",
										children: "In the file"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2",
										children: "Already here"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2",
										children: "Note"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: importReport.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 whitespace-nowrap",
										children: row.line
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 whitespace-nowrap font-semibold text-primary",
										children: row.action === "new" ? "New" : row.action === "update" ? "Update #" : row.action === "exists" ? "Already in" : row.action === "duplicate" ? "Repeated" : "Problem"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-3 py-2",
										children: [
											row.name || "No name",
											row.email ? ` · ${row.email}` : "",
											row.leadNumber ? ` · #${row.leadNumber}` : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2",
										children: row.existingName ? `${row.existingName}${row.existingNumber ? ` · #${row.existingNumber}` : ""}${row.existingStatus ? ` · ${row.existingStatus}` : ""}${row.existingAdvisor ? ` · ${row.existingAdvisor}` : ""}` : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 text-fg",
										children: row.note
									})
								]
							}, `${row.line}-${row.email}`)) })]
						})
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Advisor when the file does not name one"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: importAdvisorId,
							onChange: (event) => {
								const value = event.target.value;
								setImportAdvisorId(value);
								if (sheetLeads.length) reviewSheet(sheetLeads, value, importProcess).catch(() => setError("The import report could not be refreshed."));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Unassigned"
							}), advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: advisor.id,
								children: advisor.name
							}, advisor.id))]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Who completes the certificate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: importProcess,
							onChange: (event) => {
								const value = event.target.value;
								setImportProcess(value);
								if (sheetLeads.length) reviewSheet(sheetLeads, importAdvisorId, value).catch(() => setError("The import report could not be refreshed."));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "assisted",
								children: "Advisor processes the deal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "portal",
								children: "Client uses the portal"
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: importing || !importReport || !importReport.created && !importReport.updated,
					onClick: () => void importSheet(),
					children: importing ? "Importing…" : !importReport ? "Checking the file…" : importReport.created || importReport.updated ? `Import ${importReport.created} new${importReport.updated ? `, update ${importReport.updated} #` : ""}` : "Nothing new to import"
				})
			]
		}) : null,
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Search"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${controlClass} mt-1`,
						value: query,
						placeholder: "Name, email, or phone",
						onChange: (event) => setQuery(event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Source"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${controlClass} mt-1`,
						value: source,
						onChange: (event) => setSource(event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "All sources"
						}), (page?.sources ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item,
							children: item
						}, item))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${controlClass} mt-1`,
						value: status,
						onChange: (event) => setStatus(event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "All statuses"
						}), (page?.statuses ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item,
							children: item
						}, item))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Advisor"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${controlClass} mt-1`,
						value: lockedAdvisorId || advisorId,
						disabled: Boolean(lockedAdvisorId),
						onChange: (event) => setAdvisorId(event.target.value),
						children: [lockedAdvisorId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "All advisors"
						}), advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: advisor.id,
							children: advisor.name
						}, advisor.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Received from"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "date",
						className: `${controlClass} mt-1`,
						value: from,
						onChange: (event) => setFrom(event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Received to"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "date",
						className: `${controlClass} mt-1`,
						value: to,
						onChange: (event) => setTo(event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 self-end text-sm font-semibold text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: withEmail,
						onChange: (event) => setWithEmail(event.target.checked)
					}), "Has an email"]
				})
			]
		}),
		picked.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap items-center gap-3 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold text-primary",
					children: [picked.length, " selected"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 px-3 font-semibold text-primary",
					onClick: () => openMail(picked),
					children: "Email selected"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 px-3 font-semibold text-primary",
					onClick: () => setPicked([]),
					children: "Clear"
				})
			]
		}) : null,
		mailLeads ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadQuickMail, {
			leads: mailLeads,
			advisors,
			lockedAdvisorId,
			onClose: () => setMailLeads(null),
			onSent: (message, sentIds) => {
				setNotice(message);
				setMailLeads(null);
				setPicked((current) => current.filter((item) => !sentIds.includes(item.id)));
				load().catch(() => void 0);
			}
		}, mailLeads.map((lead) => lead.id).join(",")) : null,
		calls.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 rounded-lg border border-border bg-surface p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-primary",
				children: "Call requests"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 grid gap-2 text-sm",
				children: calls.map((call) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-fg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: call.name
						}),
						" · ",
						callDay(call.callOn),
						" · ",
						call.callTime,
						call.timeZone ? ` ${call.timeZone}` : "",
						" · ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex min-h-11 items-center font-semibold text-primary",
							onClick: () => phone?.callNumber(call.phone, call.name),
							children: call.phone
						}),
						call.note ? ` · ${call.note}` : "",
						call.advisorName ? ` · ${call.advisorName}` : ""
					]
				}, `${call.email}-${call.submittedAt}`))
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 overflow-x-auto rounded-lg border border-border bg-surface",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[860px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-border text-xs tracking-wide text-primary uppercase",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "w-10 px-3 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: allPicked,
								disabled: !selectable.length,
								"aria-label": "Select leads on this page",
								onClick: (event) => event.stopPropagation(),
								onChange: (event) => togglePage(event.target.checked)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadSortHeader, {
							label: "#",
							column: "number",
							sort,
							direction,
							onSort: chooseSort
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadSortHeader, {
							label: "Lead",
							column: "name",
							sort,
							direction,
							onSort: chooseSort
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadSortHeader, {
							label: "Status",
							column: "status",
							sort,
							direction,
							onSort: chooseSort
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadSortHeader, {
							label: "Advisor",
							column: "advisor",
							sort,
							direction,
							onSort: chooseSort
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((lead) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "cursor-pointer border-b border-border last:border-0 " + (openId === lead.id ? "bg-step-idle" : ""),
					onClick: () => setOpenId((current) => current === lead.id ? "" : lead.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-3",
							onClick: (event) => event.stopPropagation(),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: picked.some((item) => item.id === lead.id),
								disabled: !leadHasEmail(lead),
								"aria-label": `Select ${lead.name}`,
								onChange: () => toggleLead(lead)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 font-semibold text-primary",
							children: lead.leadNumber || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold text-primary",
									children: lead.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex flex-wrap items-center gap-x-1 text-fg",
									children: [
										lead.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lead.email }) : null,
										lead.email && lead.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }) : null,
										lead.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "inline-flex min-h-11 items-center font-semibold text-primary",
											onClick: (event) => {
												event.stopPropagation();
												phone?.callNumber(lead.phone, lead.name);
											},
											children: lead.phone
										}) : null,
										!lead.email && !lead.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No contact" }) : null
									]
								}),
								calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-1 block text-sm font-semibold text-primary",
									children: [
										"Call ",
										callDay(calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()).callOn),
										" · ",
										calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()).callTime,
										calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()).timeZone ? ` ${calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()).timeZone}` : ""
									]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex gap-1",
									onClick: (event) => event.stopPropagation(),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 px-3 text-sm font-semibold text-primary",
											onClick: () => openMail([lead]),
											children: "Email"
										}),
										lockedAdvisorId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 px-3 text-sm font-semibold text-primary",
											onClick: () => {
												setDraft(lead);
												document.getElementById("lead-editor")?.scrollIntoView({
													behavior: "smooth",
													block: "start"
												});
											},
											children: "Edit"
										}),
										lockedAdvisorId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 px-3 text-sm font-semibold text-primary",
											onClick: () => void remove(lead.id),
											children: "Remove"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: lead.status || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							onClick: (event) => event.stopPropagation(),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: controlClass,
								"aria-label": `Advisor for ${lead.name}`,
								value: lead.advisorId || "",
								disabled: Boolean(lockedAdvisorId),
								onChange: (event) => void setAdvisor(lead, event.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Unassigned"
								}), advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: advisor.id,
									children: advisor.name
								}, advisor.id))]
							})
						})
					]
				}), openId === lead.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
					className: "border-b border-border bg-bg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-4",
						colSpan: 5,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "grid gap-3 sm:grid-cols-3",
							children: [
								["#", lead.leadNumber],
								["Amount", lead.amount],
								["Term", lead.term],
								["Objective", [lead.objective, lead.liquidity].filter(Boolean).join(" · ")],
								["Source", lead.source],
								["Received", lead.receivedAt ? new Date(lead.receivedAt).toLocaleString() : ""]
							].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs font-semibold tracking-wide text-primary uppercase",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm text-fg",
								children: value || "—"
							})] }, label))
						})
					})
				}) : null] }, lead.id)) })]
			}), page && rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-4 py-6 text-sm text-fg",
				children: "No leads match these filters."
			}) : null]
		}),
		page && page.total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex flex-wrap items-center justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-fg",
				children: [
					page.total.toLocaleString(),
					" leads · ",
					(page.page - 1) * page.pageSize + 1,
					"–",
					Math.min(page.page * page.pageSize, page.total).toLocaleString()
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-10 rounded-md border border-border px-3 font-semibold text-primary disabled:opacity-40",
					disabled: page.page <= 1,
					onClick: () => void load(page.page - 1).catch(() => setError("Leads could not be loaded.")),
					children: "Previous"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-10 rounded-md border border-border px-3 font-semibold text-primary disabled:opacity-40",
					disabled: page.page * page.pageSize >= page.total,
					onClick: () => void load(page.page + 1).catch(() => setError("Leads could not be loaded.")),
					children: "Next"
				})]
			})]
		}) : null,
		lockedAdvisorId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			id: "lead-editor",
			className: "mt-6 grid gap-3 rounded-md border border-border bg-surface p-4 sm:grid-cols-2",
			onSubmit: (event) => void save(event),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary sm:col-span-2",
					children: draft.id ? "Edit lead" : "Add lead"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg sm:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-primary",
							children: "#"
						}),
						" ",
						draft.leadNumber || "—",
						" · set only by Perfex sync or Excel import"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Name",
					value: draft.name,
					onChange: (name) => setDraft({
						...draft,
						name
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Email"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: draft.email,
							onChange: (event) => setDraft({
								...draft,
								email: event.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-fg",
							children: "One address, or several separated by commas. Every address receives this lead’s email."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Phone",
					value: draft.phone,
					onChange: (phone) => setDraft({
						...draft,
						phone
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Preferred deposit amount",
					value: draft.amount,
					onChange: (amount) => setDraft({
						...draft,
						amount
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Term",
					value: draft.term,
					onChange: (term) => setDraft({
						...draft,
						term
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Objective",
					value: draft.objective,
					onChange: (objective) => setDraft({
						...draft,
						objective
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Liquidity",
					value: draft.liquidity,
					onChange: (liquidity) => setDraft({
						...draft,
						liquidity
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
					label: "Lead source",
					value: draft.source,
					onChange: (source) => setDraft({
						...draft,
						source
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Advisor"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: controlClass,
						value: draft.advisorId || "",
						onChange: (event) => setDraft({
							...draft,
							advisorId: event.target.value
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Unassigned"
						}), advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: advisor.id,
							children: advisor.name
						}, advisor.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sm:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1.5 text-sm font-medium",
							children: "Who completes the certificate"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + ((draft.process || "assisted") === "assisted" ? "border-action bg-action text-on-primary" : "border-border text-primary"),
								onClick: () => setDraft({
									...draft,
									process: "assisted"
								}),
								children: "Advisor processes the deal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (draft.process === "portal" ? "border-action bg-action text-on-primary" : "border-border text-primary"),
								onClick: () => setDraft({
									...draft,
									process: "portal"
								}),
								children: "Client uses the portal"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-fg",
							children: draft.process === "portal" ? "The application asks for a password and the client continues in the portal." : "Default. The application does not ask for a password. You complete the certificate."
						})
					]
				}),
				draft.status ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg sm:col-span-2",
					children: ["Status: ", draft.status]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Lead receive time"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "datetime-local",
						className: controlClass,
						value: leadTimeInput(draft.receivedAt),
						onChange: (event) => setDraft({
							...draft,
							receivedAt: event.target.value ? new Date(event.target.value).toISOString() : ""
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary",
						children: "Save lead"
					}), draft.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
						onClick: () => setDraft(emptyLead()),
						children: "Cancel"
					}) : null]
				})
			]
		})
	] });
}
function callDay(value) {
	if (!value) return "";
	const date = /* @__PURE__ */ new Date(`${value}T12:00:00`);
	return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
}
function LeadSortHeader({ label, column, sort, direction, onSort }) {
	const active = sort === column;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
		className: "px-4 py-3 font-semibold",
		"aria-sort": active ? direction === "asc" ? "ascending" : "descending" : "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "inline-flex min-h-11 items-center gap-1 uppercase",
			onClick: () => onSort(column),
			children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-3.5 " + (active ? "" : "opacity-30 ") + (active && direction === "asc" ? "rotate-180" : "") })]
		})
	});
}
function ClientPortfolioUpdates() {
	const brand = useBrand();
	const [groups, setGroups] = (0, import_react.useState)(null);
	const [logins, setLogins] = (0, import_react.useState)([]);
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [styles, setStyles] = (0, import_react.useState)(null);
	const [openEmail, setOpenEmail] = (0, import_react.useState)("");
	const [asOf, setAsOf] = (0, import_react.useState)(localDateInput);
	const [advisorId, setAdvisorId] = (0, import_react.useState)(rememberedAdvisor());
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [reloadKey, setReloadKey] = (0, import_react.useState)(0);
	const [clientName, setClientName] = (0, import_react.useState)("");
	const [clientEmail, setClientEmail] = (0, import_react.useState)("");
	const [formAdvisor, setFormAdvisor] = (0, import_react.useState)(rememberedAdvisor());
	const [drafts, setDrafts] = (0, import_react.useState)([{
		openedOn: "",
		amount: "",
		apy: "",
		months: ""
	}]);
	const [savingClient, setSavingClient] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		listFundings().then((rows) => {
			const grouped = /* @__PURE__ */ new Map();
			for (const row of rows) {
				if (row.status !== "payment_approved") continue;
				const email = String(row.email || "").trim().toLowerCase();
				if (!email) continue;
				const current = grouped.get(email) || {
					email,
					name: "",
					advisorId: "",
					rows: []
				};
				const name = String(row.signerName || "").trim();
				if (name) current.name = name;
				if (!current.advisorId && row.advisorId) current.advisorId = row.advisorId;
				current.rows.push(row);
				current.rows.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
				grouped.set(email, current);
			}
			setGroups([...grouped.values()].sort((a, b) => (a.name || a.email).localeCompare(b.name || b.email)));
		}).catch(() => setError("Active CDs could not be loaded."));
		listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
		listManualCdClients().then(setLogins).catch(() => setLogins([]));
		getEmailStyles().then(setStyles).catch(() => setStyles(null));
	}, [reloadKey]);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	const open = (groups || []).find((group) => group.email === openEmail) || null;
	const advisor = advisors.find((item) => item.id === advisorId) || null;
	const holdings = open ? portfolioHoldings(open.rows, open.email, "", null) : [];
	const letter = open && advisor && holdings.length ? cdUpdateLetter({
		leadName: open.name || open.email,
		company: brand.companyName,
		asOf,
		holdings,
		advisor,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone
	}) : null;
	const previewHtml = letter ? applyEmailStyle(letter.html, styles?.advisor || "classic", styles?.colors || null) : "";
	async function sendUpdate() {
		if (!open) return;
		setError("");
		setNotice("");
		setPending(true);
		try {
			const result = await sendActiveCdUpdate({ data: {
				id: open.rows[0].id,
				asOf,
				advisorId: advisor?.id || open.advisorId || ""
			} });
			setOpenEmail("");
			setNotice(`Portfolio update sent to ${result.email}. It includes every active CD.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The update could not be sent.");
		} finally {
			setPending(false);
		}
	}
	function patchDraft(index, field, value) {
		setDrafts((current) => current.map((item, itemIndex) => itemIndex === index ? {
			...item,
			[field]: value
		} : item));
	}
	async function saveClient(event) {
		event.preventDefault();
		setError("");
		setNotice("");
		setSavingClient(true);
		try {
			const result = await saveExistingClientCds({ data: {
				name: clientName,
				email: clientEmail,
				advisorId: formAdvisor,
				cds: drafts
			} });
			setClientName("");
			setClientEmail("");
			setDrafts([{
				openedOn: "",
				amount: "",
				apy: "",
				months: ""
			}]);
			setReloadKey((value) => value + 1);
			setNotice(result.password ? `${result.count} active ${result.count === 1 ? "CD" : "CDs"} added for ${result.email}. Portal login ${result.email} · temporary password ${result.password}` : `${result.count} active ${result.count === 1 ? "CD" : "CDs"} added for ${result.email}. The existing portal login was kept.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The client could not be saved.");
		} finally {
			setSavingClient(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-primary",
				children: "CD portfolio updates"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: "Clients with more than one active CD are listed once. Add a client who already held certificates before this desk, then send one report for every CD."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 rounded-lg border border-border bg-surface p-4",
				onSubmit: (event) => void saveClient(event),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-primary",
						children: "Add a client with active CDs"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: `${controlClass} mt-1`,
									value: clientName,
									onChange: (event) => setClientName(event.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									className: `${controlClass} mt-1`,
									value: clientEmail,
									onChange: (event) => setClientEmail(event.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "Advisor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: `${controlClass} mt-1`,
									value: formAdvisor,
									onChange: (event) => setFormAdvisor(event.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose an advisor"
									}), advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: item.id,
										children: item.name
									}, item.id))]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-3",
						children: drafts.map((cd, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 rounded-md border border-border p-3 sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold text-primary sm:col-span-4",
									children: ["CD ", index + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-primary",
										children: "Opened"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										className: `${controlClass} mt-1`,
										value: cd.openedOn,
										onChange: (event) => patchDraft(index, "openedOn", event.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-primary",
										children: "Principal"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: `${controlClass} mt-1`,
										inputMode: "decimal",
										placeholder: "250,000",
										value: cd.amount,
										onChange: (event) => patchDraft(index, "amount", event.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-primary",
										children: "Rate"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: `${controlClass} mt-1`,
										placeholder: "5.125%",
										value: cd.apy,
										onChange: (event) => patchDraft(index, "apy", event.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-primary",
										children: "Term, months"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: `${controlClass} mt-1`,
										inputMode: "numeric",
										placeholder: "22",
										value: cd.months,
										onChange: (event) => patchDraft(index, "months", event.target.value.replace(/[^\d]/g, "").slice(0, 3))
									})]
								}),
								drafts.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sm:col-span-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-sm font-semibold text-primary",
										onClick: () => setDrafts((current) => current.filter((_, itemIndex) => itemIndex !== index)),
										children: "Remove this CD"
									})
								}) : null
							]
						}, index))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
							disabled: drafts.length >= 12,
							onClick: () => setDrafts((current) => [...current, {
								openedOn: "",
								amount: "",
								apy: "",
								months: ""
							}]),
							children: "Add another CD"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
							disabled: savingClient,
							children: savingClient ? "Saving…" : "Save client"
						})]
					})
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null,
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: notice
			}) : null,
			!groups ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: "Loading…"
			}) : groups.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: "No clients with an active CD yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid gap-3",
				children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-lg border border-border bg-surface",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-primary",
								children: group.name || group.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-fg",
								children: [
									group.email,
									" · ",
									group.rows.length,
									" active ",
									group.rows.length === 1 ? "CD" : "CDs"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 grid gap-1",
								children: group.rows.map((row) => {
									const months = Number(String(row.termLabel || "").match(/(\d+)-month/)?.[1] || 0);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "text-sm text-fg",
										children: [
											row.termLabel || "Certificate",
											" · ",
											row.amount,
											" · opened ",
											row.createdAt,
											months ? ` · matures ${addMonths(row.createdAt, months)}` : ""
										]
									}, row.id);
								})
							}),
							(() => {
								const login = logins.find((item) => item.email === group.email);
								if (!login) return null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-fg",
									children: login.pendingPassword ? `Portal login ${login.email} · temporary password ${login.pendingPassword}` : login.hasLogin ? "Portal login exists. Set a new temporary password under Active CDs added on the desk to see it." : "No portal login yet. Create one under Active CDs added on the desk."
								});
							})()
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
							onClick: () => {
								setError("");
								setOpenEmail((current) => {
									const next = current === group.email ? "" : group.email;
									if (next) setAdvisorId(group.advisorId || rememberedAdvisor());
									return next;
								});
							},
							children: openEmail === group.email ? "Hide update" : "Send update"
						})]
					}), openEmail === group.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border px-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-primary",
										children: "As of"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										className: `${controlClass} mt-1`,
										value: asOf,
										onChange: (event) => setAsOf(event.target.value)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-primary",
										children: "Advisor"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: `${controlClass} mt-1`,
										value: advisorId,
										onChange: (event) => setAdvisorId(event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Choose an advisor"
										}), advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: item.id,
											children: item.name
										}, item.id))]
									})]
								})]
							}),
							letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
								html: previewHtml,
								title: letter.subject,
								height: "h-[640px]",
								meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block w-14 text-[#8c8c8c]",
											children: "From"
										}), advisor.mailbox ? `${advisor.name} <${advisor.mailbox}>` : advisor.name]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block w-14 text-[#8c8c8c]",
											children: "To"
										}), `${group.name || group.email} <${group.email}>`]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 font-semibold text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block w-14 font-normal text-[#8c8c8c]",
											children: "Subject"
										}), letter.subject]
									})
								] })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-fg",
								children: "Choose an advisor to preview every active CD for this client."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
								disabled: pending || !letter,
								onClick: () => void sendUpdate(),
								children: pending ? "Sending…" : "Send current update"
							})
						]
					}) : null]
				}, group.email))
			})
		]
	});
}
function ClientsPanel({ rows, onRefresh, onStatus, onMailed, onRemove }) {
	const [pendingId, setPendingId] = (0, import_react.useState)(null);
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const listed = rows.filter((row) => row.payload?.source !== "desk-cd");
	const selected = listed.find((row) => row.id === selectedId) ?? null;
	async function openAs(id) {
		setError("");
		setPendingId(id);
		try {
			await signInAsClient({ data: { id } });
			window.location.assign("/portal");
		} catch {
			setError("Could not sign in as this client.");
			setPendingId(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Clients"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-fg",
			children: "Approved investors, including clients whose active CD was added on the desk. Sign in as a client to open their portal."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientPortfolioUpdates, {}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManualCdClients, {
			onRefresh,
			onOpen: openAs,
			pendingId
		}),
		listed.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 rounded-lg border border-border bg-surface px-4 py-6 text-sm text-fg",
			children: "No approved application clients yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 overflow-x-auto rounded-lg border border-border bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[640px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-border text-xs tracking-wide text-primary uppercase",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Client"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Account"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: "Approved"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-semibold" })
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: listed.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "cursor-pointer border-b border-border last:border-0 " + (row.id === selectedId ? "bg-step-idle" : ""),
					onClick: () => setSelectedId(row.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold text-primary",
								children: row.applicantName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: row.email
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: row.accountType
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: [row.submittedAt, " UTC"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
								disabled: pendingId === row.id,
								onClick: (event) => {
									event.stopPropagation();
									openAs(row.id);
								},
								children: pendingId === row.id ? "Signing in…" : "Sign in as user"
							})
						})
					]
				}, row.id)) })]
			})
		}),
		selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationDetail, {
			row: selected,
			onSaved: onRefresh,
			onStatus: (status, silent) => onStatus(selected.id, status, silent),
			onMailed,
			onRemove: () => onRemove(selected.id)
		}) : null
	] });
}
function ManualCdClients({ onRefresh, onOpen, pendingId }) {
	const brand = useBrand();
	const [rows, setRows] = (0, import_react.useState)(null);
	const [selectedEmail, setSelectedEmail] = (0, import_react.useState)("");
	const [styles, setStyles] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)("");
	function load() {
		return listManualCdClients().then(setRows);
	}
	(0, import_react.useEffect)(() => {
		load().catch(() => setError("Desk clients could not be loaded."));
		getEmailStyles().then(setStyles).catch(() => setStyles(null));
	}, []);
	const selected = (rows || []).find((row) => row.email === selectedEmail) || null;
	const letter = selected?.pendingPassword ? renderStep("portal_login", "client", {
		name: selected.name,
		email: selected.email,
		detail: `Sign-in email: ${selected.email}\nTemporary password: ${selected.pendingPassword}`,
		companyName: brand.companyName,
		companyPhone: brand.companyPhone,
		emailLogo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		transactionalStyle: styles?.transactional,
		emailColors: styles?.colors
	}) : null;
	async function createLogin(email) {
		setError("");
		setNotice("");
		setPending(email);
		try {
			const result = await createManualPortalLogin({ data: { email } });
			await load();
			await onRefresh();
			setSelectedEmail(result.email);
			setNotice(`Portal login created for ${result.email}. Sign in as this client before you send the email.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The portal login could not be created.");
		} finally {
			setPending("");
		}
	}
	async function send(email) {
		setError("");
		setNotice("");
		setPending(email);
		try {
			await sendManualPortalLogin({ data: { email } });
			await load();
			setNotice(`Portal sign-in email sent to ${email}.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The email could not be sent.");
		} finally {
			setPending("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-primary",
				children: "Active CDs added on the desk"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: "Create the portal login first, open the portal as the client, then send the transactional email."
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null,
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: notice
			}) : null,
			!rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: "Loading…"
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: "No manually added active CDs yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid gap-3",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-lg border border-border bg-surface px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-primary",
								children: row.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-fg",
								children: [
									row.email,
									" · CD opened ",
									row.openedOn
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-fg",
								children: row.pendingPassword ? `Portal login ${row.email} · temporary password ${row.pendingPassword}` : row.hasLogin ? "Portal login exists. Create a new temporary password to see it again." : "No portal login yet."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
									disabled: pending === row.email,
									onClick: () => void createLogin(row.email),
									children: pending === row.email && !row.pendingPassword ? "Creating…" : row.hasLogin ? "New temporary password" : "Create portal login"
								}),
								row.applicationId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
									disabled: pendingId === row.applicationId,
									onClick: () => onOpen(row.applicationId),
									children: pendingId === row.applicationId ? "Signing in…" : "Sign in as client"
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
									onClick: () => setSelectedEmail((current) => current === row.email ? "" : row.email),
									children: selectedEmail === row.email ? "Hide email" : "Preview email"
								})
							]
						})]
					}), selectedEmail === row.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 border-t border-border pt-3",
						children: [letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
							html: letter.html,
							title: letter.subject,
							height: "h-[640px]",
							meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block w-16 text-[#8c8c8c]",
										children: "From"
									}), "Transactional mailbox"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block w-16 text-[#8c8c8c]",
										children: "To"
									}), `${row.name} <${row.email}>`]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 font-semibold text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block w-16 font-normal text-[#8c8c8c]",
										children: "Subject"
									}), letter.subject]
								})
							] })
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg",
							children: "Create the portal login to preview the email. The temporary password is included."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
							disabled: !row.pendingPassword || pending === row.email,
							onClick: () => void send(row.email),
							children: pending === row.email && row.pendingPassword ? "Sending…" : "Send portal email"
						})]
					}) : null]
				}, row.email))
			})
		]
	});
}
var PIPELINE_STEPS = [
	"Promo",
	"Application",
	"Investment",
	"Invoice",
	"Payment receipt",
	"Confirmation package",
	"CD active"
];
function mailBadge(status) {
	if (!status) return null;
	const tone = status === "opened" || status === "clicked" ? "good" : status === "bounced" || status === "complained" || status === "failed" ? "warn" : "info";
	return {
		text: MAIL_STATUS_LABEL[status] || "Sent",
		tone
	};
}
function linkLeft(expiresAt) {
	const remaining = new Date(expiresAt).getTime() - Date.now();
	if (!Number.isFinite(remaining) || remaining <= 0) return "Expired";
	const hours = Math.floor(remaining / 36e5);
	const minutes = Math.floor(remaining % 36e5 / 6e4);
	if (hours >= 1) return `${hours}h ${minutes}m left`;
	return `${Math.max(minutes, 1)}m left`;
}
function pipelineView(row) {
	const applied = Boolean(row.applicationStatus);
	const created = Boolean(row.fundingStatus);
	const signed = Boolean(row.investmentSigned);
	const invoiceApproved = row.fundingStatus === "instructions_sent" || row.fundingStatus === "payment_approved";
	const paymentIn = Boolean(row.paymentUploaded) || row.certificateActive;
	const packageSent = Boolean(row.confirmationMailStatus) || row.certificateActive;
	const investmentDone = applied && (signed || invoiceApproved || row.certificateActive);
	const promoSent = Boolean(row.mailStatus);
	const done = [
		promoSent || row.applicationSent || applied,
		applied,
		investmentDone,
		investmentDone && invoiceApproved,
		investmentDone && invoiceApproved && paymentIn,
		investmentDone && invoiceApproved && paymentIn && packageSent,
		row.certificateActive
	];
	const current = done.findIndex((flag) => !flag);
	const promo = promoSent ? [mailBadge(row.mailStatus) || {
		text: "Sent",
		tone: "info"
	}] : [];
	const application = [];
	if (applied) application.push({
		text: "Applied",
		tone: "good"
	});
	else if (row.applicationSent) {
		application.push(mailBadge(row.applicationMailStatus) || {
			text: "Sent",
			tone: "info"
		});
		if (row.inviteStatus === "open" && row.inviteExpiresAt) application.push({
			text: linkLeft(row.inviteExpiresAt),
			tone: linkLeft(row.inviteExpiresAt) === "Expired" ? "warn" : "info"
		});
		else application.push({
			text: "Expired",
			tone: "warn"
		});
	}
	const investment = [];
	if (applied && (created || invoiceApproved)) {
		investment.push({
			text: "Created",
			tone: "info"
		});
		if (signed) investment.push({
			text: "Signed",
			tone: "good"
		});
	}
	const invoice = [];
	if (applied) {
		const sent = mailBadge(row.invoiceMailStatus);
		if (sent) invoice.push(sent);
		else if (invoiceApproved) invoice.push({
			text: "Sent",
			tone: "info"
		});
		if (invoiceApproved) invoice.push({
			text: "Approved",
			tone: "good"
		});
	}
	const payment = [];
	if (invoiceApproved) {
		const sent = mailBadge(row.paymentMailStatus);
		if (sent) payment.push(sent);
		if (row.paymentUploaded || row.certificateActive) payment.push({
			text: "Uploaded",
			tone: "good"
		});
		else payment.push({
			text: "Waiting",
			tone: "info"
		});
	}
	const confirmation = [];
	if (paymentIn) {
		const sent = mailBadge(row.confirmationMailStatus);
		if (sent) confirmation.push(sent);
		else if (packageSent) confirmation.push({
			text: "Sent",
			tone: "info"
		});
	}
	return {
		done,
		current,
		badges: [
			promo,
			application,
			investment,
			invoice,
			payment,
			confirmation,
			row.certificateActive ? [{
				text: "Active",
				tone: "good"
			}] : []
		]
	};
}
function statusBadgeClass(tone) {
	if (tone === "good") return "bg-[#e7f6ee] text-[#0d6e4f]";
	if (tone === "warn") return "bg-[#fde8e6] text-[#b42318]";
	return "bg-[#e8f4ff] text-action";
}
function PipelineSteps({ row }) {
	const view = pipelineView(row);
	const stage = view.current === -1 ? PIPELINE_STEPS.length - 1 : view.current;
	const percent = Math.max(stage, 0) / (PIPELINE_STEPS.length - 1) * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex items-baseline justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs font-semibold text-step",
				children: [
					"Step ",
					Math.min(stage + 1, PIPELINE_STEPS.length),
					" of ",
					PIPELINE_STEPS.length
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold text-primary",
				children: PIPELINE_STEPS[stage]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative h-2 overflow-hidden rounded-full bg-step-track",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full rounded-full bg-step-fill",
				style: { width: view.current === -1 ? "100%" : `${percent}%` }
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-3 flex items-start",
			children: PIPELINE_STEPS.map((name, index) => {
				const done = view.done[index];
				const active = view.current === index;
				const expired = index === 1 && !done && row.applicationSent && row.inviteStatus !== "open";
				const badges = view.current === -1 || index <= view.current ? view.badges[index] : [];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: index < PIPELINE_STEPS.length - 1 ? "flex flex-1 items-start" : "w-24 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex w-20 shrink-0 flex-col items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-8 items-center justify-center rounded-full text-xs font-semibold " + (expired ? "bg-[#b42318] text-white" : active ? "bg-step text-on-primary" : done ? "bg-step-done text-on-primary" : "bg-step-idle text-step"),
								"aria-current": active ? "step" : void 0,
								children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "size-3.5",
									"aria-hidden": "true"
								}) : index + 1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1.5 text-center text-xs leading-tight " + (active || expired ? "font-semibold text-primary" : "text-fg"),
								children: name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 flex flex-col items-center gap-1",
								children: badges.map((badge) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-tight " + statusBadgeClass(badge.tone),
									children: badge.text
								}, badge.text))
							})
						]
					}), index < PIPELINE_STEPS.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-4 h-0.5 flex-1 rounded-full " + (done ? "bg-step-done" : "bg-step-idle"),
						"aria-hidden": "true"
					}) : null]
				}, name);
			})
		})
	] });
}
function dealStage(row) {
	const view = pipelineView(row);
	return view.current === -1 ? PIPELINE_STEPS.length - 1 : view.current;
}
function assistedNext(row) {
	const applied = Boolean(row.applicationStatus);
	if (!applied && !row.applicationSent) return "application";
	if (!applied && row.inviteStatus !== "open") return "link";
	if (applied && row.applicationStatus !== "approved" && !row.certificateActive) return "received";
	return "";
}
function AssistedDealTree({ rows, pending, onApplication, onResend, onReceived }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "mt-4",
		children: PIPELINE_STEPS.map((name, index) => {
			const deals = rows.filter((row) => dealStage(row) === index);
			const last = index === PIPELINE_STEPS.length - 1;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "grid grid-cols-[28px_minmax(0,1fr)] gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold " + (deals.length ? "bg-step text-on-primary" : "bg-step-idle text-step"),
						children: index + 1
					}), last ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 w-px flex-1 bg-step-idle" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: last ? "" : "pb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-primary",
							children: name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-fg",
							children: deals.length ? `${deals.length}` : "None"
						})]
					}), deals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "No deals on this step."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 grid gap-2",
						children: deals.map((row) => {
							const view = pipelineView(row);
							const next = assistedNext(row);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-md border border-border bg-surface px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold text-primary",
												children: row.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm text-fg",
												children: [row.email, row.advisorName ? ` · ${row.advisorName}` : ""]
											})]
										}),
										next === "application" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary",
											onClick: () => onApplication(row),
											children: "Send application"
										}) : null,
										next === "link" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
											disabled: pending,
											onClick: () => onResend(row),
											children: "Send new link"
										}) : null,
										next === "received" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
											disabled: pending,
											onClick: () => onReceived(row),
											children: "App and ID received"
										}) : null
									]
								}), view.badges[index]?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 flex flex-wrap gap-1",
									children: view.badges[index].map((badge) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full px-2 py-0.5 text-[11px] font-semibold " + statusBadgeClass(badge.tone),
										children: badge.text
									}, badge.text))
								}) : null]
							}, row.email);
						})
					})]
				})]
			}, name);
		})
	});
}
function IntroOpensPanel({ onApplication, assistedOnly = false }) {
	const brand = useBrand();
	const [rows, setRows] = (0, import_react.useState)(null);
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [query, setQuery] = (0, import_react.useState)("");
	const [advisorId, setAdvisorId] = (0, import_react.useState)("");
	const [reportFrom, setReportFrom] = (0, import_react.useState)(() => {
		const date = /* @__PURE__ */ new Date();
		date.setUTCDate(date.getUTCDate() - 30);
		return date.toISOString().slice(0, 10);
	});
	const [reportTo, setReportTo] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	const [reportApplications, setReportApplications] = (0, import_react.useState)(false);
	const [view, setView] = (0, import_react.useState)("open");
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [review, setReview] = (0, import_react.useState)(null);
	function load(next = view) {
		return (next === "trash" ? listTrashOpens() : listIntroOpens()).then(setRows);
	}
	(0, import_react.useEffect)(() => {
		listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
	}, []);
	(0, import_react.useEffect)(() => {
		load(view).catch(() => setError(view === "trash" ? "Trash could not be loaded." : "Opened introductions could not be loaded."));
		const onSync = () => {
			load(view).catch(() => void 0);
		};
		window.addEventListener("desk-mail-sync", onSync);
		return () => window.removeEventListener("desk-mail-sync", onSync);
	}, [view]);
	async function sync() {
		setPending(true);
		setError("");
		setNotice("");
		try {
			const result = await syncMailStatuses();
			await load();
			setNotice(`Synced ${result.updated} of ${result.checked}. ${result.opened} opened or clicked.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Mail status could not be synced.");
		} finally {
			setPending(false);
		}
	}
	async function trash(email) {
		setError("");
		setNotice("");
		try {
			await trashIntroOpen({ data: { email } });
			await load();
			setNotice("Moved to trash.");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Could not move this open to trash.");
		}
	}
	async function restore(email) {
		setError("");
		setNotice("");
		try {
			await restoreIntroOpen({ data: { email } });
			await load();
			setNotice("Restored to Opens.");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Could not restore this open.");
		}
	}
	async function resendPromo(row) {
		setError("");
		setNotice("");
		if (!row.advisorId) {
			setError("This open has no advisor, so the rates introduction cannot be sent.");
			return;
		}
		setPending(true);
		try {
			await sendLeadIntro({ data: {
				advisorId: row.advisorId,
				name: row.name,
				email: row.email
			} });
			await load();
			setNotice(`Rates introduction sent again to ${row.email}.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The rates introduction could not be sent.");
		} finally {
			setPending(false);
		}
	}
	async function sendExclusive(row) {
		setError("");
		setNotice("");
		if (!row.advisorId) {
			setError("This open has no advisor, so Promo rates cannot be sent.");
			return;
		}
		setPending(true);
		try {
			await sendLeadExclusive({ data: {
				advisorId: row.advisorId,
				name: row.name,
				email: row.email,
				fdicStyle: "standard"
			} });
			await load();
			setNotice(`Promo rates sent to ${row.email}.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Promo rates could not be sent.");
		} finally {
			setPending(false);
		}
	}
	async function resendApplication(row) {
		setError("");
		setNotice("");
		setPending(true);
		try {
			await resendOpenApplication({ data: { email: row.email } });
			await load();
			setNotice(`A new 48-hour application link was sent to ${row.email}. Older links for that email no longer open.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The application email could not be sent.");
		} finally {
			setPending(false);
		}
	}
	async function sendReminder(row) {
		setError("");
		setNotice("");
		if (!row.advisorId) {
			setError("This open has no advisor, so the reminder cannot be sent.");
			return;
		}
		setPending(true);
		try {
			await sendLeadPromoReminder({ data: {
				advisorId: row.advisorId,
				name: row.name,
				email: row.email
			} });
			await load();
			setNotice(`Promo application reminder sent to ${row.email}.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The reminder could not be sent.");
		} finally {
			setPending(false);
		}
	}
	async function sendCdars(row) {
		setError("");
		setNotice("");
		if (!row.advisorId) {
			setError("This open has no advisor, so the CDARS email cannot be sent.");
			return;
		}
		setPending(true);
		try {
			await sendLeadCdars({ data: {
				advisorId: row.advisorId,
				name: row.name,
				email: row.email
			} });
			await load();
			setNotice(`CDARS application sent to ${row.email}.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The CDARS email could not be sent.");
		} finally {
			setPending(false);
		}
	}
	async function openAccountReview(row) {
		setError("");
		setNotice("");
		setPending(true);
		const fallbackMonths = Number(String(row.term || "").match(/\d+/)?.[0] || 10);
		try {
			const found = await applicationAccountTerms({ data: { email: row.email } });
			const months = found.months || (Number.isFinite(fallbackMonths) && fallbackMonths > 0 ? fallbackMonths : 10);
			setReview({
				email: row.email,
				name: row.name,
				advisorId: row.advisorId,
				amount: found.amount || row.amount || "",
				apy: found.apy || "",
				months: String(months)
			});
			if (!found.months && !found.apy) setNotice("No submitted application was found, so the term was taken from the lead.");
		} catch (caught) {
			setReview({
				email: row.email,
				name: row.name,
				advisorId: row.advisorId,
				amount: row.amount || "",
				apy: "",
				months: Number.isFinite(fallbackMonths) && fallbackMonths > 0 ? String(fallbackMonths) : "10"
			});
			setError(caught instanceof Error && caught.message ? caught.message : "The application rate could not be loaded.");
		} finally {
			setPending(false);
		}
	}
	async function sendAccountReady() {
		if (!review) return;
		setError("");
		setNotice("");
		if (!review.advisorId) {
			setError("This open has no advisor, so the email cannot be sent.");
			return;
		}
		setPending(true);
		try {
			await sendLeadAccountReady({ data: {
				advisorId: review.advisorId,
				name: review.name,
				email: review.email,
				amount: review.amount,
				apy: review.apy,
				months: Number(review.months)
			} });
			setReview(null);
			setNotice(`Application received email sent to ${review.email}.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The email could not be sent.");
		} finally {
			setPending(false);
		}
	}
	async function remove(email) {
		setError("");
		setNotice("");
		try {
			await removeIntroOpen({ data: { email } });
			await load();
			setNotice("Removed.");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Could not remove this open.");
		}
	}
	const reviewAdvisor = review ? advisors.find((item) => item.id === review.advisorId) : null;
	const reviewLetter = review ? accountReadyLetter({
		leadName: review.name,
		company: brand.companyName,
		amount: review.amount || "0",
		apy: review.apy || "0",
		months: Number(review.months) || 10,
		advisor: reviewAdvisor || void 0,
		logo: brand.emailLogo,
		portalUrl: brand.publicDomain,
		companyPhone: brand.companyPhone
	}) : null;
	function listed(row) {
		const needle = query.trim().toLowerCase();
		const lead = `${row.name} ${row.email} ${row.phone || ""}`.toLowerCase();
		if (needle && !lead.includes(needle)) return false;
		if (assistedOnly && row.process === "portal") return false;
		if (advisorId === "none") return !row.advisorId;
		if (advisorId) return row.advisorId === advisorId;
		return true;
	}
	const listedRows = (rows ?? []).filter(listed);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold",
				children: assistedOnly ? "Assisted deals" : view === "trash" ? "Trash" : "Opens"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-fg",
				children: assistedOnly ? "Advisor-assisted deals, grouped by the step they are on. Every step stays visible." : view === "trash" ? "Restore an open to put it back in the list, or remove it for good." : "A lead appears after a rates introduction, Promo rates, Promo rates 250+, or an application email. Status badges sit under the step. An expired application link can be sent again."
			})] }), view === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
				disabled: pending,
				onClick: () => void sync(),
				children: pending ? "Syncing…" : "Sync status"
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: (assistedOnly ? [] : [["open", "Opens"], ["trash", "Trash"]]).map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (view === id ? "border-action bg-action text-on-primary" : "border-border text-primary"),
				onClick: () => setView(id),
				children: label
			}, id))
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		review && reviewLetter ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-4 rounded-lg border border-border bg-surface p-4",
			onSubmit: (event) => {
				event.preventDefault();
				sendAccountReady();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary",
					children: "Review before sending"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-fg",
					children: [
						"This confirms the application and photo identification for ",
						review.name,
						" (",
						review.email,
						"). Check the amount, rate, and term, then send."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-3 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Amount"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								value: review.amount,
								placeholder: "500,000",
								onChange: (event) => setReview((current) => ({
									...current,
									amount: event.target.value
								}))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "APY"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								value: review.apy,
								placeholder: "5.5%",
								onChange: (event) => setReview((current) => ({
									...current,
									apy: event.target.value
								}))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Term, months"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								inputMode: "numeric",
								value: review.months,
								onChange: (event) => setReview((current) => ({
									...current,
									months: event.target.value
								}))
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
					html: reviewLetter.html,
					title: reviewLetter.subject,
					height: "h-[640px]",
					meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-14 text-[#8c8c8c]",
								children: "From"
							}), reviewAdvisor?.mailbox ? `${reviewAdvisor.name} <${reviewAdvisor.mailbox}>` : reviewAdvisor?.name || "Advisor"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-14 text-[#8c8c8c]",
								children: "To"
							}), `${review.name} <${review.email}>`]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-semibold text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-14 font-normal text-[#8c8c8c]",
								children: "Subject"
							}), reviewLetter.subject]
						})
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
						disabled: pending,
						children: pending ? "Sending…" : "Send email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
						onClick: () => setReview(null),
						children: "Cancel"
					})]
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Search lead"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: query,
					placeholder: "Name, email, or phone",
					onChange: (event) => setQuery(event.target.value)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Advisor"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: `${controlClass} mt-1`,
					value: advisorId,
					onChange: (event) => setAdvisorId(event.target.value),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "All advisors"
						}),
						advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: advisor.id,
							children: advisor.name
						}, advisor.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "none",
							children: "No advisor"
						})
					]
				})]
			})]
		}),
		view === "open" && !assistedOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex flex-wrap items-end gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "From"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "date",
						className: `${controlClass} mt-1`,
						value: reportFrom,
						onChange: (event) => setReportFrom(event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "To"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "date",
						className: `${controlClass} mt-1`,
						value: reportTo,
						onChange: (event) => setReportTo(event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mb-2 flex min-h-11 items-center gap-2 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: reportApplications,
						onChange: (event) => setReportApplications(event.target.checked)
					}), "Application email sent"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
					disabled: pending,
					onClick: () => {
						setError("");
						setNotice("");
						setPending(true);
						downloadOpensReport({ data: {
							from: reportFrom,
							to: reportTo,
							advisorId,
							applicationsOnly: reportApplications
						} }).then(({ pdf, filename }) => {
							const bytes = Uint8Array.from(atob(pdf), (char) => char.charCodeAt(0));
							const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
							const link = document.createElement("a");
							link.href = url;
							link.download = filename;
							link.click();
							URL.revokeObjectURL(url);
							setNotice("Opens report downloaded.");
						}).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The report could not be created.")).finally(() => setPending(false));
					},
					children: pending ? "Preparing…" : "Download PDF"
				})
			]
		}) : null,
		assistedOnly && rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssistedDealTree, {
			rows: listedRows,
			pending,
			onApplication: (row) => onApplication({
				id: row.leadId,
				name: row.name,
				email: row.email,
				phone: row.phone,
				amount: row.amount,
				term: row.term,
				objective: "",
				liquidity: "",
				source: "",
				status: "",
				advisorId: row.advisorId,
				receivedAt: (/* @__PURE__ */ new Date()).toISOString(),
				process: "assisted"
			}),
			onResend: (row) => void resendApplication(row),
			onReceived: (row) => void openAccountReview(row)
		}) : null,
		assistedOnly && !rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "Loading…"
		}) : null,
		assistedOnly ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-3",
			children: listedRows.map((row) => {
				const applied = Boolean(row.applicationStatus);
				const linkExpired = !applied && row.applicationSent && row.inviteStatus !== "open";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-lg border border-border bg-surface px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-primary",
									children: row.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-fg",
									children: row.email
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-fg",
								children: row.advisorName || "No advisor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm whitespace-nowrap text-fg",
								children: [row.sentAt, " UTC"]
							}),
							view === "open" && linkExpired ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
								disabled: pending,
								onClick: () => void resendApplication(row),
								children: "Send new link"
							}) : view === "open" && !row.applicationSent && !applied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary",
								onClick: () => onApplication({
									id: row.leadId,
									name: row.name,
									email: row.email,
									phone: row.phone,
									amount: row.amount,
									term: row.term,
									objective: "",
									liquidity: "",
									source: "",
									status: "",
									advisorId: row.advisorId,
									receivedAt: (/* @__PURE__ */ new Date()).toISOString()
								}),
								children: "Application email"
							}) : null,
							view === "open" && row.applicationSent && row.inviteStatus === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
								disabled: pending,
								onClick: () => void resendApplication(row),
								children: "Send new link"
							}) : null,
							view === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								disabled: pending,
								onClick: () => void resendPromo(row),
								children: "Resend Rates intro"
							}) : null,
							view === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								disabled: pending,
								onClick: () => void sendExclusive(row),
								children: "Promo rates"
							}) : null,
							view === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								disabled: pending,
								onClick: () => void sendReminder(row),
								children: "Promo reminder"
							}) : null,
							view === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								disabled: pending,
								onClick: () => void sendCdars(row),
								children: "CDARS"
							}) : null,
							view === "open" && applied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60",
								disabled: pending,
								onClick: () => void openAccountReview(row),
								children: "App & ID received"
							}) : null,
							view === "trash" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
								onClick: () => void restore(row.email),
								children: "Restore"
							}) : null,
							view === "trash" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
								onClick: () => void remove(row.email),
								children: "Remove"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
								onClick: () => void trash(row.email),
								children: "Delete"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 border-t border-border pt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PipelineSteps, { row })
					})]
				}, row.email);
			})
		}),
		assistedOnly || !rows ? null : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: view === "trash" ? "Trash is empty." : "No promo or application emails have been sent yet."
		}) : listedRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "No opens match this search."
		}) : null
	] });
}
function downloadInboxFile(file) {
	const bytes = Uint8Array.from(atob(file.content), (char) => char.charCodeAt(0));
	const url = URL.createObjectURL(new Blob([bytes], { type: file.contentType || "application/octet-stream" }));
	const link = document.createElement("a");
	link.href = url;
	link.download = file.filename || "attachment";
	link.click();
	window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function InboxPanel({ lockedAdvisorId = "" }) {
	const brand = useBrand();
	const [rows, setRows] = (0, import_react.useState)(null);
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [advisorId, setAdvisorId] = (0, import_react.useState)(lockedAdvisorId || "");
	const [selectedId, setSelectedId] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [replyOpen, setReplyOpen] = (0, import_react.useState)(false);
	const [replyBody, setReplyBody] = (0, import_react.useState)("");
	const [compose, setCompose] = (0, import_react.useState)({
		advisorId: lockedAdvisorId || rememberedAdvisor(),
		leadId: "",
		subject: "",
		message: ""
	});
	const [leadQuery, setLeadQuery] = (0, import_react.useState)("");
	const [leads, setLeads] = (0, import_react.useState)([]);
	const selected = (rows ?? []).find((row) => row.id === selectedId) || null;
	const pickedLead = leads.find((lead) => lead.id === compose.leadId);
	const [composePreview, setComposePreview] = (0, import_react.useState)(null);
	const [replyError, setReplyError] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [messageFiles, setMessageFiles] = (0, import_react.useState)([]);
	const replyAdvisor = selected ? advisors.find((item) => item.id === selected.advisorId) || advisors.find((item) => item.name === selected.advisorName) : null;
	const replySubject = selected ? /^re:/i.test(selected.subject) ? selected.subject : `Re: ${selected.subject}` : "";
	const replyLetter = selected && selected.direction === "in" ? advisorNoteLetter({
		company: brand.companyName,
		companyPhone: brand.companyPhone,
		logo: brand.emailLogo,
		pageUrl: brand.publicDomain,
		advisor: {
			name: replyAdvisor?.name || selected.advisorName || brand.companyName,
			phone: replyAdvisor?.phone || "",
			email: replyAdvisor?.email || "",
			mailbox: replyAdvisor?.mailbox || "",
			role: replyAdvisor?.role || "",
			personalPhone: replyAdvisor?.personalPhone || ""
		},
		greeting: selected.fromName ? `Dear ${selected.fromName},` : "Hello,",
		message: replyBody.trim() || " "
	}) : null;
	(0, import_react.useEffect)(() => {
		if (!compose.advisorId) {
			setComposePreview(null);
			return;
		}
		const timer = setTimeout(() => {
			previewAdvisorInboxMail({ data: {
				advisorId: compose.advisorId,
				toName: pickedLead?.name || "",
				toEmail: pickedLead?.email || "",
				subject: compose.subject,
				message: compose.message
			} }).then(setComposePreview).catch(() => setComposePreview(null));
		}, 300);
		return () => clearTimeout(timer);
	}, [
		compose.advisorId,
		compose.subject,
		compose.message,
		pickedLead?.name,
		pickedLead?.email
	]);
	async function load(nextAdvisor = advisorId) {
		const result = await listInboxMessages({ data: { advisorId: nextAdvisor } });
		setRows(result.rows);
	}
	async function sync(nextAdvisor = advisorId) {
		setPending(true);
		setError("");
		try {
			const result = await syncInboxNow();
			await load(nextAdvisor);
			const problem = result.errors?.[0];
			if (problem) setError(problem);
			const imported = result.added ? `${result.added} new message${result.added === 1 ? "" : "s"}.` : "No new mail in the latest messages on the server.";
			const headline = result.notified ? `Telegram notice sent for ${result.notified} message${result.notified === 1 ? "" : "s"}.` : result.telegram ? result.telegram : result.checked ? imported : "No advisor has IMAP settings yet.";
			setNotice([headline, result.detail].filter(Boolean).join(" "));
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Inbox could not be synced.");
		} finally {
			setPending(false);
		}
	}
	(0, import_react.useEffect)(() => {
		if (lockedAdvisorId) {
			setAdvisorId(lockedAdvisorId);
			setCompose((current) => ({
				...current,
				advisorId: lockedAdvisorId
			}));
		}
		listAdvisors().then(setAdvisors).catch(() => setError("Advisors could not be loaded."));
		load(lockedAdvisorId).catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "Inbox could not be loaded."));
		syncInboxNow().then(() => load(lockedAdvisorId)).catch(() => void 0);
	}, []);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(compose.advisorId);
	}, [compose.advisorId]);
	(0, import_react.useEffect)(() => {
		const onSync = () => {
			load(advisorId).catch(() => void 0);
		};
		window.addEventListener("desk-mail-sync", onSync);
		return () => window.removeEventListener("desk-mail-sync", onSync);
	}, [advisorId]);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			load(advisorId).catch(() => void 0);
		}, 6e4);
		return () => clearInterval(timer);
	}, [advisorId]);
	(0, import_react.useEffect)(() => {
		const timer = setTimeout(() => {
			listCrmLeads({ data: {
				query: leadQuery,
				withEmail: true,
				page: 1
			} }).then((page) => setLeads(page.rows)).catch(() => void 0);
		}, 250);
		return () => clearTimeout(timer);
	}, [leadQuery]);
	async function openMessage(row) {
		if (selectedId === row.id) {
			setSelectedId("");
			setReplyOpen(false);
			return;
		}
		setSelectedId(row.id);
		setReplyOpen(row.direction === "in");
		setReplyBody("");
		setMessageFiles([]);
		if (row.files?.length) getInboxFiles({ data: { id: row.id } }).then((result) => setMessageFiles(result.files || [])).catch(() => setMessageFiles([]));
		if (!row.seen && row.direction === "in") {
			await markInboxMessageRead({ data: { id: row.id } }).catch(() => void 0);
			setRows((current) => (current ?? []).map((item) => item.id === row.id ? {
				...item,
				seen: true
			} : item));
		}
	}
	async function sendReply(event) {
		event.preventDefault();
		if (!selected) return;
		const advisorId = selected.advisorId || replyAdvisor?.id || "";
		if (!advisorId) {
			setReplyError("This message is not tied to an advisor.");
			return;
		}
		if (!replyAdvisor?.mailbox) {
			setReplyError("Add a verified SMTP2GO mailbox on this advisor before sending.");
			return;
		}
		if (!selected.fromEmail) {
			setReplyError("This message has no reply address.");
			return;
		}
		setSending(true);
		setError("");
		setReplyError("");
		setNotice("");
		try {
			const subject = replySubject;
			const result = await sendAdvisorInboxMail({ data: {
				advisorId,
				toEmail: selected.fromEmail,
				toName: selected.fromName,
				subject,
				message: replyBody,
				leadId: selected.leadId
			} });
			setReplyOpen(false);
			setReplyBody("");
			await load();
			setNotice(result.telegram ? "Reply sent. Copied to Telegram." : "Reply sent. Telegram did not get a copy.");
		} catch (caught) {
			const message = caught instanceof Error && caught.message ? caught.message : "The reply could not be sent.";
			setError(message);
			setReplyError(message);
		} finally {
			setSending(false);
		}
	}
	async function sendNew(event) {
		event.preventDefault();
		setPending(true);
		setError("");
		setNotice("");
		try {
			if (!pickedLead?.email) throw new Error("Select a lead with an email address.");
			const result = await sendAdvisorInboxMail({ data: {
				advisorId: compose.advisorId,
				toEmail: pickedLead.email,
				toName: pickedLead.name,
				subject: compose.subject,
				message: compose.message,
				leadId: pickedLead.id
			} });
			setCompose({
				advisorId: compose.advisorId,
				leadId: "",
				subject: "",
				message: ""
			});
			await load();
			setNotice(result.telegram ? `Sent to ${pickedLead.name}. Copied to Telegram.` : `Sent to ${pickedLead.name}. Telegram did not get a copy.`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The message could not be sent.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold",
				children: "Inbox"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-fg",
				children: lockedAdvisorId ? "Mail in your mailbox. Sync pulls the latest messages. New letters and replies go only to leads assigned to you." : "Mail received by advisor mailboxes. The desk checks IMAP every few minutes. Replies and new letters use the advisor template and are sent from the verified mailbox."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
				disabled: pending,
				onClick: () => void sync(),
				children: pending ? "Syncing…" : "Sync inbox"
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-fg",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-4 grid gap-3 rounded-lg border border-border bg-surface p-4",
			onSubmit: (event) => void sendNew(event),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-primary",
					children: "New email"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Advisor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: compose.advisorId,
							disabled: Boolean(lockedAdvisorId),
							onChange: (event) => setCompose({
								...compose,
								advisorId: event.target.value
							}),
							required: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Select an advisor"
							}), advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: advisor.id,
								children: [advisor.name, advisor.mailbox ? ` · ${advisor.mailbox}` : ""]
							}, advisor.id))]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Lead"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${controlClass} mt-1`,
								value: leadQuery,
								placeholder: "Search name or email",
								onChange: (event) => setLeadQuery(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: `${controlClass} mt-2`,
								value: compose.leadId,
								onChange: (event) => setCompose({
									...compose,
									leadId: event.target.value
								}),
								required: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select a lead"
								}), leads.map((lead) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: lead.id,
									children: [
										lead.name,
										" · ",
										lead.email
									]
								}, lead.id))]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-primary",
						children: "Subject"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${controlClass} mt-1`,
						value: compose.subject,
						onChange: (event) => setCompose({
							...compose,
							subject: event.target.value
						}),
						required: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Message"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${controlClass} mt-1 min-h-28`,
							value: compose.message,
							onChange: (event) => setCompose({
								...compose,
								message: event.target.value
							}),
							required: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-fg",
							children: "Markdown works here. A table uses the same navy header as the rate charts."
						})
					]
				}),
				composePreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
					html: composePreview.html,
					title: composePreview.subject,
					height: "h-[720px]",
					meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-14 text-[#8c8c8c]",
								children: "From"
							}), composePreview.from]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-14 text-[#8c8c8c]",
								children: "To"
							}), composePreview.to]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-semibold text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-14 font-normal text-[#8c8c8c]",
								children: "Subject"
							}), composePreview.subject]
						})
					] })
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 w-fit rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: pending,
					children: "Send email"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-4 block max-w-xs text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-primary",
				children: "Mailbox"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				className: `${controlClass} mt-1`,
				value: lockedAdvisorId || advisorId,
				disabled: Boolean(lockedAdvisorId),
				onChange: (event) => {
					setAdvisorId(event.target.value);
					setSelectedId("");
					load(event.target.value);
				},
				children: [lockedAdvisorId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "All advisors"
				}), advisors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: advisor.id,
					children: advisor.name
				}, advisor.id))]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 overflow-hidden rounded-lg border border-border bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [(rows ?? []).map((row) => {
				const open = row.id === selectedId;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-b border-border last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "grid w-full grid-cols-1 items-center gap-1 px-4 py-3 text-left sm:grid-cols-[minmax(180px,240px)_minmax(0,1fr)_148px] sm:gap-4 " + (open ? "bg-[#f4f8fc]" : "hover:bg-[#f7f7f7]"),
						onClick: () => void openMessage(row),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex min-w-0 items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-2 shrink-0 rounded-full " + (row.direction === "in" && !row.seen ? "bg-[#b42318]" : "bg-transparent"),
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-sm font-semibold text-primary",
									children: row.direction === "out" ? `To ${row.toName || row.toEmail}` : row.fromName || row.fromEmail
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate text-sm text-fg",
								children: [row.subject || "(no subject)", row.files?.length ? ` · ${row.files.length} file${row.files.length === 1 ? "" : "s"}` : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-fg sm:text-right",
								children: [row.receivedAt, " UTC"]
							})
						]
					}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border px-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold tracking-wide text-primary uppercase",
								children: [
									row.direction === "out" ? "Sent" : "Received",
									" · ",
									row.advisorName,
									row.leadName ? ` · ${row.leadName}` : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 whitespace-pre-wrap text-sm text-fg",
								children: row.body || "This message has no text."
							}),
							messageFiles.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 grid gap-3",
								children: messageFiles.map((file) => file.contentType.startsWith("image/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: `data:${file.contentType};base64,${file.content}`,
									alt: file.filename,
									className: "max-h-80 max-w-full rounded-md border border-border bg-white object-contain"
								}, file.filename + file.content.slice(0, 24)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 w-fit rounded-md border border-border px-3 py-2 text-left text-sm font-semibold text-primary",
									onClick: () => downloadInboxFile(file),
									children: file.filename
								}, file.filename))
							}) : row.files?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-fg",
								children: "Loading attachments…"
							}) : null,
							row.direction === "in" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mt-4 grid gap-3 border-t border-border pt-4",
								onSubmit: (event) => void sendReply(event),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-primary",
												children: "Reply"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												className: `${controlClass} mt-1 min-h-28`,
												value: replyBody,
												onChange: (event) => setReplyBody(event.target.value),
												placeholder: "Write the reply. The original email is not included.\n\n| Amount | APY |\n| --- | ---: |\n| $100,000 | 4.50% |",
												required: true
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block text-sm text-fg",
												children: "Markdown works here. A table uses the same navy header as the rate charts."
											})
										]
									}),
									replyLetter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
										html: replyLetter.html,
										title: replySubject,
										height: "h-[640px]",
										meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-block w-14 text-[#8c8c8c]",
													children: "From"
												}), replyAdvisor?.mailbox ? `${replyAdvisor.name} <${replyAdvisor.mailbox}>` : replyAdvisor?.name || selected.advisorName]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-block w-14 text-[#8c8c8c]",
													children: "To"
												}), selected.fromName || selected.fromEmail]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 font-semibold text-primary",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-block w-14 font-normal text-[#8c8c8c]",
													children: "Subject"
												}), replySubject]
											})
										] })
									}) : null,
									replyError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-danger",
										children: replyError
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 w-fit rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
										disabled: sending,
										onClick: (event) => void sendReply(event),
										children: sending ? "Sending…" : "Send reply"
									})
								]
							}) : null
						]
					}) : null]
				}, row.id);
			}), rows && rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "px-4 py-6 text-sm text-fg",
				children: "No messages yet."
			}) : null] })
		})
	] });
}
function SentMailPanel({ locked = false }) {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)(locked ? "all" : "transactional");
	const [query, setQuery] = (0, import_react.useState)("");
	const [openId, setOpenId] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		listNotifications().then(setRows).catch(() => setError("Sent emails could not be loaded."));
	}, []);
	const visible = (rows ?? []).filter((row) => {
		if (kind === "desk") return !locked && row.audience === "admin";
		if (row.audience !== "client") return false;
		const advisor = ADVISOR_MAIL_STEPS.has(row.step);
		if (kind === "transactional") return !advisor;
		if (kind === "advisor") return advisor;
		return true;
	}).filter((row) => {
		const needle = query.trim().toLowerCase();
		if (!needle) return true;
		return `${row.recipient} ${row.subject} ${mailStepLabel(row.step)}`.toLowerCase().includes(needle);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold",
			children: "Sent"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-fg",
			children: locked ? "Letters sent for your leads. Open a row to preview the email the client received." : "Every letter the desk has sent. Open a row to preview the email the client received."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: (locked ? [
				["all", "All"],
				["advisor", "Advisor letters"],
				["transactional", "Transactional"]
			] : [
				["transactional", "Transactional"],
				["advisor", "Advisor letters"],
				["all", "All client"],
				["desk", "Desk copies"]
			]).map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (kind === id ? "border-action bg-action text-on-primary" : "border-border text-primary"),
				onClick: () => {
					setKind(id);
					setOpenId("");
				},
				children: label
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-4 block max-w-md text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-primary",
				children: "Search"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: `${controlClass} mt-1`,
				value: query,
				placeholder: "Name, email, or subject",
				onChange: (event) => setQuery(event.target.value)
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		!rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "Loading sent emails…"
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-3",
			children: visible.map((row) => {
				const open = openId === row.id;
				const delivered = row.delivery === "sent" ? "Sent" : row.delivery === "failed" ? "Not delivered" : "Logged";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-lg border border-border bg-surface",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex w-full flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-left",
						onClick: () => setOpenId(open ? "" : row.id),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold text-primary",
								children: row.subject || "(no subject)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-1 block text-sm text-fg",
								children: [
									row.recipient,
									" · ",
									mailStepLabel(row.step)
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-fg",
							children: [
								row.createdAt,
								" UTC · ",
								delivered
							]
						})]
					}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-border px-4 py-4",
						children: row.html ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
							html: row.html,
							title: row.subject,
							height: "h-[720px]"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap text-sm text-fg",
							children: row.body || "This email has no preview."
						})
					}) : null]
				}, row.id);
			})
		}),
		rows && visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-fg",
			children: "No emails in this view yet."
		}) : null
	] });
}
var ADVISOR_MENU = [{
	label: "Your desk",
	items: [
		{
			id: "pipeline-leads",
			label: "Leads"
		},
		{
			id: "phone",
			label: "Phone"
		},
		{
			id: "leads",
			label: "Lead emails"
		},
		{
			id: "inbox",
			label: "Inbox"
		},
		{
			id: "sent",
			label: "Sent"
		}
	]
}];
var DESK_MENU = [
	{
		label: "Pipeline",
		items: [
			{
				id: "dashboard",
				label: "Dashboard"
			},
			{
				id: "applications",
				label: "Applications"
			},
			{
				id: "pipeline-leads",
				label: "Leads"
			},
			{
				id: "pipeline-opens",
				label: "Opens"
			},
			{
				id: "pipeline-assisted",
				label: "Assisted deals"
			}
		]
	},
	{
		label: "Certificates",
		items: [
			{
				id: "funding",
				label: "Investments"
			},
			{
				id: "active",
				label: "Active CDs"
			},
			{
				id: "invoices",
				label: "Invoices"
			},
			{
				id: "transactions",
				label: "Transactions"
			}
		]
	},
	{
		label: "Desk",
		items: [
			{
				id: "clients",
				label: "Clients"
			},
			{
				id: "advisors",
				label: "Advisors"
			},
			{
				id: "phone",
				label: "Phone"
			},
			{
				id: "inbox",
				label: "Inbox"
			},
			{
				id: "leads",
				label: "Lead emails"
			},
			{
				id: "mail-status",
				label: "Email status"
			},
			{
				id: "sent",
				label: "Sent"
			}
		]
	},
	{
		label: "Settings",
		items: [
			{
				id: "settings-general",
				label: "General"
			},
			{
				id: "settings-logos",
				label: "Logos"
			},
			{
				id: "settings-appearance",
				label: "Appearance"
			},
			{
				id: "settings-misc",
				label: "Misc"
			},
			{
				id: "settings-presets",
				label: "Invoice accounts"
			},
			{
				id: "emails",
				label: "Email templates"
			}
		]
	},
	{
		label: "Pricing",
		items: [{
			id: "investments",
			label: "Rates and promo"
		}, {
			id: "brokered",
			label: "Brokered CDs"
		}]
	}
];
function DeskNav({ tab, onSelect, menu = DESK_MENU }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "grid content-start gap-6",
		"aria-label": "Desk",
		children: menu.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 text-[11px] font-semibold tracking-widest text-[#8c8c8c] uppercase",
			children: group.label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-1 grid gap-0.5",
			children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
				active: tab === item.id,
				onClick: () => onSelect(item.id),
				children: item.label
			}) }, item.id))
		})] }, group.label))
	});
}
function TabButton({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "min-h-10 w-full rounded-lg px-3 py-2 text-left text-sm " + (active ? "bg-[#e8f4ff] font-semibold text-action" : "font-medium text-primary hover:bg-white"),
		"aria-current": active ? "page" : void 0,
		onClick,
		children
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-border bg-surface px-4 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-widest text-primary uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-3xl font-semibold",
			children: rowsafe(value)
		})]
	});
}
function rowsafe(value) {
	return Number.isFinite(value) ? value : 0;
}
function ApplicationTable({ rows, selectedId, onSelect }) {
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-4 rounded-lg border border-border bg-surface px-4 py-6 text-sm text-fg",
		children: "No applications in this view."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 overflow-x-auto rounded-lg border border-border bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full min-w-[640px] text-left text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
				className: "border-b border-border text-xs tracking-wide text-primary uppercase",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3 font-semibold",
						children: "Applicant"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3 font-semibold",
						children: "Account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3 font-semibold",
						children: "Status"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3 font-semibold",
						children: "Submitted"
					})
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "cursor-pointer border-b border-border last:border-0 " + (row.id === selectedId ? "bg-step-idle" : ""),
				onClick: () => onSelect(row.id),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-semibold text-primary",
							children: row.applicantName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: row.email
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3",
						children: row.accountType
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3 capitalize",
						children: row.status === "hold" ? "On hold" : row.status
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "px-4 py-3",
						children: [row.submittedAt, " UTC"]
					})
				]
			}, row.id)) })]
		})
	});
}
function StoredDocument({ label, name, file }) {
	const ready = Boolean(file?.startsWith("data:"));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-wide text-primary uppercase",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: name || "No file"
			}),
			ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary",
					onClick: () => openStoredFile(file, name, false),
					children: "View"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
					onClick: () => openStoredFile(file, name, true),
					children: "Download"
				})]
			}) : name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-fg",
				children: "Only the file name was saved. Ask the applicant to submit the document again."
			}) : null
		]
	});
}
function openStoredFile(file, name, download) {
	const [meta, data] = file.split(",");
	const mime = meta.match(/data:(.*);base64/)?.[1] ?? "application/octet-stream";
	const bytes = Uint8Array.from(atob(data), (char) => char.charCodeAt(0));
	const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
	const link = document.createElement("a");
	link.href = url;
	if (download) link.download = name || "document";
	else link.target = "_blank";
	link.click();
	window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
function ApprovalMail({ row, onSent, onQuiet, actions }) {
	const brand = useBrand();
	const assisted = row.payload?.process === "assisted";
	const defaults = applicationApprovedDefaults(row.applicantName, row.email, brand.companyName);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [subject, setSubject] = (0, import_react.useState)(defaults.subject);
	const [lead, setLead] = (0, import_react.useState)(defaults.lead);
	const [next, setNext] = (0, import_react.useState)(assisted ? "Your advisor completes the certificate and sends the invoice." : defaults.next);
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [advisorId, setAdvisorId] = (0, import_react.useState)("");
	const [styles, setStyles] = (0, import_react.useState)({
		advisor: "classic",
		transactional: "classic",
		colors: { ...DEFAULT_EMAIL_COLORS }
	});
	const [previewAs, setPreviewAs] = (0, import_react.useState)(assisted ? "advisor" : "transactional");
	const [origin, setOrigin] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)("");
	const [quietPending, setQuietPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [accountAmount, setAccountAmount] = (0, import_react.useState)(row.payload?.preferredAmount || "");
	const [accountApy, setAccountApy] = (0, import_react.useState)("");
	const [accountMonths, setAccountMonths] = (0, import_react.useState)(String(row.payload?.preferredTerm || ""));
	(0, import_react.useEffect)(() => {
		setOrigin(window.location.origin);
		listAdvisors().then((people) => {
			setAdvisors(people);
			setAdvisorId((current) => current || rememberedAdvisor() || [...people].reverse().find((item) => item.mailbox?.trim())?.id || people[people.length - 1]?.id || "");
		}).catch(() => void 0);
		getEmailStyles().then(setStyles).catch(() => void 0);
	}, []);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		applicationAccountTerms({ data: { email: row.email } }).then((found) => {
			setAccountAmount(found.amount || row.payload?.preferredAmount || "");
			setAccountApy(found.apy || "");
			setAccountMonths(String(found.months || row.payload?.preferredTerm || ""));
		}).catch(() => void 0);
	}, [open, row.id]);
	const advisor = advisors.find((item) => item.id === advisorId) ?? advisors[0];
	const portal = /^https?:\/\//i.test(brand.publicDomain.trim()) ? brand.publicDomain.trim().replace(/\/$/, "") : origin;
	const detail = `${row.accountType || row.payload?.accountType || "Individual"} account\nSign-in email ${row.email}`;
	const transactional = renderStep("application_approved", "client", {
		name: row.applicantName,
		email: row.email,
		detail,
		companyName: brand.companyName,
		companyPhone: brand.companyPhone,
		emailLogo: brand.emailLogo,
		portalUrl: portal,
		transactionalStyle: styles.transactional,
		emailColors: styles.colors,
		copy: {
			subject,
			lead,
			next
		}
	});
	const advisorLetter = advisor ? applyEmailStyle(accountReadyLetter({
		leadName: row.applicantName,
		company: brand.companyName,
		amount: accountAmount || "0",
		apy: accountApy || "0",
		months: Number(accountMonths) || 0,
		advisor,
		logo: brand.emailLogo,
		portalUrl: portal,
		companyPhone: brand.companyPhone
	}).html, styles.advisor, styles.colors) : "";
	const statusSubject = "Status Update: Promotional CD Application";
	const ready = previewAs === "advisor" ? Boolean(accountAmount.trim() && accountApy.trim() && Number(accountMonths) > 0) : Boolean(subject.trim() && lead.trim());
	const mailboxReady = Boolean(advisor?.mailbox?.trim());
	const previewSubject = previewAs === "advisor" ? statusSubject : transactional.subject;
	async function send(mode) {
		setError("");
		setPending(mode);
		try {
			const result = await sendApplicationApproved({ data: {
				id: row.id,
				mode,
				advisorId: advisor?.id || "",
				subject,
				lead,
				next,
				amount: accountAmount,
				apy: accountApy,
				months: Number(accountMonths)
			} });
			setOpen(false);
			onSent(result.loginEmail, mode, result.portal !== false);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The approval email was not sent.");
		} finally {
			setPending("");
		}
	}
	async function approveQuiet() {
		setError("");
		setQuietPending(true);
		try {
			await onQuiet();
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The application could not be approved.");
		} finally {
			setQuietPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-start justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-semibold text-primary",
				children: row.applicantName
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg",
				children: row.email
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: assisted ? "Advisor-assisted application. Approving does not open a portal sign-in and does not send email." : row.status === "approved" ? "Sign-in is active. The investor portal opens with this email and the application password." : "Approve without email creates the sign-in and does not send a message. A letter is optional."
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [
				row.status === "approved" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: quietPending || pending !== "",
					onClick: () => void approveQuiet(),
					children: quietPending ? "Approving…" : "Approve without email"
				}),
				open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
					onClick: () => setOpen(false),
					children: "Close letter"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
					onClick: () => setOpen(true),
					children: row.status === "approved" ? "Email the client" : "Approve with letter"
				}),
				actions
			]
		})]
	}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 rounded-lg border border-border p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold text-primary",
				children: "Application approved"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: previewAs === "advisor" ? "The status update is sent from the advisor. It confirms the application and photo identification are approved, and gives the amount, rate, and term. Sending also approves the application." : assisted ? "Nothing is sent until you send the status update." : row.status === "approved" ? "The portal is already open. Edit the letter, preview it, then send another copy." : "Nothing is sent until you choose a letter. Sending approves the application and opens the portal."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: (assisted ? [["advisor", "Status update"]] : [["transactional", "Transactional"], ["advisor", "Status update"]]).map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (previewAs === id ? "border-action bg-action text-on-primary" : "border-border text-primary"),
					onClick: () => setPreviewAs(id),
					children: label
				}, id))
			}),
			previewAs === "advisor" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Amount"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: accountAmount,
							placeholder: "250,000",
							onChange: (event) => setAccountAmount(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "APY"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: accountApy,
							placeholder: "5.525%",
							onChange: (event) => setAccountApy(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Term, months"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							inputMode: "numeric",
							value: accountMonths,
							onChange: (event) => setAccountMonths(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm sm:col-span-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Advisor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: advisor?.id ?? "",
							onChange: (event) => setAdvisorId(event.target.value),
							children: [advisors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "No advisors yet"
							}) : null, advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: item.id,
								children: [
									item.name,
									item.role ? ` · ${item.role}` : "",
									item.mailbox ? "" : " · no mailbox"
								]
							}, item.id))]
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: subject,
							onChange: (event) => setSubject(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Message"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${controlClass} mt-1 min-h-24`,
							value: lead,
							onChange: (event) => setLead(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "What happens next"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${controlClass} mt-1 min-h-20`,
							value: next,
							onChange: (event) => setNext(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block max-w-md text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Advisor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: advisor?.id ?? "",
							onChange: (event) => setAdvisorId(event.target.value),
							children: [advisors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "No advisors yet"
							}) : null, advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: item.id,
								children: [
									item.name,
									item.role ? ` · ${item.role}` : "",
									item.mailbox ? "" : " · no mailbox"
								]
							}, item.id))]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: previewAs === "advisor" && !advisorLetter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg",
					children: "Add an advisor to preview this letter."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
					html: previewAs === "advisor" ? advisorLetter : transactional.html,
					title: previewSubject,
					height: "h-[640px]",
					meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-fg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: "Subject."
							}),
							" ",
							previewSubject
						]
					})
				})
			}),
			previewAs === "advisor" && advisor && !mailboxReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-fg",
				children: [advisor.name, " has no mailbox. Choose another advisor, or send the transactional letter."]
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: previewAs === "advisor" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: Boolean(pending) || !ready || !mailboxReady,
					onClick: () => void send("advisor"),
					children: pending === "advisor" ? "Sending…" : "Send status update"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: Boolean(pending) || !ready,
					onClick: () => void send("transactional"),
					children: pending === "transactional" ? "Sending…" : "Send transactional"
				})
			})
		]
	}) : null] });
}
function PortalAccess({ row }) {
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [advisorId, setAdvisorId] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (row.status !== "approved") return;
		listAdvisors().then((people) => {
			setAdvisors(people);
			setAdvisorId((current) => current || rememberedAdvisor() || people.find((item) => item.mailbox?.trim())?.id || "");
		}).catch(() => void 0);
	}, [row.status]);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	if (row.status !== "approved") return null;
	async function send() {
		setError("");
		setNotice("");
		setPending(true);
		try {
			const result = await sendPortalAccess({ data: {
				id: row.id,
				advisorId
			} });
			setNotice(`Portal access sent to ${result.email}. Temporary password: ${result.password}`);
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "Portal access could not be sent.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 rounded-md border border-border p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold text-primary",
				children: "Portal access"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: "Use this only if the client later asks to sign in. The advisor emails a temporary password. It replaces any earlier password."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block max-w-md text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Advisor"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: `${controlClass} mt-1`,
					value: advisorId,
					onChange: (event) => setAdvisorId(event.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose an advisor"
					}), advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: item.id,
						children: [item.name, item.mailbox ? "" : " · no mailbox"]
					}, item.id))]
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-danger",
				children: error
			}) : null,
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-fg",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-3 min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60",
				disabled: pending || !advisorId,
				onClick: () => void send(),
				children: pending ? "Sending…" : "Send temporary password"
			})
		]
	});
}
function NameCorrection({ row, onSaved }) {
	const form = row.payload || {};
	const split = !(form.firstName || form.surname) ? String(row.applicantName || "").trim().split(/\s+/).filter(Boolean) : [];
	const [firstName, setFirstName] = (0, import_react.useState)(form.firstName || split[0] || "");
	const [middleName, setMiddleName] = (0, import_react.useState)(form.middleName || "");
	const [surname, setSurname] = (0, import_react.useState)(form.surname || split.slice(1).join(" "));
	const [open, setOpen] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const nextForm = row.payload || {};
		const nextSplit = !(nextForm.firstName || nextForm.surname) ? String(row.applicantName || "").trim().split(/\s+/).filter(Boolean) : [];
		setFirstName(nextForm.firstName || nextSplit[0] || "");
		setMiddleName(nextForm.middleName || "");
		setSurname(nextForm.surname || nextSplit.slice(1).join(" "));
		setOpen(false);
		setError("");
	}, [row.id, row.applicantName]);
	async function save(event) {
		event.preventDefault();
		setError("");
		setPending(true);
		try {
			await correctApplicationName({ data: {
				id: row.id,
				firstName,
				middleName,
				surname
			} });
			setOpen(false);
			onSaved();
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The name could not be saved.");
		} finally {
			setPending(false);
		}
	}
	if (!open) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "mt-3 text-sm font-semibold text-action",
		onClick: () => setOpen(true),
		children: "Correct name"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-3 grid gap-2 sm:grid-cols-3",
		onSubmit: (event) => void save(event),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "First name"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: firstName,
					onChange: (event) => setFirstName(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Middle name"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: middleName,
					onChange: (event) => setMiddleName(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Last name"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: surname,
					onChange: (event) => setSurname(event.target.value)
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-danger sm:col-span-3",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2 sm:col-span-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: pending,
					children: pending ? "Saving…" : "Save name"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
					onClick: () => setOpen(false),
					children: "Cancel"
				})]
			})
		]
	});
}
function AddressCorrection({ row, onSaved }) {
	const form = row.payload || {};
	const [open, setOpen] = (0, import_react.useState)(false);
	const [street, setStreet] = (0, import_react.useState)(form.street || "");
	const [apt, setApt] = (0, import_react.useState)(form.apt || "");
	const [city, setCity] = (0, import_react.useState)(form.city || "");
	const [region, setRegion] = (0, import_react.useState)(form.region || "");
	const [postal, setPostal] = (0, import_react.useState)(form.postal || "");
	const [country, setCountry] = (0, import_react.useState)(form.country || "");
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const next = row.payload || {};
		setStreet(next.street || "");
		setApt(next.apt || "");
		setCity(next.city || "");
		setRegion(next.region || "");
		setPostal(next.postal || "");
		setCountry(next.country || "");
		setOpen(false);
		setError("");
	}, [row.id]);
	async function save(event) {
		event.preventDefault();
		setError("");
		setPending(true);
		try {
			await correctApplicationAddress({ data: {
				id: row.id,
				street,
				apt,
				city,
				region,
				postal,
				country
			} });
			setOpen(false);
			onSaved();
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The address could not be saved.");
		} finally {
			setPending(false);
		}
	}
	if (!open) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "mt-3 text-sm font-semibold text-action",
		onClick: () => setOpen(true),
		children: "Correct address"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-3 grid gap-2 sm:grid-cols-2",
		onSubmit: (event) => void save(event),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg sm:col-span-2",
				children: "This address is printed on the invoice."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Street"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: street,
					onChange: (event) => setStreet(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Apartment"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: apt,
					onChange: (event) => setApt(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "City"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: city,
					onChange: (event) => setCity(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "State or region"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: region,
					onChange: (event) => setRegion(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Postal code"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: postal,
					onChange: (event) => setPostal(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-primary",
					children: "Country"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${controlClass} mt-1`,
					value: country,
					onChange: (event) => setCountry(event.target.value)
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-danger sm:col-span-2",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2 sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
					disabled: pending,
					children: pending ? "Saving…" : "Save address"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
					onClick: () => setOpen(false),
					children: "Cancel"
				})]
			})
		]
	});
}
function ApplicationDetail({ row, onStatus, onMailed, onRemove, onSaved }) {
	const form = row.payload;
	const fields = [
		["Account", form.accountType],
		["Phone", `${form.phoneCountry} ${form.phone}`],
		["Date of birth", [
			form.dobDay,
			form.dobMonth,
			form.dobYear
		].filter(Boolean).join(" ")],
		["Nationality", form.nationality],
		["Residence", form.residence],
		["Occupation", form.occupation],
		["Address", [
			form.street,
			form.apt,
			form.city,
			form.region,
			form.postal,
			form.country
		].filter(Boolean).join(", ")],
		["Tax residence", form.taxResidence],
		["Tax ID", form.taxId],
		["Source of wealth", form.sourceOfWealth],
		["Source of funds", form.sourceOfFunds],
		["Purpose", form.investmentPurpose],
		["Net worth", form.netWorth],
		["Preferred amount", form.preferredAmount],
		["Preferred term", form.preferredTerm ? `${form.preferredTerm}-month` : ""],
		["Promotional code", form.promoCode],
		["Identity document", `${form.idType}${form.idFileName ? ` · ${form.idFileName}` : ""}`],
		["Address document", `${form.addressDocType}${form.addressFileName ? ` · ${form.addressFileName}` : ""}`],
		["Bank", form.bankName],
		["Account holder", form.accountHolder],
		["Bank address", [
			form.bankStreet,
			form.bankLine2,
			form.bankCity,
			form.bankState,
			form.bankZip
		].filter(Boolean).join(", ")],
		["Routing number", form.routingNumber],
		["Account number", form.accountNumber]
	];
	if (form.selectedOffer) fields.unshift(["Selected CD", form.selectedOffer]);
	if (form.title) fields.splice(1, 0, ["Title", form.title]);
	if (form.idNumber) fields.push(["ID number", form.idNumber]);
	if (form.jointName) fields.push(["Joint account holder", form.jointName]);
	if (form.pep) fields.push(["PEP disclosure", form.pep]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mt-4 rounded-lg border border-border bg-surface p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApprovalMail, {
				row,
				onQuiet: () => onStatus("approved", true),
				onSent: (email, mode, portal) => onMailed(email, mode, row.status === "approved", portal),
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
						onClick: () => onStatus("hold"),
						children: "Hold"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary",
						onClick: () => onStatus("pending"),
						children: "Pending"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-danger",
						onClick: onRemove,
						children: "Remove"
					})
				] })
			}, row.id),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NameCorrection, {
				row,
				onSaved
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressCorrection, {
				row,
				onSaved
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: fields.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-xs font-semibold tracking-wide text-primary uppercase",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "text-sm text-fg",
					children: value || "—"
				})] }, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoredDocument, {
					label: "Identity document",
					name: form.idFileName,
					file: form.idFile
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoredDocument, {
					label: "Address document",
					name: form.addressFileName,
					file: form.addressFile
				})]
			}),
			form.signature?.startsWith("data:image/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-wide text-primary uppercase",
					children: "Signature"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: form.signature,
					alt: "Applicant signature",
					className: "mt-2 h-24 rounded-md border border-border bg-white object-contain"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentRequest, { row }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalAccess, { row })
		]
	});
}
function documentRequestCopy() {
	return {
		subject: "Additional Documentation Needed to Complete Your Application",
		message: "Thank you for submitting your application.\n\nTo complete the review of your application, we kindly ask that you provide the following documents, which were not included with your submission:\n\n- **Valid government-issued photo identification** (driver's license or passport).\n- **Proof of address dated within the last 90 days**, such as a utility bill or bank statement displaying your name and current residential address.\n\nPlease reply directly to this email and attach clear copies of both documents. You may send them as photo attachments or PDF files.\n\nOnce the requested documentation has been received, our Compliance Department can proceed with the review of your application.\n\nThank you for your cooperation. We appreciate your prompt attention to this request."
	};
}
function documentReceivedCopy() {
	return {
		subject: "We Have Received Your Identification Documents",
		message: "Thank you for sending the requested documents.\n\nThis email confirms that we have received your government-issued photo identification and proof of address.\n\nOur Compliance Department will continue the review of your application. This message does not approve the application. You will be contacted when the review is complete.\n\nPlease reply to this email if you have any questions."
	};
}
function DocumentRequest({ row }) {
	const brand = useBrand();
	const form = row.payload || {};
	const missingId = !form.idFile;
	const missingAddress = !form.addressFile;
	const filesOnFile = !missingId && !missingAddress;
	const [open, setOpen] = (0, import_react.useState)("");
	const [subject, setSubject] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [advisors, setAdvisors] = (0, import_react.useState)([]);
	const [advisorId, setAdvisorId] = (0, import_react.useState)("");
	const [styles, setStyles] = (0, import_react.useState)({
		advisor: "classic",
		colors: { ...DEFAULT_EMAIL_COLORS }
	});
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [lead, setLead] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (row.status === "approved") return;
		setLead(null);
		setOpen("");
		applicationLeadContact({ data: { id: row.id } }).then(setLead).catch(() => setLead(null));
		listAdvisors().then((people) => {
			setAdvisors(people);
			setAdvisorId((current) => current || rememberedAdvisor() || people.find((item) => item.mailbox?.trim())?.id || "");
		}).catch(() => void 0);
		getEmailStyles().then(setStyles).catch(() => void 0);
	}, [row.id, row.status]);
	(0, import_react.useEffect)(() => {
		rememberAdvisor(advisorId);
	}, [advisorId]);
	if (row.status === "approved") return null;
	const advisor = advisors.find((item) => item.id === advisorId);
	const portal = /^https?:\/\//i.test(brand.publicDomain.trim()) ? brand.publicDomain.trim().replace(/\/$/, "") : "";
	const letter = advisor && lead && open ? applyEmailStyle(advisorNoteLetter({
		company: brand.companyName,
		companyPhone: brand.companyPhone,
		logo: brand.emailLogo,
		pageUrl: portal,
		advisor,
		greeting: `Dear ${lead.name},`,
		message
	}).html, styles.advisor, styles.colors) : "";
	function show(mode) {
		const copy = mode === "confirm" ? documentReceivedCopy() : documentRequestCopy();
		setSubject(copy.subject);
		setMessage(copy.message);
		setError("");
		setOpen((current) => current === mode ? "" : mode);
	}
	async function send() {
		setError("");
		setNotice("");
		setPending(true);
		try {
			const result = await (open === "confirm" ? confirmApplicationDocuments : requestApplicationDocuments)({ data: {
				id: row.id,
				advisorId,
				subject,
				message
			} });
			setNotice(open === "confirm" ? `Confirmation sent to ${result.name} at ${result.email}. The application was not approved.` : `Request sent to ${result.name} at ${result.email}. The application was not approved.`);
			setOpen("");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The email could not be sent.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 rounded-md border border-border p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold text-primary",
				children: filesOnFile ? "Identification received" : "Identification still needed"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-fg",
				children: filesOnFile ? "Both files are on the application. Send a confirmation from the advisor. This does not approve the application." : `${[missingId ? "No identity document." : "", missingAddress ? "No proof of address." : ""].filter(Boolean).join(" ")} The files may have arrived by email. Confirm receipt, or ask the client to send them again. This does not approve the application.`
			}),
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-fg",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [filesOnFile ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
					onClick: () => show("request"),
					children: open === "request" ? "Close request" : "Request documents"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary",
					onClick: () => show("confirm"),
					children: open === "confirm" ? "Close confirmation" : "Confirm documents received"
				})]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${controlClass} mt-1`,
							value: subject,
							onChange: (event) => setSubject(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Message"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${controlClass} mt-1 min-h-40`,
							value: message,
							onChange: (event) => setMessage(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block max-w-md text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-primary",
							children: "Advisor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${controlClass} mt-1`,
							value: advisorId,
							onChange: (event) => setAdvisorId(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Choose an advisor"
							}), advisors.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: item.id,
								children: [item.name, item.mailbox ? "" : " · no mailbox"]
							}, item.id))]
						})]
					}),
					letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterPreview, {
						html: letter,
						title: subject,
						height: "h-[520px]",
						meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-fg",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "To."
								}),
								" ",
								`${lead.name} <${lead.email}>`
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-fg",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary",
									children: "Subject."
								}),
								" ",
								subject
							]
						})] })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg",
						children: lead ? "Choose an advisor to preview the letter." : "No lead with a name and email matches this application."
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-danger",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 w-fit rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60",
						disabled: pending || !lead || !advisorId || !subject.trim() || !message.trim() || !advisor?.mailbox,
						onClick: () => void send(),
						children: pending ? "Sending…" : open === "confirm" ? "Send confirmation" : "Send from advisor"
					})
				]
			}) : null
		]
	});
}
//#endregion
export { AdminPage as component };
