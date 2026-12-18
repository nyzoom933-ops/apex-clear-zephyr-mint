import { o as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { S as require_jsx_runtime, Y as require_react, _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as getServerFnById, n as createServerFn, r as TSS_SERVER_FUNCTION } from "./ssr.mjs";
import { $ as normalizeEmailFont, C as cdarsRatesReady, D as cleanPublicDomain, E as cleanCompanyName, L as dollarInputError, O as cloudflareToken, Q as normalizeEmailColors, R as env, U as formatBonus, X as matchTier, Z as normalizeCdarsRates, ct as resolveInvoiceBilling, et as normalizeEmailHex, it as parseDollarAmount, nt as normalizeTrustBlocks, r as DEFAULT_COMPANY_NAME, tt as normalizeEmailStyle, w as cleanBackupEmail } from "./env.server-Cqv1NZRb.mjs";
import { i as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as GlobalWorkerOptions } from "../_libs/pdfjs-dist.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.functions-BjScT7gB.js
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
var admin_functions_exports = /* @__PURE__ */ __exportAll({
	DEFAULT_THEME: () => DEFAULT_THEME,
	adminLogin: () => adminLogin,
	adminLogout: () => adminLogout,
	adoptDeskLine: () => adoptDeskLine,
	applicationAccountTerms: () => applicationAccountTerms,
	applicationLeadContact: () => applicationLeadContact,
	approveInvoice: () => approveInvoice,
	approvePayment: () => approvePayment,
	cancelFunding: () => cancelFunding,
	changeInvestorPassword: () => changeInvestorPassword,
	clearDatabase: () => clearDatabase,
	confirmApplicationDocuments: () => confirmApplicationDocuments,
	correctApplicationAddress: () => correctApplicationAddress,
	correctApplicationName: () => correctApplicationName,
	createClientFunding: () => createClientFunding,
	createDeskLogin: () => createDeskLogin,
	createManualPortalLogin: () => createManualPortalLogin,
	deleteAdvisor: () => deleteAdvisor,
	deleteApplication: () => deleteApplication,
	deleteCrmLead: () => deleteCrmLead,
	deleteFunding: () => deleteFunding,
	deleteInvoicePreset: () => deleteInvoicePreset,
	deleteSipTrunk: () => deleteSipTrunk,
	downloadInvestmentPdf: () => downloadInvestmentPdf,
	downloadInvoicePdf: () => downloadInvoicePdf,
	downloadOpensReport: () => downloadOpensReport,
	downloadPaymentReceipt: () => downloadPaymentReceipt,
	exportCrmLeads: () => exportCrmLeads,
	getAdminSession: () => getAdminSession,
	getBrokeredOffers: () => getBrokeredOffers,
	getCallSchedule: () => getCallSchedule,
	getCdTerms: () => getCdTerms,
	getCdarsRates: () => getCdarsRates,
	getCloudSetup: () => getCloudSetup,
	getEmailStyles: () => getEmailStyles,
	getInboxFiles: () => getInboxFiles,
	getInvestmentTypes: () => getInvestmentTypes,
	getInvestorPortal: () => getInvestorPortal,
	getInvestorSession: () => getInvestorSession,
	getLeadInvite: () => getLeadInvite,
	getMailSetup: () => getMailSetup,
	getMyFundings: () => getMyFundings,
	getPaymentFile: () => getPaymentFile,
	getPerfexSetup: () => getPerfexSetup,
	getPhoneSwitch: () => getPhoneSwitch,
	getPromo: () => getPromo,
	getSipTrunk: () => getSipTrunk,
	getSiteBrand: () => getSiteBrand,
	getSiteTheme: () => getSiteTheme,
	importCrmLeads: () => importCrmLeads,
	importPerfexLeads: () => importPerfexLeads,
	investorLogin: () => investorLogin,
	investorLogout: () => investorLogout,
	invoicePdfForToken: () => invoicePdfForToken,
	listAdvisors: () => listAdvisors,
	listApplications: () => listApplications,
	listCallRequests: () => listCallRequests,
	listCrmLeads: () => listCrmLeads,
	listFundings: () => listFundings,
	listInboxMessages: () => listInboxMessages,
	listIntroOpens: () => listIntroOpens,
	listInvoiceMail: () => listInvoiceMail,
	listInvoicePresets: () => listInvoicePresets,
	listManualCdClients: () => listManualCdClients,
	listMyNotifications: () => listMyNotifications,
	listNotifications: () => listNotifications,
	listSipTrunks: () => listSipTrunks,
	listTransactions: () => listTransactions,
	listTrashOpens: () => listTrashOpens,
	lookupInboundLead: () => lookupInboundLead,
	lookupTelegramChats: () => lookupTelegramChats,
	markInboxMessageRead: () => markInboxMessageRead,
	markMyNotificationsRead: () => markMyNotificationsRead,
	previewAdvisorInboxMail: () => previewAdvisorInboxMail,
	previewAdvisorInvoice: () => previewAdvisorInvoice,
	previewCrmLeadImport: () => previewCrmLeadImport,
	previewEmailedReceipt: () => previewEmailedReceipt,
	previewPaymentReceipt: () => previewPaymentReceipt,
	previewPortalLetter: () => previewPortalLetter,
	previewReceiptFile: () => previewReceiptFile,
	previewTransferReceived: () => previewTransferReceived,
	pulseDeskSync: () => pulseDeskSync,
	receiptPdfForToken: () => receiptPdfForToken,
	rejectPayment: () => rejectPayment,
	removeIntroOpen: () => removeIntroOpen,
	requestApplicationDocuments: () => requestApplicationDocuments,
	requestLeadInvite: () => requestLeadInvite,
	requestPortalAccess: () => requestPortalAccess,
	resendOpenApplication: () => resendOpenApplication,
	restoreDatabaseBackup: () => restoreDatabaseBackup,
	restoreIntroOpen: () => restoreIntroOpen,
	runDatabaseBackup: () => runDatabaseBackup,
	saveAdvisor: () => saveAdvisor,
	saveBrokeredOffers: () => saveBrokeredOffers,
	saveCarrierTrunk: () => saveCarrierTrunk,
	saveCdTerms: () => saveCdTerms,
	saveCloudSetup: () => saveCloudSetup,
	saveCrmLead: () => saveCrmLead,
	saveDeskLogin: () => saveDeskLogin,
	saveEmailStyles: () => saveEmailStyles,
	saveExistingActiveCd: () => saveExistingActiveCd,
	saveExistingClientCds: () => saveExistingClientCds,
	saveInvestmentType: () => saveInvestmentType,
	saveInvoiceBilling: () => saveInvoiceBilling,
	saveInvoicePreset: () => saveInvoicePreset,
	saveMailSetup: () => saveMailSetup,
	savePerfexSetup: () => savePerfexSetup,
	savePromo: () => savePromo,
	saveSipTrunk: () => saveSipTrunk,
	saveSmtpSetup: () => saveSmtpSetup,
	saveTelegramSetup: () => saveTelegramSetup,
	sendActiveCdUpdate: () => sendActiveCdUpdate,
	sendAdvisorInboxMail: () => sendAdvisorInboxMail,
	sendAdvisorInvoice: () => sendAdvisorInvoice,
	sendApplicationApproved: () => sendApplicationApproved,
	sendEmailedReceipt: () => sendEmailedReceipt,
	sendLeadAccountReady: () => sendLeadAccountReady,
	sendLeadApplication: () => sendLeadApplication,
	sendLeadCdars: () => sendLeadCdars,
	sendLeadCdarsIntro: () => sendLeadCdarsIntro,
	sendLeadExclusive: () => sendLeadExclusive,
	sendLeadExclusiveApplication: () => sendLeadExclusiveApplication,
	sendLeadExtension: () => sendLeadExtension,
	sendLeadFollowup: () => sendLeadFollowup,
	sendLeadHtr: () => sendLeadHtr,
	sendLeadIntro: () => sendLeadIntro,
	sendLeadPromoReminder: () => sendLeadPromoReminder,
	sendLeadWealth: () => sendLeadWealth,
	sendManualPortalLogin: () => sendManualPortalLogin,
	sendPaymentReceipt: () => sendPaymentReceipt,
	sendPortalAccess: () => sendPortalAccess,
	sendPortalLetter: () => sendPortalLetter,
	sendTelegramTest: () => sendTelegramTest,
	sendTransferReceived: () => sendTransferReceived,
	setApplicationStatus: () => setApplicationStatus,
	setDeskSwitch: () => setDeskSwitch,
	setSiteBrand: () => setSiteBrand,
	signFunding: () => signFunding,
	signInAsClient: () => signInAsClient,
	submitApplication: () => submitApplication,
	submitCallSchedule: () => submitCallSchedule,
	submitFunding: () => submitFunding,
	submitWealthApplication: () => submitWealthApplication,
	syncInboxNow: () => syncInboxNow,
	syncMailStatuses: () => syncMailStatuses,
	testCloudSetup: () => testCloudSetup,
	trashIntroOpen: () => trashIntroOpen,
	updateActiveCdReferences: () => updateActiveCdReferences,
	updateFunding: () => updateFunding,
	updateInvestorProfile: () => updateInvestorProfile,
	updatePreparedAmount: () => updatePreparedAmount,
	uploadPaymentConfirmation: () => uploadPaymentConfirmation
});
var getAdminSession = createServerFn({ method: "GET" }).handler(createSsrRpc("e79aab6a9c5d4179f7a176a6a650c1161fe7e7439ce653697dcfba8240b8006e"));
var pulseDeskSync = createServerFn({ method: "POST" }).handler(createSsrRpc("30ca33edd096df33eb25f13a58ca0e5162e2f20ff77e0f839960e6af1d840b6e"));
var adminLogin = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("89f029f4fc21ed092423cd54f44fb61078423691288a3a89663a6e0973cd86ea"));
var createDeskLogin = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("6e1efb263437baa4a649ac0395fdbd6290df839cd5f5e0afeb5b6fd9c9ff443f"));
var saveDeskLogin = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("765c7c71751ca870f5f7258b7f800a304c6a7ca77be480b2eeb48d9bf4356d6d"));
var adminLogout = createServerFn({ method: "POST" }).handler(createSsrRpc("b778199f0067dc3af0626a35537d9640eabb3a694e5f097e062cd440c74c2c03"));
var submitApplication = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("8f2bb3bdd3e9a32bf9d20870c5b92b09afddb820fe7293f95701022b9848bc75"));
var submitWealthApplication = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("f2dd9ee046fdb45c5b76616c91f42614c20d79cc197d332c6ea08e8fb5a76131"));
var getLeadInvite = createServerFn({ method: "GET" }).validator((input) => ({ token: (input.token || "").trim().slice(0, 80) })).handler(createSsrRpc("ea4f60a01a023ec8cd6db20b195514b2ab1f80974d6ac0d3302fc7b691665a83"));
var requestLeadInvite = createServerFn({ method: "POST" }).validator((input) => {
	const token = (input.token || "").trim().slice(0, 80);
	if (!token) throw new Error("This link is not recognized.");
	return { token };
}).handler(createSsrRpc("0f451eddeb56c829e11f56b26f1ff2d3b6e08872d34ba9c4500146316e3c1b8a"));
var listApplications = createServerFn({ method: "GET" }).handler(createSsrRpc("1b59404f5dd7ebf22a4802040e66ad34f86c454a3111963b9acb931d6cb5f54e"));
var setApplicationStatus = createServerFn({ method: "POST" }).validator((input) => {
	if (![
		"pending",
		"approved",
		"hold"
	].includes(input.status)) throw new Error("Unknown status.");
	return {
		id: (input.id || "").trim(),
		status: input.status,
		silent: Boolean(input.silent)
	};
}).handler(createSsrRpc("dd2a8c89ce3736258bb458077f853a2565c444665a699be34aede0a82db3cbaf"));
var sendApplicationApproved = createServerFn({ method: "POST" }).validator((input) => {
	const mode = input.mode === "advisor" ? "advisor" : "transactional";
	const subject = (input.subject || "").trim().slice(0, 200);
	const lead = (input.lead || "").trim().slice(0, 4e3);
	const next = (input.next || "").trim().slice(0, 2e3);
	if (mode === "transactional" && (!subject || !lead)) throw new Error("Add a subject and a message.");
	const advisorId = (input.advisorId || "").trim();
	if (mode === "advisor" && !advisorId) throw new Error("Choose an advisor.");
	const amount = (input.amount || "").trim();
	const apy = (input.apy || "").trim().replace(/\s*APY/i, "");
	const months = Math.round(Number(input.months));
	if (mode === "advisor") {
		const cleaned = amount.replace(/[$\s]/g, "");
		const dollars = (cleaned.includes(",") ? /^\d{1,3}(,\d{3})+(\.\d{1,2})?$/ : /^\d+(\.\d{1,2})?$/).test(cleaned) ? Number(cleaned.replace(/,/g, "")) : NaN;
		if (!Number.isFinite(dollars) || dollars <= 0) throw new Error("Enter the account amount, such as 250,000.");
		if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error("Enter the rate, such as 5.525%.");
		if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error("Enter a term between 1 and 120 months.");
	}
	return {
		id: (input.id || "").trim(),
		mode,
		advisorId,
		subject,
		lead,
		next,
		amount,
		apy: apy.endsWith("%") || !apy ? apy : `${apy}%`,
		months
	};
}).handler(createSsrRpc("d9112833899f17f4dd953347220d3e51762d2cec1c068e6d92b2c6e43d5f04bd"));
function leadEmails(value) {
	const parts = String(value || "").split(/[,;]+/).map((item) => item.trim().toLowerCase()).filter(Boolean);
	if (parts.length > 5) return {
		ok: false,
		error: "Use no more than 5 email addresses."
	};
	const seen = /* @__PURE__ */ new Set();
	const list = [];
	for (const email of parts) {
		if (seen.has(email)) continue;
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) return {
			ok: false,
			error: "Enter each email, separated by a comma."
		};
		seen.add(email);
		list.push(email);
	}
	return {
		ok: true,
		list
	};
}
function requireLeadEmails(value) {
	const parsed = leadEmails(value);
	if (!parsed.ok || !parsed.list.length) throw new Error(parsed.ok ? "Enter the lead's email." : parsed.error);
	return parsed.list.join(", ");
}
var applicationLeadContact = createServerFn({ method: "GET" }).validator((input) => {
	const id = (input?.id || "").trim();
	if (!id) throw new Error("Application not found.");
	return { id };
}).handler(createSsrRpc("225e97d21460623757c12f5c62aee7ffc7e0e932a1afc2d66f3609c8aa4de165"));
var requestApplicationDocuments = createServerFn({ method: "POST" }).validator((input) => {
	const id = (input.id || "").trim();
	const advisorId = (input.advisorId || "").trim();
	const subject = (input.subject || "").trim().slice(0, 200);
	const message = (input.message || "").trim().slice(0, 4e3);
	if (!id) throw new Error("Application not found.");
	if (!advisorId) throw new Error("Choose an advisor.");
	if (!subject || !message) throw new Error("Add a subject and a message.");
	return {
		id,
		advisorId,
		subject,
		message
	};
}).handler(createSsrRpc("50e434e4661047995cde6080e4f35a68cff32918b5adde7bd6ad46dac1f7da22"));
var confirmApplicationDocuments = createServerFn({ method: "POST" }).validator((input) => {
	const id = (input.id || "").trim();
	const advisorId = (input.advisorId || "").trim();
	const subject = (input.subject || "").trim().slice(0, 200);
	const message = (input.message || "").trim().slice(0, 4e3);
	if (!id) throw new Error("Application not found.");
	if (!advisorId) throw new Error("Choose an advisor.");
	if (!subject || !message) throw new Error("Add a subject and a message.");
	return {
		id,
		advisorId,
		subject,
		message
	};
}).handler(createSsrRpc("ce75861d256d9b17ec7011a561c9b6967de9c90fb7c84192645278c302b0e393"));
var correctApplicationName = createServerFn({ method: "POST" }).validator((input) => {
	const clean = (value, max) => (value || "").trim().replace(/\s+/g, " ").slice(0, max);
	const firstName = clean(input.firstName, 80);
	const middleName = clean(input.middleName, 80);
	const surname = clean(input.surname, 80);
	if (firstName.length < 1 || surname.length < 1) throw new Error("Enter the first and last name.");
	if (!input.id?.trim()) throw new Error("Application not found.");
	return {
		id: input.id.trim(),
		firstName,
		middleName,
		surname
	};
}).handler(createSsrRpc("8767bfd9320661301dc64820244964fafab99f56bcc7f64b96ee5146cce20186"));
var correctApplicationAddress = createServerFn({ method: "POST" }).validator((input) => {
	const clean = (value, max) => (value || "").trim().replace(/\s+/g, " ").slice(0, max);
	const street = clean(input.street, 120);
	const apt = clean(input.apt, 40);
	const city = clean(input.city, 80);
	const region = clean(input.region, 80);
	const postal = clean(input.postal, 20);
	const country = clean(input.country, 80);
	if (!street || !city) throw new Error("Enter the street and city.");
	if (!input.id?.trim()) throw new Error("Application not found.");
	return {
		id: input.id.trim(),
		street,
		apt,
		city,
		region,
		postal,
		country
	};
}).handler(createSsrRpc("f88738c40175fbd50218fea544e3a1a99e49c08d9f69ffa7ab6b5da51eb7372d"));
var deleteApplication = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("7123a0f1827ab182e080b8ee5731e8656bf3eda9f728947ac3649ee265ee4bda"));
var clearDatabase = createServerFn({ method: "POST" }).handler(createSsrRpc("343321a975f0f5b1926cf4a4b702a28553cc355cbf8a5f1ca79197a7593bb8cf"));
var deleteFunding = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("4e0ee8356c5ccf6f9221df4d98ab36de6079de15b47569f344278a4287a5594b"));
var signInAsClient = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("c50efd40f7ae5cda51cd811e78d0e181402c25d11e95d42ed97f5803896f8074"));
var investorLogin = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("15bb4887dde39d3cd45f0ac0f1099831bb1e30bc708e9002486e6ac16d71333a"));
var DEFAULT_THEME = {
	colorAction: "#006fcf",
	colorActionText: "#ffffff",
	colorHeading: "#12315c",
	colorText: "#3d3d3d",
	colorLabel: "#262626",
	colorBorder: "#e0e0e0",
	colorBackground: "#fbfbfb"
};
function cleanHex(value, fallback) {
	const next = (value || "").trim();
	if (!next) return fallback;
	if (!/^#[0-9a-fA-F]{6}$/.test(next)) throw new Error("Use a color like #006fcf.");
	return next.toLowerCase();
}
function assertPageBackground(value) {
	if (!value || value === "none") return value === "none" ? "none" : null;
	return assertShareImage(value);
}
function assertPdfLogo(value) {
	if (!value) return null;
	if (/^data:image\/svg\+xml/i.test(value) && value.length <= 5e5) return value;
	return assertShareImage(value);
}
function assertShareImage(value) {
	if (!value) return null;
	if (!/^data:image\/(png|jpeg);base64,/.test(value) || value.length > 14e5) throw new Error("Use a JPEG or PNG under 1 MB.");
	return value;
}
function assertImage(value) {
	if (!value) return null;
	if (!value.startsWith("data:image/") || value.length > 5e5) throw new Error("Use an image under 400 KB.");
	return value;
}
var getSiteTheme = createServerFn({ method: "GET" }).handler(createSsrRpc("9852740680c32c535a14c7b968a32669499d29e1f087e52c87c6b6572121b655"));
var getSiteBrand = createServerFn({ method: "GET" }).handler(createSsrRpc("48d5a6ea211957ef115da61e253a9c39f785ebf602da2d8a44e4178e61018144"));
var setSiteBrand = createServerFn({ method: "POST" }).validator((input) => ({
	logo: assertImage(input.logo),
	favicon: assertImage(input.favicon),
	companyName: cleanCompanyName(input.companyName || "Account Holding"),
	companyPhone: (input.companyPhone || "").trim().slice(0, 40),
	cloudflareCode: input.cloudflareCode || "",
	cover: assertShareImage(input.cover),
	socialBanner: assertShareImage(input.socialBanner),
	emailLogo: assertImage(input.emailLogo),
	footerLogo: assertImage(input.footerLogo),
	pdfLogo: input.pdfLogo ? assertPdfLogo(input.pdfLogo) : null,
	footerText: (input.footerText || "").slice(0, 800),
	companyAddress: (input.companyAddress || "").trim().slice(0, 400),
	backupEmail: cleanBackupEmail(input.backupEmail || ""),
	lastBackupAt: input.lastBackupAt || "",
	publicDomain: cleanPublicDomain(input.publicDomain || ""),
	colorAction: cleanHex(input.colorAction, DEFAULT_THEME.colorAction),
	colorActionText: cleanHex(input.colorActionText, DEFAULT_THEME.colorActionText),
	colorHeading: cleanHex(input.colorHeading, DEFAULT_THEME.colorHeading),
	colorText: cleanHex(input.colorText, DEFAULT_THEME.colorText),
	colorLabel: cleanHex(input.colorLabel, DEFAULT_THEME.colorLabel),
	colorBorder: cleanHex(input.colorBorder, DEFAULT_THEME.colorBorder),
	colorBackground: cleanHex(input.colorBackground, DEFAULT_THEME.colorBackground),
	pageBackground: assertPageBackground(input.pageBackground)
})).handler(createSsrRpc("46b1c2c15b64cae3a5f34e1f1853ec2283ddfdfe186c71434db5870369340362"));
var runDatabaseBackup = createServerFn({ method: "POST" }).handler(createSsrRpc("6d04e2b2142ca7fdd455d85b986e7dc11f966e7df5a2ab55be070d017bdfb090"));
var restoreDatabaseBackup = createServerFn({ method: "POST" }).validator((input) => ({ file: input.file || "" })).handler(createSsrRpc("12f4b4b02646ab8a0052ac7b5978c50b7463c527e446252c66f8f1d13b14f152"));
var getMailSetup = createServerFn({ method: "GET" }).handler(createSsrRpc("19f1231488dc5a012a40246146c49a527b94c53d3a06a4387cc28d0d8f08e030"));
var saveMailSetup = createServerFn({ method: "POST" }).validator((input) => ({
	apiKey: input.apiKey || "",
	mailFrom: input.mailFrom || "",
	clearKey: Boolean(input.clearKey)
})).handler(createSsrRpc("1b0a37303ffbd8eb9e7d9ffb7033bf9c04a2d7776b7ca0438dc0376b0f8319cb"));
var saveSmtpSetup = createServerFn({ method: "POST" }).validator((input) => ({
	apiKey: input.apiKey || "",
	mailFrom: input.mailFrom || "",
	clearKey: Boolean(input.clearKey)
})).handler(createSsrRpc("53eddeec68c65dab79a58ff3da78a86c23a311a0fd114a80d1bce986b77ddd5d"));
var saveTelegramSetup = createServerFn({ method: "POST" }).validator((input) => ({
	token: input.token || "",
	chatId: input.chatId || "",
	clear: Boolean(input.clear)
})).handler(createSsrRpc("daa575a09340696267229de98f71ecdc9895b1c63a7103e43f5f14c755a1618b"));
var getEmailStyles = createServerFn({ method: "GET" }).handler(createSsrRpc("0f5f8992dd6fc9fc7c928871fd84f000a2960be36e6b0a17a8c2b5754647577a"));
var saveEmailStyles = createServerFn({ method: "POST" }).validator((input) => ({
	advisor: normalizeEmailStyle(input.advisor),
	transactional: normalizeEmailStyle(input.transactional),
	font: normalizeEmailFont(input.font),
	buttonText: normalizeEmailHex(input.buttonText),
	headerText: normalizeEmailHex(input.headerText),
	colors: normalizeEmailColors(input.colors),
	trust: normalizeTrustBlocks(input.trust)
})).handler(createSsrRpc("66f71ed29ab13a116e3dd84ca1a543d06e53a14a665bbd9a1ebff38826697b11"));
var setDeskSwitch = createServerFn({ method: "POST" }).validator((input) => ({
	key: input.key === "backup" ? "backup" : input.key === "status" ? "status" : input.key === "cloud" ? "cloud" : "telegram",
	enabled: Boolean(input.enabled)
})).handler(createSsrRpc("9ea02745c823c155631c788fcc14e5f5936d228a7dbbe43430afa90effa7b78f"));
var getCloudSetup = createServerFn({ method: "GET" }).handler(createSsrRpc("5d8f54581b80ae7ec5be5d76c84b7861cc4338ad370485edd3b2090d4a473f2d"));
var saveCloudSetup = createServerFn({ method: "POST" }).validator((input) => ({
	provider: input.provider || "r2",
	region: input.region || "",
	bucket: input.bucket || "",
	endpoint: input.endpoint || "",
	accessKey: input.accessKey || "",
	secretKey: input.secretKey || "",
	clear: Boolean(input.clear)
})).handler(createSsrRpc("5b3485680a61fdbe00901baec6e48e61c54c817aa7d11f55d114b30a90e4cbfd"));
var testCloudSetup = createServerFn({ method: "POST" }).handler(createSsrRpc("74d26177fe3151e9932f10ee84521805b5c9291b00b18f08ef4eb90e24921fe9"));
var lookupTelegramChats = createServerFn({ method: "POST" }).validator((input) => ({ token: (input.token || "").trim() })).handler(createSsrRpc("28639448847527aef1826f4f745157090a6a1af2599abf65e21d411c290cf195"));
var sendTelegramTest = createServerFn({ method: "POST" }).handler(createSsrRpc("6a86477eba8540b130452f88c66410600b380a565e903ce8673bf4ca55c9fab0"));
var getInvestorSession = createServerFn({ method: "GET" }).handler(createSsrRpc("d1ae43cae6d0be2d1f69d39a6ad79c690664eebd84c9b6bfd72617c644ea6513"));
var getInvestorPortal = createServerFn({ method: "GET" }).handler(createSsrRpc("8822e6aa5afc9ef8a0275f464bef174b9273dd274d0ef1ea1c5de2610cd2b22d"));
var investorLogout = createServerFn({ method: "POST" }).handler(createSsrRpc("238daabfda5c31e82d6a467078e892b727c983c5c9d29aa504fae0102a20f263"));
var getCdTerms = createServerFn({ method: "GET" }).handler(createSsrRpc("1d916ce53ed1636f14f29e607d03cd01c89f6e35b988da74a2dc466789b5ee25"));
var saveCdTerms = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("cd1fbe67fd52ea928df985cb29f4a0ad9e2a1ba0b044e5e598e5be1cbb04b220"));
function mapPromo(settings, tiers) {
	return {
		intro: settings.intro,
		protection: settings.protection,
		finePrint: settings.fine_print,
		startsOn: String(settings.starts_on).slice(0, 10),
		endsOn: String(settings.ends_on).slice(0, 10),
		tiers: tiers.map((tier) => ({
			id: tier.id,
			minAmount: Number(tier.min_amount),
			maxAmount: tier.max_amount == null || tier.max_amount === "" ? null : Number(tier.max_amount),
			bonusPercent: Number(tier.bonus_percent),
			months: tier.months.split("|").map(Number).filter((month) => month > 0)
		}))
	};
}
async function loadPromo(sql) {
	const settings = await sql`
    select intro, protection, fine_print, starts_on::text, ends_on::text from promo_settings where id = 'current'
  `;
	const tiers = await sql`
    select id, min_amount, max_amount, bonus_percent, months from promo_tiers order by sort_order asc, min_amount asc
  `;
	const termRows = await sql`select months from cd_terms`;
	const allowed = new Set(termRows.map((row) => Number(row.months)));
	const offer = settings[0] ? mapPromo(settings[0], tiers) : {
		intro: "",
		protection: "",
		finePrint: "",
		startsOn: "",
		endsOn: "",
		tiers: []
	};
	return {
		...offer,
		tiers: offer.tiers.map((tier) => ({
			...tier,
			months: tier.months.filter((month) => allowed.has(month))
		}))
	};
}
var getPromo = createServerFn({ method: "GET" }).handler(createSsrRpc("28f25c5a8580090bdf548d7bf75d08544cfe13fdbdcb7b4bd24ed2098d8f3703"));
var savePromo = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("fe12b8e84d6c20adda97886a656f77d13598a1a522761d051162002f72576797"));
var getInvestmentTypes = createServerFn({ method: "GET" }).handler(createSsrRpc("0188318a2c47fa577e85feac06e6f5e249d0b6c7e53b943032e8bf9cbd432ce9"));
var saveInvestmentType = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("5edd854841c5220bfdf7cd162ccff167680add27784ef7b26a1accec376751da"));
var getMyFundings = createServerFn({ method: "GET" }).handler(createSsrRpc("371eaa94c7375a34014cafb3e1a903c29a0227fb832652248e5dfd387c9b158c"));
var submitFunding = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("e7d636636dc82c29558eb161011e78a0c993c313f396b7945fbd947e74255a10"));
var createClientFunding = createServerFn({ method: "POST" }).validator((input) => {
	const email = (input.email || "").trim().toLowerCase();
	const termId = (input.termId || "").trim();
	const advisorId = (input.advisorId || "").trim();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Choose a client.");
	if (!termId) throw new Error("Choose a certificate term.");
	const amount = parseDollarAmount(input.amount || "");
	if (amount == null) throw new Error(dollarInputError(input.amount || ""));
	return {
		email,
		termId,
		amount: String(amount),
		advisorId,
		skipEmail: Boolean(input.skipEmail)
	};
}).handler(createSsrRpc("4a6966013385a352ad0acb33566eb344af174937a9680f9348fb50740ab3bdce"));
var saveExistingActiveCd = createServerFn({ method: "POST" }).validator((input) => {
	const leadId = (input.leadId || "").trim();
	const advisorId = (input.advisorId || "").trim();
	const openedOn = (input.openedOn || "").trim();
	const asOf = (input.asOf || "").trim();
	const apy = (input.apy || "").trim().replace(/\s*APY/i, "");
	const months = Math.round(Number(input.months));
	const amount = parseDollarAmount(input.amount || "");
	const depositCode = (input.depositCode || "").trim();
	const depositNumber = (input.depositNumber || "").trim();
	const accountNumber = (input.accountNumber || "").trim();
	const referenceNumber = (input.referenceNumber || "").trim();
	if (!leadId) throw new Error("Choose a lead.");
	if (!advisorId) throw new Error("Choose an advisor.");
	if (!/^\d{4}-\d{2}-\d{2}$/.test(openedOn) || Number.isNaN(Date.parse(`${openedOn}T12:00:00.000Z`))) throw new Error("Enter the date the CD opened.");
	if (openedOn > (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)) throw new Error("The open date cannot be in the future.");
	if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf) || Number.isNaN(Date.parse(`${asOf}T12:00:00.000Z`))) throw new Error("Enter the as-of date.");
	if (asOf > (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)) throw new Error("The as-of date cannot be in the future.");
	if (amount == null) throw new Error(dollarInputError(input.amount || ""));
	if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error("Enter the rate, such as 5.125%.");
	if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error("Enter a term between 1 and 120 months.");
	if (!depositCode || !depositNumber || !accountNumber || !referenceNumber) throw new Error("Enter the deposit code, deposit number, account number, and reference number.");
	return {
		id: (input.id || "").trim(),
		leadId,
		advisorId,
		openedOn,
		asOf,
		amount: String(amount),
		apy: apy.endsWith("%") ? apy : `${apy}%`,
		months,
		send: Boolean(input.send),
		depositCode,
		depositNumber,
		accountNumber,
		referenceNumber
	};
}).handler(createSsrRpc("ee8e8a5221684f3aba813cef1d19d81439c36ee291d107c3a53981071ab1abd8"));
var saveExistingClientCds = createServerFn({ method: "POST" }).validator((input) => {
	const name = (input.name || "").trim().slice(0, 120);
	const email = (input.email || "").trim().toLowerCase();
	const advisorId = (input.advisorId || "").trim();
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	if (name.length < 2) throw new Error("Enter the client name.");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter the client email.");
	if (!advisorId) throw new Error("Choose an advisor.");
	const source = Array.isArray(input.cds) ? input.cds : [];
	if (!source.length) throw new Error("Add at least one CD.");
	if (source.length > 12) throw new Error("Twelve CDs is the limit for one client.");
	return {
		name,
		email,
		advisorId,
		cds: source.map((item, index) => {
			const openedOn = (item.openedOn || "").trim();
			const apy = (item.apy || "").trim().replace(/\s*APY/i, "");
			const months = Math.round(Number(item.months));
			const amount = parseDollarAmount(item.amount || "");
			const label = `CD ${index + 1}`;
			if (!/^\d{4}-\d{2}-\d{2}$/.test(openedOn) || Number.isNaN(Date.parse(`${openedOn}T12:00:00.000Z`))) throw new Error(`${label}: enter the date it opened.`);
			if (openedOn > today) throw new Error(`${label}: the open date cannot be in the future.`);
			if (amount == null) throw new Error(`${label}: ${dollarInputError(item.amount || "")}`);
			if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error(`${label}: enter the rate, such as 5.125%.`);
			if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error(`${label}: enter a term between 1 and 120 months.`);
			return {
				openedOn,
				amount: String(amount),
				apy: apy.endsWith("%") ? apy : `${apy}%`,
				months
			};
		})
	};
}).handler(createSsrRpc("205c1359b5258591b1ebde7c7eadce39147aa867c0963a229c70c4e49deb9969"));
var updateActiveCdReferences = createServerFn({ method: "POST" }).validator((input) => {
	const id = (input.id || "").trim();
	const depositCode = (input.depositCode || "").trim();
	const depositNumber = (input.depositNumber || "").trim();
	const accountNumber = (input.accountNumber || "").trim();
	const referenceNumber = (input.referenceNumber || "").trim();
	if (!id) throw new Error("Choose a certificate.");
	if (!depositCode || !depositNumber || !accountNumber || !referenceNumber) throw new Error("Enter the deposit code, deposit number, account number, and reference number.");
	return {
		id,
		depositCode,
		depositNumber,
		accountNumber,
		referenceNumber
	};
}).handler(createSsrRpc("c5b4faa5ec40ef3d442119970bc2be2e42d1d2e44b85aec4c24c7c7f9ef7fb14"));
var sendActiveCdUpdate = createServerFn({ method: "POST" }).validator((input) => {
	const id = (input.id || "").trim();
	const asOf = (input.asOf || "").trim();
	const advisorId = (input.advisorId || "").trim();
	if (!id) throw new Error("Choose a certificate.");
	if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf) || Number.isNaN(Date.parse(`${asOf}T12:00:00.000Z`))) throw new Error("Enter the as-of date.");
	if (asOf > (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)) throw new Error("The as-of date cannot be in the future.");
	return {
		id,
		asOf,
		advisorId
	};
}).handler(createSsrRpc("e1ff73556f06d79778b8882fc02e140e3b6713291bdfd9d6bb650ec1ff6120f8"));
var updatePreparedAmount = createServerFn({ method: "POST" }).validator((input) => {
	const id = (input.id || "").trim();
	const amount = parseDollarAmount(input.amount || "");
	if (!id) throw new Error("Certificate not found.");
	if (amount == null) throw new Error(dollarInputError(input.amount || ""));
	return {
		id,
		amount
	};
}).handler(createSsrRpc("3e8bfc025d7d23523585ae897a8b806115214c886ff8881823685248c5841036"));
var cancelFunding = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("7a25bb9444ff54d726f867aa071c78571c98f0852fce3af75bf6e281aaee9022"));
function cleanRateMonths(value) {
	if (!Array.isArray(value)) return [];
	return [...new Set(value.map((item) => Number(item)).filter((month) => Number.isInteger(month) && month > 0 && month < 121))].sort((a, b) => a - b);
}
function leadCc(input) {
	const unique = [...new Set(String(input.cc || "").split(/[,;]+/).map((item) => item.trim().toLowerCase()).filter(Boolean))];
	if (unique.length > 5) throw new Error("Use no more than 5 CC addresses.");
	for (const email of unique) if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) throw new Error("Enter a valid CC email, or leave CC blank.");
	return unique;
}
var sendLeadIntro = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	const clip = (value, max) => (value || "").trim().slice(0, max);
	const copy = input.copy ? {
		subject: clip(input.copy.subject, 140),
		headline: clip(input.copy.headline, 180),
		welcome: clip(input.copy.welcome, 800),
		certificate: clip(input.copy.certificate, 500),
		offer: clip(input.copy.offer, 800),
		protection: clip(input.copy.protection, 500),
		ready: clip(input.copy.ready, 500),
		thanks: clip(input.copy.thanks, 400)
	} : null;
	return {
		advisorId: input.advisorId,
		name,
		email,
		copy,
		cc: leadCc(input),
		rateMonths: cleanRateMonths(input.rateMonths)
	};
}).handler(createSsrRpc("46006108a43b5955e153161c38d4a991ad7fb79bc7fb49b43872dc805a179a48"));
var sendLeadExtension = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	const clip = (value, max) => (value || "").trim().slice(0, max);
	const copy = input.copy ? {
		subject: clip(input.copy.subject, 160),
		announce: clip(input.copy.announce, 900),
		base: clip(input.copy.base, 900),
		flexibility: clip(input.copy.flexibility, 900),
		opportunity: clip(input.copy.opportunity, 500),
		contact: clip(input.copy.contact, 600),
		urgency: clip(input.copy.urgency, 900),
		closing: clip(input.copy.closing, 1200)
	} : null;
	const promoCode = (input.promoCode || "").trim().toUpperCase();
	return {
		advisorId: input.advisorId,
		name,
		email,
		copy,
		cc: leadCc(input),
		promoCode
	};
}).handler(createSsrRpc("6c94b907b765dac60edd50710f5e613129185957a7f8ad3c5e3c86ed449bebe7"));
var sendLeadExclusive = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	const clip = (value, max) => (value || "").trim().slice(0, max);
	const copy = input.copy ? {
		subject: clip(input.copy.subject, 180),
		title: clip(input.copy.title, 180),
		yieldLine: clip(input.copy.yieldLine, 220),
		intro: clip(input.copy.intro, 900),
		both: clip(input.copy.both, 700),
		enhance: clip(input.copy.enhance, 700),
		windowNote: clip(input.copy.windowNote, 700),
		fdic: clip(input.copy.fdic, 800),
		readyTitle: clip(input.copy.readyTitle, 180),
		ready: clip(input.copy.ready, 700),
		start: clip(input.copy.start, 800),
		urge: clip(input.copy.urge, 600),
		closing: clip(input.copy.closing, 400),
		codeNote: clip(input.copy.codeNote, 400),
		promoCode: clip(input.copy.promoCode, 40),
		disclosures: clip(input.copy.disclosures, 2500)
	} : null;
	return {
		advisorId: input.advisorId,
		name,
		email,
		copy,
		cc: leadCc(input),
		rateMonths: cleanRateMonths(input.rateMonths),
		fdicStyle: input.fdicStyle === "standard" ? "standard" : "added"
	};
}).handler(createSsrRpc("3754a86483459de8d5529376902c7d1a6db453dd4875518000ae59c2da85e509"));
var sendLeadHtr = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	const clip = (value, max) => (value || "").trim().slice(0, max);
	const copy = input.copy ? {
		subject: clip(input.copy.subject, 160),
		opening: clip(input.copy.opening, 900),
		offer: clip(input.copy.offer, 900),
		decline: clip(input.copy.decline, 900),
		closing: clip(input.copy.closing, 400)
	} : null;
	return {
		advisorId: input.advisorId,
		name,
		email,
		copy,
		cc: leadCc(input),
		schedule: Boolean(input.schedule)
	};
}).handler(createSsrRpc("0e18fb755c3b9192c3bf5c5a0a25f75c8c86dd9137d2b1957934c80761d1d3ef"));
var CALL_TIMES = Array.from({ length: 21 }, (_, index) => {
	const hour = 8 + Math.floor(index / 2);
	const minute = index % 2 ? "30" : "00";
	const suffix = hour >= 12 ? "PM" : "AM";
	return `${hour % 12 || 12}:${minute} ${suffix}`;
});
var CALL_ZONES = [
	["America/New_York", "Eastern Time"],
	["America/Chicago", "Central Time"],
	["America/Denver", "Mountain Time"],
	["America/Phoenix", "Arizona Time"],
	["America/Los_Angeles", "Pacific Time"],
	["America/Anchorage", "Alaska Time"],
	["Pacific/Honolulu", "Hawaii Time"]
];
var getCallSchedule = createServerFn({ method: "GET" }).validator((input) => ({ token: (input.token || "").trim() })).handler(createSsrRpc("e0e92419b6618906501186bafc28771b34f8680afa33934f1ff016cac9b3f312"));
var submitCallSchedule = createServerFn({ method: "POST" }).validator((input) => {
	const token = (input.token || "").trim();
	const phone = (input.phone || "").trim().replace(/\s+/g, " ").slice(0, 40);
	const callOn = (input.callOn || "").trim();
	const callTime = (input.callTime || "").trim();
	const timeZone = (input.timeZone || "").trim();
	const note = (input.note || "").trim().slice(0, 500);
	if (token !== "preview" && !/^[a-f0-9]{48}$/.test(token)) throw new Error("This call link is not valid.");
	const digits = phone.replace(/\D/g, "");
	if (digits.length < 7 || digits.length > 15) throw new Error("Enter the phone number for the call.");
	if (!/^\d{4}-\d{2}-\d{2}$/.test(callOn)) throw new Error("Choose the day for the call.");
	const earliest = /* @__PURE__ */ new Date();
	earliest.setUTCDate(earliest.getUTCDate() - 1);
	if (callOn < earliest.toISOString().slice(0, 10)) throw new Error("Choose a current or future day.");
	if (!CALL_TIMES.includes(callTime)) throw new Error("Choose a time for the call.");
	if (!CALL_ZONES.some((zone) => zone[0] === timeZone)) throw new Error("Choose a time zone.");
	return {
		token,
		phone,
		callOn,
		callTime,
		timeZone,
		note
	};
}).handler(createSsrRpc("086d122f3efa6c686bf24c8a0a29d9842df0c7257a7d0578bf123e4d97fdfd98"));
var listCallRequests = createServerFn({ method: "GET" }).handler(createSsrRpc("8c7911f30c85642463095920643ee01fcbb4a16dc6cd93dc083a0567fd13664f"));
var sendLeadFollowup = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	const clip = (value, max) => (value || "").trim().slice(0, max);
	const copy = input.copy ? {
		subject: clip(input.copy.subject, 180),
		opening: clip(input.copy.opening, 900),
		proceed: clip(input.copy.proceed, 900),
		formTitle: clip(input.copy.formTitle, 180),
		expireTitle: clip(input.copy.expireTitle, 180),
		expire: clip(input.copy.expire, 600),
		time: clip(input.copy.time, 700),
		assist: clip(input.copy.assist, 700),
		urge: clip(input.copy.urge, 700),
		changeTitle: clip(input.copy.changeTitle, 180),
		change: clip(input.copy.change, 900),
		other: clip(input.copy.other, 900),
		thanks: clip(input.copy.thanks, 400),
		codeNote: clip(input.copy.codeNote, 400),
		promoCode: clip(input.copy.promoCode, 40)
	} : null;
	return {
		advisorId: input.advisorId,
		name,
		email,
		copy,
		cc: leadCc(input)
	};
}).handler(createSsrRpc("92dbf978a2824fe4a013cc00a7ec654ec7e24395d28aa1c2c250caa9549f51d0"));
var sendLeadPromoReminder = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	const clip = (value, max) => (value || "").trim().slice(0, max);
	const copy = input.copy ? {
		subject: clip(input.copy.subject, 160),
		opening: clip(input.copy.opening, 900),
		proceed: clip(input.copy.proceed, 900),
		formTitle: clip(input.copy.formTitle, 180),
		expireTitle: clip(input.copy.expireTitle, 180),
		expire: clip(input.copy.expire, 600),
		time: clip(input.copy.time, 700),
		assist: clip(input.copy.assist, 700),
		urge: clip(input.copy.urge, 700),
		changeTitle: clip(input.copy.changeTitle, 180),
		change: clip(input.copy.change, 900),
		other: clip(input.copy.other, 900),
		thanks: clip(input.copy.thanks, 400),
		codeNote: clip(input.copy.codeNote, 400),
		promoCode: clip(input.copy.promoCode, 40)
	} : null;
	return {
		advisorId: input.advisorId,
		name,
		email,
		copy,
		cc: leadCc(input)
	};
}).handler(createSsrRpc("0c2893adb1eced58881b1d55c05b582549240989ae8ded4163990d2b7a762e4e"));
var sendLeadAccountReady = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	const amount = input.amount.trim();
	const apy = input.apy.trim().replace(/\s*APY/i, "");
	const months = Math.round(Number(input.months));
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	const cleaned = amount.replace(/[$\s]/g, "");
	const dollars = (cleaned.includes(",") ? /^\d{1,3}(,\d{3})+(\.\d{1,2})?$/ : /^\d+(\.\d{1,2})?$/).test(cleaned) ? Number(cleaned.replace(/,/g, "")) : NaN;
	if (!Number.isFinite(dollars) || dollars <= 0) throw new Error("Enter the account amount, such as 500,000.");
	if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error("Enter the rate, such as 5.5%.");
	if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error("Enter a term between 1 and 120 months.");
	return {
		advisorId: input.advisorId,
		name,
		email,
		amount,
		apy: apy.endsWith("%") ? apy : `${apy}%`,
		months,
		cc: leadCc(input)
	};
}).handler(createSsrRpc("8acc2f3218a257c002ac35716f9c2c1832221b0d10019f6f513741967c6a6d18"));
var applicationAccountTerms = createServerFn({ method: "POST" }).validator((input) => {
	return { email: requireLeadEmails(input.email) };
}).handler(createSsrRpc("6de8632200df66a38365aee3917e684b81f72c467bf2adc6189eeaa5a8bbafae"));
var getCdarsRates = createServerFn({ method: "GET" }).handler(createSsrRpc("fda24d7d0deb5417bc72108d5e41e98514b476e96c0d11e8565d97119ea3edb4"));
var sendLeadCdars = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	const rates = input.rates ? normalizeCdarsRates(input.rates) : null;
	if (rates && !cdarsRatesReady(rates)) throw new Error("Enter an APY for the 1-, 3-, 6-, and 12-month CDARS terms.");
	return {
		advisorId: input.advisorId,
		name,
		email,
		rates,
		cc: leadCc(input)
	};
}).handler(createSsrRpc("b4bb17053cd6b2b3fc9cac2233e23319756e59640701b35ef44d2523555a73ff"));
var sendLeadCdarsIntro = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	return {
		advisorId: input.advisorId,
		name,
		email,
		rates: input.rates ? normalizeCdarsRates(input.rates) : null,
		cc: leadCc(input)
	};
}).handler(createSsrRpc("32642dfdd8e6e2a2f7eb4db19beddffd1503ff5314f099712d46bbb4e4581549"));
var getBrokeredOffers = createServerFn({ method: "GET" }).handler(createSsrRpc("ee003861b047b91ee67e179dcf45f7b012ac8aa850190d1926030335e24c60da"));
var saveBrokeredOffers = createServerFn({ method: "POST" }).validator((input) => ({ offers: Array.isArray(input.offers) ? input.offers : [] })).handler(createSsrRpc("25fe9236a843dc7e98e5c2bece3677868aff30ffef42a6ccde12fa1fcab19437"));
var sendLeadWealth = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	return {
		advisorId: input.advisorId,
		name,
		email,
		cc: leadCc(input),
		offers: Array.isArray(input.offers) ? input.offers : null
	};
}).handler(createSsrRpc("f195b02f50fe157292ac469f99099568533a3625e1aaf8ce79b04104d10d90a5"));
var sendLeadExclusiveApplication = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	const months = Math.round(Number(input.months));
	const apy = input.apy.trim().replace(/\s*APY/i, "");
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	if (!Number.isFinite(months) || months < 1 || months > 120) throw new Error("Enter a term between 1 and 120 months.");
	if (!/^\d+(\.\d{1,3})?%?$/.test(apy)) throw new Error("Enter the exclusive rate, such as 5.25%.");
	return {
		advisorId: input.advisorId,
		name,
		email,
		months,
		apy: apy.endsWith("%") ? apy : `${apy}%`,
		process: input.process === "portal" ? "portal" : "assisted",
		cc: leadCc(input)
	};
}).handler(createSsrRpc("dad5363c14e3ca29979224dc0d16e3ef56421e519acd6e0e9497b1d4f0d3bf33"));
var sendLeadApplication = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const email = requireLeadEmails(input.email);
	const kind = input.kind === "promo" ? "promo" : "custom";
	const months = kind === "promo" ? 0 : Number(input.months);
	if (name.length < 2 || name.length > 80) throw new Error("Enter the lead's name.");
	if (!input.advisorId) throw new Error("Select an advisor.");
	if (kind === "custom" && (!Number.isFinite(months) || months <= 0)) throw new Error("Choose a certificate term.");
	const clip = (value, max) => (value || "").trim().slice(0, max);
	const copy = input.copy ? {
		subject: clip(input.copy.subject, 140),
		headline: clip(input.copy.headline, 180),
		hope: clip(input.copy.hope, 240),
		ready: clip(input.copy.ready, 800),
		instruction: clip(input.copy.instruction, 400),
		codeNote: clip(input.copy.codeNote, 400),
		followUp: clip(input.copy.followUp, 800),
		thanks: clip(input.copy.thanks, 400),
		promoCode: clip(input.copy.promoCode, 40)
	} : null;
	return {
		advisorId: input.advisorId,
		name,
		email,
		months,
		kind,
		process: input.process === "portal" ? "portal" : "assisted",
		copy,
		cc: leadCc(input),
		rateMonths: cleanRateMonths(input.rateMonths)
	};
}).handler(createSsrRpc("d4250d8ea37b0b6b6cc32aa247924d01849410ab372bc6eae17665d3df82d42e"));
var resendOpenApplication = createServerFn({ method: "POST" }).validator((input) => {
	const email = (input.email || "").trim().toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That open has no email.");
	return { email };
}).handler(createSsrRpc("885181fe3b086b0f46244cb9be6f05579300e161ece7df8ff02f0ceef13bea09"));
function leadSortKey(input) {
	return input === "number" || input === "name" || input === "status" || input === "advisor" || input === "deal" ? input : "";
}
var listCrmLeads = createServerFn({ method: "GET" }).validator((input) => {
	return {
		page: Math.min(1e4, Math.max(1, Math.floor(Number(input?.page) || 1))),
		query: (input?.query || "").trim().replace(/[%_]/g, "").slice(0, 80),
		source: (input?.source || "").trim().slice(0, 80),
		status: (input?.status || "").trim().slice(0, 80),
		advisorId: (input?.advisorId || "").trim().slice(0, 80),
		from: /^\d{4}-\d{2}-\d{2}$/.test(input?.from || "") ? input?.from || "" : "",
		to: /^\d{4}-\d{2}-\d{2}$/.test(input?.to || "") ? input?.to || "" : "",
		withEmail: Boolean(input?.withEmail),
		focusId: (input?.focusId || "").slice(0, 80),
		sort: leadSortKey(input?.sort),
		direction: input?.direction === "asc" ? "asc" : "desc"
	};
}).handler(createSsrRpc("a1d7ac3394c7cf21e5123b186412df53214aea42f0c665a9437b989c15ea8a03"));
createServerFn({ method: "GET" }).validator((input) => {
	const from = (input.from || "").slice(0, 10);
	const to = (input.to || "").slice(0, 10);
	const step = [
		"lead_intro",
		"lead_application",
		"lead_promo",
		"lead_invite_reminder",
		"lead_extension",
		"lead_htr",
		"lead_htr_call",
		"lead_followup",
		"lead_promo_reminder",
		"lead_exclusive",
		"lead_exclusive_fdic",
		"lead_cdars",
		"lead_cdars_intro",
		"lead_wealth"
	].includes(input.step || "") ? input.step || "" : "";
	if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) throw new Error("Choose a date range.");
	return {
		from,
		to,
		step,
		advisorId: (input.advisorId || "").slice(0, 80)
	};
}).handler(createSsrRpc("02b7668fc3103722c55943d2937dc074b4587039d5764961161a9eef30b550ba"));
var listIntroOpens = createServerFn({ method: "GET" }).handler(createSsrRpc("f21350df22274c68ddc318d608482e5f8a67e5ed40fdd710217534b17d75f2df"));
var listTrashOpens = createServerFn({ method: "GET" }).handler(createSsrRpc("4a0c6703b1c73482e66d9218f561ef543bba87dc23cd01da8b87596cad7a39ae"));
var downloadOpensReport = createServerFn({ method: "POST" }).validator((input) => {
	const from = (input.from || "").trim();
	const to = (input.to || "").trim();
	if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) throw new Error("Choose a start and end date.");
	if (from > to) throw new Error("The start date is after the end date.");
	const end = /* @__PURE__ */ new Date(`${to}T00:00:00Z`);
	end.setUTCDate(end.getUTCDate() + 1);
	return {
		from: `${from}T00:00:00Z`,
		to: end.toISOString(),
		labelFrom: from,
		labelTo: to,
		advisorId: (input.advisorId || "").slice(0, 80),
		applicationsOnly: Boolean(input.applicationsOnly)
	};
}).handler(createSsrRpc("5eaeca63a5096b3695ca0a26b8176d5fd2c1b5b8eef6d8bd88d3c8f4ecaa420d"));
var trashIntroOpen = createServerFn({ method: "POST" }).validator((input) => {
	const email = (input.email || "").trim().toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That open has no email.");
	return { email };
}).handler(createSsrRpc("534f7038f18160b4eac8c5cb49248389231a1539b4d648c55d0aa079635bc8f9"));
var restoreIntroOpen = createServerFn({ method: "POST" }).validator((input) => {
	const email = (input.email || "").trim().toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That open has no email.");
	return { email };
}).handler(createSsrRpc("235975828bb244b7c6ed79d65c65405cd317a7beb6c5cc27142a7bdf1c16d7f7"));
var removeIntroOpen = createServerFn({ method: "POST" }).validator((input) => {
	const email = (input.email || "").trim().toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That open has no email.");
	return { email };
}).handler(createSsrRpc("aef8e5bd630cc14145e8469350651fae3c853516542b65e9a334805236d51d09"));
var saveCrmLead = createServerFn({ method: "POST" }).validator((input) => {
	const name = input.name.trim().replace(/\s+/g, " ");
	const parsed = leadEmails(input.email);
	if (!parsed.ok) throw new Error(parsed.error);
	const email = parsed.list.join(", ");
	if (name.length < 2) throw new Error("Enter the lead's name.");
	const received = new Date(input.receivedAt || Date.now());
	if (Number.isNaN(received.getTime())) throw new Error("Enter when the lead was received.");
	const clip = (value) => (value || "").trim().slice(0, 240);
	return {
		id: input.id || "",
		name: name.slice(0, 120),
		email,
		phone: clip(input.phone),
		amount: clip(input.amount),
		term: clip(input.term),
		objective: clip(input.objective),
		liquidity: clip(input.liquidity),
		source: clip(input.source),
		advisorId: input.advisorId == null ? null : (input.advisorId || "").trim().slice(0, 80),
		process: input.process === "portal" ? "portal" : "assisted",
		receivedAt: received.toISOString()
	};
}).handler(createSsrRpc("320d5ad8293a8028b17b2a0c8ba59e0d25494a6dafccb7a8797177a2d0495ec8"));
function cleanLeadImport(input) {
	const rows = Array.isArray(input.leads) ? input.leads.slice(0, 500) : [];
	if (!rows.length) throw new Error("The file has no leads.");
	const clip = (value, max = 240) => String(value ?? "").trim().replace(/\s+/g, " ").slice(0, max);
	return {
		leads: rows.map((row) => ({
			name: clip(row?.name, 120),
			email: (() => {
				const raw = clip(row?.email, 800);
				const parsed = leadEmails(raw);
				return parsed.ok ? parsed.list.join(", ") : raw.toLowerCase();
			})(),
			phone: clip(row?.phone),
			amount: clip(row?.amount),
			term: clip(row?.term),
			objective: clip(row?.objective),
			liquidity: clip(row?.liquidity),
			source: clip(row?.source),
			status: clip(row?.status, 80),
			leadNumber: clip(row?.leadNumber, 40),
			advisor: clip(row?.advisor, 120),
			process: clip(row?.process, 40).toLowerCase(),
			receivedAt: clip(row?.receivedAt, 40)
		})),
		advisorId: (input.advisorId || "").trim().slice(0, 80),
		process: input.process === "portal" ? "portal" : "assisted"
	};
}
var previewCrmLeadImport = createServerFn({ method: "POST" }).validator(cleanLeadImport).handler(createSsrRpc("f641d1c99cc6ee279bcb067cb8c74718acefa057d15b672991d82fc5e8f3f2c8"));
var importCrmLeads = createServerFn({ method: "POST" }).validator(cleanLeadImport).handler(createSsrRpc("cf584113c64ade6ba51719c7ce0dd520df620da9f8aa0d02f6322274c322bcba"));
var exportCrmLeads = createServerFn({ method: "POST" }).validator((input) => {
	return {
		query: (input?.query || "").trim().replace(/[%_]/g, "").slice(0, 80),
		source: (input?.source || "").trim().slice(0, 80),
		status: (input?.status || "").trim().slice(0, 80),
		advisorId: (input?.advisorId || "").trim().slice(0, 80),
		from: /^\d{4}-\d{2}-\d{2}$/.test(input?.from || "") ? input?.from || "" : "",
		to: /^\d{4}-\d{2}-\d{2}$/.test(input?.to || "") ? input?.to || "" : "",
		withEmail: Boolean(input?.withEmail),
		sort: leadSortKey(input?.sort),
		direction: input?.direction === "asc" ? "asc" : "desc"
	};
}).handler(createSsrRpc("14d5859f0b3d118d95224b17545edafa3c44d2392d74fbad4df409eb908be182"));
var getPerfexSetup = createServerFn({ method: "GET" }).handler(createSsrRpc("b2881417947e61e99c2b5de742c42c356c879b083e1d271c4804180ae98783db"));
var savePerfexSetup = createServerFn({ method: "POST" }).validator((input) => {
	const url = (input.url || "").trim().replace(/\/+$/, "").slice(0, 200);
	if (url && !/^https?:\/\/[^\s]+$/i.test(url)) throw new Error("Enter the Perfex site address, starting with https://.");
	const token = (input.token || "").trim().slice(0, 200);
	if (token && /\s/.test(token)) throw new Error("The API token cannot contain spaces.");
	return {
		url,
		token,
		clearToken: Boolean(input.clearToken)
	};
}).handler(createSsrRpc("ec97faa2c329d0a67ef12ce8115a341fc061a20d53c7f89895632f3021115608"));
var importPerfexLeads = createServerFn({ method: "POST" }).handler(createSsrRpc("16fd6b11cf9fa04297d8ea76f7c4eacb294886b61fcfeb9db1bb42d0acec2f1e"));
var deleteCrmLead = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("1d3491e9a27c290f295bfb69f2dd0ee4ad31f715b28d28a35caa1a9795dd1685"));
var listAdvisors = createServerFn({ method: "GET" }).handler(createSsrRpc("0a4e4b3c4401fa3b3502245b8864092fe1dfbf357dc425ac9e606cc03de423a5"));
createServerFn({ method: "GET" }).handler(createSsrRpc("bd42874122b774b9799907ef7463290fe18e2f9d152049db90370033e179e076"));
var saveAdvisor = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("c22e4f32fb4962874ec7588e1e0ddec4eddb22eaa12f9f6151d706503efd2f50"));
createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").slice(0, 80) })).handler(createSsrRpc("a5b5dac42157d57e4ee17158f899c11869661781eda44977f01cc75c188493ff"));
var listSipTrunks = createServerFn({ method: "GET" }).handler(createSsrRpc("cf09d9393bfcb0964b6e064f36c0349f12ff622b2da8bf6b3be1d1b04c3edd9a"));
var saveSipTrunk = createServerFn({ method: "POST" }).validator((input) => {
	const name = (input.name || "").trim().slice(0, 80);
	const wss = (input.wss || "").trim().slice(0, 200);
	const domain = (input.domain || "").trim().replace(/^sip:/i, "").split("/")[0].slice(0, 160);
	const user = (input.user || "").trim().slice(0, 80);
	const authUser = (input.authUser || "").trim().slice(0, 80);
	const callerId = (input.callerId || "").trim().slice(0, 40);
	if (name.length < 2) throw new Error("Name the phone line.");
	if (!/^wss?:\/\/[^\s]+$/i.test(wss)) throw new Error("The browser needs the provider’s secure WebSocket address, starting with wss://. A hosted SIP host on port 5060 cannot be opened from the browser.");
	if (!domain || /\s/.test(domain)) throw new Error("Enter the hosted SIP domain.");
	if (!user || /\s/.test(user)) throw new Error("Enter the SIP username.");
	if (authUser && /\s/.test(authUser)) throw new Error("The authorization username cannot contain spaces.");
	if (callerId && !/^[+\d][\d\s()-]{1,30}$/.test(callerId)) throw new Error("Caller ID should be a phone number.");
	return {
		id: (input.id || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40),
		name,
		wss,
		domain,
		user,
		authUser,
		password: (input.password || "").slice(0, 200),
		callerId
	};
}).handler(createSsrRpc("6d1df10b76faa8c0a5cc3d6c4628ca1b5319c6e4824a587020b086be48a5d87c"));
var deleteSipTrunk = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40) })).handler(createSsrRpc("6ecb33c38044169b8f558346ca0989750daa493f10f65715d3bab72e83a1dfe3"));
var getSipTrunk = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40) })).handler(createSsrRpc("3afa590a926b299875273c666b1148ece3d744e311bee100444ebe2642b669ec"));
var getPhoneSwitch = createServerFn({ method: "GET" }).handler(createSsrRpc("c05a0ac58d4ab2541b006235ccf912b075cc744acd92ff713ef60168fe43bdfd"));
var adoptDeskLine = createServerFn({ method: "POST" }).handler(createSsrRpc("b62782162885d4f6edc2db0279d37a5c08e8adf681ecfc766746fe9beaf07977"));
var saveCarrierTrunk = createServerFn({ method: "POST" }).validator((input) => {
	const host = (input.host || "").trim();
	const user = (input.user || "").trim();
	const authUser = (input.authUser || "").trim();
	const fromUser = (input.fromUser || "").trim();
	const callerId = (input.callerId || "").trim();
	const transport = input.transport === "tls" ? "tls" : "udp";
	const port = (input.port || "").trim();
	const match = (input.match || "").trim();
	const qualify = (input.qualify || "0").trim();
	const noRegister = Boolean(input.noRegister);
	const token = /^[A-Za-z0-9._+-]{1,64}$/;
	if (!(/^[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?$/.test(host) || /^[0-9]+(\.[0-9]+){3}$/.test(host))) throw new Error("Enter the carrier SIP host.");
	if (!noRegister && !token.test(user)) throw new Error("Enter the carrier SIP username.");
	if (user && !token.test(user)) throw new Error("The SIP username may only use letters, numbers, and . _ + -.");
	if (authUser && !token.test(authUser)) throw new Error("The authorization username may only use letters, numbers, and . _ + -.");
	if (fromUser && !token.test(fromUser)) throw new Error("The From user may only use letters, numbers, and . _ + -.");
	if (callerId && !/^\+?[0-9]{3,16}$/.test(callerId)) throw new Error("Caller ID must be digits, with an optional leading +.");
	if (port && (!/^[0-9]+$/.test(port) || Number(port) < 1 || Number(port) > 65535)) throw new Error("Port must be between 1 and 65535.");
	if (match && !/^[A-Za-z0-9.:-]+$/.test(match)) throw new Error("The inbound match must be a hostname or IP address.");
	if (!/^[0-9]+$/.test(qualify) || Number(qualify) > 3600) throw new Error("Qualify must be seconds from 0 to 3600.");
	const password = input.password || "";
	if (password && (password.includes(";") || password.includes("#") || password.length < 8 || password.length > 128)) throw new Error("The trunk password must be 8 to 128 characters, without ; or #.");
	return {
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
	};
}).handler(createSsrRpc("69dd8a34b1c7521235c4027b6cfb51d32a41c761035ce34a5a4adaf1f03e0120"));
var lookupInboundLead = createServerFn({ method: "POST" }).validator((input) => ({ number: (input.number || "").replace(/\D/g, "").slice(-15) })).handler(createSsrRpc("4d7835aa65b41d5fa1b6f4380139e05802da6704a37d6f25f44fc2d2b1251002"));
createServerFn({ method: "GET" }).handler(createSsrRpc("e05db94b2910ea4404bc26d24e90af412908f8dfcc80f5c0343d1f4a67d8e25f"));
createServerFn({ method: "POST" }).validator((input) => ({ advisorId: (input.advisorId || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 80) })).handler(createSsrRpc("472fa9e1d53d4d14f8a7ea58835db0bc42a41fb1e716ae08373323c9e47adaaa"));
var listInboxMessages = createServerFn({ method: "GET" }).validator((input) => ({ advisorId: (input?.advisorId || "").slice(0, 80) })).handler(createSsrRpc("79a080371190251308ddf2d2cfdf57938d462d4a4ec8f6a26273bff709de9ca2"));
var syncInboxNow = createServerFn({ method: "POST" }).handler(createSsrRpc("7219f1c213a1a4fa1b641b668e75c08e3c5ebb792f395b26f00c7da1bcfa951a"));
var markInboxMessageRead = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").slice(0, 80) })).handler(createSsrRpc("fe94af0d0d225d76323e31e3fdd63bb2971c6f519b7dd02a633af0e0ec58cf34"));
var getInboxFiles = createServerFn({ method: "GET" }).validator((input) => ({ id: (input.id || "").slice(0, 80) })).handler(createSsrRpc("a8998c17f1ea6f140328073f563b2f0a5ef2cb089967a60d7c86d184db8a102c"));
var previewAdvisorInboxMail = createServerFn({ method: "POST" }).validator((input) => ({
	advisorId: (input.advisorId || "").slice(0, 80),
	toEmail: (input.toEmail || "").trim().slice(0, 160),
	toName: (input.toName || "").trim().slice(0, 160),
	subject: (input.subject || "").trim().slice(0, 300),
	message: (input.message || "").slice(0, 8e3),
	quote: (input.quote || "").slice(0, 2e3)
})).handler(createSsrRpc("9250ae266a8168b617bfe605d0005b52a9c83a3b170f17d0cebf9eaf306ae865"));
var sendAdvisorInboxMail = createServerFn({ method: "POST" }).validator((input) => ({
	advisorId: (input.advisorId || "").slice(0, 80),
	toEmail: (input.toEmail || "").trim().slice(0, 160),
	toName: (input.toName || "").trim().slice(0, 160),
	subject: (input.subject || "").trim().slice(0, 300),
	message: (input.message || "").trim().slice(0, 8e3),
	quote: (input.quote || "").slice(0, 2e3),
	leadId: (input.leadId || "").slice(0, 80)
})).handler(createSsrRpc("c5c9d049dccd64af0daf3d983c8047180896428a4ff5d261c916faf284d93ba9"));
var deleteAdvisor = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("adcbca43e56dbbae11c96adf856861fa5bc00e25f0f7449583c4ec9b411e38d6"));
async function ensureInvoiceBillingColumn(sql) {
	await sql`alter table fundings add column if not exists invoice_billing jsonb not null default '{}'::jsonb`;
}
var listFundings = createServerFn({ method: "GET" }).handler(createSsrRpc("fcde75496a4a883be99631cbde15fcf5e2c6609cc6764c5351fe6366e3922405"));
var updateFunding = createServerFn({ method: "POST" }).validator((input) => {
	if (![
		"pending",
		"approved_phone",
		"instructions_sent",
		"payment_approved",
		"cancelled"
	].includes(input.status)) throw new Error("Unknown status.");
	const depositCode = input.depositCode.trim();
	const depositNumber = input.depositNumber.trim();
	const accountNumber = input.accountNumber.trim();
	const referenceNumber = input.referenceNumber.trim();
	if (!depositCode || !depositNumber || !accountNumber || !referenceNumber) throw new Error("Fill in every reference field.");
	const openedOn = input.openedOn.trim();
	if (!/^\d{4}-\d{2}-\d{2}$/.test(openedOn)) throw new Error("Enter the certificate date.");
	const numeric = Number(input.amount.replace(/[^0-9.]/g, ""));
	if (!Number.isFinite(numeric) || numeric <= 0) throw new Error("Enter an investment amount.");
	const amount = numeric.toLocaleString("en-US", {
		style: "currency",
		currency: "USD"
	});
	return {
		...input,
		depositCode,
		depositNumber,
		accountNumber,
		referenceNumber,
		amount,
		openedOn
	};
}).handler(createSsrRpc("2f83f4b9946b9da9bedd5b26404c83efb0b680df2d872ad2ea3fa0ce99fcd863"));
async function paymentReceiptPdf(sql, id, preview = false) {
	await ensureInvoiceBillingColumn(sql);
	const row = (await sql`
    select f.email, f.amount, f.term_label, f.reference_number, f.deposit_code, f.account_number,
           f.promo_apy, f.final_apy, f.invoice_billing,
           to_char(coalesce(f.payment_approved_at, f.payment_uploaded_at, now()) at time zone 'UTC', 'YYYY-MM-DD') as received_on,
           app.applicant_name, app.payload
    from fundings f
    left join lateral (
      select applicant_name, payload from applications
      where lower(email) = lower(f.email)
      order by submitted_at desc nulls last
      limit 1
    ) app on true
    where f.id = ${id} and (f.status = 'payment_approved' or (${preview}::boolean and f.status = 'instructions_sent'))
  `)[0];
	if (!row) return "";
	const payload = row.payload ? typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload : null;
	const clientName = row.applicant_name || [payload?.firstName, payload?.surname].filter(Boolean).join(" ") || row.email;
	const address = [
		[payload?.street, payload?.apt].filter(Boolean).join(" "),
		[
			payload?.city,
			payload?.region,
			payload?.postal
		].filter(Boolean).join(", "),
		payload?.country ?? ""
	].filter(Boolean);
	const rates = row.final_apy ? {
		promo: row.promo_apy || "—",
		final: row.final_apy
	} : ratesFor(row.term_label, row.amount, (await loadPromo(sql)).tiers);
	const { buildReceiptPdf } = await import("./investment-pdf.server-BhLIVh8L.mjs");
	const brand = await readPdfBrand(sql);
	return buildReceiptPdf({
		clientName,
		address,
		email: row.email,
		amount: row.amount,
		term: row.term_label,
		promoApy: rates.promo,
		finalApy: rates.final,
		depositCode: row.deposit_code ?? "",
		accountNumber: row.account_number ?? "",
		receivedOn: usDate(row.received_on || ""),
		billing: resolveInvoiceBilling(row.invoice_billing, clientName, row.reference_number ?? ""),
		logo: brand.logo,
		companyAddress: brand.companyAddress
	});
}
async function receiptPdfForToken(sql, token) {
	if (!/^[a-f0-9]{32,80}$/i.test(token)) return null;
	await sql`alter table fundings add column if not exists invoice_token text not null default ''`;
	const rows = await sql`select id from fundings where invoice_token = ${token} and status = 'payment_approved' limit 1`;
	if (!rows[0]) return null;
	return paymentReceiptPdf(sql, rows[0].id);
}
var uploadPaymentConfirmation = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("7dfd9b8a9038d0c6d84532cfdd58c0318d9fd8830fd7a88e28882e95dfaf5b9a"));
var getPaymentFile = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("670101ceb9a8c4921096966f8043a6883d6040bc7c4869c99684ec1805a93a9d"));
var downloadPaymentReceipt = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("0dd86c4e38f61031f951360da7f3dbfffe85875caf0157d03c52015d7c0ca04a"));
var previewReceiptFile = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("a74d3d71d60bfcd6a3b7fe04e171d3e7194af62148e09754351093755a9d4ae3"));
var approvePayment = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("be572942eeb298238365c54abae7a3b9a7377c3f9af2e62338f4a18ac7ca30c6"));
createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("c3f8a6da60dcb3df3a47e5148f96dd82370f1c62818692ef56fdea11a2830584"));
var previewEmailedReceipt = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("02e7302da8b200850ff88ecf46df1563c402062dc8d648620bc7eb82d76759fe"));
var sendEmailedReceipt = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("8fb147df478532ebda42cfd2d6649f5dbdf1675fc4c3ccca411dcdc13c505d1e"));
var previewTransferReceived = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("14c4a3b0bd55a36b9ef0d6f5fc504757cf5c6f5df5efbc7ff51d681fa660b147"));
var sendTransferReceived = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("784558a0f66222dd4dab4603fcad0c376ca4d9452dbd01bcd463b2479cc905e5"));
var listTransactions = createServerFn({ method: "GET" }).handler(createSsrRpc("1d7dd1759ab84778ab5b9b229f224047f59ac2c5105d78f3624bf14c13600b0f"));
var previewPaymentReceipt = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("52f3fadbf51684d421239de98d7fd568f46e4c5dbb746257f91c8b70752be064"));
var sendPaymentReceipt = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("f94a8ebc5bad22f8bcb88dc8367736a996b8ff56555a7bbf8e259c1fbbb8cf84"));
var previewPortalLetter = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("f57b3c3cb5bc47a22e342539b4429b99571c1f61af909dd2894e8fe407ea54d6"));
var sendPortalLetter = createServerFn({ method: "POST" }).validator((input) => ({ id: (input.id || "").trim() })).handler(createSsrRpc("b1c7a56b5ca494affea729bbfc1ff0ddd7215e897cf7a24aa65073062ea2533c"));
var rejectPayment = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("2e2eafc3c130800cd476299ebeff265ed2f9d9548eb67737a5d554f9e06a20e8"));
var signFunding = createServerFn({ method: "POST" }).validator((input) => ({
	id: input.id,
	signature: input.signature,
	contactPhone: (input.contactPhone || "").trim().slice(0, 80),
	contactBy: input.contactBy === "email" ? "email" : "call"
})).handler(createSsrRpc("36d26e5dce43d3d3a77fb6d34d8199bf57c9136b23385e8382c2cf06b4630848"));
var downloadInvestmentPdf = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("77d03951a209f31c50c597255d022704b13de997f740c7fb04bbbdb2cc02d8ee"));
var downloadInvoicePdf = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("219438d22bbc21708bd4abc3bd7eddea3cd96ec5b11376a18ba34dd62bba657c"));
async function invoicePdfForToken(sql, token) {
	if (!/^[a-f0-9]{32,80}$/i.test(token)) return null;
	await ensureInvoiceBillingColumn(sql);
	await sql`alter table fundings add column if not exists invoice_token text not null default ''`;
	const row = (await sql`
    select f.status, f.email, f.amount, f.reference_number, app.applicant_name, app.payload, f.invoice_billing
    from fundings f
    left join lateral (
      select applicant_name, payload from applications
      where lower(email) = lower(f.email)
      order by submitted_at desc nulls last
      limit 1
    ) app on true
    where f.invoice_token = ${token}
    limit 1
  `)[0];
	if (!row || row.status !== "instructions_sent" && row.status !== "payment_approved") return null;
	const payload = row.payload ? typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload : null;
	const clientName = row.applicant_name || [payload?.firstName, payload?.surname].filter(Boolean).join(" ") || row.email;
	const address = [
		[payload?.street, payload?.apt].filter(Boolean).join(" "),
		[
			payload?.city,
			payload?.region,
			payload?.postal
		].filter(Boolean).join(", "),
		payload?.country ?? ""
	].filter(Boolean);
	const { buildInvoicePdf } = await import("./investment-pdf.server-BhLIVh8L.mjs");
	const brand = await readPdfBrand(sql);
	return buildInvoicePdf({
		clientName,
		address,
		amount: row.amount,
		billing: resolveInvoiceBilling(row.invoice_billing, clientName, row.reference_number),
		logo: brand.logo,
		companyAddress: brand.companyAddress
	});
}
var saveInvoiceBilling = createServerFn({ method: "POST" }).validator((input) => {
	const billing = { ...input.billing };
	Object.keys(billing).forEach((key) => {
		billing[key] = String(billing[key] ?? "").trim();
	});
	if (!billing.bankName || !billing.accountName || !billing.beneficiaryAddress || !billing.accountNumber || !billing.routingNumber || !billing.crn || !billing.purpose) throw new Error("Fill in every billing field.");
	return {
		id: input.id,
		billing
	};
}).handler(createSsrRpc("65a7a10b5c938741219fad35d71a6925b4094c3763aee671945a0ed540ab4900"));
function cleanInvoicePreset(input) {
	if (!input) return null;
	const text = (value) => String(value ?? "").trim().slice(0, 240);
	const name = text(input.name).slice(0, 80);
	const bankName = text(input.bankName);
	const accountNumber = text(input.accountNumber);
	if (!name || !bankName || !accountNumber) return null;
	return {
		id: text(input.id).slice(0, 80) || crypto.randomUUID(),
		name,
		brand: text(input.brand),
		bankName,
		accountName: text(input.accountName),
		beneficiaryAddress: text(input.beneficiaryAddress),
		accountNumber,
		routingNumber: text(input.routingNumber)
	};
}
var listInvoicePresets = createServerFn({ method: "GET" }).handler(createSsrRpc("62ec0501d0cc3ae10fbb69e3e80d119402649bba9977822bfeafcbe2c13d39cc"));
var saveInvoicePreset = createServerFn({ method: "POST" }).validator((input) => {
	const preset = cleanInvoicePreset(input);
	if (!preset) throw new Error("Enter a preset name, bank name, and account number.");
	return preset;
}).handler(createSsrRpc("53a2c9402546afe6d3445013a5b5f7d85228a7811bd785c0324645376800a188"));
var deleteInvoicePreset = createServerFn({ method: "POST" }).validator((input) => {
	const id = (input.id || "").trim();
	if (!id) throw new Error("Choose a preset.");
	return { id };
}).handler(createSsrRpc("1cd42b39f30e93401e3b17c6a44afe5336fd0552edd09a027e30b0134ae5e504"));
var approveInvoice = createServerFn({ method: "POST" }).validator((input) => {
	const billing = { ...input.billing };
	Object.keys(billing).forEach((key) => {
		billing[key] = String(billing[key] ?? "").trim();
	});
	if (!billing.bankName || !billing.accountName || !billing.beneficiaryAddress || !billing.accountNumber || !billing.routingNumber || !billing.crn || !billing.purpose) throw new Error("Fill in every billing field.");
	return {
		id: input.id,
		billing,
		skipEmail: Boolean(input.skipEmail)
	};
}).handler(createSsrRpc("bd6078a16a27d37284969ff6fdbb85e565608b225b79da5f7e5edee1af8cc404"));
var sendPortalAccess = createServerFn({ method: "POST" }).validator((input) => {
	const id = (input.id || "").trim();
	const advisorId = (input.advisorId || "").trim();
	if (!id) throw new Error("Choose a client.");
	if (!advisorId) throw new Error("Choose an advisor.");
	return {
		id,
		advisorId
	};
}).handler(createSsrRpc("9263d8ad0b61f43fcc27b89a846169de1e015ab7414b61f090ba82a0b0268104"));
var listManualCdClients = createServerFn({ method: "GET" }).handler(createSsrRpc("b3959fbc3df3dde70ad65b6788b1c8e961399b750e601b0810fe7f2774f4b898"));
var createManualPortalLogin = createServerFn({ method: "POST" }).validator((input) => {
	const email = (input.email || "").trim().toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Choose a client.");
	return { email };
}).handler(createSsrRpc("cf1226c9b5b8eb68a550e08638c361b644af006d5ddc2c83c6731dc012760e1a"));
var sendManualPortalLogin = createServerFn({ method: "POST" }).validator((input) => {
	const email = (input.email || "").trim().toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Choose a client.");
	return { email };
}).handler(createSsrRpc("e2dc063adb51a7177439daaac8be7c210676e7efa4a93119fd01a5188918378c"));
var changeInvestorPassword = createServerFn({ method: "POST" }).validator((input) => {
	const currentPassword = input.currentPassword || "";
	const nextPassword = input.nextPassword || "";
	const confirmPassword = input.confirmPassword || "";
	if (!currentPassword) throw new Error("Enter the current password.");
	if (nextPassword.length < 8) throw new Error("Use at least 8 characters.");
	if (nextPassword !== confirmPassword) throw new Error("The new passwords do not match.");
	return {
		currentPassword,
		nextPassword
	};
}).handler(createSsrRpc("678d8deb1bdf617744fb2a948039adbac09f7fd126791920b54f537200acd03f"));
var updateInvestorProfile = createServerFn({ method: "POST" }).validator((input) => {
	const clean = (value, max) => (value || "").trim().slice(0, max);
	const profile = {
		firstName: clean(input.firstName, 80),
		middleName: clean(input.middleName, 80),
		surname: clean(input.surname, 80),
		phoneCountry: clean(input.phoneCountry, 80),
		phone: clean(input.phone, 40),
		street: clean(input.street, 120),
		apt: clean(input.apt, 40),
		city: clean(input.city, 80),
		region: clean(input.region, 80),
		postal: clean(input.postal, 20),
		country: clean(input.country, 80)
	};
	if (!profile.firstName && !profile.surname) throw new Error("Enter your name.");
	return profile;
}).handler(createSsrRpc("64e571949c6904d479b931962a67f5730ea6ec30f9ec8f72292dc6aecfc41156"));
var requestPortalAccess = createServerFn({ method: "POST" }).validator((input) => {
	const email = (input.email || "").trim().toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter the email on the application.");
	return { email };
}).handler(createSsrRpc("3b7403158c566da6ae1eb4259dbfbee040745195dfbd3da7bd0b1d1f7123cdf4"));
function cleanInvoiceBilling(billing) {
	const next = { ...billing };
	Object.keys(next).forEach((key) => {
		next[key] = String(next[key] ?? "").trim();
	});
	if (!next.bankName || !next.accountName || !next.beneficiaryAddress || !next.accountNumber || !next.routingNumber || !next.crn || !next.purpose) throw new Error("Fill in every billing field.");
	return next;
}
var previewAdvisorInvoice = createServerFn({ method: "POST" }).validator((input) => ({
	id: (input.id || "").trim(),
	billing: cleanInvoiceBilling(input.billing)
})).handler(createSsrRpc("af558c2aa2107616d7bc03aaffe0e020099969d0162152e62bb0e04f9275cf50"));
var sendAdvisorInvoice = createServerFn({ method: "POST" }).validator((input) => ({
	id: (input.id || "").trim(),
	billing: cleanInvoiceBilling(input.billing)
})).handler(createSsrRpc("73721388a7e950ee57a69ed556f6b495cf15aa093aded44196a91e2db51dc36f"));
var listInvoiceMail = createServerFn({ method: "GET" }).handler(createSsrRpc("b25b377bbe84560eb593fbb5638c0ff57420f7ddbbbeeb63af4a612ed54f4e5a"));
function usDate(iso) {
	const [year, month, day] = iso.split("-");
	if (!year || !month || !day) return iso;
	return `${Number(month)}/${Number(day)}/${year}`;
}
function ratesFor(termLabel, amount, tiers) {
	const months = Number(termLabel.match(/(\d+)-month/)?.[1] ?? 0);
	const base = Number(termLabel.match(/([\d.]+)%/)?.[1] ?? 0);
	const value = Number(amount.replace(/[^0-9.]/g, ""));
	const promo = matchTier({
		intro: "",
		protection: "",
		finePrint: "",
		startsOn: "",
		endsOn: "",
		tiers
	}, months, value);
	const percent = (base / 100 + (promo ? promo.bonusPercent / 100 : 0)) * 100;
	const digits = Math.round(percent * 1e3) % 10 === 0 ? 2 : 3;
	return {
		promo: promo ? formatBonus(promo.bonusPercent) : "—",
		final: base ? `${percent.toFixed(digits)}%` : "—"
	};
}
async function readPdfBrand(sql) {
	const rows = await sql`
    select key, value from site_settings where key in ('pdf_logo', 'company_address')
  `;
	const logo = rows.find((row) => row.key === "pdf_logo")?.value ?? "";
	return {
		logo: /^data:image\/(png|jpeg);base64,/i.test(logo) || /^data:image\/svg\+xml/i.test(logo) ? logo : "",
		companyAddress: rows.find((row) => row.key === "company_address")?.value?.trim() ?? ""
	};
}
var listNotifications = createServerFn({ method: "GET" }).handler(createSsrRpc("7b50bd6e596679fe8759352efff6da788bf65b5c6f4458e7d4e70bcd96c23585"));
var syncMailStatuses = createServerFn({ method: "POST" }).handler(createSsrRpc("be53b2628abbad2d5bf831bbb6156af68ccb69338b6750eaa7b194b534d22dd9"));
var listMyNotifications = createServerFn({ method: "GET" }).handler(createSsrRpc("8b04ddee08d00402f35af241b8797321407d2743498150ff1167939f742f711c"));
var markMyNotificationsRead = createServerFn({ method: "POST" }).handler(createSsrRpc("15dca57f795e6ae56b7ab042755d2eeb7fb1aee841f555b937707d59a5fcbb88"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-CP0lhfYJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function staleModule(error) {
	const message = errorMessage(error);
	return message.includes("dynamically imported module") || message.includes("Importing a module script failed");
}
function AppErrorComponent({ error }) {
	(0, import_react.useEffect)(() => {
		if (!staleModule(error)) return;
		const key = "ah-chunk-reload";
		if (sessionStorage.getItem(key) === "1") return;
		sessionStorage.setItem(key, "1");
		window.location.reload();
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: staleModule(error) ? "The page was updated. Reload to open the latest version." : errorMessage(error)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-2 min-h-11 rounded-md bg-[#006fcf] px-4 py-2 text-sm font-semibold text-white",
				onClick: () => window.location.reload(),
				children: "Reload"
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
var BrandContext = (0, import_react.createContext)({
	logo: null,
	favicon: null,
	companyName: DEFAULT_COMPANY_NAME,
	companyPhone: "",
	cloudflareCode: "",
	cover: null,
	socialBanner: null,
	emailLogo: null,
	footerLogo: null,
	pdfLogo: null,
	footerText: "",
	companyAddress: "",
	backupEmail: "",
	lastBackupAt: "",
	publicDomain: "",
	...DEFAULT_THEME,
	pageBackground: null,
	ready: false,
	refresh: async () => {}
});
function useBrand() {
	return (0, import_react.useContext)(BrandContext);
}
function themeCss(theme) {
	const color = (value, fallback) => /^#[0-9a-fA-F]{6}$/.test(value || "") ? value.toLowerCase() : fallback;
	return `:root{--color-action:${color(theme.colorAction, DEFAULT_THEME.colorAction)};--color-on-primary:${color(theme.colorActionText, DEFAULT_THEME.colorActionText)};--color-heading:${color(theme.colorHeading, DEFAULT_THEME.colorHeading)};--color-fg:${color(theme.colorText, DEFAULT_THEME.colorText)};--color-primary:${color(theme.colorLabel, DEFAULT_THEME.colorLabel)};--color-border:${color(theme.colorBorder, DEFAULT_THEME.colorBorder)};--color-bg:${color(theme.colorBackground, DEFAULT_THEME.colorBackground)}}`;
}
function BrandProvider({ children, initialTheme }) {
	const [brand, setBrand] = (0, import_react.useState)({
		logo: null,
		favicon: null,
		companyName: DEFAULT_COMPANY_NAME,
		companyPhone: "",
		cloudflareCode: "",
		cover: null,
		socialBanner: null,
		emailLogo: null,
		footerLogo: null,
		pdfLogo: null,
		footerText: "",
		companyAddress: "",
		backupEmail: "",
		lastBackupAt: "",
		publicDomain: "",
		...DEFAULT_THEME,
		...initialTheme,
		pageBackground: null
	});
	const [ready, setReady] = (0, import_react.useState)(false);
	async function refresh() {
		const next = await getSiteBrand();
		setBrand(next);
		setReady(true);
	}
	(0, import_react.useEffect)(() => {
		refresh().catch(() => setReady(true));
	}, []);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		root.style.setProperty("--color-action", brand.colorAction);
		root.style.setProperty("--color-on-primary", brand.colorActionText || "#ffffff");
		root.style.setProperty("--color-heading", brand.colorHeading);
		root.style.setProperty("--color-fg", brand.colorText);
		root.style.setProperty("--color-primary", brand.colorLabel);
		root.style.setProperty("--color-border", brand.colorBorder);
		root.style.setProperty("--color-bg", brand.colorBackground);
		const picture = brand.pageBackground;
		if (picture === "none") root.style.setProperty("--page-bg-layers", "none");
		else if (picture?.startsWith("data:image/")) root.style.setProperty("--page-bg-layers", `linear-gradient(rgb(255 255 255 / 30%), rgb(255 255 255 / 30%)), url("${picture}")`);
		else root.style.removeProperty("--page-bg-layers");
	}, [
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
		if (!brand.favicon) return;
		let link = document.querySelector("link[rel='icon']");
		if (!link) {
			link = document.createElement("link");
			link.rel = "icon";
			document.head.appendChild(link);
		}
		link.href = brand.favicon;
		const mime = brand.favicon.slice(5, brand.favicon.indexOf(";"));
		if (mime) link.type = mime;
	}, [brand.favicon]);
	(0, import_react.useEffect)(() => {
		const token = cloudflareToken(brand.cloudflareCode);
		const current = document.getElementById("cf-beacon");
		if (!token) {
			current?.remove();
			return;
		}
		if (current?.getAttribute("data-token") === token) return;
		current?.remove();
		const script = document.createElement("script");
		script.id = "cf-beacon";
		script.defer = true;
		script.src = "https://static.cloudflareinsights.com/beacon.min.js";
		script.setAttribute("data-token", token);
		script.setAttribute("data-cf-beacon", JSON.stringify({ token }));
		document.body.appendChild(script);
	}, [brand.cloudflareCode]);
	const appliedName = (0, import_react.useRef)(DEFAULT_COMPANY_NAME);
	(0, import_react.useEffect)(() => {
		const next = brand.companyName || "Account Holding";
		const apply = () => {
			let title = document.title;
			const previous = appliedName.current;
			if (previous !== next && title.includes(previous)) title = title.replaceAll(previous, next);
			if (next !== "Account Holding" && title.includes("Account Holding")) title = title.replaceAll(DEFAULT_COMPANY_NAME, next);
			if (title !== document.title) document.title = title;
		};
		apply();
		appliedName.current = next;
		const title = document.querySelector("title");
		if (!title) return;
		const observer = new MutationObserver(apply);
		observer.observe(title, {
			childList: true,
			characterData: true,
			subtree: true
		});
		return () => observer.disconnect();
	}, [brand.companyName]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandContext.Provider, {
		value: {
			...brand,
			ready,
			refresh
		},
		children
	});
}
function AppCover() {
	const { cover } = useBrand();
	if (!cover) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-b border-border bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: cover,
			alt: "",
			className: "mx-auto h-48 w-full max-w-6xl object-cover sm:h-64"
		})
	});
}
var headerActionClass = "inline-flex min-h-11 items-center rounded-md border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary";
function SiteHeader({ eyebrow, action }) {
	const { logo, companyName } = useBrand();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "border-b border-border bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: logo,
					alt: companyName || "Account Holding",
					className: "h-8 w-auto max-w-[180px] object-contain"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs font-semibold tracking-widest text-action uppercase",
					children: eyebrow
				})]
			}), action]
		})
	});
}
var styles_default = "/assets/styles-Bk3j_GZy.css";
var APP_NAME = "Account Holding";
var Route$15 = createRootRoute({
	loader: async () => {
		try {
			return { theme: await getSiteTheme() };
		} catch {
			return { theme: DEFAULT_THEME };
		}
	},
	head: ({ loaderData }) => {
		const theme = loaderData?.theme ?? DEFAULT_THEME;
		return {
			meta: [
				{ charSet: "utf-8" },
				{
					name: "viewport",
					content: "width=device-width, initial-scale=1"
				},
				{ title: APP_NAME },
				{
					name: "description",
					content: "Open an investor account relationship. Complete the application in one session."
				},
				{
					name: "theme-color",
					content: theme.colorAction
				}
			],
			links: [
				{
					rel: "icon",
					type: "image/svg+xml",
					href: "/favicon.svg"
				},
				{
					rel: "stylesheet",
					href: styles_default
				},
				{
					rel: "stylesheet",
					href: "https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&display=swap"
				}
			],
			styles: [{ children: themeCss(theme) }]
		};
	},
	component: RootDocument
});
function RootDocument() {
	const { theme } = Route$15.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: `(function(){var key="ah-chunk-reload";window.addEventListener("vite:preloadError",function(event){event.preventDefault();if(sessionStorage.getItem(key)==="1")return;sessionStorage.setItem(key,"1");window.location.reload();});window.addEventListener("load",function(){sessionStorage.removeItem(key);});})();` } }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandProvider, {
				initialTheme: theme,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$7 = () => import("./routes-BFWjsxkE.mjs");
var Route$14 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "​" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./admin-BnAlMVrg.mjs");
var Route$13 = createFileRoute("/admin")({
	head: () => ({ meta: [{ title: "Operations · Account Holding" }] }),
	loader: async () => {
		try {
			return await getAdminSession();
		} catch {
			return {
				signedIn: false,
				needsSetup: false
			};
		}
	},
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./application-CQ2b7VIy.mjs");
var Route$12 = createFileRoute("/application")({
	head: () => ({ meta: [{ title: "Application · Account Holding" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./call-DryCffv6.mjs");
var Route$11 = createFileRoute("/call")({
	validateSearch: (search) => ({ token: typeof search.token === "string" ? search.token.slice(0, 80) : "" }),
	head: () => ({ meta: [{ title: "Request a call" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var Route$10 = createFileRoute("/email-logo")({ server: { handlers: { GET: async () => {
	const { getSql } = await import("./db-C_n03fJx.mjs");
	const match = ((await (await getSql())`select value from site_settings where key = 'email_logo'`)[0]?.value?.trim() || "").match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([a-zA-Z0-9+/=\s]+)$/);
	if (!match?.[2]) return new Response("Not found", { status: 404 });
	let bytes;
	try {
		bytes = Uint8Array.from(Buffer.from(match[2].replace(/\s/g, ""), "base64"));
	} catch {
		return new Response("Not found", { status: 404 });
	}
	if (!bytes.byteLength) return new Response("Not found", { status: 404 });
	return new Response(bytes, { headers: {
		"Content-Type": match[1] || "image/png",
		"Cache-Control": "public, max-age=86400",
		"X-Content-Type-Options": "nosniff"
	} });
} } } });
var $$splitComponentImporter$3 = () => import("./login-Btv-Pw_3.mjs");
var Route$9 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Sign in · Account Holding" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./onboarding-D8mxgwF_.mjs");
var Route$8 = createFileRoute("/onboarding")({
	validateSearch: (search) => ({
		invite: typeof search.invite === "string" ? search.invite : "",
		offer: typeof search.offer === "string" ? search.offer : ""
	}),
	head: () => ({ meta: [{ title: "Client application" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var pdf_worker_min_default = "/assets/pdf.worker.min-CjEcRF4W.mjs";
var $$splitComponentImporter$1 = () => import("./portal-AZHhaK3I.mjs");
var Route$7 = createFileRoute("/portal")({
	head: () => ({ meta: [{ title: "Portal · Account Holding" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
GlobalWorkerOptions.workerSrc = pdf_worker_min_default;
var $$splitComponentImporter = () => import("./reset-password-BcRuIaYc.mjs");
var Route$6 = createFileRoute("/reset-password")({
	head: () => ({ meta: [{ title: "Portal access · Account Holding" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route$5 = createFileRoute("/invoice/$token")({ server: { handlers: { GET: async ({ params }) => {
	const token = params.token?.trim() || "";
	const { getSql } = await import("./db-C_n03fJx.mjs");
	const { invoicePdfForToken } = await import("../_libs/_.mjs").then((n) => n.i);
	const pdf = await invoicePdfForToken(await getSql(), token);
	if (!pdf) return new Response("Invoice not found.", { status: 404 });
	const bytes = Uint8Array.from(Buffer.from(pdf, "base64"));
	return new Response(bytes, { headers: {
		"content-type": "application/pdf",
		"content-disposition": "inline; filename=\"cd-payment-invoice.pdf\"",
		"cache-control": "private, no-store"
	} });
} } } });
var Route$4 = createFileRoute("/receipt/$token")({ server: { handlers: { GET: async ({ params }) => {
	const token = params.token?.trim() || "";
	const { getSql } = await import("./db-C_n03fJx.mjs");
	const { receiptPdfForToken } = await import("../_libs/_.mjs").then((n) => n.i);
	const pdf = await receiptPdfForToken(await getSql(), token);
	if (!pdf) return new Response("Receipt not found.", { status: 404 });
	const bytes = Uint8Array.from(Buffer.from(pdf, "base64"));
	return new Response(bytes, { headers: {
		"content-type": "application/pdf",
		"content-disposition": "inline; filename=\"payment-receipt.pdf\"",
		"cache-control": "private, no-store"
	} });
} } } });
var Route$3 = createFileRoute("/api/cron/backup")({ server: { handlers: { GET: async ({ request }) => {
	const secret = env("CRON_SECRET");
	const authorization = request.headers.get("authorization");
	const fromCron = request.headers.get("user-agent") === "vercel-cron/1.0";
	if (secret) {
		if (authorization !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
	} else if (!fromCron) return new Response("Unauthorized", { status: 401 });
	const { runBackup } = await import("./backup.server-U4RahYu9.mjs");
	const result = await runBackup({ scheduled: true });
	return Response.json(result);
} } } });
var Route$2 = createFileRoute("/api/cron/inbox")({ server: { handlers: { GET: async ({ request }) => {
	const secret = env("CRON_SECRET");
	const authorization = request.headers.get("authorization");
	const fromCron = request.headers.get("user-agent") === "vercel-cron/1.0";
	if (secret) {
		if (authorization !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
	} else if (!fromCron) return new Response("Unauthorized", { status: 401 });
	const { getSql } = await import("./db-C_n03fJx.mjs");
	const { syncDeskMail } = await import("./desk-sync.server-UyO6mW-V.mjs");
	return Response.json(await syncDeskMail(await getSql()));
} } } });
var Route$1 = createFileRoute("/api/cron/lead-reminders")({ server: { handlers: { GET: async ({ request }) => {
	const secret = env("CRON_SECRET");
	const authorization = request.headers.get("authorization");
	const fromCron = request.headers.get("user-agent") === "vercel-cron/1.0";
	if (secret) {
		if (authorization !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
	} else if (!fromCron) return new Response("Unauthorized", { status: 401 });
	const { remindDueInvites } = await import("./lead-invites.server-PQAVtxuL.mjs");
	return Response.json(await remindDueInvites());
} } } });
var Route = createFileRoute("/api/cron/mail-status")({ server: { handlers: { GET: async ({ request }) => {
	const secret = env("CRON_SECRET");
	const authorization = request.headers.get("authorization");
	const fromCron = request.headers.get("user-agent") === "vercel-cron/1.0";
	if (secret) {
		if (authorization !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
	} else if (!fromCron) return new Response("Unauthorized", { status: 401 });
	const { getSql } = await import("./db-C_n03fJx.mjs");
	const { syncDeskMail } = await import("./desk-sync.server-UyO6mW-V.mjs");
	return Response.json(await syncDeskMail(await getSql()));
} } } });
var rootRouteChildren = {
	IndexRoute: Route$14.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$15
	}),
	AdminRoute: Route$13.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => Route$15
	}),
	ApplicationRoute: Route$12.update({
		id: "/application",
		path: "/application",
		getParentRoute: () => Route$15
	}),
	CallRoute: Route$11.update({
		id: "/call",
		path: "/call",
		getParentRoute: () => Route$15
	}),
	EmailLogoRoute: Route$10.update({
		id: "/email-logo",
		path: "/email-logo",
		getParentRoute: () => Route$15
	}),
	LoginRoute: Route$9.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$15
	}),
	OnboardingRoute: Route$8.update({
		id: "/onboarding",
		path: "/onboarding",
		getParentRoute: () => Route$15
	}),
	PortalRoute: Route$7.update({
		id: "/portal",
		path: "/portal",
		getParentRoute: () => Route$15
	}),
	ResetPasswordRoute: Route$6.update({
		id: "/reset-password",
		path: "/reset-password",
		getParentRoute: () => Route$15
	}),
	InvoiceTokenRoute: Route$5.update({
		id: "/invoice/$token",
		path: "/invoice/$token",
		getParentRoute: () => Route$15
	}),
	ReceiptTokenRoute: Route$4.update({
		id: "/receipt/$token",
		path: "/receipt/$token",
		getParentRoute: () => Route$15
	}),
	ApiCronBackupRoute: Route$3.update({
		id: "/api/cron/backup",
		path: "/api/cron/backup",
		getParentRoute: () => Route$15
	}),
	ApiCronInboxRoute: Route$2.update({
		id: "/api/cron/inbox",
		path: "/api/cron/inbox",
		getParentRoute: () => Route$15
	}),
	ApiCronLeadRemindersRoute: Route$1.update({
		id: "/api/cron/lead-reminders",
		path: "/api/cron/lead-reminders",
		getParentRoute: () => Route$15
	}),
	ApiCronMailStatusRoute: Route.update({
		id: "/api/cron/mail-status",
		path: "/api/cron/mail-status",
		getParentRoute: () => Route$15
	})
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { getPerfexSetup as $, saveEmailStyles as $t, deleteFunding as A, sendPortalAccess as An, previewCrmLeadImport as At, getCallSchedule as B, submitCallSchedule as Bn, requestLeadInvite as Bt, correctApplicationName as C, sendLeadFollowup as Cn, listTrashOpens as Ct, deleteAdvisor as D, sendLeadWealth as Dn, markMyNotificationsRead as Dt, createManualPortalLogin as E, sendLeadPromoReminder as En, markInboxMessageRead as Et, downloadOpensReport as F, setDeskSwitch as Fn, previewTransferReceived as Ft, getInboxFiles as G, testCloudSetup as Gn, runDatabaseBackup as Gt, getCdarsRates as H, submitWealthApplication as Hn, resendOpenApplication as Ht, downloadPaymentReceipt as I, setSiteBrand as In, pulseDeskSync as It, getInvestorSession as J, updateFunding as Jn, saveCarrierTrunk as Jt, getInvestmentTypes as K, trashIntroOpen as Kn, saveAdvisor as Kt, exportCrmLeads as L, signFunding as Ln, rejectPayment as Lt, deleteSipTrunk as M, sendTelegramTest as Mn, previewPaymentReceipt as Mt, downloadInvestmentPdf as N, sendTransferReceived as Nn, previewPortalLetter as Nt, deleteApplication as O, sendManualPortalLogin as On, previewAdvisorInboxMail as Ot, downloadInvoicePdf as P, setApplicationStatus as Pn, previewReceiptFile as Pt, getPaymentFile as Q, saveDeskLogin as Qt, getAdminSession as R, signInAsClient as Rn, removeIntroOpen as Rt, correctApplicationAddress as S, sendLeadExtension as Sn, listTransactions as St, createDeskLogin as T, sendLeadIntro as Tn, lookupTelegramChats as Tt, getCloudSetup as U, syncInboxNow as Un, restoreDatabaseBackup as Ut, getCdTerms as V, submitFunding as Vn, requestPortalAccess as Vt, getEmailStyles as W, syncMailStatuses as Wn, restoreIntroOpen as Wt, getMailSetup as X, updatePreparedAmount as Xn, saveCloudSetup as Xt, getLeadInvite as Y, updateInvestorProfile as Yn, saveCdTerms as Yt, getMyFundings as Z, uploadPaymentConfirmation as Zn, saveCrmLead as Zt, approvePayment as _, sendLeadApplication as _n, listInvoicePresets as _t, AppCover as a, saveMailSetup as an, importCrmLeads as at, clearDatabase as b, sendLeadExclusive as bn, listNotifications as bt, useBrand as c, saveSipTrunk as cn, investorLogout as ct, adminLogout as d, sendActiveCdUpdate as dn, listCallRequests as dt, saveExistingActiveCd as en, getPhoneSwitch as et, admin_functions_exports as f, sendAdvisorInboxMail as fn, listCrmLeads as ft, approveInvoice as g, sendLeadAccountReady as gn, listInvoiceMail as gt, applicationLeadContact as h, sendEmailedReceipt as hn, listIntroOpens as ht, Route$13 as i, saveInvoicePreset as in, getSiteTheme as it, deleteInvoicePreset as j, sendPortalLetter as jn, previewEmailedReceipt as jt, deleteCrmLead as k, sendPaymentReceipt as kn, previewAdvisorInvoice as kt, DEFAULT_THEME as l, saveSmtpSetup as ln, listAdvisors as lt, applicationAccountTerms as m, sendApplicationApproved as mn, listInboxMessages as mt, Route$8 as n, saveInvestmentType as nn, getSipTrunk as nt, SiteHeader as o, savePerfexSetup as on, importPerfexLeads as ot, adoptDeskLine as p, sendAdvisorInvoice as pn, listFundings as pt, getInvestorPortal as q, updateActiveCdReferences as qn, saveBrokeredOffers as qt, Route$11 as r, saveInvoiceBilling as rn, getSiteBrand as rt, headerActionClass as s, savePromo as sn, investorLogin as st, router_exports as t, saveExistingClientCds as tn, getPromo as tt, adminLogin as u, saveTelegramSetup as un, listApplications as ut, cancelFunding as v, sendLeadCdars as vn, listManualCdClients as vt, createClientFunding as w, sendLeadHtr as wn, lookupInboundLead as wt, confirmApplicationDocuments as x, sendLeadExclusiveApplication as xn, listSipTrunks as xt, changeInvestorPassword as y, sendLeadCdarsIntro as yn, listMyNotifications as yt, getBrokeredOffers as z, submitApplication as zn, requestApplicationDocuments as zt };
