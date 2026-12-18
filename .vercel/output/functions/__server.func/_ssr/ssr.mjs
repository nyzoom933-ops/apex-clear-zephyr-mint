import { r as __exportAll } from "../_runtime.mjs";
import { t as __exportAll$1 } from "./rolldown-runtime-D7D4PA-g.mjs";
import { E as fromJSON, F as resolveManifestCssLink, G as isRedirect, H as isDangerousProtocol, I as waitForReason, J as isNotFound, K as parseRedirect, L as _getRenderedMatches, M as getScriptPreloadAttrs, N as getStylesheetHref, O as toCrossJSONAsync, P as resolveManifestAssetLink, R as executeRewriteInput, S as require_jsx_runtime, U as isPromise, Y as require_react, a as isSsrResponse, c as stripSsrResponseBody, i as disposeSsrResponse, k as toCrossJSONStream, n as bindSsrResponseToRequest, o as normalizeSsrResponse, p as RouterProvider, q as rootRouteId, r as defineHandlerCallback, s as replaceSsrResponse, t as renderRouterToStream, z as invariant } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as createServerHistory } from "../_libs/tanstack__history.mjs";
import { a as defaultSerovalDeserializerPlugins, i as createRawStreamRPCPlugin, n as attachRouterServerSsrUtils, o as makeSerovalPlugin, r as getNormalizedURL, s as createSerializationAdapter, t as mergeHeaders } from "../_libs/@tanstack/router-core+[...].mjs";
import { i as toResponse, n as parseCookies, r as setCookie, t as H3Event } from "../_libs/h3-v2+rou3.mjs";
import { AsyncLocalStorage } from "node:async_hooks";
//#region node_modules/.nitro/vite/services/ssr/index.js
var ssr_exports = /* @__PURE__ */ __exportAll({
	createServerEntry: () => createServerEntry,
	default: () => server_default,
	i: () => getServerFnById,
	n: () => createServerFn,
	r: () => TSS_SERVER_FUNCTION,
	t: () => server_exports
});
require_react();
var import_jsx_runtime = require_jsx_runtime();
function StartServer(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouterProvider, { router: props.router });
}
var defaultStreamHandler = defineHandlerCallback(({ request, router, responseHeaders }) => renderRouterToStream({
	request,
	router,
	responseHeaders,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StartServer, { router })
}));
var GLOBAL_EVENT_STORAGE_KEY = Symbol.for("tanstack-start:event-storage");
var globalObj$1 = globalThis;
if (!globalObj$1[GLOBAL_EVENT_STORAGE_KEY]) globalObj$1[GLOBAL_EVENT_STORAGE_KEY] = new AsyncLocalStorage();
var eventStorage = globalObj$1[GLOBAL_EVENT_STORAGE_KEY];
function isPromiseLike(value) {
	return (typeof value === "object" || typeof value === "function") && value !== null && typeof value.then === "function";
}
function getSetCookieValues(headers) {
	const headersWithSetCookie = headers;
	if (typeof headersWithSetCookie.getSetCookie === "function") return headersWithSetCookie.getSetCookie();
	const value = headers.get("set-cookie");
	return value ? [value] : [];
}
function mergeEventResponseHeaders(response, event) {
	if (response.ok) return;
	const eventSetCookies = getSetCookieValues(event.res.headers);
	if (eventSetCookies.length === 0) return;
	const responseSetCookies = getSetCookieValues(response.headers);
	response.headers.delete("set-cookie");
	for (const cookie of responseSetCookies) response.headers.append("set-cookie", cookie);
	for (const cookie of eventSetCookies) response.headers.append("set-cookie", cookie);
}
function finalizeResponse(value, event) {
	const response = ensureResponse(value);
	mergeEventResponseHeaders(response, event);
	return response;
}
function finalizeMaybeResponse(value, event) {
	if (isPromiseLike(value)) return Promise.resolve(value).then((resolved) => finalizeResponse(resolved, event), (error) => finalizeResponse(handleResponseError(error), event));
	return finalizeResponse(value, event);
}
function ensureResponse(value) {
	if (value instanceof Response) return value;
	return new Response("Internal Server Error", { status: 500 });
}
function handleResponseError(error) {
	if (error instanceof Response) return error;
	if (error instanceof Error) throw error;
	return new Response("Internal Server Error", { status: 500 });
}
function requestHandler(handler) {
	return (request, requestOpts) => {
		let h3Event;
		try {
			h3Event = new H3Event(request);
		} catch (error) {
			if (error instanceof URIError) return new Response(null, {
				status: 400,
				statusText: "Bad Request"
			});
			throw error;
		}
		let response;
		try {
			response = eventStorage.run({ h3Event }, () => handler(request, requestOpts));
		} catch (error) {
			response = handleResponseError(error);
		}
		return toResponse(finalizeMaybeResponse(response, h3Event), h3Event);
	};
}
function getH3Event() {
	const event = eventStorage.getStore();
	if (!event) throw new Error(`No StartEvent found in AsyncLocalStorage. Make sure you are using the function within the server runtime.`);
	return event.h3Event;
}
function getRequest() {
	return getH3Event().req;
}
/**
* Parse the request to get HTTP Cookie header string and return an object of all cookie name-value pairs.
* @returns Object of cookie name-value pairs
* ```ts
* const cookies = getCookies()
* ```
*/
function getCookies() {
	const cookies = parseCookies(getH3Event());
	const definedCookies = Object.create(null);
	for (const [name, value] of Object.entries(cookies)) if (value !== void 0) definedCookies[name] = value;
	return definedCookies;
}
/**
* Get a cookie value by name.
* @param name Name of the cookie to get
* @returns {*} Value of the cookie (String or undefined)
* ```ts
* const authorization = getCookie('Authorization')
* ```
*/
function getCookie(name) {
	return getCookies()[name];
}
/**
* Set a cookie value by name.
* @param name Name of the cookie to set
* @param value Value of the cookie to set
* @param options {CookieSerializeOptions} Options for serializing the cookie
* ```ts
* setCookie('Authorization', '1234567')
* ```
*/
function setCookie$1(name, value, options) {
	setCookie(getH3Event(), name, value, options);
}
function getResponse() {
	return getH3Event().res;
}
var HEADERS = { TSS_SHELL: "X-TSS_SHELL" };
/**
* @description Returns the router manifest data that should be sent to the client.
* This includes only the assets and preloads for the current route and any
* special assets that are needed for the client. It does not include relationships
* between routes or any other data that is not needed for the client.
*
* @param matchedRoutes - In dev mode, the matched routes are used to build
* the dev styles URL for route-scoped CSS collection.
*/
async function getStartManifest(matchedRoutes) {
	const { tsrStartManifest } = await import("../_tanstack-start-manifest_v-CjKTiz_P.mjs");
	const startManifest = tsrStartManifest();
	let routes = startManifest.routes;
	routes[rootRouteId];
	const manifestRoutes = {};
	for (const k in routes) {
		const v = routes[k];
		const result = {};
		if (v.preloads && v.preloads.length > 0) result.preloads = v.preloads;
		if (v.scripts && v.scripts.length > 0) result.scripts = v.scripts;
		if (v.css?.length) result.css = v.css;
		if (result.preloads || result.scripts || result.css) manifestRoutes[k] = result;
	}
	return {
		...startManifest.scriptFormat ? { scriptFormat: startManifest.scriptFormat } : {},
		...startManifest.inlineCss ? { inlineCss: startManifest.inlineCss } : {},
		routes: manifestRoutes
	};
}
var manifest = {
	"0188318a2c47fa577e85feac06e6f5e249d0b6c7e53b943032e8bf9cbd432ce9": {
		functionName: "getInvestmentTypes_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"02b7668fc3103722c55943d2937dc074b4587039d5764961161a9eef30b550ba": {
		functionName: "listLeadMailReport_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"02e7302da8b200850ff88ecf46df1563c402062dc8d648620bc7eb82d76759fe": {
		functionName: "previewEmailedReceipt_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"086d122f3efa6c686bf24c8a0a29d9842df0c7257a7d0578bf123e4d97fdfd98": {
		functionName: "submitCallSchedule_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"0a4e4b3c4401fa3b3502245b8864092fe1dfbf357dc425ac9e606cc03de423a5": {
		functionName: "listAdvisors_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"0c2893adb1eced58881b1d55c05b582549240989ae8ded4163990d2b7a762e4e": {
		functionName: "sendLeadPromoReminder_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"0dd86c4e38f61031f951360da7f3dbfffe85875caf0157d03c52015d7c0ca04a": {
		functionName: "downloadPaymentReceipt_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"0e18fb755c3b9192c3bf5c5a0a25f75c8c86dd9137d2b1957934c80761d1d3ef": {
		functionName: "sendLeadHtr_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"0f451eddeb56c829e11f56b26f1ff2d3b6e08872d34ba9c4500146316e3c1b8a": {
		functionName: "requestLeadInvite_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"0f5f8992dd6fc9fc7c928871fd84f000a2960be36e6b0a17a8c2b5754647577a": {
		functionName: "getEmailStyles_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"12f4b4b02646ab8a0052ac7b5978c50b7463c527e446252c66f8f1d13b14f152": {
		functionName: "restoreDatabaseBackup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"14c4a3b0bd55a36b9ef0d6f5fc504757cf5c6f5df5efbc7ff51d681fa660b147": {
		functionName: "previewTransferReceived_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"14d5859f0b3d118d95224b17545edafa3c44d2392d74fbad4df409eb908be182": {
		functionName: "exportCrmLeads_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"15bb4887dde39d3cd45f0ac0f1099831bb1e30bc708e9002486e6ac16d71333a": {
		functionName: "investorLogin_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"15dca57f795e6ae56b7ab042755d2eeb7fb1aee841f555b937707d59a5fcbb88": {
		functionName: "markMyNotificationsRead_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"16fd6b11cf9fa04297d8ea76f7c4eacb294886b61fcfeb9db1bb42d0acec2f1e": {
		functionName: "importPerfexLeads_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"19f1231488dc5a012a40246146c49a527b94c53d3a06a4387cc28d0d8f08e030": {
		functionName: "getMailSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"1b0a37303ffbd8eb9e7d9ffb7033bf9c04a2d7776b7ca0438dc0376b0f8319cb": {
		functionName: "saveMailSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"1b59404f5dd7ebf22a4802040e66ad34f86c454a3111963b9acb931d6cb5f54e": {
		functionName: "listApplications_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"1cd42b39f30e93401e3b17c6a44afe5336fd0552edd09a027e30b0134ae5e504": {
		functionName: "deleteInvoicePreset_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"1d3491e9a27c290f295bfb69f2dd0ee4ad31f715b28d28a35caa1a9795dd1685": {
		functionName: "deleteCrmLead_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"1d7dd1759ab84778ab5b9b229f224047f59ac2c5105d78f3624bf14c13600b0f": {
		functionName: "listTransactions_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"1d916ce53ed1636f14f29e607d03cd01c89f6e35b988da74a2dc466789b5ee25": {
		functionName: "getCdTerms_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"205c1359b5258591b1ebde7c7eadce39147aa867c0963a229c70c4e49deb9969": {
		functionName: "saveExistingClientCds_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"219438d22bbc21708bd4abc3bd7eddea3cd96ec5b11376a18ba34dd62bba657c": {
		functionName: "downloadInvoicePdf_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"225e97d21460623757c12f5c62aee7ffc7e0e932a1afc2d66f3609c8aa4de165": {
		functionName: "applicationLeadContact_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"235975828bb244b7c6ed79d65c65405cd317a7beb6c5cc27142a7bdf1c16d7f7": {
		functionName: "restoreIntroOpen_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"238daabfda5c31e82d6a467078e892b727c983c5c9d29aa504fae0102a20f263": {
		functionName: "investorLogout_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"25fe9236a843dc7e98e5c2bece3677868aff30ffef42a6ccde12fa1fcab19437": {
		functionName: "saveBrokeredOffers_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"28639448847527aef1826f4f745157090a6a1af2599abf65e21d411c290cf195": {
		functionName: "lookupTelegramChats_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"28f25c5a8580090bdf548d7bf75d08544cfe13fdbdcb7b4bd24ed2098d8f3703": {
		functionName: "getPromo_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"2e2eafc3c130800cd476299ebeff265ed2f9d9548eb67737a5d554f9e06a20e8": {
		functionName: "rejectPayment_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"2f83f4b9946b9da9bedd5b26404c83efb0b680df2d872ad2ea3fa0ce99fcd863": {
		functionName: "updateFunding_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"30ca33edd096df33eb25f13a58ca0e5162e2f20ff77e0f839960e6af1d840b6e": {
		functionName: "pulseDeskSync_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"320d5ad8293a8028b17b2a0c8ba59e0d25494a6dafccb7a8797177a2d0495ec8": {
		functionName: "saveCrmLead_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"32642dfdd8e6e2a2f7eb4db19beddffd1503ff5314f099712d46bbb4e4581549": {
		functionName: "sendLeadCdarsIntro_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"343321a975f0f5b1926cf4a4b702a28553cc355cbf8a5f1ca79197a7593bb8cf": {
		functionName: "clearDatabase_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"36d26e5dce43d3d3a77fb6d34d8199bf57c9136b23385e8382c2cf06b4630848": {
		functionName: "signFunding_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"371eaa94c7375a34014cafb3e1a903c29a0227fb832652248e5dfd387c9b158c": {
		functionName: "getMyFundings_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"3754a86483459de8d5529376902c7d1a6db453dd4875518000ae59c2da85e509": {
		functionName: "sendLeadExclusive_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"3afa590a926b299875273c666b1148ece3d744e311bee100444ebe2642b669ec": {
		functionName: "getSipTrunk_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"3b7403158c566da6ae1eb4259dbfbee040745195dfbd3da7bd0b1d1f7123cdf4": {
		functionName: "requestPortalAccess_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"3e8bfc025d7d23523585ae897a8b806115214c886ff8881823685248c5841036": {
		functionName: "updatePreparedAmount_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"46006108a43b5955e153161c38d4a991ad7fb79bc7fb49b43872dc805a179a48": {
		functionName: "sendLeadIntro_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"46b1c2c15b64cae3a5f34e1f1853ec2283ddfdfe186c71434db5870369340362": {
		functionName: "setSiteBrand_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"472fa9e1d53d4d14f8a7ea58835db0bc42a41fb1e716ae08373323c9e47adaaa": {
		functionName: "saveSipFallback_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"48d5a6ea211957ef115da61e253a9c39f785ebf602da2d8a44e4178e61018144": {
		functionName: "getSiteBrand_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"4a0c6703b1c73482e66d9218f561ef543bba87dc23cd01da8b87596cad7a39ae": {
		functionName: "listTrashOpens_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"4a6966013385a352ad0acb33566eb344af174937a9680f9348fb50740ab3bdce": {
		functionName: "createClientFunding_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"4d7835aa65b41d5fa1b6f4380139e05802da6704a37d6f25f44fc2d2b1251002": {
		functionName: "lookupInboundLead_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"4e0ee8356c5ccf6f9221df4d98ab36de6079de15b47569f344278a4287a5594b": {
		functionName: "deleteFunding_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"50e434e4661047995cde6080e4f35a68cff32918b5adde7bd6ad46dac1f7da22": {
		functionName: "requestApplicationDocuments_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"52f3fadbf51684d421239de98d7fd568f46e4c5dbb746257f91c8b70752be064": {
		functionName: "previewPaymentReceipt_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"534f7038f18160b4eac8c5cb49248389231a1539b4d648c55d0aa079635bc8f9": {
		functionName: "trashIntroOpen_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"53a2c9402546afe6d3445013a5b5f7d85228a7811bd785c0324645376800a188": {
		functionName: "saveInvoicePreset_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"53eddeec68c65dab79a58ff3da78a86c23a311a0fd114a80d1bce986b77ddd5d": {
		functionName: "saveSmtpSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"5b3485680a61fdbe00901baec6e48e61c54c817aa7d11f55d114b30a90e4cbfd": {
		functionName: "saveCloudSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"5d8f54581b80ae7ec5be5d76c84b7861cc4338ad370485edd3b2090d4a473f2d": {
		functionName: "getCloudSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"5eaeca63a5096b3695ca0a26b8176d5fd2c1b5b8eef6d8bd88d3c8f4ecaa420d": {
		functionName: "downloadOpensReport_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"5edd854841c5220bfdf7cd162ccff167680add27784ef7b26a1accec376751da": {
		functionName: "saveInvestmentType_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"62ec0501d0cc3ae10fbb69e3e80d119402649bba9977822bfeafcbe2c13d39cc": {
		functionName: "listInvoicePresets_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"64e571949c6904d479b931962a67f5730ea6ec30f9ec8f72292dc6aecfc41156": {
		functionName: "updateInvestorProfile_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"65a7a10b5c938741219fad35d71a6925b4094c3763aee671945a0ed540ab4900": {
		functionName: "saveInvoiceBilling_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"66f71ed29ab13a116e3dd84ca1a543d06e53a14a665bbd9a1ebff38826697b11": {
		functionName: "saveEmailStyles_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"670101ceb9a8c4921096966f8043a6883d6040bc7c4869c99684ec1805a93a9d": {
		functionName: "getPaymentFile_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"678d8deb1bdf617744fb2a948039adbac09f7fd126791920b54f537200acd03f": {
		functionName: "changeInvestorPassword_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"69dd8a34b1c7521235c4027b6cfb51d32a41c761035ce34a5a4adaf1f03e0120": {
		functionName: "saveCarrierTrunk_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"6a86477eba8540b130452f88c66410600b380a565e903ce8673bf4ca55c9fab0": {
		functionName: "sendTelegramTest_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"6c94b907b765dac60edd50710f5e613129185957a7f8ad3c5e3c86ed449bebe7": {
		functionName: "sendLeadExtension_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"6d04e2b2142ca7fdd455d85b986e7dc11f966e7df5a2ab55be070d017bdfb090": {
		functionName: "runDatabaseBackup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"6d1df10b76faa8c0a5cc3d6c4628ca1b5319c6e4824a587020b086be48a5d87c": {
		functionName: "saveSipTrunk_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"6de8632200df66a38365aee3917e684b81f72c467bf2adc6189eeaa5a8bbafae": {
		functionName: "applicationAccountTerms_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"6e1efb263437baa4a649ac0395fdbd6290df839cd5f5e0afeb5b6fd9c9ff443f": {
		functionName: "createDeskLogin_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"6ecb33c38044169b8f558346ca0989750daa493f10f65715d3bab72e83a1dfe3": {
		functionName: "deleteSipTrunk_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"7123a0f1827ab182e080b8ee5731e8656bf3eda9f728947ac3649ee265ee4bda": {
		functionName: "deleteApplication_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"7219f1c213a1a4fa1b641b668e75c08e3c5ebb792f395b26f00c7da1bcfa951a": {
		functionName: "syncInboxNow_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"73721388a7e950ee57a69ed556f6b495cf15aa093aded44196a91e2db51dc36f": {
		functionName: "sendAdvisorInvoice_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"74d26177fe3151e9932f10ee84521805b5c9291b00b18f08ef4eb90e24921fe9": {
		functionName: "testCloudSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"765c7c71751ca870f5f7258b7f800a304c6a7ca77be480b2eeb48d9bf4356d6d": {
		functionName: "saveDeskLogin_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"77d03951a209f31c50c597255d022704b13de997f740c7fb04bbbdb2cc02d8ee": {
		functionName: "downloadInvestmentPdf_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"784558a0f66222dd4dab4603fcad0c376ca4d9452dbd01bcd463b2479cc905e5": {
		functionName: "sendTransferReceived_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"79a080371190251308ddf2d2cfdf57938d462d4a4ec8f6a26273bff709de9ca2": {
		functionName: "listInboxMessages_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"7a25bb9444ff54d726f867aa071c78571c98f0852fce3af75bf6e281aaee9022": {
		functionName: "cancelFunding_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"7b50bd6e596679fe8759352efff6da788bf65b5c6f4458e7d4e70bcd96c23585": {
		functionName: "listNotifications_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"7dfd9b8a9038d0c6d84532cfdd58c0318d9fd8830fd7a88e28882e95dfaf5b9a": {
		functionName: "uploadPaymentConfirmation_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"8767bfd9320661301dc64820244964fafab99f56bcc7f64b96ee5146cce20186": {
		functionName: "correctApplicationName_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"8822e6aa5afc9ef8a0275f464bef174b9273dd274d0ef1ea1c5de2610cd2b22d": {
		functionName: "getInvestorPortal_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"885181fe3b086b0f46244cb9be6f05579300e161ece7df8ff02f0ceef13bea09": {
		functionName: "resendOpenApplication_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"89f029f4fc21ed092423cd54f44fb61078423691288a3a89663a6e0973cd86ea": {
		functionName: "adminLogin_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"8acc2f3218a257c002ac35716f9c2c1832221b0d10019f6f513741967c6a6d18": {
		functionName: "sendLeadAccountReady_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"8b04ddee08d00402f35af241b8797321407d2743498150ff1167939f742f711c": {
		functionName: "listMyNotifications_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"8c7911f30c85642463095920643ee01fcbb4a16dc6cd93dc083a0567fd13664f": {
		functionName: "listCallRequests_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"8f2bb3bdd3e9a32bf9d20870c5b92b09afddb820fe7293f95701022b9848bc75": {
		functionName: "submitApplication_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"8fb147df478532ebda42cfd2d6649f5dbdf1675fc4c3ccca411dcdc13c505d1e": {
		functionName: "sendEmailedReceipt_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"9250ae266a8168b617bfe605d0005b52a9c83a3b170f17d0cebf9eaf306ae865": {
		functionName: "previewAdvisorInboxMail_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"9263d8ad0b61f43fcc27b89a846169de1e015ab7414b61f090ba82a0b0268104": {
		functionName: "sendPortalAccess_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"92dbf978a2824fe4a013cc00a7ec654ec7e24395d28aa1c2c250caa9549f51d0": {
		functionName: "sendLeadFollowup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"9852740680c32c535a14c7b968a32669499d29e1f087e52c87c6b6572121b655": {
		functionName: "getSiteTheme_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"9ea02745c823c155631c788fcc14e5f5936d228a7dbbe43430afa90effa7b78f": {
		functionName: "setDeskSwitch_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"a1d7ac3394c7cf21e5123b186412df53214aea42f0c665a9437b989c15ea8a03": {
		functionName: "listCrmLeads_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"a5b5dac42157d57e4ee17158f899c11869661781eda44977f01cc75c188493ff": {
		functionName: "getAdvisorSip_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"a74d3d71d60bfcd6a3b7fe04e171d3e7194af62148e09754351093755a9d4ae3": {
		functionName: "previewReceiptFile_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"a8998c17f1ea6f140328073f563b2f0a5ef2cb089967a60d7c86d184db8a102c": {
		functionName: "getInboxFiles_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"adcbca43e56dbbae11c96adf856861fa5bc00e25f0f7449583c4ec9b411e38d6": {
		functionName: "deleteAdvisor_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"aef8e5bd630cc14145e8469350651fae3c853516542b65e9a334805236d51d09": {
		functionName: "removeIntroOpen_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"af558c2aa2107616d7bc03aaffe0e020099969d0162152e62bb0e04f9275cf50": {
		functionName: "previewAdvisorInvoice_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"b1c7a56b5ca494affea729bbfc1ff0ddd7215e897cf7a24aa65073062ea2533c": {
		functionName: "sendPortalLetter_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"b25b377bbe84560eb593fbb5638c0ff57420f7ddbbbeeb63af4a612ed54f4e5a": {
		functionName: "listInvoiceMail_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"b2881417947e61e99c2b5de742c42c356c879b083e1d271c4804180ae98783db": {
		functionName: "getPerfexSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"b3959fbc3df3dde70ad65b6788b1c8e961399b750e601b0810fe7f2774f4b898": {
		functionName: "listManualCdClients_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"b4bb17053cd6b2b3fc9cac2233e23319756e59640701b35ef44d2523555a73ff": {
		functionName: "sendLeadCdars_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"b62782162885d4f6edc2db0279d37a5c08e8adf681ecfc766746fe9beaf07977": {
		functionName: "adoptDeskLine_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"b778199f0067dc3af0626a35537d9640eabb3a694e5f097e062cd440c74c2c03": {
		functionName: "adminLogout_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"bd42874122b774b9799907ef7463290fe18e2f9d152049db90370033e179e076": {
		functionName: "listSmtpUsers_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"bd6078a16a27d37284969ff6fdbb85e565608b225b79da5f7e5edee1af8cc404": {
		functionName: "approveInvoice_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"be53b2628abbad2d5bf831bbb6156af68ccb69338b6750eaa7b194b534d22dd9": {
		functionName: "syncMailStatuses_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"be572942eeb298238365c54abae7a3b9a7377c3f9af2e62338f4a18ac7ca30c6": {
		functionName: "approvePayment_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"c05a0ac58d4ab2541b006235ccf912b075cc744acd92ff713ef60168fe43bdfd": {
		functionName: "getPhoneSwitch_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"c22e4f32fb4962874ec7588e1e0ddec4eddb22eaa12f9f6151d706503efd2f50": {
		functionName: "saveAdvisor_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"c3f8a6da60dcb3df3a47e5148f96dd82370f1c62818692ef56fdea11a2830584": {
		functionName: "approveEmailedPayment_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"c50efd40f7ae5cda51cd811e78d0e181402c25d11e95d42ed97f5803896f8074": {
		functionName: "signInAsClient_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"c5b4faa5ec40ef3d442119970bc2be2e42d1d2e44b85aec4c24c7c7f9ef7fb14": {
		functionName: "updateActiveCdReferences_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"c5c9d049dccd64af0daf3d983c8047180896428a4ff5d261c916faf284d93ba9": {
		functionName: "sendAdvisorInboxMail_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"cd1fbe67fd52ea928df985cb29f4a0ad9e2a1ba0b044e5e598e5be1cbb04b220": {
		functionName: "saveCdTerms_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"ce75861d256d9b17ec7011a561c9b6967de9c90fb7c84192645278c302b0e393": {
		functionName: "confirmApplicationDocuments_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"cf09d9393bfcb0964b6e064f36c0349f12ff622b2da8bf6b3be1d1b04c3edd9a": {
		functionName: "listSipTrunks_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"cf1226c9b5b8eb68a550e08638c361b644af006d5ddc2c83c6731dc012760e1a": {
		functionName: "createManualPortalLogin_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"cf584113c64ade6ba51719c7ce0dd520df620da9f8aa0d02f6322274c322bcba": {
		functionName: "importCrmLeads_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"d1ae43cae6d0be2d1f69d39a6ad79c690664eebd84c9b6bfd72617c644ea6513": {
		functionName: "getInvestorSession_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"d4250d8ea37b0b6b6cc32aa247924d01849410ab372bc6eae17665d3df82d42e": {
		functionName: "sendLeadApplication_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"d9112833899f17f4dd953347220d3e51762d2cec1c068e6d92b2c6e43d5f04bd": {
		functionName: "sendApplicationApproved_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"daa575a09340696267229de98f71ecdc9895b1c63a7103e43f5f14c755a1618b": {
		functionName: "saveTelegramSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"dad5363c14e3ca29979224dc0d16e3ef56421e519acd6e0e9497b1d4f0d3bf33": {
		functionName: "sendLeadExclusiveApplication_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"dd2a8c89ce3736258bb458077f853a2565c444665a699be34aede0a82db3cbaf": {
		functionName: "setApplicationStatus_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"e05db94b2910ea4404bc26d24e90af412908f8dfcc80f5c0343d1f4a67d8e25f": {
		functionName: "getSipFallback_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"e0e92419b6618906501186bafc28771b34f8680afa33934f1ff016cac9b3f312": {
		functionName: "getCallSchedule_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"e1ff73556f06d79778b8882fc02e140e3b6713291bdfd9d6bb650ec1ff6120f8": {
		functionName: "sendActiveCdUpdate_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"e2dc063adb51a7177439daaac8be7c210676e7efa4a93119fd01a5188918378c": {
		functionName: "sendManualPortalLogin_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"e79aab6a9c5d4179f7a176a6a650c1161fe7e7439ce653697dcfba8240b8006e": {
		functionName: "getAdminSession_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"e7d636636dc82c29558eb161011e78a0c993c313f396b7945fbd947e74255a10": {
		functionName: "submitFunding_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"ea4f60a01a023ec8cd6db20b195514b2ab1f80974d6ac0d3302fc7b691665a83": {
		functionName: "getLeadInvite_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"ec97faa2c329d0a67ef12ce8115a341fc061a20d53c7f89895632f3021115608": {
		functionName: "savePerfexSetup_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"ee003861b047b91ee67e179dcf45f7b012ac8aa850190d1926030335e24c60da": {
		functionName: "getBrokeredOffers_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"ee8e8a5221684f3aba813cef1d19d81439c36ee291d107c3a53981071ab1abd8": {
		functionName: "saveExistingActiveCd_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"f195b02f50fe157292ac469f99099568533a3625e1aaf8ce79b04104d10d90a5": {
		functionName: "sendLeadWealth_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"f21350df22274c68ddc318d608482e5f8a67e5ed40fdd710217534b17d75f2df": {
		functionName: "listIntroOpens_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"f2dd9ee046fdb45c5b76616c91f42614c20d79cc197d332c6ea08e8fb5a76131": {
		functionName: "submitWealthApplication_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"f57b3c3cb5bc47a22e342539b4429b99571c1f61af909dd2894e8fe407ea54d6": {
		functionName: "previewPortalLetter_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"f641d1c99cc6ee279bcb067cb8c74718acefa057d15b672991d82fc5e8f3f2c8": {
		functionName: "previewCrmLeadImport_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"f88738c40175fbd50218fea544e3a1a99e49c08d9f69ffa7ab6b5da51eb7372d": {
		functionName: "correctApplicationAddress_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"f94a8ebc5bad22f8bcb88dc8367736a996b8ff56555a7bbf8e259c1fbbb8cf84": {
		functionName: "sendPaymentReceipt_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"fcde75496a4a883be99631cbde15fcf5e2c6609cc6764c5351fe6366e3922405": {
		functionName: "listFundings_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"fda24d7d0deb5417bc72108d5e41e98514b476e96c0d11e8565d97119ea3edb4": {
		functionName: "getCdarsRates_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"fe12b8e84d6c20adda97886a656f77d13598a1a522761d051162002f72576797": {
		functionName: "savePromo_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	},
	"fe94af0d0d225d76323e31e3fdd63bb2971c6f519b7dd02a633af0e0ec58cf34": {
		functionName: "markInboxMessageRead_createServerFn_handler",
		importer: () => import("./admin.functions-DV5L6l0n.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
var TSS_FORMDATA_CONTEXT = "__TSS_CONTEXT";
var TSS_SERVER_FUNCTION = Symbol.for("TSS_SERVER_FUNCTION");
var TSS_SERVER_FUNCTION_FACTORY = Symbol.for("TSS_SERVER_FUNCTION_FACTORY");
var X_TSS_SERIALIZED = "x-tss-serialized";
var X_TSS_RAW_RESPONSE = "x-tss-raw";
/** Content-Type for multiplexed framed responses (RawStream support) */
var TSS_CONTENT_TYPE_FRAMED = "application/x-tss-framed";
/** Largest payload accepted by one framed-protocol record. */
var MAX_FRAME_PAYLOAD_SIZE = 16777216;
/** Largest number of raw streams accepted in one framed response. */
var MAX_FRAMED_STREAMS = 1024;
/** Full Content-Type header value with version parameter */
var TSS_CONTENT_TYPE_FRAMED_VERSIONED = `${TSS_CONTENT_TYPE_FRAMED}; v=1`;
var GLOBAL_STORAGE_KEY = Symbol.for("tanstack-start:start-storage-context");
var globalObj = globalThis;
if (!globalObj[GLOBAL_STORAGE_KEY]) globalObj[GLOBAL_STORAGE_KEY] = new AsyncLocalStorage();
var startStorage = globalObj[GLOBAL_STORAGE_KEY];
async function runWithStartContext(context, fn) {
	return startStorage.run(context, fn);
}
function getStartContext(opts) {
	const context = startStorage.getStore();
	if (!context && opts?.throwIfNotFound !== false) throw new Error(`No Start context found in AsyncLocalStorage. Make sure you are using the function within the server runtime.`);
	return context;
}
var getStartOptions = () => getStartContext().startOptions;
/** Start's serialization adapters followed by `routerPlugins`. */
function getSerovalPlugins(routerPlugins) {
	return [...(getStartOptions()?.serializationAdapters)?.map(makeSerovalPlugin) ?? [], ...routerPlugins];
}
/**
* Binary frame protocol for multiplexing JSON and raw streams over HTTP.
*
* Frame format: [type:1][streamId:4][length:4][payload:length]
* - type: 1 byte - frame type (JSON, CHUNK, END, ERROR)
* - streamId: 4 bytes big-endian uint32 - stream identifier
* - length: 4 bytes big-endian uint32 - payload length
* - payload: variable length bytes
*/
/** Cached TextEncoder for frame encoding */
var textEncoder$1 = new TextEncoder();
/** Shared empty payload for END frames - avoids allocation per call */
var EMPTY_PAYLOAD = /* @__PURE__ */ new Uint8Array(0);
var MAX_ERROR_MESSAGE_CODE_UNITS = 4096;
/**
* Encodes a single frame with header and payload.
*/
function encodeFrame(type, streamId, payload) {
	if (payload.byteLength > 16777216) throw new RangeError(`Frame payload exceeds ${MAX_FRAME_PAYLOAD_SIZE} bytes`);
	const frame = new Uint8Array(9 + payload.length);
	frame[0] = type;
	frame[1] = streamId >>> 24 & 255;
	frame[2] = streamId >>> 16 & 255;
	frame[3] = streamId >>> 8 & 255;
	frame[4] = streamId & 255;
	frame[5] = payload.length >>> 24 & 255;
	frame[6] = payload.length >>> 16 & 255;
	frame[7] = payload.length >>> 8 & 255;
	frame[8] = payload.length & 255;
	frame.set(payload, 9);
	return frame;
}
/** Encodes an error message payload, truncated to a bounded length. */
function encodeErrorPayload(error) {
	const originalMessage = error instanceof Error ? error.message : String(error ?? "Unknown error");
	const message = originalMessage.length > MAX_ERROR_MESSAGE_CODE_UNITS ? `${originalMessage.slice(0, MAX_ERROR_MESSAGE_CODE_UNITS)}…` : originalMessage;
	return textEncoder$1.encode(message);
}
/**
* Creates a multiplexed ReadableStream from serialized response records.
*
* A record's JSON frame is admitted before any raw stream referenced by that
* record starts. Raw streams from admitted records are pumped concurrently.
* The caller bounds the stream count before records reach this function.
*/
function createMultiplexedStream(recordStream, options = {}) {
	let controller;
	let stopped = false;
	let activePumps = 0;
	let wakeDemand;
	let admission;
	const readers = /* @__PURE__ */ new Set();
	const pendingRawStreams = /* @__PURE__ */ new Set();
	const abortOutput = () => errorOutput(options.signal?.reason);
	const wakeAdmission = () => {
		const wake = wakeDemand;
		wakeDemand = void 0;
		wake?.();
	};
	const cancelReader = (reader, reason) => {
		reader.cancel(reason).catch(() => {});
	};
	const cancelStream = (stream, reason) => {
		stream.cancel(reason).catch(() => {});
	};
	const stop = (reason) => {
		if (stopped) return false;
		stopped = [reason];
		options.signal?.removeEventListener("abort", abortOutput);
		wakeAdmission();
		for (const reader of readers) cancelReader(reader, reason);
		for (const stream of pendingRawStreams) cancelStream(stream, reason);
		pendingRawStreams.clear();
		return true;
	};
	const errorOutput = (error) => {
		if (!stop(error)) return;
		try {
			controller.error(error);
		} catch {}
	};
	const waitForDemand = async () => {
		while (!stopped && (controller.desiredSize ?? 0) <= 0) await new Promise((resolve) => {
			wakeDemand = resolve;
		});
		return !stopped;
	};
	const admitFrame = (type, streamId, payload) => {
		if (stopped) return false;
		if (!admission && (controller.desiredSize ?? 0) > 0) {
			controller.enqueue(encodeFrame(type, streamId, payload));
			return true;
		}
		const runAdmission = async () => {
			if (!await waitForDemand()) return false;
			controller.enqueue(encodeFrame(type, streamId, payload));
			return true;
		};
		const result = admission ? admission.then(runAdmission) : runAdmission();
		const clearAdmission = () => {
			if (admission === tail) admission = void 0;
		};
		const tail = result.then(clearAdmission, clearAdmission);
		admission = tail;
		return result;
	};
	const maybeClose = () => {
		if (activePumps !== 0 || !stop()) return;
		try {
			controller.close();
		} catch {}
	};
	const startPump = (pump) => {
		activePumps++;
		pump().then(() => {
			activePumps--;
			maybeClose();
		}, (error) => {
			activePumps--;
			errorOutput(error);
		});
	};
	async function pumpRawStream(streamId, stream) {
		const reader = stream.getReader();
		readers.add(reader);
		try {
			while (!stopped) {
				const { done, value } = await reader.read();
				if (stopped) return;
				if (done) {
					const frameAdmission = admitFrame(2, streamId, EMPTY_PAYLOAD);
					if (frameAdmission !== true) await frameAdmission;
					return;
				}
				if (!(value instanceof Uint8Array)) throw new TypeError("RawStream chunks must be Uint8Array");
				let offset = 0;
				do {
					const frameAdmission = admitFrame(1, streamId, value.byteLength <= 16777216 ? value : value.subarray(offset, offset + MAX_FRAME_PAYLOAD_SIZE));
					if (frameAdmission !== true && (frameAdmission === false || !await frameAdmission)) return;
					offset += MAX_FRAME_PAYLOAD_SIZE;
				} while (offset < value.byteLength);
			}
		} catch (error) {
			if (!stopped) {
				const frameAdmission = admitFrame(3, streamId, encodeErrorPayload(error));
				if (frameAdmission !== true) await frameAdmission;
			}
		} finally {
			readers.delete(reader);
			reader.releaseLock();
		}
	}
	async function pumpRecords() {
		const reader = recordStream.getReader();
		readers.add(reader);
		try {
			while (!stopped) {
				const { done, value } = await reader.read();
				if (stopped) {
					if (!done) for (const registration of value.rawStreams) cancelStream(registration.stream, stopped[0]);
					return;
				}
				if (done) return;
				for (const registration of value.rawStreams) pendingRawStreams.add(registration.stream);
				const frameAdmission = admitFrame(0, 0, value.json);
				if (frameAdmission !== true && (frameAdmission === false || !await frameAdmission)) return;
				for (const registration of value.rawStreams) {
					pendingRawStreams.delete(registration.stream);
					startPump(pumpRawStream.bind(void 0, registration.id, registration.stream));
				}
			}
		} catch (error) {
			if (!stopped) errorOutput(error);
		} finally {
			readers.delete(reader);
			reader.releaseLock();
		}
	}
	return new ReadableStream({
		start(ctrl) {
			controller = ctrl;
			if (options.signal?.aborted) {
				cancelStream(recordStream, options.signal.reason);
				errorOutput(options.signal.reason);
				return;
			}
			options.signal?.addEventListener("abort", abortOutput, { once: true });
			startPump(pumpRecords);
		},
		pull() {
			wakeAdmission();
		},
		cancel(reason) {
			if (stop(reason)) options.onCancel?.(reason);
		}
	});
}
function isSafeKey(key) {
	return key !== "__proto__" && key !== "constructor" && key !== "prototype";
}
/**
* Merge target and source into a new null-proto object, filtering dangerous keys.
*/
function safeObjectMerge(target, source) {
	const result = Object.create(null);
	if (target) {
		for (const key of Object.keys(target)) if (isSafeKey(key)) result[key] = target[key];
	}
	if (source && typeof source === "object") {
		for (const key of Object.keys(source)) if (isSafeKey(key)) result[key] = source[key];
	}
	return result;
}
/**
* Create a null-prototype object, optionally copying from source.
*/
function createNullProtoObject(source) {
	if (!source) return Object.create(null);
	const obj = Object.create(null);
	for (const key of Object.keys(source)) if (isSafeKey(key)) obj[key] = source[key];
	return obj;
}
var getStartContextServerOnly = getStartContext;
var createServerFn = (options, __opts) => {
	const resolvedOptions = __opts || options || {};
	if (typeof resolvedOptions.method === "undefined") resolvedOptions.method = "GET";
	const setValidator = (validator) => {
		return createServerFn(void 0, {
			...resolvedOptions,
			validator,
			inputValidator: validator
		});
	};
	const res = {
		options: resolvedOptions,
		middleware: (middleware) => {
			const newMiddleware = [...resolvedOptions.middleware || []];
			middleware.forEach((item) => {
				if (TSS_SERVER_FUNCTION_FACTORY in item) {
					if (item.options.middleware) newMiddleware.push(...item.options.middleware);
				} else newMiddleware.push(item);
			});
			const res = createServerFn(void 0, {
				...resolvedOptions,
				middleware: newMiddleware
			});
			res[TSS_SERVER_FUNCTION_FACTORY] = true;
			return res;
		},
		validator: setValidator,
		inputValidator: setValidator,
		handler: (...args) => {
			const [extractedFn, serverFn] = args;
			const newOptions = {
				...resolvedOptions,
				extractedFn,
				serverFn
			};
			const resolvedMiddleware = [...newOptions.middleware || [], serverFnBaseToMiddleware(newOptions)];
			extractedFn.method = resolvedOptions.method;
			return Object.assign(async (opts) => {
				const result = await executeMiddleware$1(resolvedMiddleware, "client", {
					...extractedFn,
					...newOptions,
					data: opts?.data,
					headers: opts?.headers,
					signal: opts?.signal,
					fetch: opts?.fetch,
					context: createNullProtoObject()
				});
				const redirect = parseRedirect(result.error);
				if (redirect) throw redirect;
				if (result.error) throw result.error;
				return result.result;
			}, {
				...extractedFn,
				method: resolvedOptions.method,
				__executeServer: async (opts) => {
					const startContext = getStartContextServerOnly();
					const serverContextAfterGlobalMiddlewares = startContext.contextAfterGlobalMiddlewares;
					return await executeMiddleware$1(resolvedMiddleware, "server", {
						...extractedFn,
						data: opts.data,
						method: opts.method ?? resolvedOptions.method,
						serverFnMeta: extractedFn.serverFnMeta,
						context: safeObjectMerge(opts.context, serverContextAfterGlobalMiddlewares),
						request: startContext.request
					}).then((d) => ({
						result: d.result,
						error: d.error,
						context: d.sendContext
					}));
				}
			});
		}
	};
	const fun = (options) => {
		return createServerFn(void 0, {
			...resolvedOptions,
			...options
		});
	};
	return Object.assign(fun, res);
};
async function executeMiddleware$1(middlewares, env, opts) {
	let flattenedMiddlewares = flattenMiddlewares([...getStartOptions()?.functionMiddleware || [], ...middlewares]);
	if (env === "server") {
		const startContext = getStartContextServerOnly({ throwIfNotFound: false });
		if (startContext?.executedRequestMiddlewares) flattenedMiddlewares = flattenedMiddlewares.filter((m) => !startContext.executedRequestMiddlewares.has(m));
	}
	const callNextMiddleware = async (ctx) => {
		const nextMiddleware = flattenedMiddlewares.shift();
		if (!nextMiddleware) return ctx;
		try {
			let validator = "validator" in nextMiddleware.options ? nextMiddleware.options.validator : void 0;
			if (!validator && "inputValidator" in nextMiddleware.options) validator = nextMiddleware.options.inputValidator;
			if (validator && env === "server") ctx.data = await execValidator(validator, ctx.data);
			let middlewareFn = void 0;
			if (env === "client") {
				if ("client" in nextMiddleware.options) middlewareFn = nextMiddleware.options.client;
			} else if ("server" in nextMiddleware.options) middlewareFn = nextMiddleware.options.server;
			if (middlewareFn) {
				const userNext = async (userCtx = {}) => {
					const result = await callNextMiddleware({
						...ctx,
						...userCtx,
						context: safeObjectMerge(ctx.context, userCtx.context),
						sendContext: safeObjectMerge(ctx.sendContext, userCtx.sendContext),
						headers: mergeHeaders(ctx.headers, userCtx.headers),
						_callSiteFetch: ctx._callSiteFetch,
						fetch: ctx._callSiteFetch ?? userCtx.fetch ?? ctx.fetch,
						result: userCtx.result !== void 0 ? userCtx.result : userCtx instanceof Response ? userCtx : ctx.result,
						error: userCtx.error ?? ctx.error
					});
					if (result.error) throw result.error;
					return result;
				};
				const result = await middlewareFn({
					...ctx,
					next: userNext
				});
				if (isRedirect(result)) return {
					...ctx,
					error: result
				};
				if (result instanceof Response) return {
					...ctx,
					result
				};
				if (!result) throw new Error("User middleware returned undefined. You must call next() or return a result in your middlewares.");
				return result;
			}
			return callNextMiddleware(ctx);
		} catch (error) {
			return {
				...ctx,
				error
			};
		}
	};
	return callNextMiddleware({
		...opts,
		headers: opts.headers || {},
		sendContext: opts.sendContext || {},
		context: opts.context || createNullProtoObject(),
		_callSiteFetch: opts.fetch
	});
}
function flattenMiddlewares(middlewares, maxDepth = 100) {
	const seen = /* @__PURE__ */ new Set();
	const flattened = [];
	const recurse = (middleware, depth) => {
		if (depth > maxDepth) throw new Error(`Middleware nesting depth exceeded maximum of ${maxDepth}. Check for circular references.`);
		middleware.forEach((m) => {
			if (m.options.middleware) recurse(m.options.middleware, depth + 1);
			if (!seen.has(m)) {
				seen.add(m);
				flattened.push(m);
			}
		});
	};
	recurse(middlewares, 0);
	return flattened;
}
async function execValidator(validator, input) {
	if (validator == null) return {};
	if ("~standard" in validator) {
		const result = await validator["~standard"].validate(input);
		if (result.issues) throw new Error(JSON.stringify(result.issues, void 0, 2));
		return result.value;
	}
	if ("parse" in validator) return validator.parse(input);
	if (typeof validator === "function") return validator(input);
	throw new Error("Invalid validator type!");
}
function serverFnBaseToMiddleware(options) {
	return {
		"~types": void 0,
		options: {
			inputValidator: options.validator ?? options.inputValidator,
			client: async ({ next, sendContext, fetch, ...ctx }) => {
				const payload = {
					...ctx,
					context: sendContext,
					fetch
				};
				return next(await options.extractedFn?.(payload));
			},
			server: async ({ next, ...ctx }) => {
				const result = await options.serverFn?.(ctx);
				return next({
					...ctx,
					result
				});
			}
		}
	};
}
var createMiddleware = (options, __opts) => {
	const resolvedOptions = {
		type: "request",
		...__opts || options
	};
	const setValidator = (validator) => {
		return createMiddleware({}, Object.assign(resolvedOptions, {
			validator,
			inputValidator: validator
		}));
	};
	return {
		options: resolvedOptions,
		middleware: (middleware) => {
			return createMiddleware({}, Object.assign(resolvedOptions, { middleware }));
		},
		validator: setValidator,
		inputValidator: setValidator,
		client: (client) => {
			return createMiddleware({}, Object.assign(resolvedOptions, { client }));
		},
		server: (server) => {
			return createMiddleware({}, Object.assign(resolvedOptions, { server }));
		}
	};
};
var innerCreateCsrfMiddleware = (opts = {}) => {
	return createMiddleware().server(async (ctx) => {
		const csrfCtx = ctx;
		if (opts.filter && !await opts.filter(csrfCtx)) return ctx.next();
		if (await isCsrfRequestAllowed(opts, csrfCtx)) return ctx.next();
		return getFailureResponse(opts, csrfCtx);
	});
};
var createCsrfMiddleware = innerCreateCsrfMiddleware;
async function isCsrfRequestAllowed(opts, ctx) {
	const result = await getCsrfRequestValidationResult(opts, ctx);
	return result === true || result === void 0 && opts.allowRequestsWithoutOriginCheck === true;
}
async function getCsrfRequestValidationResult(opts, ctx) {
	const fetchSite = ctx.request.headers.get("Sec-Fetch-Site");
	if (fetchSite !== null) return matchValue(opts.secFetchSite ?? "same-origin", fetchSite, ctx);
	const origin = ctx.request.headers.get("Origin");
	if (origin !== null) {
		if (opts.origin) return matchValue(opts.origin, origin, ctx);
		return origin === new URL(ctx.request.url).origin;
	}
	const referer = ctx.request.headers.get("Referer");
	if (referer === null || opts.referer === false) return;
	if (typeof opts.referer === "function") return opts.referer(referer, ctx);
	if (opts.origin) {
		const refererOrigin = getOriginFromUrl(referer);
		return refererOrigin !== void 0 && matchValue(opts.origin, refererOrigin, ctx);
	}
	return isRefererSameOrigin(referer, new URL(ctx.request.url).origin);
}
async function matchValue(matcher, value, ctx) {
	if (typeof matcher === "function") return matcher(value, ctx);
	if (Array.isArray(matcher)) return matcher.includes(value);
	return value === matcher;
}
function getOriginFromUrl(url) {
	try {
		return new URL(url).origin;
	} catch {
		return;
	}
}
function isRefererSameOrigin(referer, requestOrigin) {
	if (referer === requestOrigin) return true;
	if (!referer.startsWith(requestOrigin)) return false;
	if (referer.length === requestOrigin.length) return true;
	const code = referer.charCodeAt(requestOrigin.length);
	return code === 47 || code === 63 || code === 35;
}
async function getFailureResponse(opts, ctx) {
	if (typeof opts.failureResponse === "function") return opts.failureResponse(ctx);
	return opts.failureResponse?.clone() ?? new Response("Forbidden", { status: 403 });
}
var serovalPlugins = void 0;
var FORM_DATA_CONTENT_TYPES = ["multipart/form-data", "application/x-www-form-urlencoded"];
var MAX_PAYLOAD_SIZE = 1e6;
var MAX_PENDING_SERIALIZATION_RECORDS = 1024;
var MAX_PENDING_SERIALIZATION_BYTES = 33554432;
var textEncoder = new TextEncoder();
function encodeSerializationRecord(value) {
	return textEncoder.encode(JSON.stringify(value));
}
function exceedsPendingSerializationLimit(record, recordCount, pendingBytes) {
	return recordCount >= MAX_PENDING_SERIALIZATION_RECORDS || pendingBytes + record.byteLength > MAX_PENDING_SERIALIZATION_BYTES;
}
function runSerializationCleanup(dispose) {
	try {
		dispose();
	} catch {}
}
function cancelRawStream(stream, reason) {
	stream.cancel(reason).catch(() => {});
}
var handleServerAction = async ({ request, context, serverFnId }) => {
	const methodUpper = request.method.toUpperCase();
	const url = new URL(request.url);
	const action = await getServerFnById(serverFnId, { origin: "client" });
	if (action.method && methodUpper !== action.method) return new Response(`expected ${action.method} method. Got ${methodUpper}`, {
		status: 405,
		headers: { Allow: action.method }
	});
	const isServerFn = request.headers.get("x-tsr-serverFn") === "true";
	serovalPlugins ??= getSerovalPlugins(defaultSerovalDeserializerPlugins);
	const contentType = request.headers.get("Content-Type");
	try {
		let res;
		if (FORM_DATA_CONTENT_TYPES.some((type) => contentType && contentType.includes(type))) {
			if (methodUpper === "GET") invariant();
			const formData = await request.formData();
			const serializedContext = formData.get(TSS_FORMDATA_CONTEXT);
			formData.delete(TSS_FORMDATA_CONTEXT);
			const params = {
				context,
				data: formData,
				method: methodUpper
			};
			if (typeof serializedContext === "string") try {
				const deserializedContext = fromJSON(JSON.parse(serializedContext), { plugins: serovalPlugins });
				if (typeof deserializedContext === "object" && deserializedContext) params.context = safeObjectMerge(deserializedContext, context);
			} catch (e) {}
			res = await action(params);
		} else if (methodUpper === "GET") {
			const payloadParam = url.searchParams.get("payload");
			if (payloadParam && payloadParam.length > MAX_PAYLOAD_SIZE) throw new Error("Payload too large");
			const payload = payloadParam ? fromJSON(JSON.parse(payloadParam), { plugins: serovalPlugins }) : void 0;
			res = await action({
				data: payload?.data,
				context: safeObjectMerge(payload?.context, context),
				method: methodUpper
			});
		} else {
			const payload = contentType?.includes("application/json") ? fromJSON(await request.json(), { plugins: serovalPlugins }) : void 0;
			res = await action({
				data: payload?.data,
				context: safeObjectMerge(payload?.context, context),
				method: methodUpper
			});
		}
		const unwrapped = res.error !== void 0 ? res.error : res.result;
		if (isNotFound(res)) res = isNotFoundResponse(res);
		if (!isServerFn && (unwrapped instanceof Response || unwrapped === null || typeof unwrapped !== "object")) return unwrapped;
		if (unwrapped instanceof Response) {
			if (isRedirect(unwrapped)) return unwrapped;
			unwrapped.headers.set(X_TSS_RAW_RESPONSE, "true");
			return unwrapped;
		}
		return serializeResult(res, request.signal, serovalPlugins);
	} catch (error) {
		if (error instanceof Response) return error;
		if (isNotFound(error)) return isNotFoundResponse(error);
		console.error("Server Fn Error!", error);
		const serializedError = JSON.stringify(await toCrossJSONAsync(error, {
			refs: /* @__PURE__ */ new Map(),
			plugins: serovalPlugins
		}));
		const response = getResponse();
		const headers = {
			"Content-Type": "application/json",
			[X_TSS_SERIALIZED]: "true"
		};
		try {
			return new Response(serializedError, {
				status: response.status ?? 500,
				statusText: response.statusText,
				headers
			});
		} catch {
			return new Response(serializedError, {
				status: 500,
				statusText: "",
				headers
			});
		}
	}
};
/**
* Serializes a server-function result. A result that Seroval completes
* synchronously without RawStreams becomes plain JSON; everything else is a
* framed response whose records and raw streams are multiplexed in order.
*/
function serializeResult(res, signal, plugins) {
	const alsResponse = getResponse();
	const initialRecords = [];
	let initialBytes = 0;
	const pendingRawStreams = [];
	let done = false;
	let initialParsed = false;
	let serializationFailure;
	let disposeSerialization;
	let onParse = (value, initial) => {
		if (serializationFailure) return;
		initialParsed ||= initial;
		const record = encodeSerializationRecord(value);
		if (exceedsPendingSerializationLimit(record, initialRecords.length, initialBytes)) {
			serializationFailure = [/* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit")];
			return;
		}
		initialRecords.push(record);
		initialBytes += record.byteLength;
	};
	let onDone = () => {
		if (initialParsed) done = true;
	};
	let onError = (error) => {
		serializationFailure ??= [error];
	};
	const rawStreamPlugin = createRawStreamRPCPlugin((id, stream) => {
		if (serializationFailure) {
			cancelRawStream(stream, serializationFailure[0]);
			return;
		}
		if (id > 1024) {
			const error = /* @__PURE__ */ new Error(`Too many raw streams in framed response (max ${MAX_FRAMED_STREAMS})`);
			cancelRawStream(stream, error);
			onError(error);
			return;
		}
		pendingRawStreams.push({
			id,
			stream
		});
	});
	const dispose = toCrossJSONStream(res, {
		refs: /* @__PURE__ */ new Map(),
		plugins: [rawStreamPlugin, ...plugins],
		onParse(value, initial) {
			onParse(value, initial);
		},
		onDone() {
			onDone();
		},
		onError: (error) => {
			onError(error);
		}
	});
	if (serializationFailure) {
		runSerializationCleanup(dispose);
		for (const registration of pendingRawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
		throw serializationFailure[0];
	}
	if (!done) disposeSerialization = dispose;
	if (done && pendingRawStreams.length === 0 && initialRecords.length === 1) return new Response(initialRecords[0], {
		status: alsResponse.status,
		statusText: alsResponse.statusText,
		headers: {
			"Content-Type": "application/json",
			[X_TSS_SERIALIZED]: "true"
		}
	});
	if (done && initialRecords.length === 1) {
		const json = initialRecords[0];
		if (json.byteLength > 16777216) {
			const error = /* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit");
			for (const registration of pendingRawStreams) cancelRawStream(registration.stream, error);
			throw error;
		}
		const rawStreams = pendingRawStreams.splice(0);
		initialRecords.length = 0;
		return createFramedResponse(new ReadableStream({
			start(controller) {
				controller.enqueue({
					json,
					rawStreams
				});
				controller.close();
			},
			cancel(reason) {
				for (const registration of rawStreams) cancelRawStream(registration.stream, reason);
			}
		}), { signal });
	}
	const { readable, writable } = new TransformStream();
	const writer = writable.getWriter();
	const recordAbortController = new AbortController();
	let pendingBytes = 0;
	const pendingRecords = /* @__PURE__ */ new Set();
	const abortRecordStream = (error) => {
		if (serializationFailure) return;
		serializationFailure = [error];
		const disposeCurrentSerialization = disposeSerialization;
		disposeSerialization = void 0;
		for (const registration of pendingRawStreams.splice(0)) cancelRawStream(registration.stream, error);
		for (const record of pendingRecords) for (const registration of record.rawStreams) cancelRawStream(registration.stream, error);
		pendingRecords.clear();
		recordAbortController.abort(error);
		writer.abort(error).catch(() => {});
		if (disposeCurrentSerialization) runSerializationCleanup(disposeCurrentSerialization);
	};
	const writeRecord = (json, rawStreams) => {
		if (serializationFailure) {
			for (const registration of rawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
			return false;
		}
		if (json.byteLength > 16777216 || exceedsPendingSerializationLimit(json, pendingRecords.size, pendingBytes)) {
			const error = /* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit");
			for (const registration of rawStreams) cancelRawStream(registration.stream, error);
			onError(error);
			return false;
		}
		pendingBytes += json.byteLength;
		const record = {
			json,
			rawStreams
		};
		pendingRecords.add(record);
		writer.write(record).then(() => {
			pendingRecords.delete(record);
			pendingBytes -= json.byteLength;
		}, (error) => {
			const stillOwned = pendingRecords.delete(record);
			pendingBytes -= json.byteLength;
			if (stillOwned) for (const registration of rawStreams) cancelRawStream(registration.stream, error);
		});
		return true;
	};
	onParse = (value) => {
		if (serializationFailure) return;
		writeRecord(encodeSerializationRecord(value), pendingRawStreams.splice(0));
	};
	onDone = () => {
		if (serializationFailure) return;
		disposeSerialization = void 0;
		writer.close().catch(() => {});
	};
	onError = (error) => {
		abortRecordStream(error);
	};
	const initialRawStreams = pendingRawStreams.splice(0);
	for (let index = 0; index < initialRecords.length; index++) {
		const isLast = index === initialRecords.length - 1;
		if (!writeRecord(initialRecords[index], isLast ? initialRawStreams : [])) {
			if (!isLast) for (const registration of initialRawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
			initialRecords.length = 0;
			throw serializationFailure[0];
		}
	}
	initialRecords.length = 0;
	if (done) onDone();
	writer.closed.catch((error) => {
		abortRecordStream(error);
	});
	return createFramedResponse(readable, {
		signal: AbortSignal.any([recordAbortController.signal, signal]),
		onCancel: abortRecordStream
	});
	function createFramedResponse(records, options) {
		const multiplexedStream = createMultiplexedStream(records, options);
		try {
			return new Response(multiplexedStream, {
				status: alsResponse.status,
				statusText: alsResponse.statusText,
				headers: {
					"Content-Type": TSS_CONTENT_TYPE_FRAMED_VERSIONED,
					[X_TSS_SERIALIZED]: "true"
				}
			});
		} catch (error) {
			cancelRawStream(multiplexedStream, error);
			throw error;
		}
	}
}
function isNotFoundResponse(error) {
	const { headers, ...rest } = error;
	const response = new Response(JSON.stringify(rest), {
		status: 404,
		headers
	});
	response.headers.set("Content-Type", "application/json");
	return response;
}
var LINK_PARAM_TOKEN_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var PRELOAD_AS_VALUES = /* @__PURE__ */ new Set([
	"fetch",
	"font",
	"image",
	"script",
	"style",
	"track"
]);
function buildLinkParam(name, value) {
	if (value === void 0) return name;
	if (LINK_PARAM_TOKEN_RE.test(value)) return `${name}=${value}`;
	return `${name}=${JSON.stringify(value)}`;
}
function serializeEarlyHint(hint) {
	const parts = [`<${hint.href}>`, buildLinkParam("rel", hint.rel)];
	if (hint.as) parts.push(buildLinkParam("as", hint.as));
	if (hint.crossOrigin !== void 0) parts.push(buildLinkParam("crossorigin", hint.crossOrigin || void 0));
	if (hint.type) parts.push(buildLinkParam("type", hint.type));
	if (hint.integrity) parts.push(buildLinkParam("integrity", hint.integrity));
	if (hint.referrerPolicy) parts.push(buildLinkParam("referrerpolicy", hint.referrerPolicy));
	if (hint.fetchPriority) parts.push(buildLinkParam("fetchpriority", hint.fetchPriority));
	return parts.join("; ");
}
function getStringAttr(attrs, name, fallbackName) {
	const value = attrs?.[name] ?? (fallbackName ? attrs?.[fallbackName] : void 0);
	return typeof value === "string" ? value : void 0;
}
function getPreloadAs(attrs) {
	const as = getStringAttr(attrs, "as");
	return as && PRELOAD_AS_VALUES.has(as) ? as : void 0;
}
function addEarlyHintFetchAttrs(hint, attrs) {
	const crossOrigin = getStringAttr(attrs, "crossOrigin", "crossorigin");
	const type = getStringAttr(attrs, "type");
	const integrity = getStringAttr(attrs, "integrity");
	const referrerPolicy = getStringAttr(attrs, "referrerPolicy", "referrerpolicy");
	const fetchPriority = getStringAttr(attrs, "fetchPriority", "fetchpriority");
	if (crossOrigin !== void 0) hint.crossOrigin = crossOrigin;
	if (type) hint.type = type;
	if (integrity) hint.integrity = integrity;
	if (referrerPolicy) hint.referrerPolicy = referrerPolicy;
	if (fetchPriority) hint.fetchPriority = fetchPriority;
}
function linkAttrsToEarlyHint(attrs) {
	const href = getStringAttr(attrs, "href");
	const rel = getStringAttr(attrs, "rel");
	if (!href || !rel) return void 0;
	const relTokens = rel.split(/\s+/);
	let hintRel;
	let hintAs;
	if (relTokens.includes("modulepreload")) {
		hintRel = "modulepreload";
		hintAs = "script";
	} else if (relTokens.includes("stylesheet")) {
		hintRel = "preload";
		hintAs = "style";
	} else if (relTokens.includes("preload")) {
		hintAs = getPreloadAs(attrs);
		if (!hintAs) return void 0;
		hintRel = "preload";
	} else if (relTokens.includes("preconnect")) {
		hintRel = "preconnect";
		hintAs = void 0;
	} else if (relTokens.includes("dns-prefetch")) {
		hintRel = "dns-prefetch";
		hintAs = void 0;
	}
	if (!hintRel) return void 0;
	const hint = {
		href,
		rel: hintRel
	};
	if (hintAs) hint.as = hintAs;
	addEarlyHintFetchAttrs(hint, attrs);
	return hint;
}
function collectStaticHintsFromManifest(manifest, matchedRoutes) {
	const hints = [];
	for (const route of matchedRoutes) {
		const routeManifest = manifest.routes[route.id];
		if (!routeManifest) continue;
		for (const link of routeManifest.preloads ?? []) {
			const attrs = getScriptPreloadAttrs(manifest, link);
			const hint = {
				href: attrs.href,
				rel: attrs.rel,
				as: "script"
			};
			if (attrs.crossOrigin !== void 0) hint.crossOrigin = attrs.crossOrigin;
			hints.push(hint);
		}
		for (const link of routeManifest.css ?? []) {
			const stylesheetHref = getStylesheetHref(link);
			if (manifest.inlineCss?.styles[stylesheetHref] !== void 0) continue;
			const resolvedLink = resolveManifestCssLink(link);
			const hint = {
				href: stylesheetHref,
				rel: "preload",
				as: "style"
			};
			if (resolvedLink.crossOrigin !== void 0) hint.crossOrigin = resolvedLink.crossOrigin;
			hints.push(hint);
		}
	}
	return hints;
}
function collectDynamicHintsFromMatches(matches) {
	const hints = [];
	for (const match of matches) {
		const links = match.links;
		if (!Array.isArray(links)) continue;
		for (const link of links) {
			const hint = linkAttrsToEarlyHint(link);
			if (hint) hints.push(hint);
		}
	}
	return hints;
}
function createEarlyHintsEvent(opts) {
	const nextHints = [];
	const nextLinks = [];
	for (const hint of opts.hints) {
		const link = serializeEarlyHint(hint);
		if (opts.sentLinks.has(link)) continue;
		opts.sentLinks.add(link);
		opts.sentHints.push(hint);
		nextHints.push(hint);
		nextLinks.push(link);
	}
	if (!nextHints.length && opts.phase !== "dynamic") return void 0;
	return {
		phase: opts.phase,
		hints: nextHints,
		links: nextLinks,
		allHints: opts.sentHints.slice(),
		allLinks: Array.from(opts.sentLinks)
	};
}
function createResponseLinkHeaderEntries(opts) {
	for (const hint of opts.hints) {
		const link = serializeEarlyHint(hint);
		if (opts.sentLinks.has(link)) continue;
		opts.sentLinks.add(link);
		opts.entries.push({
			phase: opts.phase,
			hint,
			link
		});
	}
}
function getResponseLinkHeaderEntries(opts) {
	if (!opts.filter) return opts.entries.map((entry) => entry.link);
	try {
		const links = [];
		for (const entry of opts.entries) if (opts.filter(entry)) links.push(entry.link);
		return links;
	} catch (err) {
		console.error("Error filtering response Link headers:", err);
		return [];
	}
}
function notifyEarlyHints(phase, event, onEarlyHints) {
	try {
		const result = onEarlyHints(event);
		if (result) Promise.resolve(result).catch((err) => {
			console.error(`Error sending ${phase} early hints:`, err);
		});
	} catch (err) {
		console.error(`Error sending ${phase} early hints:`, err);
	}
}
function getResponseLinkHeaderFilter(responseLinkHeader) {
	if (typeof responseLinkHeader !== "object") return;
	return responseLinkHeader.filter;
}
function appendResponseLinkHeaders(opts) {
	for (const link of getResponseLinkHeaderEntries(opts)) opts.responseHeaders.append("Link", link);
}
function collectResponseLinkHeaderEntries(opts) {
	for (let index = 0; index < opts.event.hints.length; index++) opts.entries.push({
		phase: opts.phase,
		hint: opts.event.hints[index],
		link: opts.event.links[index]
	});
}
function collectEarlyHintsPhase(opts) {
	const event = opts.onEarlyHints ? createEarlyHintsEvent({
		phase: opts.phase,
		hints: opts.hints,
		sentLinks: opts.sentLinks,
		sentHints: opts.sentHints
	}) : void 0;
	if (event) notifyEarlyHints(opts.phase, event, opts.onEarlyHints);
	if (!opts.responseLinkHeaderEntries) return;
	if (event) {
		collectResponseLinkHeaderEntries({
			phase: opts.phase,
			event,
			entries: opts.responseLinkHeaderEntries
		});
		return;
	}
	createResponseLinkHeaderEntries({
		phase: opts.phase,
		hints: opts.hints,
		sentLinks: opts.sentLinks,
		entries: opts.responseLinkHeaderEntries
	});
}
function createEarlyHintsCollector(opts) {
	if (!opts?.onEarlyHints && !opts?.responseLinkHeader) return;
	const sentLinks = /* @__PURE__ */ new Set();
	const sentHints = opts.onEarlyHints ? new Array() : void 0;
	const responseLinkHeaderEntries = opts.responseLinkHeader ? new Array() : void 0;
	const responseLinkHeaderFilter = getResponseLinkHeaderFilter(opts.responseLinkHeader);
	return {
		collectStatic: ({ manifest, matchedRoutes }) => {
			if (!matchedRoutes?.length) return;
			collectEarlyHintsPhase({
				phase: "static",
				hints: collectStaticHintsFromManifest(manifest, matchedRoutes),
				sentLinks,
				sentHints,
				onEarlyHints: opts.onEarlyHints,
				responseLinkHeaderEntries
			});
		},
		collectDynamic: (matches) => {
			collectEarlyHintsPhase({
				phase: "dynamic",
				hints: collectDynamicHintsFromMatches(matches),
				sentLinks,
				sentHints,
				onEarlyHints: opts.onEarlyHints,
				responseLinkHeaderEntries
			});
		},
		appendResponseHeaders: (headers) => {
			if (!responseLinkHeaderEntries?.length) return;
			appendResponseLinkHeaders({
				responseHeaders: headers,
				entries: responseLinkHeaderEntries,
				filter: responseLinkHeaderFilter
			});
		}
	};
}
function normalizeTransformAssetResult(result) {
	if (typeof result === "string") return { href: result };
	return result;
}
function escapeCssString(value) {
	return value.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\n/g, "\\a ").replace(/\r/g, "\\d ").replace(/\f/g, "\\c ");
}
async function transformInlineCssTemplate(options) {
	const { strings, urls } = options.template;
	if (strings.length !== urls.length + 1) throw new Error(`TanStack Start inlineCss template for ${options.stylesheetHref} is invalid`);
	let css = strings[0];
	for (let index = 0; index < urls.length; index++) {
		const transformed = normalizeTransformAssetResult(await options.transformFn({
			kind: "css-url",
			url: urls[index],
			stylesheetHref: options.stylesheetHref
		}));
		css += escapeCssString(transformed.href) + strings[index + 1];
	}
	return css;
}
async function transformInlineCssStyles(inlineCss, transformFn) {
	const transformedStyles = {};
	const transformedEntries = await Promise.all(Object.entries(inlineCss.styles).map(async ([stylesheetHref, css]) => {
		const template = inlineCss.templates?.[stylesheetHref];
		return [stylesheetHref, template ? await transformInlineCssTemplate({
			stylesheetHref,
			template,
			transformFn
		}) : css];
	}));
	for (const [stylesheetHref, css] of transformedEntries) transformedStyles[stylesheetHref] = css;
	return {
		styles: transformedStyles,
		...inlineCss.templates ? { templates: inlineCss.templates } : {}
	};
}
function resolveTransformAssetsCrossOrigin(config, kind) {
	if (!config) return void 0;
	if (typeof config === "string") return config;
	return config[kind];
}
function isObjectShorthand(transform) {
	return "prefix" in transform;
}
function resolveTransformAssetsConfig(transform) {
	if (typeof transform === "string") {
		const prefix = transform;
		return {
			type: "transform",
			transformFn: ({ url }) => ({ href: `${prefix}${url}` }),
			cache: true
		};
	}
	if (typeof transform === "function") return {
		type: "transform",
		transformFn: transform,
		cache: true
	};
	if (isObjectShorthand(transform)) {
		const { prefix, crossOrigin } = transform;
		return {
			type: "transform",
			transformFn: ({ url, kind }) => {
				const href = `${prefix}${url}`;
				if (kind === "css-url") return { href };
				const co = resolveTransformAssetsCrossOrigin(crossOrigin, kind);
				return co ? {
					href,
					crossOrigin: co
				} : { href };
			},
			cache: true
		};
	}
	if ("createTransform" in transform && transform.createTransform) return {
		type: "createTransform",
		createTransform: transform.createTransform,
		cache: transform.cache !== false
	};
	return {
		type: "transform",
		transformFn: typeof transform.transform === "string" ? (({ url }) => ({ href: `${transform.transform}${url}` })) : transform.transform,
		cache: transform.cache !== false
	};
}
function assignManifestLink(link, next) {
	if (typeof link === "string") return next.crossOrigin ? next : next.href;
	const nextLink = {
		...link,
		href: next.href
	};
	if (next.crossOrigin) nextLink.crossOrigin = next.crossOrigin;
	else delete nextLink.crossOrigin;
	return nextLink;
}
async function transformManifestAssets(source, transformFn, _opts) {
	const manifest = structuredClone(source);
	const inlineCssEnabled = _opts?.inlineCss !== false;
	const scriptTransforms = /* @__PURE__ */ new Map();
	const transformScript = (url) => {
		const cached = scriptTransforms.get(url);
		if (cached) return cached;
		const transformed = Promise.resolve(transformFn({
			url,
			kind: "script"
		})).then(normalizeTransformAssetResult);
		scriptTransforms.set(url, transformed);
		return transformed;
	};
	if (!inlineCssEnabled) delete manifest.inlineCss;
	else if (manifest.inlineCss) manifest.inlineCss = await transformInlineCssStyles(manifest.inlineCss, transformFn);
	for (const route of Object.values(manifest.routes)) {
		if (route.preloads?.length) route.preloads = await Promise.all(route.preloads.map(async (link) => {
			const result = await transformScript(resolveManifestAssetLink(link).href);
			return assignManifestLink(link, {
				href: result.href,
				crossOrigin: result.crossOrigin
			});
		}));
		if (route.css?.length && !manifest.inlineCss) route.css = await Promise.all(route.css.map(async (link) => {
			const result = normalizeTransformAssetResult(await transformFn({
				url: resolveManifestCssLink(link).href,
				kind: "stylesheet"
			}));
			return assignManifestLink(link, {
				href: result.href,
				crossOrigin: result.crossOrigin
			});
		}));
		if (route.scripts?.length) for (const script of route.scripts) {
			const src = script.attrs?.src;
			if (typeof src !== "string") continue;
			const result = await transformScript(src);
			script.attrs = {
				...script.attrs,
				src: result.href
			};
			if (result.crossOrigin) script.attrs.crossOrigin = result.crossOrigin;
			else delete script.attrs.crossOrigin;
		}
	}
	return manifest;
}
/**
* Builds a final ServerManifest without URL transforms. Used when no
* transformAssets option is provided.
*
* Returns a new manifest object so the cached base manifest is never mutated.
*/
function buildManifest(source, opts) {
	return {
		...source.scriptFormat ? { scriptFormat: source.scriptFormat } : {},
		...opts?.inlineCss !== false && source.inlineCss ? { inlineCss: structuredClone(source.inlineCss) } : {},
		routes: { ...source.routes }
	};
}
function getStaticHandlerInlineCssDefault(handlerInlineCss) {
	if (typeof handlerInlineCss === "function") return;
	return handlerInlineCss ?? true;
}
async function resolveInlineCssForRequest(opts) {
	if (opts.requestInlineCss !== void 0) return opts.requestInlineCss;
	if (typeof opts.handlerInlineCss === "function") return await opts.handlerInlineCss({ request: opts.request });
	return opts.handlerInlineCss ?? true;
}
function createCachedBaseManifestLoader(loadBaseManifest) {
	let baseManifestPromise;
	return () => {
		if (!baseManifestPromise) baseManifestPromise = loadBaseManifest().catch((error) => {
			baseManifestPromise = void 0;
			throw error;
		});
		return baseManifestPromise;
	};
}
function createFinalManifestTransformResolver(transformAssets, opts) {
	const transformConfig = transformAssets !== void 0 ? resolveTransformAssetsConfig(transformAssets) : void 0;
	const cache = transformConfig ? transformConfig.cache : true;
	const warmup = !!transformAssets && typeof transformAssets === "object" && "warmup" in transformAssets && transformAssets.warmup === true;
	let cachedCreateTransformPromise;
	const clearCachedCreateTransform = () => {
		cachedCreateTransformPromise = void 0;
	};
	return {
		cache,
		warmup,
		clearCachedCreateTransform,
		getTransformFn: async (ctx) => {
			if (!transformConfig) return void 0;
			if (transformConfig.type !== "createTransform") return transformConfig.transformFn;
			if (!cache || !opts.cacheCreateTransform) return transformConfig.createTransform(ctx);
			if (!cachedCreateTransformPromise) cachedCreateTransformPromise = Promise.resolve(transformConfig.createTransform(ctx)).catch((error) => {
				clearCachedCreateTransform();
				throw error;
			});
			return cachedCreateTransformPromise;
		}
	};
}
function createFinalManifestResolver(opts) {
	const finalManifestCache = /* @__PURE__ */ new Map();
	const transformResolver = createFinalManifestTransformResolver(opts.transformAssets, { cacheCreateTransform: opts.cacheCreateTransform });
	const handlerDefaultInlineCss = getStaticHandlerInlineCssDefault(opts.inlineCss);
	const getRequestManifestOptions = async (requestOpts) => {
		const transformFn = await transformResolver.getTransformFn({
			warmup: false,
			request: requestOpts.request
		});
		const inlineCss = await resolveInlineCssForRequest({
			request: requestOpts.request,
			handlerInlineCss: opts.inlineCss,
			requestInlineCss: requestOpts.requestInlineCss
		});
		return {
			getBaseManifest: requestOpts.getBaseManifest,
			transformFn,
			cache: transformResolver.cache,
			inlineCss
		};
	};
	const resolveRequest = async (requestOpts, cache) => {
		return resolveFinalManifest({
			...await getRequestManifestOptions(requestOpts),
			finalManifestCache: cache
		});
	};
	return {
		warmup: ({ getBaseManifest }) => warmupFinalManifest({
			enabled: transformResolver.warmup,
			handlerDefaultInlineCss,
			cache: transformResolver.cache,
			finalManifestCache,
			getBaseManifest,
			getTransformFn: () => transformResolver.getTransformFn({ warmup: true }),
			onError: transformResolver.clearCachedCreateTransform
		}),
		resolveCached: (requestOpts) => resolveRequest(requestOpts, finalManifestCache),
		resolveUncached: (requestOpts) => resolveRequest(requestOpts, void 0)
	};
}
function getFinalManifestCacheKey(inlineCss) {
	return inlineCss ? "inline-css" : "linked-css";
}
function cacheFinalManifestPromise(cachedFinalManifestPromises, cacheKey, promise) {
	const cachedFinalManifestPromise = promise.catch((error) => {
		if (cachedFinalManifestPromises.get(cacheKey) === cachedFinalManifestPromise) cachedFinalManifestPromises.delete(cacheKey);
		throw error;
	});
	cachedFinalManifestPromises.set(cacheKey, cachedFinalManifestPromise);
	return cachedFinalManifestPromise;
}
function getOrCreateCachedFinalManifestPromise(cachedFinalManifestPromises, cacheKey, computeFinalManifest) {
	const cachedFinalManifestPromise = cachedFinalManifestPromises.get(cacheKey);
	if (cachedFinalManifestPromise) return cachedFinalManifestPromise;
	return cacheFinalManifestPromise(cachedFinalManifestPromises, cacheKey, Promise.resolve().then(computeFinalManifest));
}
async function buildFinalManifest(opts) {
	return opts.transformFn ? await transformManifestAssets(opts.base, opts.transformFn, { inlineCss: opts.inlineCss }) : buildManifest(opts.base, { inlineCss: opts.inlineCss });
}
async function resolveFinalManifest(opts) {
	const computeFinalManifest = async () => {
		return buildFinalManifest({
			base: await opts.getBaseManifest(),
			transformFn: opts.transformFn,
			inlineCss: opts.inlineCss
		});
	};
	if (opts.finalManifestCache && (!opts.transformFn || opts.cache)) return getOrCreateCachedFinalManifestPromise(opts.finalManifestCache, getFinalManifestCacheKey(opts.inlineCss), computeFinalManifest);
	return computeFinalManifest();
}
function warmupFinalManifest(opts) {
	if (!opts.enabled || opts.handlerDefaultInlineCss === void 0 || !opts.cache) return;
	const inlineCss = opts.handlerDefaultInlineCss;
	const warmupPromise = getOrCreateCachedFinalManifestPromise(opts.finalManifestCache, getFinalManifestCacheKey(inlineCss), async () => {
		const [base, transformFn] = await Promise.all([opts.getBaseManifest(), opts.getTransformFn()]);
		return buildFinalManifest({
			base,
			transformFn,
			inlineCss
		});
	});
	if (opts.onError) warmupPromise.catch(opts.onError);
	return warmupPromise;
}
var ServerFunctionSerializationAdapter = createSerializationAdapter({
	key: "$TSS/serverfn",
	test: (v) => {
		if (typeof v !== "function") return false;
		if (!(TSS_SERVER_FUNCTION in v)) return false;
		return !!v[TSS_SERVER_FUNCTION];
	},
	toSerializable: ({ serverFnMeta }) => ({ functionId: serverFnMeta.id }),
	fromSerializable: ({ functionId }) => {
		const fn = async (opts, signal) => {
			const serverFn = await getServerFnById(functionId, { origin: "client" });
			const result = await serverFn({
				data: opts?.data,
				context: opts?.context,
				method: serverFn.method ?? "GET"
			}, signal);
			if (result.error !== void 0) throw result.error;
			return result.result;
		};
		return fn;
	}
});
function getStartResponseHeaders(opts) {
	return mergeHeaders({ "Content-Type": "text/html; charset=utf-8" }, ..._getRenderedMatches(opts.router.stores.matches.get()).map((match) => {
		return match.headers;
	}));
}
var entriesPromise;
var defaultCsrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var getCachedBaseManifest = createCachedBaseManifestLoader(() => getStartManifest());
var getProdBaseManifest = () => getCachedBaseManifest();
var getBaseManifest = getProdBaseManifest;
var createEarlyHintsForRequest = createEarlyHintsCollector;
async function loadEntries() {
	const [routerEntry, startEntry, pluginAdapters] = await Promise.all([
		import("./router-CP0lhfYJ.mjs").then((n) => n.t),
		import("./start-5Z2QO8AU.mjs"),
		import("./empty-plugin-adapters-D9UWiqvJ.mjs")
	]);
	return {
		routerEntry,
		startEntry,
		pluginAdapters
	};
}
function getEntries() {
	if (!entriesPromise) entriesPromise = loadEntries();
	return entriesPromise;
}
var ROUTER_BASEPATH = "/";
var SERVER_FN_BASE = "/_serverFn/";
var IS_PRERENDERING = process.env.TSS_PRERENDERING === "true";
var IS_SHELL_ENV = process.env.TSS_SHELL === "true";
var IS_DEV = false;
var ERR_NO_RESPONSE = IS_DEV ? `It looks like you forgot to return a response from your server route handler. If you want to defer to the app router, make sure to have a component set in this route.` : "Internal Server Error";
var ERR_NO_DEFER = IS_DEV ? `You cannot defer to the app router if there is no component defined on this route.` : "Internal Server Error";
function throwRouteHandlerError() {
	throw new Error(ERR_NO_RESPONSE);
}
function throwIfMayNotDefer() {
	throw new Error(ERR_NO_DEFER);
}
function getResponseFromResult(result) {
	return isSsrResponse(result) || result instanceof Response ? result : result?.response;
}
var responseBodySources = /* @__PURE__ */ new WeakMap();
function disposeResponseResult(result, reason) {
	const response = getResponseFromResult(result);
	if (isSsrResponse(response) || response instanceof Response) disposeSsrResponse(response, reason);
}
function hasResponseBody(value) {
	return value instanceof Response && value.body !== null;
}
function inheritsResponseOwnership(ownership, candidate) {
	return hasResponseBody(candidate) && (candidate.body === ownership.response.body || responseBodySources.get(candidate) === ownership.response);
}
function disposeResponseOwnership(ownership, reason) {
	const { response, sourceBody, streamResponse } = ownership;
	streamResponse?.dispose(reason);
	if (!streamResponse || response.body !== sourceBody) response.body.cancel(reason).catch(() => {});
}
function getOwnedResponse(ownership) {
	const { response, sourceBody, streamResponse } = ownership;
	if (!streamResponse) return response;
	if (streamResponse.response === response && response.body === sourceBody) return streamResponse;
	if (response.body === sourceBody) return {
		...streamResponse,
		response
	};
	return {
		...streamResponse,
		response,
		dispose(reason) {
			disposeResponseOwnership(ownership, reason);
		}
	};
}
function createLateResponseDisposer(signal) {
	return (result) => disposeResponseResult(result, signal.reason);
}
/**
* Compose middleware around a terminal response handler. With no middleware
* the terminal runs directly.
*/
async function executeMiddleware(middlewares, terminal, ctx, signal, terminalNext) {
	let index = -1;
	let responseOwnership;
	let settled = false;
	const disposeAbandonedResult = createLateResponseDisposer(signal);
	const setResponse = (response) => {
		const ssrResponse = isSsrResponse(response) ? response : void 0;
		const streamResponse = ssrResponse?.serverSsrCleanup === "stream" ? ssrResponse : void 0;
		const exposed = ssrResponse ? ssrResponse.response : response;
		const current = responseOwnership;
		if (settled) {
			if (exposed !== ctx.response) disposeResponseResult(response, "late middleware response");
			return;
		}
		if (current && current.response === exposed) current.streamResponse ??= streamResponse;
		else if (current && inheritsResponseOwnership(current, exposed)) {
			current.response = exposed;
			current.streamResponse ??= streamResponse;
		} else {
			if (current) disposeResponseOwnership(current, "middleware response replaced");
			if (hasResponseBody(exposed)) responseOwnership = {
				response: exposed,
				sourceBody: exposed.body,
				streamResponse
			};
			else responseOwnership = void 0;
		}
		ctx.response = exposed;
	};
	const reconcileCtxResponse = () => {
		if (ctx.response !== responseOwnership?.response) setResponse(ctx.response);
	};
	let nextPromise;
	function next(nextCtx) {
		const result = runNext(nextCtx);
		nextPromise = result;
		return result;
	}
	async function runNext(nextCtx) {
		signal.throwIfAborted();
		if (nextCtx) {
			if (nextCtx.context) ctx.context = safeObjectMerge(ctx.context, nextCtx.context);
			for (const key of Object.keys(nextCtx)) if (key === "response") setResponse(nextCtx.response);
			else if (key !== "context") ctx[key] = nextCtx[key];
		}
		index++;
		const isTerminal = index === middlewares.length;
		const middleware = index < middlewares.length ? middlewares[index] : isTerminal ? terminal : void 0;
		const middlewareNext = isTerminal && terminalNext ? terminalNext : next;
		if (!middleware) return ctx;
		let result;
		try {
			const pending = middleware({
				...ctx,
				next: middlewareNext
			});
			if (nextPromise && pending === nextPromise) {
				nextPromise = void 0;
				await pending;
				if (signal.aborted) throw signal.reason;
				return ctx;
			} else if (!isPromise(pending)) {
				result = pending;
				signal.throwIfAborted();
			} else result = await waitForReason(pending, signal, disposeAbandonedResult, disposeAbandonedResult);
		} catch (err) {
			reconcileCtxResponse();
			if (signal.aborted) {
				if (result !== void 0) disposeAbandonedResult(result);
				if (err !== signal.reason) disposeAbandonedResult(err);
				throw signal.reason;
			}
			if (err instanceof Response) {
				setResponse(err);
				return ctx;
			}
			throw err;
		}
		if (isTerminal && terminalNext && !result) throwRouteHandlerError();
		reconcileCtxResponse();
		if (result && result !== ctx) {
			const response = getResponseFromResult(result);
			if (response !== void 0 && response !== ctx.response) setResponse(response);
			if (response !== result && result.context && result.context !== ctx.context) ctx.context = safeObjectMerge(ctx.context, result.context);
		}
		return ctx;
	}
	try {
		await runNext();
		const response = ctx.response;
		if (!response) throwRouteHandlerError();
		reconcileCtxResponse();
		if (signal.aborted) throw signal.reason;
		settled = true;
		return responseOwnership ? getOwnedResponse(responseOwnership) : response;
	} catch (err) {
		settled = true;
		if (responseOwnership) disposeResponseOwnership(responseOwnership, signal.aborted ? signal.reason : err);
		throw err;
	}
}
/**
* Creates the TanStack Start request handler.
*
* @example Backwards-compatible usage (handler callback only):
* ```ts
* export default createStartHandler(defaultStreamHandler)
* ```
*
* @example With CDN URL rewriting:
* ```ts
* export default createStartHandler({
*   handler: defaultStreamHandler,
*   transformAssets: 'https://cdn.example.com',
* })
* ```
*
* @example With per-request URL rewriting:
* ```ts
* export default createStartHandler({
*   handler: defaultStreamHandler,
*   transformAssets: {
*     transform: ({ url }) => {
*       const cdnBase = getRequest().headers.get('x-cdn-base') || ''
*       return { href: `${cdnBase}${url}` }
*     },
*     cache: false,
*   },
* })
* ```
*/
function createStartHandler(cbOrOptions) {
	const handlerOptions = typeof cbOrOptions === "function" ? {} : cbOrOptions;
	const cb = typeof cbOrOptions === "function" ? cbOrOptions : cbOrOptions.handler;
	const finalManifestResolver = createFinalManifestResolver({
		...handlerOptions,
		cacheCreateTransform: true
	});
	const resolveManifestForRequest = finalManifestResolver.resolveCached;
	finalManifestResolver.warmup({ getBaseManifest: () => getBaseManifest(void 0) });
	const startRequestResolver = async (request, requestOpts) => {
		const signal = request.signal;
		let router;
		let routerPromise;
		let responseOwnsCleanup = false;
		try {
			signal.throwIfAborted();
			const { url, handledProtocolRelativeURL } = getNormalizedURL(request.url);
			const href = url.pathname + url.search + url.hash;
			const origin = url.origin;
			if (handledProtocolRelativeURL) return Response.redirect(url, 308);
			const entries = await waitForReason(getEntries(), signal);
			const isServerFnRequest = !!SERVER_FN_BASE && url.pathname.startsWith(SERVER_FN_BASE);
			const startInstance = entries.startEntry.startInstance;
			let startOptions;
			if (startInstance) {
				const pendingStartOptions = startInstance.getOptions();
				startOptions = isPromise(pendingStartOptions) ? await waitForReason(pendingStartOptions, signal) : pendingStartOptions;
				signal.throwIfAborted();
			} else startOptions = {};
			const { hasPluginAdapters, pluginSerializationAdapters } = entries.pluginAdapters;
			const serializationAdapters = [
				...startOptions.serializationAdapters || [],
				...hasPluginAdapters ? pluginSerializationAdapters : [],
				ServerFunctionSerializationAdapter
			];
			const requestStartOptions = {
				...startOptions,
				requestMiddleware: startInstance ? startOptions.requestMiddleware : isServerFnRequest ? [defaultCsrfMiddleware] : void 0,
				serializationAdapters
			};
			const flattenedRequestMiddlewares = requestStartOptions.requestMiddleware ? flattenMiddlewares(requestStartOptions.requestMiddleware) : [];
			const executedRequestMiddlewares = new Set(flattenedRequestMiddlewares);
			const getRouter = () => {
				routerPromise ??= (async () => {
					signal.throwIfAborted();
					const requestRouter = await waitForReason(entries.routerEntry.getRouter(), signal);
					let isShell = IS_SHELL_ENV;
					if (IS_PRERENDERING && !isShell) isShell = request.headers.get(HEADERS.TSS_SHELL) === "true";
					const history = createServerHistory(href);
					requestRouter.update({
						history,
						isShell,
						isPrerendering: IS_PRERENDERING,
						origin: requestRouter.options.origin ?? origin,
						defaultSsr: requestStartOptions.defaultSsr,
						serializationAdapters: [...requestStartOptions.serializationAdapters, ...requestRouter.options.serializationAdapters || []],
						basepath: ROUTER_BASEPATH
					});
					router = requestRouter;
					return requestRouter;
				})();
				return routerPromise;
			};
			const handlerType = isServerFnRequest ? "serverFn" : "router";
			const startContext = {
				getRouter,
				startOptions: requestStartOptions,
				request,
				executedRequestMiddlewares,
				handlerType
			};
			let terminal;
			if (isServerFnRequest) {
				const serverFnId = url.pathname.slice(SERVER_FN_BASE.length).split("/")[0];
				if (!serverFnId) throw new Error("Invalid server action param for serverFnId");
				terminal = ({ context }) => runWithStartContext({
					...startContext,
					contextAfterGlobalMiddlewares: context
				}, () => handleServerAction({
					request,
					context: requestOpts?.context,
					serverFnId
				}));
			} else {
				const executeRouter = async (serverContext, matchedRoutes) => {
					if (!/(^|,)\s*(\*\/\*|text\/html)/.test(request.headers.get("Accept") || "*/*")) return normalizeSsrResponse(Response.json({ error: "Only HTML requests are supported here" }, { status: 406 }));
					const manifest = await waitForReason(resolveManifestForRequest({
						request,
						requestInlineCss: requestOpts?.inlineCss,
						getBaseManifest: () => getBaseManifest(matchedRoutes)
					}), signal);
					const earlyHints = createEarlyHintsForRequest({
						onEarlyHints: requestOpts?.onEarlyHints,
						responseLinkHeader: requestOpts?.responseLinkHeader
					});
					earlyHints?.collectStatic({
						manifest,
						matchedRoutes
					});
					const routerInstance = await getRouter();
					attachRouterServerSsrUtils({
						router: routerInstance,
						manifest,
						getRequestAssets: () => getStartContext({ throwIfNotFound: false })?.requestAssets
					});
					routerInstance.options.additionalContext = { serverContext };
					await routerInstance.load({ _signal: signal });
					signal.throwIfAborted();
					if (routerInstance._serverResult?.type === "redirect") return normalizeSsrResponse(routerInstance._serverResult.redirect);
					earlyHints?.collectDynamic(_getRenderedMatches(routerInstance.stores.matches.get()));
					const ctx = getStartContext({ throwIfNotFound: false });
					await routerInstance.serverSsr.dehydrate({
						requestAssets: ctx?.requestAssets,
						signal
					});
					signal.throwIfAborted();
					const responseHeaders = getStartResponseHeaders({ router: routerInstance });
					earlyHints?.appendResponseHeaders(responseHeaders);
					signal.throwIfAborted();
					const disposeLate = createLateResponseDisposer(signal);
					return normalizeSsrResponse(await waitForReason(cb({
						request,
						router: routerInstance,
						responseHeaders
					}), signal, disposeLate, disposeLate));
				};
				terminal = ({ context }) => runWithStartContext({
					...startContext,
					contextAfterGlobalMiddlewares: context
				}, () => handleServerRoutes({
					getRouter,
					request,
					url,
					executeRouter,
					context,
					executedRequestMiddlewares
				}));
			}
			const middlewareResponse = await executeMiddleware(flattenedRequestMiddlewares.map((d) => d.options.server), terminal, {
				request,
				pathname: url.pathname,
				handlerType,
				context: createNullProtoObject(requestOpts?.context)
			}, signal);
			let result;
			try {
				result = await handleRedirectResponse(middlewareResponse, getRouter, signal, isServerFnRequest && request.headers.get("x-tsr-serverFn") === "true");
				if (request.method === "HEAD") result = stripSsrResponseBody(result, "HEAD body stripped");
			} catch (error) {
				disposeResponseResult(middlewareResponse, signal.aborted ? signal.reason : error);
				throw error;
			}
			bindSsrResponseToRequest(router, result, signal);
			signal.throwIfAborted();
			responseOwnsCleanup = result.serverSsrCleanup === "stream";
			return result.response;
		} finally {
			if (router?.serverSsr && !responseOwnsCleanup) router.serverSsr.cleanup();
		}
	};
	return requestHandler(startRequestResolver);
}
var relativeRedirectProtocols = /* @__PURE__ */ new Set();
async function handleRedirectResponse(response, getRouter, signal, serializeRedirect) {
	signal.throwIfAborted();
	const ssrResponse = normalizeSsrResponse(response);
	const redirect = ssrResponse.response;
	if (!isRedirect(redirect)) return ssrResponse;
	const opts = redirect.options;
	const href = redirect.headers.get("Location") || opts.href;
	if (!href && opts.to && typeof opts.to === "string" && !opts.to.startsWith("/")) throw new Error(`Server side redirects must use absolute paths via the 'href' or 'to' options. The redirect() method's "to" property accepts an internal path only. Use the "href" property to provide an external URL. Received: ${JSON.stringify(opts)}`);
	if (!href && [
		"params",
		"search",
		"hash"
	].some((d) => typeof opts[d] === "function")) throw new Error(`Server side redirects must use static search, params, and hash values and do not support functional values. Received functional values for: ${Object.keys(opts).filter((d) => typeof opts[d] === "function").map((d) => `"${d}"`).join(", ")}`);
	signal.throwIfAborted();
	if (href && !isDangerousProtocol(href, relativeRedirectProtocols)) {
		opts.href = href;
		redirect.headers.set("Location", href);
	} else {
		const router = await getRouter();
		signal.throwIfAborted();
		router.resolveRedirect(redirect);
	}
	if (serializeRedirect) {
		const redirectOptions = { ...opts };
		delete redirectOptions.headers;
		const responseHeaders = new Headers(redirect.headers);
		responseHeaders.set("content-type", "application/json");
		return replaceSsrResponse(ssrResponse, Response.json({
			...redirectOptions,
			isSerializedRedirect: true
		}, { headers: responseHeaders }), "redirect response replaced");
	}
	return ssrResponse;
}
function withParsedParams(handler, matchedRoutes) {
	if (!matchedRoutes.some((route) => route.options.params?.parse ?? route.options.parseParams)) return handler;
	return (ctx) => {
		const params = Object.assign(Object.create(null), ctx.params);
		for (const route of matchedRoutes) {
			const parse = route.options.params?.parse ?? route.options.parseParams;
			if (parse) Object.assign(params, parse(params));
		}
		return handler({
			...ctx,
			params
		});
	};
}
async function handleServerRoutes({ getRouter, request, url, executeRouter, context, executedRequestMiddlewares }) {
	const router = await getRouter();
	const pathname = executeRewriteInput(router.rewrite, url).pathname;
	const [matchedRoutes, rawParams, foundRoute] = router.getMatchedRoutes(pathname);
	const isExactMatch = foundRoute && rawParams["**"] === void 0;
	const routeMiddlewares = [];
	let terminalHandler = (ctx) => executeRouter(ctx.context, matchedRoutes);
	let terminalNext;
	for (const route of matchedRoutes) {
		const serverMiddleware = route.options.server?.middleware;
		if (serverMiddleware) {
			const flattened = flattenMiddlewares(serverMiddleware);
			for (const m of flattened) if (!executedRequestMiddlewares.has(m)) routeMiddlewares.push(m.options.server);
		}
	}
	const server = foundRoute?.options.server;
	if (server?.handlers && isExactMatch) {
		const handlers = typeof server.handlers === "function" ? server.handlers({ createHandlers: (d) => d }) : server.handlers;
		const requestMethod = request.method.toUpperCase();
		const handler = requestMethod === "HEAD" ? handlers["HEAD"] ?? handlers["GET"] ?? handlers["ANY"] : handlers[requestMethod] ?? handlers["ANY"];
		if (handler) {
			const mayDefer = !!foundRoute.options.component;
			if (typeof handler !== "function") {
				if (handler.middleware?.length) {
					const handlerMiddlewares = flattenMiddlewares(handler.middleware);
					for (const m of handlerMiddlewares) routeMiddlewares.push(m.options.server);
				}
			}
			const routeHandler = typeof handler === "function" ? handler : handler.handler;
			if (routeHandler) {
				const parsedHandler = withParsedParams(routeHandler, matchedRoutes);
				if (!mayDefer) {
					terminalHandler = parsedHandler;
					terminalNext = throwIfMayNotDefer;
				} else routeMiddlewares.push(parsedHandler);
			}
		}
	}
	return normalizeSsrResponse(await executeMiddleware(routeMiddlewares, terminalHandler, {
		request,
		context,
		params: rawParams,
		pathname,
		handlerType: "router"
	}, request.signal, terminalNext));
}
var server_exports = /* @__PURE__ */ __exportAll$1({
	getCookie: () => getCookie,
	getRequest: () => getRequest,
	setCookie: () => setCookie$1
});
var fetch = createStartHandler(defaultStreamHandler);
function createServerEntry(entry) {
	return { async fetch(...args) {
		return await entry.fetch(...args);
	} };
}
var server_default = createServerEntry({ fetch });
//#endregion
export { ssr_exports as a, createServerEntry, server_default as default, getServerFnById as i, createServerFn as n, TSS_SERVER_FUNCTION as r, server_exports as t };
