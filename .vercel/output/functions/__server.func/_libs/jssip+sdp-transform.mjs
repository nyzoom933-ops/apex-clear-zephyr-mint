import { a as __toCommonJS, i as __require, n as __esmMin, r as __exportAll, t as __commonJSMin } from "../_runtime.mjs";
import { t as require_src } from "./debug+[...].mjs";
//#region node_modules/jssip/package.json
var package_exports = /* @__PURE__ */ __exportAll({
	bugs: () => bugs,
	contributors: () => contributors,
	default: () => package_default,
	dependencies: () => dependencies,
	description: () => description,
	devDependencies: () => devDependencies,
	files: () => files,
	homepage: () => homepage,
	keywords: () => keywords,
	license: () => "MIT",
	main: () => main,
	name: () => name,
	repository: () => repository,
	scripts: () => scripts,
	title: () => title,
	types: () => types,
	version: () => version
}), name, title, description, version, homepage, contributors, types, main, keywords, repository, bugs, files, scripts, dependencies, devDependencies, package_default;
var init_package = __esmMin((() => {
	name = "jssip";
	title = "JsSIP";
	description = "The Javascript SIP library";
	version = "3.14.0";
	homepage = "https://jssip.net";
	contributors = ["José Luis Millán <jmillan@aliax.net> (https://github.com/jmillan)", "Iñaki Baz Castillo <ibc@aliax.net> (https://inakibaz.me)"];
	types = "lib/JsSIP.d.ts";
	main = "lib/JsSIP.js";
	keywords = [
		"sip",
		"websocket",
		"webrtc",
		"node",
		"browser",
		"library"
	];
	repository = {
		"type": "git",
		"url": "https://github.com/versatica/JsSIP.git"
	};
	bugs = { "url": "https://github.com/versatica/JsSIP/issues" };
	files = [
		"LICENSE",
		"README.md",
		"npm-scripts.mjs",
		"lib"
	];
	scripts = {
		"lint": "node npm-scripts.mjs lint",
		"lint:fix": "node npm-scripts.mjs lint:fix",
		"test": "node npm-scripts.mjs test",
		"coverage": "node npm-scripts.mjs coverage",
		"build": "node npm-scripts.mjs build",
		"typescript:build": "node npm-scripts.mjs typescript:build",
		"release": "node npm-scripts.mjs release",
		"docs": "node npm-scripts.mjs docs",
		"docs:watch": "node npm-scripts.mjs docs:watch",
		"docs:check": "node npm-scripts.mjs docs:check"
	};
	dependencies = {
		"debug": "^4.3.1",
		"events": "^3.3.0",
		"sdp-transform": "^2.14.1"
	};
	devDependencies = {
		"@eslint/eslintrc": "^3.3.3",
		"@eslint/js": "^9.39.2",
		"@types/debug": "^4.1.12",
		"@types/events": "^3.0.3",
		"@types/jest": "^30.0.0",
		"@types/node": "^25.0.10",
		"cpx": "^1.5.0",
		"esbuild": "^0.27.2",
		"eslint": "^9.39.1",
		"eslint-config-prettier": "^10.1.8",
		"eslint-plugin-jest": "^29.12.1",
		"eslint-plugin-prettier": "^5.5.5",
		"fake-mediastreamtrack": "^2.2.1",
		"globals": "^17.0.0",
		"jest": "^30.2.0",
		"open-cli": "^8.0.0",
		"pegjs": "^0.7.0",
		"prettier": "^3.8.1",
		"ts-jest": "^29.4.6",
		"typedoc": "^0.28.16",
		"typescript": "^5.9.3",
		"typescript-eslint": "^8.53.1"
	};
	package_default = {
		name,
		title,
		description,
		version,
		homepage,
		contributors,
		types,
		main,
		keywords,
		license: "MIT",
		repository,
		bugs,
		files,
		scripts,
		dependencies,
		devDependencies
	};
}));
//#endregion
//#region node_modules/jssip/lib/Constants.js
var require_Constants = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.CONNECTION_RECOVERY_MIN_INTERVAL = exports.CONNECTION_RECOVERY_MAX_INTERVAL = exports.MIN_SESSION_EXPIRES = exports.SESSION_EXPIRES = exports.MAX_FORWARDS = exports.ACCEPTED_BODY_TYPES = exports.ALLOWED_METHODS = exports.REASON_PHRASE = exports.DTMF_TRANSPORT = exports.SUBSCRIBE = exports.UPDATE = exports.REFER = exports.REGISTER = exports.OPTIONS = exports.NOTIFY = exports.MESSAGE = exports.INVITE = exports.INFO = exports.CANCEL = exports.BYE = exports.ACK = exports.SIP_ERROR_CAUSES = exports.causes = exports.SIPS = exports.SIP = exports.USER_AGENT = void 0;
	var pkg = (init_package(), __toCommonJS(package_exports).default);
	exports.USER_AGENT = `${pkg.title} ${pkg.version}`;
	exports.SIP = "sip";
	exports.SIPS = "sips";
	var causes;
	(function(causes) {
		causes["CONNECTION_ERROR"] = "Connection Error";
		causes["REQUEST_TIMEOUT"] = "Request Timeout";
		causes["SIP_FAILURE_CODE"] = "SIP Failure Code";
		causes["INTERNAL_ERROR"] = "Internal Error";
		causes["BUSY"] = "Busy";
		causes["REJECTED"] = "Rejected";
		causes["REDIRECTED"] = "Redirected";
		causes["UNAVAILABLE"] = "Unavailable";
		causes["NOT_FOUND"] = "Not Found";
		causes["ADDRESS_INCOMPLETE"] = "Address Incomplete";
		causes["INCOMPATIBLE_SDP"] = "Incompatible SDP";
		causes["MISSING_SDP"] = "Missing SDP";
		causes["AUTHENTICATION_ERROR"] = "Authentication Error";
		causes["BYE"] = "Terminated";
		causes["WEBRTC_ERROR"] = "WebRTC Error";
		causes["CANCELED"] = "Canceled";
		causes["NO_ANSWER"] = "No Answer";
		causes["EXPIRES"] = "Expires";
		causes["NO_ACK"] = "No ACK";
		causes["DIALOG_ERROR"] = "Dialog Error";
		causes["USER_DENIED_MEDIA_ACCESS"] = "User Denied Media Access";
		causes["BAD_MEDIA_DESCRIPTION"] = "Bad Media Description";
		causes["RTP_TIMEOUT"] = "RTP Timeout";
	})(causes || (exports.causes = causes = {}));
	exports.SIP_ERROR_CAUSES = {
		REDIRECTED: [
			300,
			301,
			302,
			305,
			380
		],
		BUSY: [486, 600],
		REJECTED: [403, 603],
		NOT_FOUND: [404, 604],
		UNAVAILABLE: [
			480,
			410,
			408,
			430
		],
		ADDRESS_INCOMPLETE: [484, 424],
		INCOMPATIBLE_SDP: [488, 606],
		AUTHENTICATION_ERROR: [401, 407]
	};
	exports.ACK = "ACK";
	exports.BYE = "BYE";
	exports.CANCEL = "CANCEL";
	exports.INFO = "INFO";
	exports.INVITE = "INVITE";
	exports.MESSAGE = "MESSAGE";
	exports.NOTIFY = "NOTIFY";
	exports.OPTIONS = "OPTIONS";
	exports.REGISTER = "REGISTER";
	exports.REFER = "REFER";
	exports.UPDATE = "UPDATE";
	exports.SUBSCRIBE = "SUBSCRIBE";
	var DTMF_TRANSPORT;
	(function(DTMF_TRANSPORT) {
		DTMF_TRANSPORT["INFO"] = "INFO";
		DTMF_TRANSPORT["RFC2833"] = "RFC2833";
	})(DTMF_TRANSPORT || (exports.DTMF_TRANSPORT = DTMF_TRANSPORT = {}));
	exports.REASON_PHRASE = {
		100: "Trying",
		180: "Ringing",
		181: "Call Is Being Forwarded",
		182: "Queued",
		183: "Session Progress",
		199: "Early Dialog Terminated",
		200: "OK",
		202: "Accepted",
		204: "No Notification",
		300: "Multiple Choices",
		301: "Moved Permanently",
		302: "Moved Temporarily",
		305: "Use Proxy",
		380: "Alternative Service",
		400: "Bad Request",
		401: "Unauthorized",
		402: "Payment Required",
		403: "Forbidden",
		404: "Not Found",
		405: "Method Not Allowed",
		406: "Not Acceptable",
		407: "Proxy Authentication Required",
		408: "Request Timeout",
		410: "Gone",
		412: "Conditional Request Failed",
		413: "Request Entity Too Large",
		414: "Request-URI Too Long",
		415: "Unsupported Media Type",
		416: "Unsupported URI Scheme",
		417: "Unknown Resource-Priority",
		420: "Bad Extension",
		421: "Extension Required",
		422: "Session Interval Too Small",
		423: "Interval Too Brief",
		424: "Bad Location Information",
		428: "Use Identity Header",
		429: "Provide Referrer Identity",
		430: "Flow Failed",
		433: "Anonymity Disallowed",
		436: "Bad Identity-Info",
		437: "Unsupported Certificate",
		438: "Invalid Identity Header",
		439: "First Hop Lacks Outbound Support",
		440: "Max-Breadth Exceeded",
		469: "Bad Info Package",
		470: "Consent Needed",
		478: "Unresolvable Destination",
		480: "Temporarily Unavailable",
		481: "Call/Transaction Does Not Exist",
		482: "Loop Detected",
		483: "Too Many Hops",
		484: "Address Incomplete",
		485: "Ambiguous",
		486: "Busy Here",
		487: "Request Terminated",
		488: "Not Acceptable Here",
		489: "Bad Event",
		491: "Request Pending",
		493: "Undecipherable",
		494: "Security Agreement Required",
		500: "JsSIP Internal Error",
		501: "Not Implemented",
		502: "Bad Gateway",
		503: "Service Unavailable",
		504: "Server Time-out",
		505: "Version Not Supported",
		513: "Message Too Large",
		580: "Precondition Failure",
		600: "Busy Everywhere",
		603: "Decline",
		604: "Does Not Exist Anywhere",
		606: "Not Acceptable"
	};
	exports.ALLOWED_METHODS = "INVITE,ACK,CANCEL,BYE,UPDATE,MESSAGE,OPTIONS,REFER,INFO,NOTIFY,SUBSCRIBE";
	exports.ACCEPTED_BODY_TYPES = "application/sdp, application/dtmf-relay";
	exports.MAX_FORWARDS = 69;
	exports.SESSION_EXPIRES = 90;
	exports.MIN_SESSION_EXPIRES = 60;
	exports.CONNECTION_RECOVERY_MAX_INTERVAL = 30;
	exports.CONNECTION_RECOVERY_MIN_INTERVAL = 2;
}));
//#endregion
//#region node_modules/jssip/lib/Exceptions.js
var require_Exceptions = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.NotReadyError = exports.NotSupportedError = exports.InvalidStateError = exports.ConfigurationError = void 0;
	var ConfigurationError = class extends Error {
		code = 1;
		name = "CONFIGURATION_ERROR";
		parameter;
		value;
		constructor(parameter, value) {
			super();
			this.parameter = parameter;
			this.value = value;
			this.message = !this.value ? `Missing parameter: ${this.parameter}` : `Invalid value ${JSON.stringify(this.value)} for parameter "${this.parameter}"`;
		}
	};
	exports.ConfigurationError = ConfigurationError;
	var InvalidStateError = class extends Error {
		code = 2;
		name = "INVALID_STATE_ERROR";
		status;
		constructor(status) {
			super();
			this.status = status;
			this.message = `Invalid status: ${status}`;
		}
	};
	exports.InvalidStateError = InvalidStateError;
	var NotSupportedError = class extends Error {
		code = 3;
		name = "NOT_SUPPORTED_ERROR";
		constructor(message) {
			super();
			this.message = message;
		}
	};
	exports.NotSupportedError = NotSupportedError;
	var NotReadyError = class extends Error {
		code = 4;
		name = "NOT_READY_ERROR";
		constructor(message) {
			super();
			this.message = message;
		}
	};
	exports.NotReadyError = NotReadyError;
}));
//#endregion
//#region node_modules/jssip/lib/URI.js
var require_URI = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Constants_1 = require_Constants();
	var Utils_1 = require_Utils();
	var Grammar = require_Grammar();
	module.exports = class URI {
		/**
		* Parse the given string and returns a JsSIP.URI instance or undefined if
		* it is an invalid URI.
		*/
		static parse(uri) {
			const parsed = Grammar.parse(uri, "SIP_URI");
			if (parsed !== -1) return parsed;
			else return;
		}
		#scheme;
		#user;
		#host;
		#port;
		#parameters;
		#headers;
		constructor(scheme, user, host, port, parameters = {}, headers = {}) {
			if (!host) throw new TypeError("missing or invalid \"host\" parameter");
			this.#parameters = {};
			this.#headers = {};
			this.#scheme = scheme || Constants_1.SIP;
			this.#user = user;
			this.#host = host;
			this.#port = port;
			for (const param in parameters) if (Object.prototype.hasOwnProperty.call(parameters, param)) this.setParam(param, parameters[param]);
			for (const header in headers) if (Object.prototype.hasOwnProperty.call(headers, header)) this.setHeader(header, headers[header]);
		}
		get scheme() {
			return this.#scheme;
		}
		set scheme(value) {
			this.#scheme = value.toLowerCase();
		}
		get user() {
			return this.#user;
		}
		set user(value) {
			this.#user = value;
		}
		get host() {
			return this.#host;
		}
		set host(value) {
			this.#host = value.toLowerCase();
		}
		get port() {
			return this.#port;
		}
		set port(value) {
			this.#port = value === 0 ? value : parseInt(String(value), 10) || null;
		}
		setParam(key, value) {
			if (key) this.#parameters[key.toLowerCase()] = typeof value === "undefined" || value === null ? null : value.toString();
		}
		getParam(key) {
			if (key) return this.#parameters[key.toLowerCase()];
		}
		hasParam(key) {
			if (key) return Object.prototype.hasOwnProperty.call(this.#parameters, key.toLowerCase()) && true || false;
		}
		deleteParam(parameter) {
			parameter = parameter.toLowerCase();
			if (Object.prototype.hasOwnProperty.call(this.#parameters, parameter)) {
				const value = this.#parameters[parameter];
				delete this.#parameters[parameter];
				return value;
			}
		}
		clearParams() {
			this.#parameters = {};
		}
		setHeader(name, value) {
			this.#headers[(0, Utils_1.headerize)(name)] = Array.isArray(value) ? value : [value];
		}
		getHeader(name) {
			if (name) return this.#headers[(0, Utils_1.headerize)(name)];
		}
		hasHeader(name) {
			if (name) return Object.prototype.hasOwnProperty.call(this.#headers, (0, Utils_1.headerize)(name)) && true || false;
		}
		deleteHeader(header) {
			header = (0, Utils_1.headerize)(header);
			if (Object.prototype.hasOwnProperty.call(this.#headers, header)) {
				const value = this.#headers[header];
				delete this.#headers[header];
				return value;
			}
		}
		clearHeaders() {
			this.#headers = {};
		}
		clone() {
			return new URI(this.#scheme, this.#user, this.#host, this.#port, JSON.parse(JSON.stringify(this.#parameters)), JSON.parse(JSON.stringify(this.#headers)));
		}
		toString() {
			const headers = [];
			let uri = `${this.#scheme}:`;
			if (this.#user) uri += `${(0, Utils_1.escapeUser)(this.#user)}@`;
			uri += this.#host;
			if (this.#port || this.#port === 0) uri += `:${this.#port}`;
			for (const parameter in this.#parameters) if (Object.prototype.hasOwnProperty.call(this.#parameters, parameter)) {
				uri += `;${parameter}`;
				if (this.#parameters[parameter] !== null) uri += `=${this.#parameters[parameter]}`;
			}
			for (const header in this.#headers) if (Object.prototype.hasOwnProperty.call(this.#headers, header)) for (const item of this.#headers[header] ?? []) headers.push(`${header}=${item}`);
			if (headers.length > 0) uri += `?${headers.join("&")}`;
			return uri;
		}
		toAor(show_port) {
			let aor = `${this.#scheme}:`;
			if (this.#user) aor += `${(0, Utils_1.escapeUser)(this.#user)}@`;
			aor += this.#host;
			if (show_port && (this.#port || this.#port === 0)) aor += `:${this.#port}`;
			return aor;
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/NameAddrHeader.js
var require_NameAddrHeader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Grammar = require_Grammar();
	var URI = require_URI();
	module.exports = class NameAddrHeader {
		/**
		* Parse the given string and returns a NameAddrHeader instance or undefined if
		* it is an invalid NameAddrHeader.
		*/
		static parse(name_addr_header) {
			const parsed = Grammar.parse(name_addr_header, "Name_Addr_Header");
			if (parsed !== -1) return parsed;
			else return;
		}
		#uri;
		#display_name;
		#parameters;
		constructor(uri, display_name, parameters) {
			if (!uri || !(uri instanceof URI)) throw new TypeError("missing or invalid \"uri\" parameter");
			this.#uri = uri;
			this.#parameters = {};
			this.display_name = display_name;
			for (const param in parameters) if (Object.prototype.hasOwnProperty.call(parameters, param)) this.setParam(param, parameters[param]);
		}
		get uri() {
			return this.#uri;
		}
		get display_name() {
			return this.#display_name;
		}
		set display_name(value) {
			this.#display_name = value === 0 ? "0" : value;
		}
		setParam(key, value) {
			if (key) this.#parameters[key.toLowerCase()] = typeof value === "undefined" || value === null ? null : value.toString();
		}
		getParam(key) {
			if (key) return this.#parameters[key.toLowerCase()];
		}
		hasParam(key) {
			if (key) return Object.prototype.hasOwnProperty.call(this.#parameters, key.toLowerCase()) && true || false;
		}
		deleteParam(parameter) {
			parameter = parameter.toLowerCase();
			if (Object.prototype.hasOwnProperty.call(this.#parameters, parameter)) {
				const value = this.#parameters[parameter];
				delete this.#parameters[parameter];
				return value;
			}
		}
		clearParams() {
			this.#parameters = {};
		}
		clone() {
			return new NameAddrHeader(this.#uri.clone(), this.#display_name, JSON.parse(JSON.stringify(this.#parameters)));
		}
		#quote(str) {
			return str.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
		}
		toString() {
			let body = this.#display_name ? `"${this.#quote(this.#display_name)}" ` : "";
			body += `<${this.#uri.toString()}>`;
			for (const parameter in this.#parameters) if (Object.prototype.hasOwnProperty.call(this.#parameters, parameter)) {
				body += `;${parameter}`;
				if (this.#parameters[parameter] !== null) body += `=${this.#parameters[parameter]}`;
			}
			return body;
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/Grammar.js
var require_Grammar = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (function() {
		function quote(s) {
			return "\"" + s.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\x08/g, "\\b").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\f/g, "\\f").replace(/\r/g, "\\r").replace(/[\x00-\x07\x0B\x0E-\x1F\x80-\uFFFF]/g, escape) + "\"";
		}
		var result = {
			parse: function(input, startRule) {
				var parseFunctions = {
					"CRLF": parse_CRLF,
					"DIGIT": parse_DIGIT,
					"ALPHA": parse_ALPHA,
					"HEXDIG": parse_HEXDIG,
					"WSP": parse_WSP,
					"OCTET": parse_OCTET,
					"DQUOTE": parse_DQUOTE,
					"SP": parse_SP,
					"HTAB": parse_HTAB,
					"alphanum": parse_alphanum,
					"reserved": parse_reserved,
					"unreserved": parse_unreserved,
					"mark": parse_mark,
					"escaped": parse_escaped,
					"LWS": parse_LWS,
					"SWS": parse_SWS,
					"HCOLON": parse_HCOLON,
					"TEXT_UTF8_TRIM": parse_TEXT_UTF8_TRIM,
					"TEXT_UTF8char": parse_TEXT_UTF8char,
					"UTF8_NONASCII": parse_UTF8_NONASCII,
					"UTF8_CONT": parse_UTF8_CONT,
					"LHEX": parse_LHEX,
					"token": parse_token,
					"token_nodot": parse_token_nodot,
					"separators": parse_separators,
					"word": parse_word,
					"STAR": parse_STAR,
					"SLASH": parse_SLASH,
					"EQUAL": parse_EQUAL,
					"LPAREN": parse_LPAREN,
					"RPAREN": parse_RPAREN,
					"RAQUOT": parse_RAQUOT,
					"LAQUOT": parse_LAQUOT,
					"COMMA": parse_COMMA,
					"SEMI": parse_SEMI,
					"COLON": parse_COLON,
					"LDQUOT": parse_LDQUOT,
					"RDQUOT": parse_RDQUOT,
					"comment": parse_comment,
					"ctext": parse_ctext,
					"quoted_string": parse_quoted_string,
					"quoted_string_clean": parse_quoted_string_clean,
					"qdtext": parse_qdtext,
					"quoted_pair": parse_quoted_pair,
					"SIP_URI_noparams": parse_SIP_URI_noparams,
					"SIP_URI": parse_SIP_URI,
					"uri_scheme": parse_uri_scheme,
					"uri_scheme_sips": parse_uri_scheme_sips,
					"uri_scheme_sip": parse_uri_scheme_sip,
					"userinfo": parse_userinfo,
					"user": parse_user,
					"user_unreserved": parse_user_unreserved,
					"password": parse_password,
					"hostport": parse_hostport,
					"host": parse_host,
					"hostname": parse_hostname,
					"domainlabel": parse_domainlabel,
					"toplabel": parse_toplabel,
					"IPv6reference": parse_IPv6reference,
					"IPv6address": parse_IPv6address,
					"h16": parse_h16,
					"ls32": parse_ls32,
					"IPv4address": parse_IPv4address,
					"dec_octet": parse_dec_octet,
					"port": parse_port,
					"uri_parameters": parse_uri_parameters,
					"uri_parameter": parse_uri_parameter,
					"transport_param": parse_transport_param,
					"user_param": parse_user_param,
					"method_param": parse_method_param,
					"ttl_param": parse_ttl_param,
					"maddr_param": parse_maddr_param,
					"lr_param": parse_lr_param,
					"other_param": parse_other_param,
					"pname": parse_pname,
					"pvalue": parse_pvalue,
					"paramchar": parse_paramchar,
					"param_unreserved": parse_param_unreserved,
					"headers": parse_headers,
					"header": parse_header,
					"hname": parse_hname,
					"hvalue": parse_hvalue,
					"hnv_unreserved": parse_hnv_unreserved,
					"Request_Response": parse_Request_Response,
					"Request_Line": parse_Request_Line,
					"Request_URI": parse_Request_URI,
					"absoluteURI": parse_absoluteURI,
					"hier_part": parse_hier_part,
					"net_path": parse_net_path,
					"abs_path": parse_abs_path,
					"opaque_part": parse_opaque_part,
					"uric": parse_uric,
					"uric_no_slash": parse_uric_no_slash,
					"path_segments": parse_path_segments,
					"segment": parse_segment,
					"param": parse_param,
					"pchar": parse_pchar,
					"scheme": parse_scheme,
					"authority": parse_authority,
					"srvr": parse_srvr,
					"reg_name": parse_reg_name,
					"query": parse_query,
					"SIP_Version": parse_SIP_Version,
					"INVITEm": parse_INVITEm,
					"ACKm": parse_ACKm,
					"OPTIONSm": parse_OPTIONSm,
					"BYEm": parse_BYEm,
					"CANCELm": parse_CANCELm,
					"REGISTERm": parse_REGISTERm,
					"SUBSCRIBEm": parse_SUBSCRIBEm,
					"NOTIFYm": parse_NOTIFYm,
					"REFERm": parse_REFERm,
					"Method": parse_Method,
					"Status_Line": parse_Status_Line,
					"Status_Code": parse_Status_Code,
					"extension_code": parse_extension_code,
					"Reason_Phrase": parse_Reason_Phrase,
					"Allow_Events": parse_Allow_Events,
					"Call_ID": parse_Call_ID,
					"Contact": parse_Contact,
					"contact_param": parse_contact_param,
					"name_addr": parse_name_addr,
					"display_name": parse_display_name,
					"contact_params": parse_contact_params,
					"c_p_q": parse_c_p_q,
					"c_p_expires": parse_c_p_expires,
					"delta_seconds": parse_delta_seconds,
					"qvalue": parse_qvalue,
					"generic_param": parse_generic_param,
					"gen_value": parse_gen_value,
					"Content_Disposition": parse_Content_Disposition,
					"disp_type": parse_disp_type,
					"disp_param": parse_disp_param,
					"handling_param": parse_handling_param,
					"Content_Encoding": parse_Content_Encoding,
					"Content_Length": parse_Content_Length,
					"Content_Type": parse_Content_Type,
					"media_type": parse_media_type,
					"m_type": parse_m_type,
					"discrete_type": parse_discrete_type,
					"composite_type": parse_composite_type,
					"extension_token": parse_extension_token,
					"x_token": parse_x_token,
					"m_subtype": parse_m_subtype,
					"m_parameter": parse_m_parameter,
					"m_value": parse_m_value,
					"CSeq": parse_CSeq,
					"CSeq_value": parse_CSeq_value,
					"Expires": parse_Expires,
					"Event": parse_Event,
					"event_type": parse_event_type,
					"From": parse_From,
					"from_param": parse_from_param,
					"tag_param": parse_tag_param,
					"Max_Forwards": parse_Max_Forwards,
					"Min_Expires": parse_Min_Expires,
					"Name_Addr_Header": parse_Name_Addr_Header,
					"Proxy_Authenticate": parse_Proxy_Authenticate,
					"challenge": parse_challenge,
					"other_challenge": parse_other_challenge,
					"auth_param": parse_auth_param,
					"digest_cln": parse_digest_cln,
					"realm": parse_realm,
					"realm_value": parse_realm_value,
					"domain": parse_domain,
					"URI": parse_URI,
					"nonce": parse_nonce,
					"nonce_value": parse_nonce_value,
					"opaque": parse_opaque,
					"stale": parse_stale,
					"algorithm": parse_algorithm,
					"qop_options": parse_qop_options,
					"qop_value": parse_qop_value,
					"Proxy_Require": parse_Proxy_Require,
					"Record_Route": parse_Record_Route,
					"rec_route": parse_rec_route,
					"Reason": parse_Reason,
					"reason_param": parse_reason_param,
					"reason_cause": parse_reason_cause,
					"Require": parse_Require,
					"Route": parse_Route,
					"route_param": parse_route_param,
					"Subscription_State": parse_Subscription_State,
					"substate_value": parse_substate_value,
					"subexp_params": parse_subexp_params,
					"event_reason_value": parse_event_reason_value,
					"Subject": parse_Subject,
					"Supported": parse_Supported,
					"To": parse_To,
					"to_param": parse_to_param,
					"Via": parse_Via,
					"via_param": parse_via_param,
					"via_params": parse_via_params,
					"via_ttl": parse_via_ttl,
					"via_maddr": parse_via_maddr,
					"via_received": parse_via_received,
					"via_branch": parse_via_branch,
					"response_port": parse_response_port,
					"rport": parse_rport,
					"sent_protocol": parse_sent_protocol,
					"protocol_name": parse_protocol_name,
					"transport": parse_transport,
					"sent_by": parse_sent_by,
					"via_host": parse_via_host,
					"via_port": parse_via_port,
					"ttl": parse_ttl,
					"WWW_Authenticate": parse_WWW_Authenticate,
					"Session_Expires": parse_Session_Expires,
					"s_e_expires": parse_s_e_expires,
					"s_e_params": parse_s_e_params,
					"s_e_refresher": parse_s_e_refresher,
					"extension_header": parse_extension_header,
					"header_value": parse_header_value,
					"message_body": parse_message_body,
					"uuid_URI": parse_uuid_URI,
					"uuid": parse_uuid,
					"hex4": parse_hex4,
					"hex8": parse_hex8,
					"hex12": parse_hex12,
					"Refer_To": parse_Refer_To,
					"Replaces": parse_Replaces,
					"call_id": parse_call_id,
					"replaces_param": parse_replaces_param,
					"to_tag": parse_to_tag,
					"from_tag": parse_from_tag,
					"early_flag": parse_early_flag
				};
				if (startRule !== void 0) {
					if (parseFunctions[startRule] === void 0) throw new Error("Invalid rule name: " + quote(startRule) + ".");
				} else startRule = "CRLF";
				var pos = 0;
				var reportFailures = 0;
				var rightmostFailuresPos = 0;
				var rightmostFailuresExpected = [];
				function matchFailed(failure) {
					if (pos < rightmostFailuresPos) return;
					if (pos > rightmostFailuresPos) {
						rightmostFailuresPos = pos;
						rightmostFailuresExpected = [];
					}
					rightmostFailuresExpected.push(failure);
				}
				function parse_CRLF() {
					var result0;
					if (input.substr(pos, 2) === "\r\n") {
						result0 = "\r\n";
						pos += 2;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"\\r\\n\"");
					}
					return result0;
				}
				function parse_DIGIT() {
					var result0;
					if (/^[0-9]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[0-9]");
					}
					return result0;
				}
				function parse_ALPHA() {
					var result0;
					if (/^[a-zA-Z]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[a-zA-Z]");
					}
					return result0;
				}
				function parse_HEXDIG() {
					var result0;
					if (/^[0-9a-fA-F]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[0-9a-fA-F]");
					}
					return result0;
				}
				function parse_WSP() {
					var result0 = parse_SP();
					if (result0 === null) result0 = parse_HTAB();
					return result0;
				}
				function parse_OCTET() {
					var result0;
					if (/^[\0-\xFF]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[\\0-\\xFF]");
					}
					return result0;
				}
				function parse_DQUOTE() {
					var result0;
					if (/^["]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[\"]");
					}
					return result0;
				}
				function parse_SP() {
					var result0;
					if (input.charCodeAt(pos) === 32) {
						result0 = " ";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\" \"");
					}
					return result0;
				}
				function parse_HTAB() {
					var result0;
					if (input.charCodeAt(pos) === 9) {
						result0 = "	";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"\\t\"");
					}
					return result0;
				}
				function parse_alphanum() {
					var result0;
					if (/^[a-zA-Z0-9]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[a-zA-Z0-9]");
					}
					return result0;
				}
				function parse_reserved() {
					var result0;
					if (input.charCodeAt(pos) === 59) {
						result0 = ";";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\";\"");
					}
					if (result0 === null) {
						if (input.charCodeAt(pos) === 47) {
							result0 = "/";
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"/\"");
						}
						if (result0 === null) {
							if (input.charCodeAt(pos) === 63) {
								result0 = "?";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"?\"");
							}
							if (result0 === null) {
								if (input.charCodeAt(pos) === 58) {
									result0 = ":";
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\":\"");
								}
								if (result0 === null) {
									if (input.charCodeAt(pos) === 64) {
										result0 = "@";
										pos++;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\"@\"");
									}
									if (result0 === null) {
										if (input.charCodeAt(pos) === 38) {
											result0 = "&";
											pos++;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\"&\"");
										}
										if (result0 === null) {
											if (input.charCodeAt(pos) === 61) {
												result0 = "=";
												pos++;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"=\"");
											}
											if (result0 === null) {
												if (input.charCodeAt(pos) === 43) {
													result0 = "+";
													pos++;
												} else {
													result0 = null;
													if (reportFailures === 0) matchFailed("\"+\"");
												}
												if (result0 === null) {
													if (input.charCodeAt(pos) === 36) {
														result0 = "$";
														pos++;
													} else {
														result0 = null;
														if (reportFailures === 0) matchFailed("\"$\"");
													}
													if (result0 === null) {
														if (input.charCodeAt(pos) === 44) {
															result0 = ",";
															pos++;
														} else {
															result0 = null;
															if (reportFailures === 0) matchFailed("\",\"");
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_unreserved() {
					var result0 = parse_alphanum();
					if (result0 === null) result0 = parse_mark();
					return result0;
				}
				function parse_mark() {
					var result0;
					if (input.charCodeAt(pos) === 45) {
						result0 = "-";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"-\"");
					}
					if (result0 === null) {
						if (input.charCodeAt(pos) === 95) {
							result0 = "_";
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"_\"");
						}
						if (result0 === null) {
							if (input.charCodeAt(pos) === 46) {
								result0 = ".";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\".\"");
							}
							if (result0 === null) {
								if (input.charCodeAt(pos) === 33) {
									result0 = "!";
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"!\"");
								}
								if (result0 === null) {
									if (input.charCodeAt(pos) === 126) {
										result0 = "~";
										pos++;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\"~\"");
									}
									if (result0 === null) {
										if (input.charCodeAt(pos) === 42) {
											result0 = "*";
											pos++;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\"*\"");
										}
										if (result0 === null) {
											if (input.charCodeAt(pos) === 39) {
												result0 = "'";
												pos++;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"'\"");
											}
											if (result0 === null) {
												if (input.charCodeAt(pos) === 40) {
													result0 = "(";
													pos++;
												} else {
													result0 = null;
													if (reportFailures === 0) matchFailed("\"(\"");
												}
												if (result0 === null) {
													if (input.charCodeAt(pos) === 41) {
														result0 = ")";
														pos++;
													} else {
														result0 = null;
														if (reportFailures === 0) matchFailed("\")\"");
													}
												}
											}
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_escaped() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.charCodeAt(pos) === 37) {
						result0 = "%";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"%\"");
					}
					if (result0 !== null) {
						result1 = parse_HEXDIG();
						if (result1 !== null) {
							result2 = parse_HEXDIG();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, escaped) {
						return escaped.join("");
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_LWS() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos, pos2 = pos;
					result0 = [];
					result1 = parse_WSP();
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_WSP();
					}
					if (result0 !== null) {
						result1 = parse_CRLF();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos2;
						}
					} else {
						result0 = null;
						pos = pos2;
					}
					result0 = result0 !== null ? result0 : "";
					if (result0 !== null) {
						result2 = parse_WSP();
						if (result2 !== null) {
							result1 = [];
							while (result2 !== null) {
								result1.push(result2);
								result2 = parse_WSP();
							}
						} else result1 = null;
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return " ";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_SWS() {
					var result0 = parse_LWS();
					result0 = result0 !== null ? result0 : "";
					return result0;
				}
				function parse_HCOLON() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = [];
					result1 = parse_SP();
					if (result1 === null) result1 = parse_HTAB();
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_SP();
						if (result1 === null) result1 = parse_HTAB();
					}
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return ":";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_TEXT_UTF8_TRIM() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result1 = parse_TEXT_UTF8char();
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_TEXT_UTF8char();
						}
					} else result0 = null;
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = [];
						result3 = parse_LWS();
						while (result3 !== null) {
							result2.push(result3);
							result3 = parse_LWS();
						}
						if (result2 !== null) {
							result3 = parse_TEXT_UTF8char();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = [];
							result3 = parse_LWS();
							while (result3 !== null) {
								result2.push(result3);
								result3 = parse_LWS();
							}
							if (result2 !== null) {
								result3 = parse_TEXT_UTF8char();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_TEXT_UTF8char() {
					var result0;
					if (/^[!-~]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[!-~]");
					}
					if (result0 === null) result0 = parse_UTF8_NONASCII();
					return result0;
				}
				function parse_UTF8_NONASCII() {
					var result0;
					if (/^[\x80-\uFFFF]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[\\x80-\\uFFFF]");
					}
					return result0;
				}
				function parse_UTF8_CONT() {
					var result0;
					if (/^[\x80-\xBF]/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[\\x80-\\xBF]");
					}
					return result0;
				}
				function parse_LHEX() {
					var result0 = parse_DIGIT();
					if (result0 === null) {
						if (/^[a-f]/.test(input.charAt(pos))) {
							result0 = input.charAt(pos);
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("[a-f]");
						}
					}
					return result0;
				}
				function parse_token() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_alphanum();
					if (result1 === null) {
						if (input.charCodeAt(pos) === 45) {
							result1 = "-";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"-\"");
						}
						if (result1 === null) {
							if (input.charCodeAt(pos) === 46) {
								result1 = ".";
								pos++;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("\".\"");
							}
							if (result1 === null) {
								if (input.charCodeAt(pos) === 33) {
									result1 = "!";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"!\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 37) {
										result1 = "%";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\"%\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 42) {
											result1 = "*";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\"*\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 95) {
												result1 = "_";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\"_\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 43) {
													result1 = "+";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\"+\"");
												}
												if (result1 === null) {
													if (input.charCodeAt(pos) === 96) {
														result1 = "`";
														pos++;
													} else {
														result1 = null;
														if (reportFailures === 0) matchFailed("\"`\"");
													}
													if (result1 === null) {
														if (input.charCodeAt(pos) === 39) {
															result1 = "'";
															pos++;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"'\"");
														}
														if (result1 === null) {
															if (input.charCodeAt(pos) === 126) {
																result1 = "~";
																pos++;
															} else {
																result1 = null;
																if (reportFailures === 0) matchFailed("\"~\"");
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_alphanum();
							if (result1 === null) {
								if (input.charCodeAt(pos) === 45) {
									result1 = "-";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"-\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 46) {
										result1 = ".";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\".\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 33) {
											result1 = "!";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\"!\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 37) {
												result1 = "%";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\"%\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 42) {
													result1 = "*";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\"*\"");
												}
												if (result1 === null) {
													if (input.charCodeAt(pos) === 95) {
														result1 = "_";
														pos++;
													} else {
														result1 = null;
														if (reportFailures === 0) matchFailed("\"_\"");
													}
													if (result1 === null) {
														if (input.charCodeAt(pos) === 43) {
															result1 = "+";
															pos++;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"+\"");
														}
														if (result1 === null) {
															if (input.charCodeAt(pos) === 96) {
																result1 = "`";
																pos++;
															} else {
																result1 = null;
																if (reportFailures === 0) matchFailed("\"`\"");
															}
															if (result1 === null) {
																if (input.charCodeAt(pos) === 39) {
																	result1 = "'";
																	pos++;
																} else {
																	result1 = null;
																	if (reportFailures === 0) matchFailed("\"'\"");
																}
																if (result1 === null) {
																	if (input.charCodeAt(pos) === 126) {
																		result1 = "~";
																		pos++;
																	} else {
																		result1 = null;
																		if (reportFailures === 0) matchFailed("\"~\"");
																	}
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset) {
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_token_nodot() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_alphanum();
					if (result1 === null) {
						if (input.charCodeAt(pos) === 45) {
							result1 = "-";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"-\"");
						}
						if (result1 === null) {
							if (input.charCodeAt(pos) === 33) {
								result1 = "!";
								pos++;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("\"!\"");
							}
							if (result1 === null) {
								if (input.charCodeAt(pos) === 37) {
									result1 = "%";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"%\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 42) {
										result1 = "*";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\"*\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 95) {
											result1 = "_";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\"_\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 43) {
												result1 = "+";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\"+\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 96) {
													result1 = "`";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\"`\"");
												}
												if (result1 === null) {
													if (input.charCodeAt(pos) === 39) {
														result1 = "'";
														pos++;
													} else {
														result1 = null;
														if (reportFailures === 0) matchFailed("\"'\"");
													}
													if (result1 === null) {
														if (input.charCodeAt(pos) === 126) {
															result1 = "~";
															pos++;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"~\"");
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_alphanum();
							if (result1 === null) {
								if (input.charCodeAt(pos) === 45) {
									result1 = "-";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"-\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 33) {
										result1 = "!";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\"!\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 37) {
											result1 = "%";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\"%\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 42) {
												result1 = "*";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\"*\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 95) {
													result1 = "_";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\"_\"");
												}
												if (result1 === null) {
													if (input.charCodeAt(pos) === 43) {
														result1 = "+";
														pos++;
													} else {
														result1 = null;
														if (reportFailures === 0) matchFailed("\"+\"");
													}
													if (result1 === null) {
														if (input.charCodeAt(pos) === 96) {
															result1 = "`";
															pos++;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"`\"");
														}
														if (result1 === null) {
															if (input.charCodeAt(pos) === 39) {
																result1 = "'";
																pos++;
															} else {
																result1 = null;
																if (reportFailures === 0) matchFailed("\"'\"");
															}
															if (result1 === null) {
																if (input.charCodeAt(pos) === 126) {
																	result1 = "~";
																	pos++;
																} else {
																	result1 = null;
																	if (reportFailures === 0) matchFailed("\"~\"");
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset) {
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_separators() {
					var result0;
					if (input.charCodeAt(pos) === 40) {
						result0 = "(";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"(\"");
					}
					if (result0 === null) {
						if (input.charCodeAt(pos) === 41) {
							result0 = ")";
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\")\"");
						}
						if (result0 === null) {
							if (input.charCodeAt(pos) === 60) {
								result0 = "<";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"<\"");
							}
							if (result0 === null) {
								if (input.charCodeAt(pos) === 62) {
									result0 = ">";
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\">\"");
								}
								if (result0 === null) {
									if (input.charCodeAt(pos) === 64) {
										result0 = "@";
										pos++;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\"@\"");
									}
									if (result0 === null) {
										if (input.charCodeAt(pos) === 44) {
											result0 = ",";
											pos++;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\",\"");
										}
										if (result0 === null) {
											if (input.charCodeAt(pos) === 59) {
												result0 = ";";
												pos++;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\";\"");
											}
											if (result0 === null) {
												if (input.charCodeAt(pos) === 58) {
													result0 = ":";
													pos++;
												} else {
													result0 = null;
													if (reportFailures === 0) matchFailed("\":\"");
												}
												if (result0 === null) {
													if (input.charCodeAt(pos) === 92) {
														result0 = "\\";
														pos++;
													} else {
														result0 = null;
														if (reportFailures === 0) matchFailed("\"\\\\\"");
													}
													if (result0 === null) {
														result0 = parse_DQUOTE();
														if (result0 === null) {
															if (input.charCodeAt(pos) === 47) {
																result0 = "/";
																pos++;
															} else {
																result0 = null;
																if (reportFailures === 0) matchFailed("\"/\"");
															}
															if (result0 === null) {
																if (input.charCodeAt(pos) === 91) {
																	result0 = "[";
																	pos++;
																} else {
																	result0 = null;
																	if (reportFailures === 0) matchFailed("\"[\"");
																}
																if (result0 === null) {
																	if (input.charCodeAt(pos) === 93) {
																		result0 = "]";
																		pos++;
																	} else {
																		result0 = null;
																		if (reportFailures === 0) matchFailed("\"]\"");
																	}
																	if (result0 === null) {
																		if (input.charCodeAt(pos) === 63) {
																			result0 = "?";
																			pos++;
																		} else {
																			result0 = null;
																			if (reportFailures === 0) matchFailed("\"?\"");
																		}
																		if (result0 === null) {
																			if (input.charCodeAt(pos) === 61) {
																				result0 = "=";
																				pos++;
																			} else {
																				result0 = null;
																				if (reportFailures === 0) matchFailed("\"=\"");
																			}
																			if (result0 === null) {
																				if (input.charCodeAt(pos) === 123) {
																					result0 = "{";
																					pos++;
																				} else {
																					result0 = null;
																					if (reportFailures === 0) matchFailed("\"{\"");
																				}
																				if (result0 === null) {
																					if (input.charCodeAt(pos) === 125) {
																						result0 = "}";
																						pos++;
																					} else {
																						result0 = null;
																						if (reportFailures === 0) matchFailed("\"}\"");
																					}
																					if (result0 === null) {
																						result0 = parse_SP();
																						if (result0 === null) result0 = parse_HTAB();
																					}
																				}
																			}
																		}
																	}
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_word() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_alphanum();
					if (result1 === null) {
						if (input.charCodeAt(pos) === 45) {
							result1 = "-";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"-\"");
						}
						if (result1 === null) {
							if (input.charCodeAt(pos) === 46) {
								result1 = ".";
								pos++;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("\".\"");
							}
							if (result1 === null) {
								if (input.charCodeAt(pos) === 33) {
									result1 = "!";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"!\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 37) {
										result1 = "%";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\"%\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 42) {
											result1 = "*";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\"*\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 95) {
												result1 = "_";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\"_\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 43) {
													result1 = "+";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\"+\"");
												}
												if (result1 === null) {
													if (input.charCodeAt(pos) === 96) {
														result1 = "`";
														pos++;
													} else {
														result1 = null;
														if (reportFailures === 0) matchFailed("\"`\"");
													}
													if (result1 === null) {
														if (input.charCodeAt(pos) === 39) {
															result1 = "'";
															pos++;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"'\"");
														}
														if (result1 === null) {
															if (input.charCodeAt(pos) === 126) {
																result1 = "~";
																pos++;
															} else {
																result1 = null;
																if (reportFailures === 0) matchFailed("\"~\"");
															}
															if (result1 === null) {
																if (input.charCodeAt(pos) === 40) {
																	result1 = "(";
																	pos++;
																} else {
																	result1 = null;
																	if (reportFailures === 0) matchFailed("\"(\"");
																}
																if (result1 === null) {
																	if (input.charCodeAt(pos) === 41) {
																		result1 = ")";
																		pos++;
																	} else {
																		result1 = null;
																		if (reportFailures === 0) matchFailed("\")\"");
																	}
																	if (result1 === null) {
																		if (input.charCodeAt(pos) === 60) {
																			result1 = "<";
																			pos++;
																		} else {
																			result1 = null;
																			if (reportFailures === 0) matchFailed("\"<\"");
																		}
																		if (result1 === null) {
																			if (input.charCodeAt(pos) === 62) {
																				result1 = ">";
																				pos++;
																			} else {
																				result1 = null;
																				if (reportFailures === 0) matchFailed("\">\"");
																			}
																			if (result1 === null) {
																				if (input.charCodeAt(pos) === 58) {
																					result1 = ":";
																					pos++;
																				} else {
																					result1 = null;
																					if (reportFailures === 0) matchFailed("\":\"");
																				}
																				if (result1 === null) {
																					if (input.charCodeAt(pos) === 92) {
																						result1 = "\\";
																						pos++;
																					} else {
																						result1 = null;
																						if (reportFailures === 0) matchFailed("\"\\\\\"");
																					}
																					if (result1 === null) {
																						result1 = parse_DQUOTE();
																						if (result1 === null) {
																							if (input.charCodeAt(pos) === 47) {
																								result1 = "/";
																								pos++;
																							} else {
																								result1 = null;
																								if (reportFailures === 0) matchFailed("\"/\"");
																							}
																							if (result1 === null) {
																								if (input.charCodeAt(pos) === 91) {
																									result1 = "[";
																									pos++;
																								} else {
																									result1 = null;
																									if (reportFailures === 0) matchFailed("\"[\"");
																								}
																								if (result1 === null) {
																									if (input.charCodeAt(pos) === 93) {
																										result1 = "]";
																										pos++;
																									} else {
																										result1 = null;
																										if (reportFailures === 0) matchFailed("\"]\"");
																									}
																									if (result1 === null) {
																										if (input.charCodeAt(pos) === 63) {
																											result1 = "?";
																											pos++;
																										} else {
																											result1 = null;
																											if (reportFailures === 0) matchFailed("\"?\"");
																										}
																										if (result1 === null) {
																											if (input.charCodeAt(pos) === 123) {
																												result1 = "{";
																												pos++;
																											} else {
																												result1 = null;
																												if (reportFailures === 0) matchFailed("\"{\"");
																											}
																											if (result1 === null) {
																												if (input.charCodeAt(pos) === 125) {
																													result1 = "}";
																													pos++;
																												} else {
																													result1 = null;
																													if (reportFailures === 0) matchFailed("\"}\"");
																												}
																											}
																										}
																									}
																								}
																							}
																						}
																					}
																				}
																			}
																		}
																	}
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_alphanum();
							if (result1 === null) {
								if (input.charCodeAt(pos) === 45) {
									result1 = "-";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"-\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 46) {
										result1 = ".";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\".\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 33) {
											result1 = "!";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\"!\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 37) {
												result1 = "%";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\"%\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 42) {
													result1 = "*";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\"*\"");
												}
												if (result1 === null) {
													if (input.charCodeAt(pos) === 95) {
														result1 = "_";
														pos++;
													} else {
														result1 = null;
														if (reportFailures === 0) matchFailed("\"_\"");
													}
													if (result1 === null) {
														if (input.charCodeAt(pos) === 43) {
															result1 = "+";
															pos++;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"+\"");
														}
														if (result1 === null) {
															if (input.charCodeAt(pos) === 96) {
																result1 = "`";
																pos++;
															} else {
																result1 = null;
																if (reportFailures === 0) matchFailed("\"`\"");
															}
															if (result1 === null) {
																if (input.charCodeAt(pos) === 39) {
																	result1 = "'";
																	pos++;
																} else {
																	result1 = null;
																	if (reportFailures === 0) matchFailed("\"'\"");
																}
																if (result1 === null) {
																	if (input.charCodeAt(pos) === 126) {
																		result1 = "~";
																		pos++;
																	} else {
																		result1 = null;
																		if (reportFailures === 0) matchFailed("\"~\"");
																	}
																	if (result1 === null) {
																		if (input.charCodeAt(pos) === 40) {
																			result1 = "(";
																			pos++;
																		} else {
																			result1 = null;
																			if (reportFailures === 0) matchFailed("\"(\"");
																		}
																		if (result1 === null) {
																			if (input.charCodeAt(pos) === 41) {
																				result1 = ")";
																				pos++;
																			} else {
																				result1 = null;
																				if (reportFailures === 0) matchFailed("\")\"");
																			}
																			if (result1 === null) {
																				if (input.charCodeAt(pos) === 60) {
																					result1 = "<";
																					pos++;
																				} else {
																					result1 = null;
																					if (reportFailures === 0) matchFailed("\"<\"");
																				}
																				if (result1 === null) {
																					if (input.charCodeAt(pos) === 62) {
																						result1 = ">";
																						pos++;
																					} else {
																						result1 = null;
																						if (reportFailures === 0) matchFailed("\">\"");
																					}
																					if (result1 === null) {
																						if (input.charCodeAt(pos) === 58) {
																							result1 = ":";
																							pos++;
																						} else {
																							result1 = null;
																							if (reportFailures === 0) matchFailed("\":\"");
																						}
																						if (result1 === null) {
																							if (input.charCodeAt(pos) === 92) {
																								result1 = "\\";
																								pos++;
																							} else {
																								result1 = null;
																								if (reportFailures === 0) matchFailed("\"\\\\\"");
																							}
																							if (result1 === null) {
																								result1 = parse_DQUOTE();
																								if (result1 === null) {
																									if (input.charCodeAt(pos) === 47) {
																										result1 = "/";
																										pos++;
																									} else {
																										result1 = null;
																										if (reportFailures === 0) matchFailed("\"/\"");
																									}
																									if (result1 === null) {
																										if (input.charCodeAt(pos) === 91) {
																											result1 = "[";
																											pos++;
																										} else {
																											result1 = null;
																											if (reportFailures === 0) matchFailed("\"[\"");
																										}
																										if (result1 === null) {
																											if (input.charCodeAt(pos) === 93) {
																												result1 = "]";
																												pos++;
																											} else {
																												result1 = null;
																												if (reportFailures === 0) matchFailed("\"]\"");
																											}
																											if (result1 === null) {
																												if (input.charCodeAt(pos) === 63) {
																													result1 = "?";
																													pos++;
																												} else {
																													result1 = null;
																													if (reportFailures === 0) matchFailed("\"?\"");
																												}
																												if (result1 === null) {
																													if (input.charCodeAt(pos) === 123) {
																														result1 = "{";
																														pos++;
																													} else {
																														result1 = null;
																														if (reportFailures === 0) matchFailed("\"{\"");
																													}
																													if (result1 === null) {
																														if (input.charCodeAt(pos) === 125) {
																															result1 = "}";
																															pos++;
																														} else {
																															result1 = null;
																															if (reportFailures === 0) matchFailed("\"}\"");
																														}
																													}
																												}
																											}
																										}
																									}
																								}
																							}
																						}
																					}
																				}
																			}
																		}
																	}
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset) {
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_STAR() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 42) {
							result1 = "*";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"*\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return "*";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_SLASH() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 47) {
							result1 = "/";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"/\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return "/";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_EQUAL() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 61) {
							result1 = "=";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"=\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return "=";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_LPAREN() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 40) {
							result1 = "(";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"(\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return "(";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_RPAREN() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 41) {
							result1 = ")";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\")\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return ")";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_RAQUOT() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					if (input.charCodeAt(pos) === 62) {
						result0 = ">";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\">\"");
					}
					if (result0 !== null) {
						result1 = parse_SWS();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return ">";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_LAQUOT() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 60) {
							result1 = "<";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"<\"");
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return "<";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_COMMA() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 44) {
							result1 = ",";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\",\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return ",";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_SEMI() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 59) {
							result1 = ";";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\";\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return ";";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_COLON() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_SWS();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return ":";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_LDQUOT() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						result1 = parse_DQUOTE();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return "\"";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_RDQUOT() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					result0 = parse_DQUOTE();
					if (result0 !== null) {
						result1 = parse_SWS();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return "\"";
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_comment() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_LPAREN();
					if (result0 !== null) {
						result1 = [];
						result2 = parse_ctext();
						if (result2 === null) {
							result2 = parse_quoted_pair();
							if (result2 === null) result2 = parse_comment();
						}
						while (result2 !== null) {
							result1.push(result2);
							result2 = parse_ctext();
							if (result2 === null) {
								result2 = parse_quoted_pair();
								if (result2 === null) result2 = parse_comment();
							}
						}
						if (result1 !== null) {
							result2 = parse_RPAREN();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_ctext() {
					var result0;
					if (/^[!-']/.test(input.charAt(pos))) {
						result0 = input.charAt(pos);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("[!-']");
					}
					if (result0 === null) {
						if (/^[*-[]/.test(input.charAt(pos))) {
							result0 = input.charAt(pos);
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("[*-[]");
						}
						if (result0 === null) {
							if (/^[\]-~]/.test(input.charAt(pos))) {
								result0 = input.charAt(pos);
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("[\\]-~]");
							}
							if (result0 === null) {
								result0 = parse_UTF8_NONASCII();
								if (result0 === null) result0 = parse_LWS();
							}
						}
					}
					return result0;
				}
				function parse_quoted_string() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						result1 = parse_DQUOTE();
						if (result1 !== null) {
							result2 = [];
							result3 = parse_qdtext();
							if (result3 === null) result3 = parse_quoted_pair();
							while (result3 !== null) {
								result2.push(result3);
								result3 = parse_qdtext();
								if (result3 === null) result3 = parse_quoted_pair();
							}
							if (result2 !== null) {
								result3 = parse_DQUOTE();
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_quoted_string_clean() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos;
					result0 = parse_SWS();
					if (result0 !== null) {
						result1 = parse_DQUOTE();
						if (result1 !== null) {
							result2 = [];
							result3 = parse_qdtext();
							if (result3 === null) result3 = parse_quoted_pair();
							while (result3 !== null) {
								result2.push(result3);
								result3 = parse_qdtext();
								if (result3 === null) result3 = parse_quoted_pair();
							}
							if (result2 !== null) {
								result3 = parse_DQUOTE();
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						var trimmed = input.substring(pos, offset).trim();
						return trimmed.substring(1, trimmed.length - 1).replace(/\\([\x00-\x09\x0b-\x0c\x0e-\x7f])/g, "$1");
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_qdtext() {
					var result0 = parse_LWS();
					if (result0 === null) {
						if (input.charCodeAt(pos) === 33) {
							result0 = "!";
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"!\"");
						}
						if (result0 === null) {
							if (/^[#-[]/.test(input.charAt(pos))) {
								result0 = input.charAt(pos);
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("[#-[]");
							}
							if (result0 === null) {
								if (/^[\]-~]/.test(input.charAt(pos))) {
									result0 = input.charAt(pos);
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("[\\]-~]");
								}
								if (result0 === null) result0 = parse_UTF8_NONASCII();
							}
						}
					}
					return result0;
				}
				function parse_quoted_pair() {
					var result0, result1;
					var pos0 = pos;
					if (input.charCodeAt(pos) === 92) {
						result0 = "\\";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"\\\\\"");
					}
					if (result0 !== null) {
						if (/^[\0-\t]/.test(input.charAt(pos))) {
							result1 = input.charAt(pos);
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("[\\0-\\t]");
						}
						if (result1 === null) {
							if (/^[\x0B-\f]/.test(input.charAt(pos))) {
								result1 = input.charAt(pos);
								pos++;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("[\\x0B-\\f]");
							}
							if (result1 === null) {
								if (/^[\x0E-]/.test(input.charAt(pos))) {
									result1 = input.charAt(pos);
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("[\\x0E-]");
								}
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_SIP_URI_noparams() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos;
					result0 = parse_uri_scheme();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_userinfo();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) {
								result3 = parse_hostport();
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						try {
							data.uri = new URI(data.scheme, data.user, data.host, data.port);
							delete data.scheme;
							delete data.user;
							delete data.host;
							delete data.host_type;
							delete data.port;
						} catch (e) {
							data = -1;
						}
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_SIP_URI() {
					var result0, result1, result2, result3, result4, result5;
					var pos0 = pos, pos1 = pos;
					result0 = parse_uri_scheme();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_userinfo();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) {
								result3 = parse_hostport();
								if (result3 !== null) {
									result4 = parse_uri_parameters();
									if (result4 !== null) {
										result5 = parse_headers();
										result5 = result5 !== null ? result5 : "";
										if (result5 !== null) result0 = [
											result0,
											result1,
											result2,
											result3,
											result4,
											result5
										];
										else {
											result0 = null;
											pos = pos1;
										}
									} else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						try {
							data.uri = new URI(data.scheme, data.user, data.host, data.port, data.uri_params, data.uri_headers);
							delete data.scheme;
							delete data.user;
							delete data.host;
							delete data.host_type;
							delete data.port;
							delete data.uri_params;
							if (startRule === "SIP_URI") data = data.uri;
						} catch (e) {
							data = -1;
						}
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_uri_scheme() {
					var result0 = parse_uri_scheme_sips();
					if (result0 === null) result0 = parse_uri_scheme_sip();
					return result0;
				}
				function parse_uri_scheme_sips() {
					var result0;
					var pos0 = pos;
					if (input.substr(pos, 4).toLowerCase() === "sips") {
						result0 = input.substr(pos, 4);
						pos += 4;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"sips\"");
					}
					if (result0 !== null) result0 = (function(offset, scheme) {
						data.scheme = scheme.toLowerCase();
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_uri_scheme_sip() {
					var result0;
					var pos0 = pos;
					if (input.substr(pos, 3).toLowerCase() === "sip") {
						result0 = input.substr(pos, 3);
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"sip\"");
					}
					if (result0 !== null) result0 = (function(offset, scheme) {
						data.scheme = scheme.toLowerCase();
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_userinfo() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_user();
					if (result0 !== null) {
						pos2 = pos;
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_password();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos2;
							}
						} else {
							result1 = null;
							pos = pos2;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) {
							if (input.charCodeAt(pos) === 64) {
								result2 = "@";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"@\"");
							}
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						data.user = decodeURIComponent(input.substring(pos - 1, offset));
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_user() {
					var result0, result1 = parse_unreserved();
					if (result1 === null) {
						result1 = parse_escaped();
						if (result1 === null) result1 = parse_user_unreserved();
					}
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_unreserved();
							if (result1 === null) {
								result1 = parse_escaped();
								if (result1 === null) result1 = parse_user_unreserved();
							}
						}
					} else result0 = null;
					return result0;
				}
				function parse_user_unreserved() {
					var result0;
					if (input.charCodeAt(pos) === 38) {
						result0 = "&";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"&\"");
					}
					if (result0 === null) {
						if (input.charCodeAt(pos) === 61) {
							result0 = "=";
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"=\"");
						}
						if (result0 === null) {
							if (input.charCodeAt(pos) === 43) {
								result0 = "+";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"+\"");
							}
							if (result0 === null) {
								if (input.charCodeAt(pos) === 36) {
									result0 = "$";
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"$\"");
								}
								if (result0 === null) {
									if (input.charCodeAt(pos) === 44) {
										result0 = ",";
										pos++;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\",\"");
									}
									if (result0 === null) {
										if (input.charCodeAt(pos) === 59) {
											result0 = ";";
											pos++;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\";\"");
										}
										if (result0 === null) {
											if (input.charCodeAt(pos) === 63) {
												result0 = "?";
												pos++;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"?\"");
											}
											if (result0 === null) {
												if (input.charCodeAt(pos) === 47) {
													result0 = "/";
													pos++;
												} else {
													result0 = null;
													if (reportFailures === 0) matchFailed("\"/\"");
												}
											}
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_password() {
					var result0, result1;
					var pos0 = pos;
					result0 = [];
					result1 = parse_unreserved();
					if (result1 === null) {
						result1 = parse_escaped();
						if (result1 === null) {
							if (input.charCodeAt(pos) === 38) {
								result1 = "&";
								pos++;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("\"&\"");
							}
							if (result1 === null) {
								if (input.charCodeAt(pos) === 61) {
									result1 = "=";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"=\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 43) {
										result1 = "+";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\"+\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 36) {
											result1 = "$";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\"$\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 44) {
												result1 = ",";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\",\"");
											}
										}
									}
								}
							}
						}
					}
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_unreserved();
						if (result1 === null) {
							result1 = parse_escaped();
							if (result1 === null) {
								if (input.charCodeAt(pos) === 38) {
									result1 = "&";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"&\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 61) {
										result1 = "=";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\"=\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 43) {
											result1 = "+";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\"+\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 36) {
												result1 = "$";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\"$\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 44) {
													result1 = ",";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\",\"");
												}
											}
										}
									}
								}
							}
						}
					}
					if (result0 !== null) result0 = (function(offset) {
						data.password = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_hostport() {
					var result0, result1, result2;
					var pos0 = pos, pos1;
					result0 = parse_host();
					if (result0 !== null) {
						pos1 = pos;
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_port();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos1;
							}
						} else {
							result1 = null;
							pos = pos1;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_host() {
					var result0;
					var pos0 = pos;
					result0 = parse_hostname();
					if (result0 === null) {
						result0 = parse_IPv4address();
						if (result0 === null) result0 = parse_IPv6reference();
					}
					if (result0 !== null) result0 = (function(offset) {
						data.host = input.substring(pos, offset).toLowerCase();
						return data.host;
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_hostname() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = [];
					pos2 = pos;
					result1 = parse_domainlabel();
					if (result1 !== null) {
						if (input.charCodeAt(pos) === 46) {
							result2 = ".";
							pos++;
						} else {
							result2 = null;
							if (reportFailures === 0) matchFailed("\".\"");
						}
						if (result2 !== null) result1 = [result1, result2];
						else {
							result1 = null;
							pos = pos2;
						}
					} else {
						result1 = null;
						pos = pos2;
					}
					while (result1 !== null) {
						result0.push(result1);
						pos2 = pos;
						result1 = parse_domainlabel();
						if (result1 !== null) {
							if (input.charCodeAt(pos) === 46) {
								result2 = ".";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\".\"");
							}
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos2;
							}
						} else {
							result1 = null;
							pos = pos2;
						}
					}
					if (result0 !== null) {
						result1 = parse_toplabel();
						if (result1 !== null) {
							if (input.charCodeAt(pos) === 46) {
								result2 = ".";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\".\"");
							}
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						data.host_type = "domain";
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_domainlabel() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_alphanum();
					if (result0 !== null) {
						result1 = [];
						result2 = parse_alphanum();
						if (result2 === null) {
							if (input.charCodeAt(pos) === 45) {
								result2 = "-";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"-\"");
							}
							if (result2 === null) {
								if (input.charCodeAt(pos) === 95) {
									result2 = "_";
									pos++;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"_\"");
								}
							}
						}
						while (result2 !== null) {
							result1.push(result2);
							result2 = parse_alphanum();
							if (result2 === null) {
								if (input.charCodeAt(pos) === 45) {
									result2 = "-";
									pos++;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"-\"");
								}
								if (result2 === null) {
									if (input.charCodeAt(pos) === 95) {
										result2 = "_";
										pos++;
									} else {
										result2 = null;
										if (reportFailures === 0) matchFailed("\"_\"");
									}
								}
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_toplabel() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_ALPHA();
					if (result0 !== null) {
						result1 = [];
						result2 = parse_alphanum();
						if (result2 === null) {
							if (input.charCodeAt(pos) === 45) {
								result2 = "-";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"-\"");
							}
							if (result2 === null) {
								if (input.charCodeAt(pos) === 95) {
									result2 = "_";
									pos++;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"_\"");
								}
							}
						}
						while (result2 !== null) {
							result1.push(result2);
							result2 = parse_alphanum();
							if (result2 === null) {
								if (input.charCodeAt(pos) === 45) {
									result2 = "-";
									pos++;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"-\"");
								}
								if (result2 === null) {
									if (input.charCodeAt(pos) === 95) {
										result2 = "_";
										pos++;
									} else {
										result2 = null;
										if (reportFailures === 0) matchFailed("\"_\"");
									}
								}
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_IPv6reference() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.charCodeAt(pos) === 91) {
						result0 = "[";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"[\"");
					}
					if (result0 !== null) {
						result1 = parse_IPv6address();
						if (result1 !== null) {
							if (input.charCodeAt(pos) === 93) {
								result2 = "]";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"]\"");
							}
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						data.host_type = "IPv6";
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_IPv6address() {
					var result0, result1, result2, result3, result4, result5, result6, result7, result8, result9, result10, result11, result12;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_h16();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_h16();
							if (result2 !== null) {
								if (input.charCodeAt(pos) === 58) {
									result3 = ":";
									pos++;
								} else {
									result3 = null;
									if (reportFailures === 0) matchFailed("\":\"");
								}
								if (result3 !== null) {
									result4 = parse_h16();
									if (result4 !== null) {
										if (input.charCodeAt(pos) === 58) {
											result5 = ":";
											pos++;
										} else {
											result5 = null;
											if (reportFailures === 0) matchFailed("\":\"");
										}
										if (result5 !== null) {
											result6 = parse_h16();
											if (result6 !== null) {
												if (input.charCodeAt(pos) === 58) {
													result7 = ":";
													pos++;
												} else {
													result7 = null;
													if (reportFailures === 0) matchFailed("\":\"");
												}
												if (result7 !== null) {
													result8 = parse_h16();
													if (result8 !== null) {
														if (input.charCodeAt(pos) === 58) {
															result9 = ":";
															pos++;
														} else {
															result9 = null;
															if (reportFailures === 0) matchFailed("\":\"");
														}
														if (result9 !== null) {
															result10 = parse_h16();
															if (result10 !== null) {
																if (input.charCodeAt(pos) === 58) {
																	result11 = ":";
																	pos++;
																} else {
																	result11 = null;
																	if (reportFailures === 0) matchFailed("\":\"");
																}
																if (result11 !== null) {
																	result12 = parse_ls32();
																	if (result12 !== null) result0 = [
																		result0,
																		result1,
																		result2,
																		result3,
																		result4,
																		result5,
																		result6,
																		result7,
																		result8,
																		result9,
																		result10,
																		result11,
																		result12
																	];
																	else {
																		result0 = null;
																		pos = pos1;
																	}
																} else {
																	result0 = null;
																	pos = pos1;
																}
															} else {
																result0 = null;
																pos = pos1;
															}
														} else {
															result0 = null;
															pos = pos1;
														}
													} else {
														result0 = null;
														pos = pos1;
													}
												} else {
													result0 = null;
													pos = pos1;
												}
											} else {
												result0 = null;
												pos = pos1;
											}
										} else {
											result0 = null;
											pos = pos1;
										}
									} else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 === null) {
						pos1 = pos;
						if (input.substr(pos, 2) === "::") {
							result0 = "::";
							pos += 2;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"::\"");
						}
						if (result0 !== null) {
							result1 = parse_h16();
							if (result1 !== null) {
								if (input.charCodeAt(pos) === 58) {
									result2 = ":";
									pos++;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\":\"");
								}
								if (result2 !== null) {
									result3 = parse_h16();
									if (result3 !== null) {
										if (input.charCodeAt(pos) === 58) {
											result4 = ":";
											pos++;
										} else {
											result4 = null;
											if (reportFailures === 0) matchFailed("\":\"");
										}
										if (result4 !== null) {
											result5 = parse_h16();
											if (result5 !== null) {
												if (input.charCodeAt(pos) === 58) {
													result6 = ":";
													pos++;
												} else {
													result6 = null;
													if (reportFailures === 0) matchFailed("\":\"");
												}
												if (result6 !== null) {
													result7 = parse_h16();
													if (result7 !== null) {
														if (input.charCodeAt(pos) === 58) {
															result8 = ":";
															pos++;
														} else {
															result8 = null;
															if (reportFailures === 0) matchFailed("\":\"");
														}
														if (result8 !== null) {
															result9 = parse_h16();
															if (result9 !== null) {
																if (input.charCodeAt(pos) === 58) {
																	result10 = ":";
																	pos++;
																} else {
																	result10 = null;
																	if (reportFailures === 0) matchFailed("\":\"");
																}
																if (result10 !== null) {
																	result11 = parse_ls32();
																	if (result11 !== null) result0 = [
																		result0,
																		result1,
																		result2,
																		result3,
																		result4,
																		result5,
																		result6,
																		result7,
																		result8,
																		result9,
																		result10,
																		result11
																	];
																	else {
																		result0 = null;
																		pos = pos1;
																	}
																} else {
																	result0 = null;
																	pos = pos1;
																}
															} else {
																result0 = null;
																pos = pos1;
															}
														} else {
															result0 = null;
															pos = pos1;
														}
													} else {
														result0 = null;
														pos = pos1;
													}
												} else {
													result0 = null;
													pos = pos1;
												}
											} else {
												result0 = null;
												pos = pos1;
											}
										} else {
											result0 = null;
											pos = pos1;
										}
									} else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
						if (result0 === null) {
							pos1 = pos;
							if (input.substr(pos, 2) === "::") {
								result0 = "::";
								pos += 2;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"::\"");
							}
							if (result0 !== null) {
								result1 = parse_h16();
								if (result1 !== null) {
									if (input.charCodeAt(pos) === 58) {
										result2 = ":";
										pos++;
									} else {
										result2 = null;
										if (reportFailures === 0) matchFailed("\":\"");
									}
									if (result2 !== null) {
										result3 = parse_h16();
										if (result3 !== null) {
											if (input.charCodeAt(pos) === 58) {
												result4 = ":";
												pos++;
											} else {
												result4 = null;
												if (reportFailures === 0) matchFailed("\":\"");
											}
											if (result4 !== null) {
												result5 = parse_h16();
												if (result5 !== null) {
													if (input.charCodeAt(pos) === 58) {
														result6 = ":";
														pos++;
													} else {
														result6 = null;
														if (reportFailures === 0) matchFailed("\":\"");
													}
													if (result6 !== null) {
														result7 = parse_h16();
														if (result7 !== null) {
															if (input.charCodeAt(pos) === 58) {
																result8 = ":";
																pos++;
															} else {
																result8 = null;
																if (reportFailures === 0) matchFailed("\":\"");
															}
															if (result8 !== null) {
																result9 = parse_ls32();
																if (result9 !== null) result0 = [
																	result0,
																	result1,
																	result2,
																	result3,
																	result4,
																	result5,
																	result6,
																	result7,
																	result8,
																	result9
																];
																else {
																	result0 = null;
																	pos = pos1;
																}
															} else {
																result0 = null;
																pos = pos1;
															}
														} else {
															result0 = null;
															pos = pos1;
														}
													} else {
														result0 = null;
														pos = pos1;
													}
												} else {
													result0 = null;
													pos = pos1;
												}
											} else {
												result0 = null;
												pos = pos1;
											}
										} else {
											result0 = null;
											pos = pos1;
										}
									} else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
							if (result0 === null) {
								pos1 = pos;
								if (input.substr(pos, 2) === "::") {
									result0 = "::";
									pos += 2;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"::\"");
								}
								if (result0 !== null) {
									result1 = parse_h16();
									if (result1 !== null) {
										if (input.charCodeAt(pos) === 58) {
											result2 = ":";
											pos++;
										} else {
											result2 = null;
											if (reportFailures === 0) matchFailed("\":\"");
										}
										if (result2 !== null) {
											result3 = parse_h16();
											if (result3 !== null) {
												if (input.charCodeAt(pos) === 58) {
													result4 = ":";
													pos++;
												} else {
													result4 = null;
													if (reportFailures === 0) matchFailed("\":\"");
												}
												if (result4 !== null) {
													result5 = parse_h16();
													if (result5 !== null) {
														if (input.charCodeAt(pos) === 58) {
															result6 = ":";
															pos++;
														} else {
															result6 = null;
															if (reportFailures === 0) matchFailed("\":\"");
														}
														if (result6 !== null) {
															result7 = parse_ls32();
															if (result7 !== null) result0 = [
																result0,
																result1,
																result2,
																result3,
																result4,
																result5,
																result6,
																result7
															];
															else {
																result0 = null;
																pos = pos1;
															}
														} else {
															result0 = null;
															pos = pos1;
														}
													} else {
														result0 = null;
														pos = pos1;
													}
												} else {
													result0 = null;
													pos = pos1;
												}
											} else {
												result0 = null;
												pos = pos1;
											}
										} else {
											result0 = null;
											pos = pos1;
										}
									} else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
								if (result0 === null) {
									pos1 = pos;
									if (input.substr(pos, 2) === "::") {
										result0 = "::";
										pos += 2;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\"::\"");
									}
									if (result0 !== null) {
										result1 = parse_h16();
										if (result1 !== null) {
											if (input.charCodeAt(pos) === 58) {
												result2 = ":";
												pos++;
											} else {
												result2 = null;
												if (reportFailures === 0) matchFailed("\":\"");
											}
											if (result2 !== null) {
												result3 = parse_h16();
												if (result3 !== null) {
													if (input.charCodeAt(pos) === 58) {
														result4 = ":";
														pos++;
													} else {
														result4 = null;
														if (reportFailures === 0) matchFailed("\":\"");
													}
													if (result4 !== null) {
														result5 = parse_ls32();
														if (result5 !== null) result0 = [
															result0,
															result1,
															result2,
															result3,
															result4,
															result5
														];
														else {
															result0 = null;
															pos = pos1;
														}
													} else {
														result0 = null;
														pos = pos1;
													}
												} else {
													result0 = null;
													pos = pos1;
												}
											} else {
												result0 = null;
												pos = pos1;
											}
										} else {
											result0 = null;
											pos = pos1;
										}
									} else {
										result0 = null;
										pos = pos1;
									}
									if (result0 === null) {
										pos1 = pos;
										if (input.substr(pos, 2) === "::") {
											result0 = "::";
											pos += 2;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\"::\"");
										}
										if (result0 !== null) {
											result1 = parse_h16();
											if (result1 !== null) {
												if (input.charCodeAt(pos) === 58) {
													result2 = ":";
													pos++;
												} else {
													result2 = null;
													if (reportFailures === 0) matchFailed("\":\"");
												}
												if (result2 !== null) {
													result3 = parse_ls32();
													if (result3 !== null) result0 = [
														result0,
														result1,
														result2,
														result3
													];
													else {
														result0 = null;
														pos = pos1;
													}
												} else {
													result0 = null;
													pos = pos1;
												}
											} else {
												result0 = null;
												pos = pos1;
											}
										} else {
											result0 = null;
											pos = pos1;
										}
										if (result0 === null) {
											pos1 = pos;
											if (input.substr(pos, 2) === "::") {
												result0 = "::";
												pos += 2;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"::\"");
											}
											if (result0 !== null) {
												result1 = parse_ls32();
												if (result1 !== null) result0 = [result0, result1];
												else {
													result0 = null;
													pos = pos1;
												}
											} else {
												result0 = null;
												pos = pos1;
											}
											if (result0 === null) {
												pos1 = pos;
												if (input.substr(pos, 2) === "::") {
													result0 = "::";
													pos += 2;
												} else {
													result0 = null;
													if (reportFailures === 0) matchFailed("\"::\"");
												}
												if (result0 !== null) {
													result1 = parse_h16();
													if (result1 !== null) result0 = [result0, result1];
													else {
														result0 = null;
														pos = pos1;
													}
												} else {
													result0 = null;
													pos = pos1;
												}
												if (result0 === null) {
													pos1 = pos;
													result0 = parse_h16();
													if (result0 !== null) {
														if (input.substr(pos, 2) === "::") {
															result1 = "::";
															pos += 2;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"::\"");
														}
														if (result1 !== null) {
															result2 = parse_h16();
															if (result2 !== null) {
																if (input.charCodeAt(pos) === 58) {
																	result3 = ":";
																	pos++;
																} else {
																	result3 = null;
																	if (reportFailures === 0) matchFailed("\":\"");
																}
																if (result3 !== null) {
																	result4 = parse_h16();
																	if (result4 !== null) {
																		if (input.charCodeAt(pos) === 58) {
																			result5 = ":";
																			pos++;
																		} else {
																			result5 = null;
																			if (reportFailures === 0) matchFailed("\":\"");
																		}
																		if (result5 !== null) {
																			result6 = parse_h16();
																			if (result6 !== null) {
																				if (input.charCodeAt(pos) === 58) {
																					result7 = ":";
																					pos++;
																				} else {
																					result7 = null;
																					if (reportFailures === 0) matchFailed("\":\"");
																				}
																				if (result7 !== null) {
																					result8 = parse_h16();
																					if (result8 !== null) {
																						if (input.charCodeAt(pos) === 58) {
																							result9 = ":";
																							pos++;
																						} else {
																							result9 = null;
																							if (reportFailures === 0) matchFailed("\":\"");
																						}
																						if (result9 !== null) {
																							result10 = parse_ls32();
																							if (result10 !== null) result0 = [
																								result0,
																								result1,
																								result2,
																								result3,
																								result4,
																								result5,
																								result6,
																								result7,
																								result8,
																								result9,
																								result10
																							];
																							else {
																								result0 = null;
																								pos = pos1;
																							}
																						} else {
																							result0 = null;
																							pos = pos1;
																						}
																					} else {
																						result0 = null;
																						pos = pos1;
																					}
																				} else {
																					result0 = null;
																					pos = pos1;
																				}
																			} else {
																				result0 = null;
																				pos = pos1;
																			}
																		} else {
																			result0 = null;
																			pos = pos1;
																		}
																	} else {
																		result0 = null;
																		pos = pos1;
																	}
																} else {
																	result0 = null;
																	pos = pos1;
																}
															} else {
																result0 = null;
																pos = pos1;
															}
														} else {
															result0 = null;
															pos = pos1;
														}
													} else {
														result0 = null;
														pos = pos1;
													}
													if (result0 === null) {
														pos1 = pos;
														result0 = parse_h16();
														if (result0 !== null) {
															pos2 = pos;
															if (input.charCodeAt(pos) === 58) {
																result1 = ":";
																pos++;
															} else {
																result1 = null;
																if (reportFailures === 0) matchFailed("\":\"");
															}
															if (result1 !== null) {
																result2 = parse_h16();
																if (result2 !== null) result1 = [result1, result2];
																else {
																	result1 = null;
																	pos = pos2;
																}
															} else {
																result1 = null;
																pos = pos2;
															}
															result1 = result1 !== null ? result1 : "";
															if (result1 !== null) {
																if (input.substr(pos, 2) === "::") {
																	result2 = "::";
																	pos += 2;
																} else {
																	result2 = null;
																	if (reportFailures === 0) matchFailed("\"::\"");
																}
																if (result2 !== null) {
																	result3 = parse_h16();
																	if (result3 !== null) {
																		if (input.charCodeAt(pos) === 58) {
																			result4 = ":";
																			pos++;
																		} else {
																			result4 = null;
																			if (reportFailures === 0) matchFailed("\":\"");
																		}
																		if (result4 !== null) {
																			result5 = parse_h16();
																			if (result5 !== null) {
																				if (input.charCodeAt(pos) === 58) {
																					result6 = ":";
																					pos++;
																				} else {
																					result6 = null;
																					if (reportFailures === 0) matchFailed("\":\"");
																				}
																				if (result6 !== null) {
																					result7 = parse_h16();
																					if (result7 !== null) {
																						if (input.charCodeAt(pos) === 58) {
																							result8 = ":";
																							pos++;
																						} else {
																							result8 = null;
																							if (reportFailures === 0) matchFailed("\":\"");
																						}
																						if (result8 !== null) {
																							result9 = parse_ls32();
																							if (result9 !== null) result0 = [
																								result0,
																								result1,
																								result2,
																								result3,
																								result4,
																								result5,
																								result6,
																								result7,
																								result8,
																								result9
																							];
																							else {
																								result0 = null;
																								pos = pos1;
																							}
																						} else {
																							result0 = null;
																							pos = pos1;
																						}
																					} else {
																						result0 = null;
																						pos = pos1;
																					}
																				} else {
																					result0 = null;
																					pos = pos1;
																				}
																			} else {
																				result0 = null;
																				pos = pos1;
																			}
																		} else {
																			result0 = null;
																			pos = pos1;
																		}
																	} else {
																		result0 = null;
																		pos = pos1;
																	}
																} else {
																	result0 = null;
																	pos = pos1;
																}
															} else {
																result0 = null;
																pos = pos1;
															}
														} else {
															result0 = null;
															pos = pos1;
														}
														if (result0 === null) {
															pos1 = pos;
															result0 = parse_h16();
															if (result0 !== null) {
																pos2 = pos;
																if (input.charCodeAt(pos) === 58) {
																	result1 = ":";
																	pos++;
																} else {
																	result1 = null;
																	if (reportFailures === 0) matchFailed("\":\"");
																}
																if (result1 !== null) {
																	result2 = parse_h16();
																	if (result2 !== null) result1 = [result1, result2];
																	else {
																		result1 = null;
																		pos = pos2;
																	}
																} else {
																	result1 = null;
																	pos = pos2;
																}
																result1 = result1 !== null ? result1 : "";
																if (result1 !== null) {
																	pos2 = pos;
																	if (input.charCodeAt(pos) === 58) {
																		result2 = ":";
																		pos++;
																	} else {
																		result2 = null;
																		if (reportFailures === 0) matchFailed("\":\"");
																	}
																	if (result2 !== null) {
																		result3 = parse_h16();
																		if (result3 !== null) result2 = [result2, result3];
																		else {
																			result2 = null;
																			pos = pos2;
																		}
																	} else {
																		result2 = null;
																		pos = pos2;
																	}
																	result2 = result2 !== null ? result2 : "";
																	if (result2 !== null) {
																		if (input.substr(pos, 2) === "::") {
																			result3 = "::";
																			pos += 2;
																		} else {
																			result3 = null;
																			if (reportFailures === 0) matchFailed("\"::\"");
																		}
																		if (result3 !== null) {
																			result4 = parse_h16();
																			if (result4 !== null) {
																				if (input.charCodeAt(pos) === 58) {
																					result5 = ":";
																					pos++;
																				} else {
																					result5 = null;
																					if (reportFailures === 0) matchFailed("\":\"");
																				}
																				if (result5 !== null) {
																					result6 = parse_h16();
																					if (result6 !== null) {
																						if (input.charCodeAt(pos) === 58) {
																							result7 = ":";
																							pos++;
																						} else {
																							result7 = null;
																							if (reportFailures === 0) matchFailed("\":\"");
																						}
																						if (result7 !== null) {
																							result8 = parse_ls32();
																							if (result8 !== null) result0 = [
																								result0,
																								result1,
																								result2,
																								result3,
																								result4,
																								result5,
																								result6,
																								result7,
																								result8
																							];
																							else {
																								result0 = null;
																								pos = pos1;
																							}
																						} else {
																							result0 = null;
																							pos = pos1;
																						}
																					} else {
																						result0 = null;
																						pos = pos1;
																					}
																				} else {
																					result0 = null;
																					pos = pos1;
																				}
																			} else {
																				result0 = null;
																				pos = pos1;
																			}
																		} else {
																			result0 = null;
																			pos = pos1;
																		}
																	} else {
																		result0 = null;
																		pos = pos1;
																	}
																} else {
																	result0 = null;
																	pos = pos1;
																}
															} else {
																result0 = null;
																pos = pos1;
															}
															if (result0 === null) {
																pos1 = pos;
																result0 = parse_h16();
																if (result0 !== null) {
																	pos2 = pos;
																	if (input.charCodeAt(pos) === 58) {
																		result1 = ":";
																		pos++;
																	} else {
																		result1 = null;
																		if (reportFailures === 0) matchFailed("\":\"");
																	}
																	if (result1 !== null) {
																		result2 = parse_h16();
																		if (result2 !== null) result1 = [result1, result2];
																		else {
																			result1 = null;
																			pos = pos2;
																		}
																	} else {
																		result1 = null;
																		pos = pos2;
																	}
																	result1 = result1 !== null ? result1 : "";
																	if (result1 !== null) {
																		pos2 = pos;
																		if (input.charCodeAt(pos) === 58) {
																			result2 = ":";
																			pos++;
																		} else {
																			result2 = null;
																			if (reportFailures === 0) matchFailed("\":\"");
																		}
																		if (result2 !== null) {
																			result3 = parse_h16();
																			if (result3 !== null) result2 = [result2, result3];
																			else {
																				result2 = null;
																				pos = pos2;
																			}
																		} else {
																			result2 = null;
																			pos = pos2;
																		}
																		result2 = result2 !== null ? result2 : "";
																		if (result2 !== null) {
																			pos2 = pos;
																			if (input.charCodeAt(pos) === 58) {
																				result3 = ":";
																				pos++;
																			} else {
																				result3 = null;
																				if (reportFailures === 0) matchFailed("\":\"");
																			}
																			if (result3 !== null) {
																				result4 = parse_h16();
																				if (result4 !== null) result3 = [result3, result4];
																				else {
																					result3 = null;
																					pos = pos2;
																				}
																			} else {
																				result3 = null;
																				pos = pos2;
																			}
																			result3 = result3 !== null ? result3 : "";
																			if (result3 !== null) {
																				if (input.substr(pos, 2) === "::") {
																					result4 = "::";
																					pos += 2;
																				} else {
																					result4 = null;
																					if (reportFailures === 0) matchFailed("\"::\"");
																				}
																				if (result4 !== null) {
																					result5 = parse_h16();
																					if (result5 !== null) {
																						if (input.charCodeAt(pos) === 58) {
																							result6 = ":";
																							pos++;
																						} else {
																							result6 = null;
																							if (reportFailures === 0) matchFailed("\":\"");
																						}
																						if (result6 !== null) {
																							result7 = parse_ls32();
																							if (result7 !== null) result0 = [
																								result0,
																								result1,
																								result2,
																								result3,
																								result4,
																								result5,
																								result6,
																								result7
																							];
																							else {
																								result0 = null;
																								pos = pos1;
																							}
																						} else {
																							result0 = null;
																							pos = pos1;
																						}
																					} else {
																						result0 = null;
																						pos = pos1;
																					}
																				} else {
																					result0 = null;
																					pos = pos1;
																				}
																			} else {
																				result0 = null;
																				pos = pos1;
																			}
																		} else {
																			result0 = null;
																			pos = pos1;
																		}
																	} else {
																		result0 = null;
																		pos = pos1;
																	}
																} else {
																	result0 = null;
																	pos = pos1;
																}
																if (result0 === null) {
																	pos1 = pos;
																	result0 = parse_h16();
																	if (result0 !== null) {
																		pos2 = pos;
																		if (input.charCodeAt(pos) === 58) {
																			result1 = ":";
																			pos++;
																		} else {
																			result1 = null;
																			if (reportFailures === 0) matchFailed("\":\"");
																		}
																		if (result1 !== null) {
																			result2 = parse_h16();
																			if (result2 !== null) result1 = [result1, result2];
																			else {
																				result1 = null;
																				pos = pos2;
																			}
																		} else {
																			result1 = null;
																			pos = pos2;
																		}
																		result1 = result1 !== null ? result1 : "";
																		if (result1 !== null) {
																			pos2 = pos;
																			if (input.charCodeAt(pos) === 58) {
																				result2 = ":";
																				pos++;
																			} else {
																				result2 = null;
																				if (reportFailures === 0) matchFailed("\":\"");
																			}
																			if (result2 !== null) {
																				result3 = parse_h16();
																				if (result3 !== null) result2 = [result2, result3];
																				else {
																					result2 = null;
																					pos = pos2;
																				}
																			} else {
																				result2 = null;
																				pos = pos2;
																			}
																			result2 = result2 !== null ? result2 : "";
																			if (result2 !== null) {
																				pos2 = pos;
																				if (input.charCodeAt(pos) === 58) {
																					result3 = ":";
																					pos++;
																				} else {
																					result3 = null;
																					if (reportFailures === 0) matchFailed("\":\"");
																				}
																				if (result3 !== null) {
																					result4 = parse_h16();
																					if (result4 !== null) result3 = [result3, result4];
																					else {
																						result3 = null;
																						pos = pos2;
																					}
																				} else {
																					result3 = null;
																					pos = pos2;
																				}
																				result3 = result3 !== null ? result3 : "";
																				if (result3 !== null) {
																					pos2 = pos;
																					if (input.charCodeAt(pos) === 58) {
																						result4 = ":";
																						pos++;
																					} else {
																						result4 = null;
																						if (reportFailures === 0) matchFailed("\":\"");
																					}
																					if (result4 !== null) {
																						result5 = parse_h16();
																						if (result5 !== null) result4 = [result4, result5];
																						else {
																							result4 = null;
																							pos = pos2;
																						}
																					} else {
																						result4 = null;
																						pos = pos2;
																					}
																					result4 = result4 !== null ? result4 : "";
																					if (result4 !== null) {
																						if (input.substr(pos, 2) === "::") {
																							result5 = "::";
																							pos += 2;
																						} else {
																							result5 = null;
																							if (reportFailures === 0) matchFailed("\"::\"");
																						}
																						if (result5 !== null) {
																							result6 = parse_ls32();
																							if (result6 !== null) result0 = [
																								result0,
																								result1,
																								result2,
																								result3,
																								result4,
																								result5,
																								result6
																							];
																							else {
																								result0 = null;
																								pos = pos1;
																							}
																						} else {
																							result0 = null;
																							pos = pos1;
																						}
																					} else {
																						result0 = null;
																						pos = pos1;
																					}
																				} else {
																					result0 = null;
																					pos = pos1;
																				}
																			} else {
																				result0 = null;
																				pos = pos1;
																			}
																		} else {
																			result0 = null;
																			pos = pos1;
																		}
																	} else {
																		result0 = null;
																		pos = pos1;
																	}
																	if (result0 === null) {
																		pos1 = pos;
																		result0 = parse_h16();
																		if (result0 !== null) {
																			pos2 = pos;
																			if (input.charCodeAt(pos) === 58) {
																				result1 = ":";
																				pos++;
																			} else {
																				result1 = null;
																				if (reportFailures === 0) matchFailed("\":\"");
																			}
																			if (result1 !== null) {
																				result2 = parse_h16();
																				if (result2 !== null) result1 = [result1, result2];
																				else {
																					result1 = null;
																					pos = pos2;
																				}
																			} else {
																				result1 = null;
																				pos = pos2;
																			}
																			result1 = result1 !== null ? result1 : "";
																			if (result1 !== null) {
																				pos2 = pos;
																				if (input.charCodeAt(pos) === 58) {
																					result2 = ":";
																					pos++;
																				} else {
																					result2 = null;
																					if (reportFailures === 0) matchFailed("\":\"");
																				}
																				if (result2 !== null) {
																					result3 = parse_h16();
																					if (result3 !== null) result2 = [result2, result3];
																					else {
																						result2 = null;
																						pos = pos2;
																					}
																				} else {
																					result2 = null;
																					pos = pos2;
																				}
																				result2 = result2 !== null ? result2 : "";
																				if (result2 !== null) {
																					pos2 = pos;
																					if (input.charCodeAt(pos) === 58) {
																						result3 = ":";
																						pos++;
																					} else {
																						result3 = null;
																						if (reportFailures === 0) matchFailed("\":\"");
																					}
																					if (result3 !== null) {
																						result4 = parse_h16();
																						if (result4 !== null) result3 = [result3, result4];
																						else {
																							result3 = null;
																							pos = pos2;
																						}
																					} else {
																						result3 = null;
																						pos = pos2;
																					}
																					result3 = result3 !== null ? result3 : "";
																					if (result3 !== null) {
																						pos2 = pos;
																						if (input.charCodeAt(pos) === 58) {
																							result4 = ":";
																							pos++;
																						} else {
																							result4 = null;
																							if (reportFailures === 0) matchFailed("\":\"");
																						}
																						if (result4 !== null) {
																							result5 = parse_h16();
																							if (result5 !== null) result4 = [result4, result5];
																							else {
																								result4 = null;
																								pos = pos2;
																							}
																						} else {
																							result4 = null;
																							pos = pos2;
																						}
																						result4 = result4 !== null ? result4 : "";
																						if (result4 !== null) {
																							pos2 = pos;
																							if (input.charCodeAt(pos) === 58) {
																								result5 = ":";
																								pos++;
																							} else {
																								result5 = null;
																								if (reportFailures === 0) matchFailed("\":\"");
																							}
																							if (result5 !== null) {
																								result6 = parse_h16();
																								if (result6 !== null) result5 = [result5, result6];
																								else {
																									result5 = null;
																									pos = pos2;
																								}
																							} else {
																								result5 = null;
																								pos = pos2;
																							}
																							result5 = result5 !== null ? result5 : "";
																							if (result5 !== null) {
																								if (input.substr(pos, 2) === "::") {
																									result6 = "::";
																									pos += 2;
																								} else {
																									result6 = null;
																									if (reportFailures === 0) matchFailed("\"::\"");
																								}
																								if (result6 !== null) {
																									result7 = parse_h16();
																									if (result7 !== null) result0 = [
																										result0,
																										result1,
																										result2,
																										result3,
																										result4,
																										result5,
																										result6,
																										result7
																									];
																									else {
																										result0 = null;
																										pos = pos1;
																									}
																								} else {
																									result0 = null;
																									pos = pos1;
																								}
																							} else {
																								result0 = null;
																								pos = pos1;
																							}
																						} else {
																							result0 = null;
																							pos = pos1;
																						}
																					} else {
																						result0 = null;
																						pos = pos1;
																					}
																				} else {
																					result0 = null;
																					pos = pos1;
																				}
																			} else {
																				result0 = null;
																				pos = pos1;
																			}
																		} else {
																			result0 = null;
																			pos = pos1;
																		}
																		if (result0 === null) {
																			pos1 = pos;
																			result0 = parse_h16();
																			if (result0 !== null) {
																				pos2 = pos;
																				if (input.charCodeAt(pos) === 58) {
																					result1 = ":";
																					pos++;
																				} else {
																					result1 = null;
																					if (reportFailures === 0) matchFailed("\":\"");
																				}
																				if (result1 !== null) {
																					result2 = parse_h16();
																					if (result2 !== null) result1 = [result1, result2];
																					else {
																						result1 = null;
																						pos = pos2;
																					}
																				} else {
																					result1 = null;
																					pos = pos2;
																				}
																				result1 = result1 !== null ? result1 : "";
																				if (result1 !== null) {
																					pos2 = pos;
																					if (input.charCodeAt(pos) === 58) {
																						result2 = ":";
																						pos++;
																					} else {
																						result2 = null;
																						if (reportFailures === 0) matchFailed("\":\"");
																					}
																					if (result2 !== null) {
																						result3 = parse_h16();
																						if (result3 !== null) result2 = [result2, result3];
																						else {
																							result2 = null;
																							pos = pos2;
																						}
																					} else {
																						result2 = null;
																						pos = pos2;
																					}
																					result2 = result2 !== null ? result2 : "";
																					if (result2 !== null) {
																						pos2 = pos;
																						if (input.charCodeAt(pos) === 58) {
																							result3 = ":";
																							pos++;
																						} else {
																							result3 = null;
																							if (reportFailures === 0) matchFailed("\":\"");
																						}
																						if (result3 !== null) {
																							result4 = parse_h16();
																							if (result4 !== null) result3 = [result3, result4];
																							else {
																								result3 = null;
																								pos = pos2;
																							}
																						} else {
																							result3 = null;
																							pos = pos2;
																						}
																						result3 = result3 !== null ? result3 : "";
																						if (result3 !== null) {
																							pos2 = pos;
																							if (input.charCodeAt(pos) === 58) {
																								result4 = ":";
																								pos++;
																							} else {
																								result4 = null;
																								if (reportFailures === 0) matchFailed("\":\"");
																							}
																							if (result4 !== null) {
																								result5 = parse_h16();
																								if (result5 !== null) result4 = [result4, result5];
																								else {
																									result4 = null;
																									pos = pos2;
																								}
																							} else {
																								result4 = null;
																								pos = pos2;
																							}
																							result4 = result4 !== null ? result4 : "";
																							if (result4 !== null) {
																								pos2 = pos;
																								if (input.charCodeAt(pos) === 58) {
																									result5 = ":";
																									pos++;
																								} else {
																									result5 = null;
																									if (reportFailures === 0) matchFailed("\":\"");
																								}
																								if (result5 !== null) {
																									result6 = parse_h16();
																									if (result6 !== null) result5 = [result5, result6];
																									else {
																										result5 = null;
																										pos = pos2;
																									}
																								} else {
																									result5 = null;
																									pos = pos2;
																								}
																								result5 = result5 !== null ? result5 : "";
																								if (result5 !== null) {
																									pos2 = pos;
																									if (input.charCodeAt(pos) === 58) {
																										result6 = ":";
																										pos++;
																									} else {
																										result6 = null;
																										if (reportFailures === 0) matchFailed("\":\"");
																									}
																									if (result6 !== null) {
																										result7 = parse_h16();
																										if (result7 !== null) result6 = [result6, result7];
																										else {
																											result6 = null;
																											pos = pos2;
																										}
																									} else {
																										result6 = null;
																										pos = pos2;
																									}
																									result6 = result6 !== null ? result6 : "";
																									if (result6 !== null) {
																										if (input.substr(pos, 2) === "::") {
																											result7 = "::";
																											pos += 2;
																										} else {
																											result7 = null;
																											if (reportFailures === 0) matchFailed("\"::\"");
																										}
																										if (result7 !== null) result0 = [
																											result0,
																											result1,
																											result2,
																											result3,
																											result4,
																											result5,
																											result6,
																											result7
																										];
																										else {
																											result0 = null;
																											pos = pos1;
																										}
																									} else {
																										result0 = null;
																										pos = pos1;
																									}
																								} else {
																									result0 = null;
																									pos = pos1;
																								}
																							} else {
																								result0 = null;
																								pos = pos1;
																							}
																						} else {
																							result0 = null;
																							pos = pos1;
																						}
																					} else {
																						result0 = null;
																						pos = pos1;
																					}
																				} else {
																					result0 = null;
																					pos = pos1;
																				}
																			} else {
																				result0 = null;
																				pos = pos1;
																			}
																		}
																	}
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
					if (result0 !== null) result0 = (function(offset) {
						data.host_type = "IPv6";
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_h16() {
					var result0, result1, result2, result3;
					var pos0 = pos;
					result0 = parse_HEXDIG();
					if (result0 !== null) {
						result1 = parse_HEXDIG();
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) {
							result2 = parse_HEXDIG();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) {
								result3 = parse_HEXDIG();
								result3 = result3 !== null ? result3 : "";
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_ls32() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_h16();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_h16();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					if (result0 === null) result0 = parse_IPv4address();
					return result0;
				}
				function parse_IPv4address() {
					var result0, result1, result2, result3, result4, result5, result6;
					var pos0 = pos, pos1 = pos;
					result0 = parse_dec_octet();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 46) {
							result1 = ".";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\".\"");
						}
						if (result1 !== null) {
							result2 = parse_dec_octet();
							if (result2 !== null) {
								if (input.charCodeAt(pos) === 46) {
									result3 = ".";
									pos++;
								} else {
									result3 = null;
									if (reportFailures === 0) matchFailed("\".\"");
								}
								if (result3 !== null) {
									result4 = parse_dec_octet();
									if (result4 !== null) {
										if (input.charCodeAt(pos) === 46) {
											result5 = ".";
											pos++;
										} else {
											result5 = null;
											if (reportFailures === 0) matchFailed("\".\"");
										}
										if (result5 !== null) {
											result6 = parse_dec_octet();
											if (result6 !== null) result0 = [
												result0,
												result1,
												result2,
												result3,
												result4,
												result5,
												result6
											];
											else {
												result0 = null;
												pos = pos1;
											}
										} else {
											result0 = null;
											pos = pos1;
										}
									} else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						data.host_type = "IPv4";
						return input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_dec_octet() {
					var result0, result1, result2;
					var pos0 = pos;
					if (input.substr(pos, 2) === "25") {
						result0 = "25";
						pos += 2;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"25\"");
					}
					if (result0 !== null) {
						if (/^[0-5]/.test(input.charAt(pos))) {
							result1 = input.charAt(pos);
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("[0-5]");
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					if (result0 === null) {
						pos0 = pos;
						if (input.charCodeAt(pos) === 50) {
							result0 = "2";
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"2\"");
						}
						if (result0 !== null) {
							if (/^[0-4]/.test(input.charAt(pos))) {
								result1 = input.charAt(pos);
								pos++;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("[0-4]");
							}
							if (result1 !== null) {
								result2 = parse_DIGIT();
								if (result2 !== null) result0 = [
									result0,
									result1,
									result2
								];
								else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
						if (result0 === null) {
							pos0 = pos;
							if (input.charCodeAt(pos) === 49) {
								result0 = "1";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"1\"");
							}
							if (result0 !== null) {
								result1 = parse_DIGIT();
								if (result1 !== null) {
									result2 = parse_DIGIT();
									if (result2 !== null) result0 = [
										result0,
										result1,
										result2
									];
									else {
										result0 = null;
										pos = pos0;
									}
								} else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
							if (result0 === null) {
								pos0 = pos;
								if (/^[1-9]/.test(input.charAt(pos))) {
									result0 = input.charAt(pos);
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("[1-9]");
								}
								if (result0 !== null) {
									result1 = parse_DIGIT();
									if (result1 !== null) result0 = [result0, result1];
									else {
										result0 = null;
										pos = pos0;
									}
								} else {
									result0 = null;
									pos = pos0;
								}
								if (result0 === null) result0 = parse_DIGIT();
							}
						}
					}
					return result0;
				}
				function parse_port() {
					var result0, result1, result2, result3, result4;
					var pos0 = pos, pos1 = pos;
					result0 = parse_DIGIT();
					result0 = result0 !== null ? result0 : "";
					if (result0 !== null) {
						result1 = parse_DIGIT();
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) {
							result2 = parse_DIGIT();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) {
								result3 = parse_DIGIT();
								result3 = result3 !== null ? result3 : "";
								if (result3 !== null) {
									result4 = parse_DIGIT();
									result4 = result4 !== null ? result4 : "";
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, port) {
						port = parseInt(port.join(""));
						data.port = port;
						return port;
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_uri_parameters() {
					var result0, result1, result2;
					var pos0;
					result0 = [];
					pos0 = pos;
					if (input.charCodeAt(pos) === 59) {
						result1 = ";";
						pos++;
					} else {
						result1 = null;
						if (reportFailures === 0) matchFailed("\";\"");
					}
					if (result1 !== null) {
						result2 = parse_uri_parameter();
						if (result2 !== null) result1 = [result1, result2];
						else {
							result1 = null;
							pos = pos0;
						}
					} else {
						result1 = null;
						pos = pos0;
					}
					while (result1 !== null) {
						result0.push(result1);
						pos0 = pos;
						if (input.charCodeAt(pos) === 59) {
							result1 = ";";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\";\"");
						}
						if (result1 !== null) {
							result2 = parse_uri_parameter();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos0;
							}
						} else {
							result1 = null;
							pos = pos0;
						}
					}
					return result0;
				}
				function parse_uri_parameter() {
					var result0 = parse_transport_param();
					if (result0 === null) {
						result0 = parse_user_param();
						if (result0 === null) {
							result0 = parse_method_param();
							if (result0 === null) {
								result0 = parse_ttl_param();
								if (result0 === null) {
									result0 = parse_maddr_param();
									if (result0 === null) {
										result0 = parse_lr_param();
										if (result0 === null) result0 = parse_other_param();
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_transport_param() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 10).toLowerCase() === "transport=") {
						result0 = input.substr(pos, 10);
						pos += 10;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"transport=\"");
					}
					if (result0 !== null) {
						if (input.substr(pos, 3).toLowerCase() === "udp") {
							result1 = input.substr(pos, 3);
							pos += 3;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"udp\"");
						}
						if (result1 === null) {
							if (input.substr(pos, 3).toLowerCase() === "tcp") {
								result1 = input.substr(pos, 3);
								pos += 3;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("\"tcp\"");
							}
							if (result1 === null) {
								if (input.substr(pos, 4).toLowerCase() === "sctp") {
									result1 = input.substr(pos, 4);
									pos += 4;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\"sctp\"");
								}
								if (result1 === null) {
									if (input.substr(pos, 3).toLowerCase() === "tls") {
										result1 = input.substr(pos, 3);
										pos += 3;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\"tls\"");
									}
									if (result1 === null) result1 = parse_token();
								}
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, transport) {
						if (!data.uri_params) data.uri_params = {};
						data.uri_params["transport"] = transport.toLowerCase();
					})(pos0, result0[1]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_user_param() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 5).toLowerCase() === "user=") {
						result0 = input.substr(pos, 5);
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"user=\"");
					}
					if (result0 !== null) {
						if (input.substr(pos, 5).toLowerCase() === "phone") {
							result1 = input.substr(pos, 5);
							pos += 5;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"phone\"");
						}
						if (result1 === null) {
							if (input.substr(pos, 2).toLowerCase() === "ip") {
								result1 = input.substr(pos, 2);
								pos += 2;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("\"ip\"");
							}
							if (result1 === null) result1 = parse_token();
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, user) {
						if (!data.uri_params) data.uri_params = {};
						data.uri_params["user"] = user.toLowerCase();
					})(pos0, result0[1]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_method_param() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 7).toLowerCase() === "method=") {
						result0 = input.substr(pos, 7);
						pos += 7;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"method=\"");
					}
					if (result0 !== null) {
						result1 = parse_Method();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, method) {
						if (!data.uri_params) data.uri_params = {};
						data.uri_params["method"] = method;
					})(pos0, result0[1]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_ttl_param() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 4).toLowerCase() === "ttl=") {
						result0 = input.substr(pos, 4);
						pos += 4;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"ttl=\"");
					}
					if (result0 !== null) {
						result1 = parse_ttl();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, ttl) {
						if (!data.params) data.params = {};
						data.params["ttl"] = ttl;
					})(pos0, result0[1]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_maddr_param() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 6).toLowerCase() === "maddr=") {
						result0 = input.substr(pos, 6);
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"maddr=\"");
					}
					if (result0 !== null) {
						result1 = parse_host();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, maddr) {
						if (!data.uri_params) data.uri_params = {};
						data.uri_params["maddr"] = maddr;
					})(pos0, result0[1]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_lr_param() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos, pos2;
					if (input.substr(pos, 2).toLowerCase() === "lr") {
						result0 = input.substr(pos, 2);
						pos += 2;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"lr\"");
					}
					if (result0 !== null) {
						pos2 = pos;
						if (input.charCodeAt(pos) === 61) {
							result1 = "=";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"=\"");
						}
						if (result1 !== null) {
							result2 = parse_token();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos2;
							}
						} else {
							result1 = null;
							pos = pos2;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						if (!data.uri_params) data.uri_params = {};
						data.uri_params["lr"] = void 0;
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_other_param() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_pname();
					if (result0 !== null) {
						pos2 = pos;
						if (input.charCodeAt(pos) === 61) {
							result1 = "=";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"=\"");
						}
						if (result1 !== null) {
							result2 = parse_pvalue();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos2;
							}
						} else {
							result1 = null;
							pos = pos2;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, param, value) {
						if (!data.uri_params) data.uri_params = {};
						if (typeof value === "undefined") value = void 0;
						else value = value[1];
						data.uri_params[param.toLowerCase()] = value;
					})(pos0, result0[0], result0[1]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_pname() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_paramchar();
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_paramchar();
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset, pname) {
						return pname.join("");
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_pvalue() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_paramchar();
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_paramchar();
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset, pvalue) {
						return pvalue.join("");
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_paramchar() {
					var result0 = parse_param_unreserved();
					if (result0 === null) {
						result0 = parse_unreserved();
						if (result0 === null) result0 = parse_escaped();
					}
					return result0;
				}
				function parse_param_unreserved() {
					var result0;
					if (input.charCodeAt(pos) === 91) {
						result0 = "[";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"[\"");
					}
					if (result0 === null) {
						if (input.charCodeAt(pos) === 93) {
							result0 = "]";
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"]\"");
						}
						if (result0 === null) {
							if (input.charCodeAt(pos) === 47) {
								result0 = "/";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"/\"");
							}
							if (result0 === null) {
								if (input.charCodeAt(pos) === 58) {
									result0 = ":";
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\":\"");
								}
								if (result0 === null) {
									if (input.charCodeAt(pos) === 38) {
										result0 = "&";
										pos++;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\"&\"");
									}
									if (result0 === null) {
										if (input.charCodeAt(pos) === 43) {
											result0 = "+";
											pos++;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\"+\"");
										}
										if (result0 === null) {
											if (input.charCodeAt(pos) === 36) {
												result0 = "$";
												pos++;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"$\"");
											}
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_headers() {
					var result0, result1, result2, result3, result4;
					var pos0 = pos, pos1;
					if (input.charCodeAt(pos) === 63) {
						result0 = "?";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"?\"");
					}
					if (result0 !== null) {
						result1 = parse_header();
						if (result1 !== null) {
							result2 = [];
							pos1 = pos;
							if (input.charCodeAt(pos) === 38) {
								result3 = "&";
								pos++;
							} else {
								result3 = null;
								if (reportFailures === 0) matchFailed("\"&\"");
							}
							if (result3 !== null) {
								result4 = parse_header();
								if (result4 !== null) result3 = [result3, result4];
								else {
									result3 = null;
									pos = pos1;
								}
							} else {
								result3 = null;
								pos = pos1;
							}
							while (result3 !== null) {
								result2.push(result3);
								pos1 = pos;
								if (input.charCodeAt(pos) === 38) {
									result3 = "&";
									pos++;
								} else {
									result3 = null;
									if (reportFailures === 0) matchFailed("\"&\"");
								}
								if (result3 !== null) {
									result4 = parse_header();
									if (result4 !== null) result3 = [result3, result4];
									else {
										result3 = null;
										pos = pos1;
									}
								} else {
									result3 = null;
									pos = pos1;
								}
							}
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_header() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_hname();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 61) {
							result1 = "=";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"=\"");
						}
						if (result1 !== null) {
							result2 = parse_hvalue();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, hname, hvalue) {
						hname = hname.join("").toLowerCase();
						hvalue = hvalue.join("");
						if (!data.uri_headers) data.uri_headers = {};
						if (!data.uri_headers[hname]) data.uri_headers[hname] = [hvalue];
						else data.uri_headers[hname].push(hvalue);
					})(pos0, result0[0], result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_hname() {
					var result0, result1 = parse_hnv_unreserved();
					if (result1 === null) {
						result1 = parse_unreserved();
						if (result1 === null) result1 = parse_escaped();
					}
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_hnv_unreserved();
							if (result1 === null) {
								result1 = parse_unreserved();
								if (result1 === null) result1 = parse_escaped();
							}
						}
					} else result0 = null;
					return result0;
				}
				function parse_hvalue() {
					var result0 = [], result1 = parse_hnv_unreserved();
					if (result1 === null) {
						result1 = parse_unreserved();
						if (result1 === null) result1 = parse_escaped();
					}
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_hnv_unreserved();
						if (result1 === null) {
							result1 = parse_unreserved();
							if (result1 === null) result1 = parse_escaped();
						}
					}
					return result0;
				}
				function parse_hnv_unreserved() {
					var result0;
					if (input.charCodeAt(pos) === 91) {
						result0 = "[";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"[\"");
					}
					if (result0 === null) {
						if (input.charCodeAt(pos) === 93) {
							result0 = "]";
							pos++;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"]\"");
						}
						if (result0 === null) {
							if (input.charCodeAt(pos) === 47) {
								result0 = "/";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"/\"");
							}
							if (result0 === null) {
								if (input.charCodeAt(pos) === 63) {
									result0 = "?";
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"?\"");
								}
								if (result0 === null) {
									if (input.charCodeAt(pos) === 58) {
										result0 = ":";
										pos++;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\":\"");
									}
									if (result0 === null) {
										if (input.charCodeAt(pos) === 43) {
											result0 = "+";
											pos++;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\"+\"");
										}
										if (result0 === null) {
											if (input.charCodeAt(pos) === 36) {
												result0 = "$";
												pos++;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"$\"");
											}
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_Request_Response() {
					var result0 = parse_Status_Line();
					if (result0 === null) result0 = parse_Request_Line();
					return result0;
				}
				function parse_Request_Line() {
					var result0, result1, result2, result3, result4;
					var pos0 = pos;
					result0 = parse_Method();
					if (result0 !== null) {
						result1 = parse_SP();
						if (result1 !== null) {
							result2 = parse_Request_URI();
							if (result2 !== null) {
								result3 = parse_SP();
								if (result3 !== null) {
									result4 = parse_SIP_Version();
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos0;
									}
								} else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Request_URI() {
					var result0 = parse_SIP_URI();
					if (result0 === null) result0 = parse_absoluteURI();
					return result0;
				}
				function parse_absoluteURI() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_scheme();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 58) {
							result1 = ":";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\":\"");
						}
						if (result1 !== null) {
							result2 = parse_hier_part();
							if (result2 === null) result2 = parse_opaque_part();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_hier_part() {
					var result0, result1, result2;
					var pos0 = pos, pos1;
					result0 = parse_net_path();
					if (result0 === null) result0 = parse_abs_path();
					if (result0 !== null) {
						pos1 = pos;
						if (input.charCodeAt(pos) === 63) {
							result1 = "?";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"?\"");
						}
						if (result1 !== null) {
							result2 = parse_query();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos1;
							}
						} else {
							result1 = null;
							pos = pos1;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_net_path() {
					var result0, result1, result2;
					var pos0 = pos;
					if (input.substr(pos, 2) === "//") {
						result0 = "//";
						pos += 2;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"//\"");
					}
					if (result0 !== null) {
						result1 = parse_authority();
						if (result1 !== null) {
							result2 = parse_abs_path();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_abs_path() {
					var result0, result1;
					var pos0 = pos;
					if (input.charCodeAt(pos) === 47) {
						result0 = "/";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"/\"");
					}
					if (result0 !== null) {
						result1 = parse_path_segments();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_opaque_part() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_uric_no_slash();
					if (result0 !== null) {
						result1 = [];
						result2 = parse_uric();
						while (result2 !== null) {
							result1.push(result2);
							result2 = parse_uric();
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_uric() {
					var result0 = parse_reserved();
					if (result0 === null) {
						result0 = parse_unreserved();
						if (result0 === null) result0 = parse_escaped();
					}
					return result0;
				}
				function parse_uric_no_slash() {
					var result0 = parse_unreserved();
					if (result0 === null) {
						result0 = parse_escaped();
						if (result0 === null) {
							if (input.charCodeAt(pos) === 59) {
								result0 = ";";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\";\"");
							}
							if (result0 === null) {
								if (input.charCodeAt(pos) === 63) {
									result0 = "?";
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"?\"");
								}
								if (result0 === null) {
									if (input.charCodeAt(pos) === 58) {
										result0 = ":";
										pos++;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\":\"");
									}
									if (result0 === null) {
										if (input.charCodeAt(pos) === 64) {
											result0 = "@";
											pos++;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\"@\"");
										}
										if (result0 === null) {
											if (input.charCodeAt(pos) === 38) {
												result0 = "&";
												pos++;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"&\"");
											}
											if (result0 === null) {
												if (input.charCodeAt(pos) === 61) {
													result0 = "=";
													pos++;
												} else {
													result0 = null;
													if (reportFailures === 0) matchFailed("\"=\"");
												}
												if (result0 === null) {
													if (input.charCodeAt(pos) === 43) {
														result0 = "+";
														pos++;
													} else {
														result0 = null;
														if (reportFailures === 0) matchFailed("\"+\"");
													}
													if (result0 === null) {
														if (input.charCodeAt(pos) === 36) {
															result0 = "$";
															pos++;
														} else {
															result0 = null;
															if (reportFailures === 0) matchFailed("\"$\"");
														}
														if (result0 === null) {
															if (input.charCodeAt(pos) === 44) {
																result0 = ",";
																pos++;
															} else {
																result0 = null;
																if (reportFailures === 0) matchFailed("\",\"");
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_path_segments() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_segment();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						if (input.charCodeAt(pos) === 47) {
							result2 = "/";
							pos++;
						} else {
							result2 = null;
							if (reportFailures === 0) matchFailed("\"/\"");
						}
						if (result2 !== null) {
							result3 = parse_segment();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							if (input.charCodeAt(pos) === 47) {
								result2 = "/";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"/\"");
							}
							if (result2 !== null) {
								result3 = parse_segment();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_segment() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = [];
					result1 = parse_pchar();
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_pchar();
					}
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						if (input.charCodeAt(pos) === 59) {
							result2 = ";";
							pos++;
						} else {
							result2 = null;
							if (reportFailures === 0) matchFailed("\";\"");
						}
						if (result2 !== null) {
							result3 = parse_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							if (input.charCodeAt(pos) === 59) {
								result2 = ";";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\";\"");
							}
							if (result2 !== null) {
								result3 = parse_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_param() {
					var result0 = [], result1 = parse_pchar();
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_pchar();
					}
					return result0;
				}
				function parse_pchar() {
					var result0 = parse_unreserved();
					if (result0 === null) {
						result0 = parse_escaped();
						if (result0 === null) {
							if (input.charCodeAt(pos) === 58) {
								result0 = ":";
								pos++;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\":\"");
							}
							if (result0 === null) {
								if (input.charCodeAt(pos) === 64) {
									result0 = "@";
									pos++;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"@\"");
								}
								if (result0 === null) {
									if (input.charCodeAt(pos) === 38) {
										result0 = "&";
										pos++;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\"&\"");
									}
									if (result0 === null) {
										if (input.charCodeAt(pos) === 61) {
											result0 = "=";
											pos++;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\"=\"");
										}
										if (result0 === null) {
											if (input.charCodeAt(pos) === 43) {
												result0 = "+";
												pos++;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"+\"");
											}
											if (result0 === null) {
												if (input.charCodeAt(pos) === 36) {
													result0 = "$";
													pos++;
												} else {
													result0 = null;
													if (reportFailures === 0) matchFailed("\"$\"");
												}
												if (result0 === null) {
													if (input.charCodeAt(pos) === 44) {
														result0 = ",";
														pos++;
													} else {
														result0 = null;
														if (reportFailures === 0) matchFailed("\",\"");
													}
												}
											}
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_scheme() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_ALPHA();
					if (result0 !== null) {
						result1 = [];
						result2 = parse_ALPHA();
						if (result2 === null) {
							result2 = parse_DIGIT();
							if (result2 === null) {
								if (input.charCodeAt(pos) === 43) {
									result2 = "+";
									pos++;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"+\"");
								}
								if (result2 === null) {
									if (input.charCodeAt(pos) === 45) {
										result2 = "-";
										pos++;
									} else {
										result2 = null;
										if (reportFailures === 0) matchFailed("\"-\"");
									}
									if (result2 === null) {
										if (input.charCodeAt(pos) === 46) {
											result2 = ".";
											pos++;
										} else {
											result2 = null;
											if (reportFailures === 0) matchFailed("\".\"");
										}
									}
								}
							}
						}
						while (result2 !== null) {
							result1.push(result2);
							result2 = parse_ALPHA();
							if (result2 === null) {
								result2 = parse_DIGIT();
								if (result2 === null) {
									if (input.charCodeAt(pos) === 43) {
										result2 = "+";
										pos++;
									} else {
										result2 = null;
										if (reportFailures === 0) matchFailed("\"+\"");
									}
									if (result2 === null) {
										if (input.charCodeAt(pos) === 45) {
											result2 = "-";
											pos++;
										} else {
											result2 = null;
											if (reportFailures === 0) matchFailed("\"-\"");
										}
										if (result2 === null) {
											if (input.charCodeAt(pos) === 46) {
												result2 = ".";
												pos++;
											} else {
												result2 = null;
												if (reportFailures === 0) matchFailed("\".\"");
											}
										}
									}
								}
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						data.scheme = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_authority() {
					var result0 = parse_srvr();
					if (result0 === null) result0 = parse_reg_name();
					return result0;
				}
				function parse_srvr() {
					var result0, result1;
					var pos0 = pos, pos1 = pos;
					result0 = parse_userinfo();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 64) {
							result1 = "@";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"@\"");
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					result0 = result0 !== null ? result0 : "";
					if (result0 !== null) {
						result1 = parse_hostport();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					result0 = result0 !== null ? result0 : "";
					return result0;
				}
				function parse_reg_name() {
					var result0, result1 = parse_unreserved();
					if (result1 === null) {
						result1 = parse_escaped();
						if (result1 === null) {
							if (input.charCodeAt(pos) === 36) {
								result1 = "$";
								pos++;
							} else {
								result1 = null;
								if (reportFailures === 0) matchFailed("\"$\"");
							}
							if (result1 === null) {
								if (input.charCodeAt(pos) === 44) {
									result1 = ",";
									pos++;
								} else {
									result1 = null;
									if (reportFailures === 0) matchFailed("\",\"");
								}
								if (result1 === null) {
									if (input.charCodeAt(pos) === 59) {
										result1 = ";";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\";\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 58) {
											result1 = ":";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\":\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 64) {
												result1 = "@";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\"@\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 38) {
													result1 = "&";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\"&\"");
												}
												if (result1 === null) {
													if (input.charCodeAt(pos) === 61) {
														result1 = "=";
														pos++;
													} else {
														result1 = null;
														if (reportFailures === 0) matchFailed("\"=\"");
													}
													if (result1 === null) {
														if (input.charCodeAt(pos) === 43) {
															result1 = "+";
															pos++;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"+\"");
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_unreserved();
							if (result1 === null) {
								result1 = parse_escaped();
								if (result1 === null) {
									if (input.charCodeAt(pos) === 36) {
										result1 = "$";
										pos++;
									} else {
										result1 = null;
										if (reportFailures === 0) matchFailed("\"$\"");
									}
									if (result1 === null) {
										if (input.charCodeAt(pos) === 44) {
											result1 = ",";
											pos++;
										} else {
											result1 = null;
											if (reportFailures === 0) matchFailed("\",\"");
										}
										if (result1 === null) {
											if (input.charCodeAt(pos) === 59) {
												result1 = ";";
												pos++;
											} else {
												result1 = null;
												if (reportFailures === 0) matchFailed("\";\"");
											}
											if (result1 === null) {
												if (input.charCodeAt(pos) === 58) {
													result1 = ":";
													pos++;
												} else {
													result1 = null;
													if (reportFailures === 0) matchFailed("\":\"");
												}
												if (result1 === null) {
													if (input.charCodeAt(pos) === 64) {
														result1 = "@";
														pos++;
													} else {
														result1 = null;
														if (reportFailures === 0) matchFailed("\"@\"");
													}
													if (result1 === null) {
														if (input.charCodeAt(pos) === 38) {
															result1 = "&";
															pos++;
														} else {
															result1 = null;
															if (reportFailures === 0) matchFailed("\"&\"");
														}
														if (result1 === null) {
															if (input.charCodeAt(pos) === 61) {
																result1 = "=";
																pos++;
															} else {
																result1 = null;
																if (reportFailures === 0) matchFailed("\"=\"");
															}
															if (result1 === null) {
																if (input.charCodeAt(pos) === 43) {
																	result1 = "+";
																	pos++;
																} else {
																	result1 = null;
																	if (reportFailures === 0) matchFailed("\"+\"");
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					} else result0 = null;
					return result0;
				}
				function parse_query() {
					var result0 = [], result1 = parse_uric();
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_uric();
					}
					return result0;
				}
				function parse_SIP_Version() {
					var result0, result1, result2, result3, result4, result5;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 3).toLowerCase() === "sip") {
						result0 = input.substr(pos, 3);
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"SIP\"");
					}
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 47) {
							result1 = "/";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"/\"");
						}
						if (result1 !== null) {
							result3 = parse_DIGIT();
							if (result3 !== null) {
								result2 = [];
								while (result3 !== null) {
									result2.push(result3);
									result3 = parse_DIGIT();
								}
							} else result2 = null;
							if (result2 !== null) {
								if (input.charCodeAt(pos) === 46) {
									result3 = ".";
									pos++;
								} else {
									result3 = null;
									if (reportFailures === 0) matchFailed("\".\"");
								}
								if (result3 !== null) {
									result5 = parse_DIGIT();
									if (result5 !== null) {
										result4 = [];
										while (result5 !== null) {
											result4.push(result5);
											result5 = parse_DIGIT();
										}
									} else result4 = null;
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						data.sip_version = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_INVITEm() {
					var result0;
					if (input.substr(pos, 6) === "INVITE") {
						result0 = "INVITE";
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"INVITE\"");
					}
					return result0;
				}
				function parse_ACKm() {
					var result0;
					if (input.substr(pos, 3) === "ACK") {
						result0 = "ACK";
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"ACK\"");
					}
					return result0;
				}
				function parse_OPTIONSm() {
					var result0;
					if (input.substr(pos, 7) === "OPTIONS") {
						result0 = "OPTIONS";
						pos += 7;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"OPTIONS\"");
					}
					return result0;
				}
				function parse_BYEm() {
					var result0;
					if (input.substr(pos, 3) === "BYE") {
						result0 = "BYE";
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"BYE\"");
					}
					return result0;
				}
				function parse_CANCELm() {
					var result0;
					if (input.substr(pos, 6) === "CANCEL") {
						result0 = "CANCEL";
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"CANCEL\"");
					}
					return result0;
				}
				function parse_REGISTERm() {
					var result0;
					if (input.substr(pos, 8) === "REGISTER") {
						result0 = "REGISTER";
						pos += 8;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"REGISTER\"");
					}
					return result0;
				}
				function parse_SUBSCRIBEm() {
					var result0;
					if (input.substr(pos, 9) === "SUBSCRIBE") {
						result0 = "SUBSCRIBE";
						pos += 9;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"SUBSCRIBE\"");
					}
					return result0;
				}
				function parse_NOTIFYm() {
					var result0;
					if (input.substr(pos, 6) === "NOTIFY") {
						result0 = "NOTIFY";
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"NOTIFY\"");
					}
					return result0;
				}
				function parse_REFERm() {
					var result0;
					if (input.substr(pos, 5) === "REFER") {
						result0 = "REFER";
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"REFER\"");
					}
					return result0;
				}
				function parse_Method() {
					var result0;
					var pos0 = pos;
					result0 = parse_INVITEm();
					if (result0 === null) {
						result0 = parse_ACKm();
						if (result0 === null) {
							result0 = parse_OPTIONSm();
							if (result0 === null) {
								result0 = parse_BYEm();
								if (result0 === null) {
									result0 = parse_CANCELm();
									if (result0 === null) {
										result0 = parse_REGISTERm();
										if (result0 === null) {
											result0 = parse_SUBSCRIBEm();
											if (result0 === null) {
												result0 = parse_NOTIFYm();
												if (result0 === null) {
													result0 = parse_REFERm();
													if (result0 === null) result0 = parse_token();
												}
											}
										}
									}
								}
							}
						}
					}
					if (result0 !== null) result0 = (function(offset) {
						data.method = input.substring(pos, offset);
						return data.method;
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Status_Line() {
					var result0, result1, result2, result3, result4;
					var pos0 = pos;
					result0 = parse_SIP_Version();
					if (result0 !== null) {
						result1 = parse_SP();
						if (result1 !== null) {
							result2 = parse_Status_Code();
							if (result2 !== null) {
								result3 = parse_SP();
								if (result3 !== null) {
									result4 = parse_Reason_Phrase();
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos0;
									}
								} else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Status_Code() {
					var result0;
					var pos0 = pos;
					result0 = parse_extension_code();
					if (result0 !== null) result0 = (function(offset, status_code) {
						data.status_code = parseInt(status_code.join(""));
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_extension_code() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_DIGIT();
					if (result0 !== null) {
						result1 = parse_DIGIT();
						if (result1 !== null) {
							result2 = parse_DIGIT();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Reason_Phrase() {
					var result0, result1;
					var pos0 = pos;
					result0 = [];
					result1 = parse_reserved();
					if (result1 === null) {
						result1 = parse_unreserved();
						if (result1 === null) {
							result1 = parse_escaped();
							if (result1 === null) {
								result1 = parse_UTF8_NONASCII();
								if (result1 === null) {
									result1 = parse_UTF8_CONT();
									if (result1 === null) {
										result1 = parse_SP();
										if (result1 === null) result1 = parse_HTAB();
									}
								}
							}
						}
					}
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_reserved();
						if (result1 === null) {
							result1 = parse_unreserved();
							if (result1 === null) {
								result1 = parse_escaped();
								if (result1 === null) {
									result1 = parse_UTF8_NONASCII();
									if (result1 === null) {
										result1 = parse_UTF8_CONT();
										if (result1 === null) {
											result1 = parse_SP();
											if (result1 === null) result1 = parse_HTAB();
										}
									}
								}
							}
						}
					}
					if (result0 !== null) result0 = (function(offset) {
						data.reason_phrase = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Allow_Events() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_event_type();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_COMMA();
						if (result2 !== null) {
							result3 = parse_event_type();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_event_type();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Call_ID() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_word();
					if (result0 !== null) {
						pos2 = pos;
						if (input.charCodeAt(pos) === 64) {
							result1 = "@";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"@\"");
						}
						if (result1 !== null) {
							result2 = parse_word();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos2;
							}
						} else {
							result1 = null;
							pos = pos2;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						data = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Contact() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1, pos2;
					result0 = parse_STAR();
					if (result0 === null) {
						pos1 = pos;
						result0 = parse_contact_param();
						if (result0 !== null) {
							result1 = [];
							pos2 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_contact_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
							while (result2 !== null) {
								result1.push(result2);
								pos2 = pos;
								result2 = parse_COMMA();
								if (result2 !== null) {
									result3 = parse_contact_param();
									if (result3 !== null) result2 = [result2, result3];
									else {
										result2 = null;
										pos = pos2;
									}
								} else {
									result2 = null;
									pos = pos2;
								}
							}
							if (result1 !== null) result0 = [result0, result1];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					}
					if (result0 !== null) result0 = (function(offset) {
						var idx, length = data.multi_header.length;
						for (idx = 0; idx < length; idx++) if (data.multi_header[idx].parsed === null) {
							data = null;
							break;
						}
						if (data !== null) data = data.multi_header;
						else data = -1;
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_contact_param() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_SIP_URI_noparams();
					if (result0 === null) result0 = parse_name_addr();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_contact_params();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_contact_params();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						var header;
						if (!data.multi_header) data.multi_header = [];
						try {
							header = new NameAddrHeader(data.uri, data.display_name, data.params);
							delete data.uri;
							delete data.display_name;
							delete data.params;
						} catch (e) {
							header = null;
						}
						data.multi_header.push({
							"possition": pos,
							"offset": offset,
							"parsed": header
						});
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_name_addr() {
					var result0, result1, result2, result3;
					var pos0 = pos;
					result0 = parse_display_name();
					result0 = result0 !== null ? result0 : "";
					if (result0 !== null) {
						result1 = parse_LAQUOT();
						if (result1 !== null) {
							result2 = parse_SIP_URI();
							if (result2 !== null) {
								result3 = parse_RAQUOT();
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_display_name() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_LWS();
						if (result2 !== null) {
							result3 = parse_token();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_LWS();
							if (result2 !== null) {
								result3 = parse_token();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 === null) result0 = parse_quoted_string_clean();
					if (result0 !== null) result0 = (function(offset, display_name) {
						if (typeof display_name === "string") data.display_name = display_name;
						else data.display_name = display_name[1].reduce(function(acc, cur) {
							return acc + cur[0] + cur[1];
						}, display_name[0]);
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_contact_params() {
					var result0 = parse_c_p_q();
					if (result0 === null) {
						result0 = parse_c_p_expires();
						if (result0 === null) result0 = parse_generic_param();
					}
					return result0;
				}
				function parse_c_p_q() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 1).toLowerCase() === "q") {
						result0 = input.substr(pos, 1);
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"q\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_qvalue();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, q) {
						if (!data.params) data.params = {};
						data.params["q"] = q;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_c_p_expires() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 7).toLowerCase() === "expires") {
						result0 = input.substr(pos, 7);
						pos += 7;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"expires\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_delta_seconds();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, expires) {
						if (!data.params) data.params = {};
						data.params["expires"] = expires;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_delta_seconds() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_DIGIT();
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_DIGIT();
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset, delta_seconds) {
						return parseInt(delta_seconds.join(""));
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_qvalue() {
					var result0, result1, result2, result3, result4;
					var pos0 = pos, pos1 = pos, pos2;
					if (input.charCodeAt(pos) === 48) {
						result0 = "0";
						pos++;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"0\"");
					}
					if (result0 !== null) {
						pos2 = pos;
						if (input.charCodeAt(pos) === 46) {
							result1 = ".";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\".\"");
						}
						if (result1 !== null) {
							result2 = parse_DIGIT();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) {
								result3 = parse_DIGIT();
								result3 = result3 !== null ? result3 : "";
								if (result3 !== null) {
									result4 = parse_DIGIT();
									result4 = result4 !== null ? result4 : "";
									if (result4 !== null) result1 = [
										result1,
										result2,
										result3,
										result4
									];
									else {
										result1 = null;
										pos = pos2;
									}
								} else {
									result1 = null;
									pos = pos2;
								}
							} else {
								result1 = null;
								pos = pos2;
							}
						} else {
							result1 = null;
							pos = pos2;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						return parseFloat(input.substring(pos, offset));
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_generic_param() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_token();
					if (result0 !== null) {
						pos2 = pos;
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_gen_value();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos2;
							}
						} else {
							result1 = null;
							pos = pos2;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, param, value) {
						if (!data.params) data.params = {};
						if (typeof value === "undefined") value = void 0;
						else value = value[1];
						data.params[param.toLowerCase()] = value;
					})(pos0, result0[0], result0[1]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_gen_value() {
					var result0 = parse_token();
					if (result0 === null) {
						result0 = parse_host();
						if (result0 === null) result0 = parse_quoted_string();
					}
					return result0;
				}
				function parse_Content_Disposition() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_disp_type();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_disp_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_disp_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_disp_type() {
					var result0;
					if (input.substr(pos, 6).toLowerCase() === "render") {
						result0 = input.substr(pos, 6);
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"render\"");
					}
					if (result0 === null) {
						if (input.substr(pos, 7).toLowerCase() === "session") {
							result0 = input.substr(pos, 7);
							pos += 7;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"session\"");
						}
						if (result0 === null) {
							if (input.substr(pos, 4).toLowerCase() === "icon") {
								result0 = input.substr(pos, 4);
								pos += 4;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"icon\"");
							}
							if (result0 === null) {
								if (input.substr(pos, 5).toLowerCase() === "alert") {
									result0 = input.substr(pos, 5);
									pos += 5;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"alert\"");
								}
								if (result0 === null) result0 = parse_token();
							}
						}
					}
					return result0;
				}
				function parse_disp_param() {
					var result0 = parse_handling_param();
					if (result0 === null) result0 = parse_generic_param();
					return result0;
				}
				function parse_handling_param() {
					var result0, result1, result2;
					var pos0 = pos;
					if (input.substr(pos, 8).toLowerCase() === "handling") {
						result0 = input.substr(pos, 8);
						pos += 8;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"handling\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							if (input.substr(pos, 8).toLowerCase() === "optional") {
								result2 = input.substr(pos, 8);
								pos += 8;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"optional\"");
							}
							if (result2 === null) {
								if (input.substr(pos, 8).toLowerCase() === "required") {
									result2 = input.substr(pos, 8);
									pos += 8;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"required\"");
								}
								if (result2 === null) result2 = parse_token();
							}
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Content_Encoding() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_COMMA();
						if (result2 !== null) {
							result3 = parse_token();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_token();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Content_Length() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_DIGIT();
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_DIGIT();
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset, length) {
						data = parseInt(length.join(""));
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Content_Type() {
					var result0;
					var pos0 = pos;
					result0 = parse_media_type();
					if (result0 !== null) result0 = (function(offset) {
						data = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_media_type() {
					var result0, result1, result2, result3, result4, result5;
					var pos0 = pos, pos1;
					result0 = parse_m_type();
					if (result0 !== null) {
						result1 = parse_SLASH();
						if (result1 !== null) {
							result2 = parse_m_subtype();
							if (result2 !== null) {
								result3 = [];
								pos1 = pos;
								result4 = parse_SEMI();
								if (result4 !== null) {
									result5 = parse_m_parameter();
									if (result5 !== null) result4 = [result4, result5];
									else {
										result4 = null;
										pos = pos1;
									}
								} else {
									result4 = null;
									pos = pos1;
								}
								while (result4 !== null) {
									result3.push(result4);
									pos1 = pos;
									result4 = parse_SEMI();
									if (result4 !== null) {
										result5 = parse_m_parameter();
										if (result5 !== null) result4 = [result4, result5];
										else {
											result4 = null;
											pos = pos1;
										}
									} else {
										result4 = null;
										pos = pos1;
									}
								}
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_m_type() {
					var result0 = parse_discrete_type();
					if (result0 === null) result0 = parse_composite_type();
					return result0;
				}
				function parse_discrete_type() {
					var result0;
					if (input.substr(pos, 4).toLowerCase() === "text") {
						result0 = input.substr(pos, 4);
						pos += 4;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"text\"");
					}
					if (result0 === null) {
						if (input.substr(pos, 5).toLowerCase() === "image") {
							result0 = input.substr(pos, 5);
							pos += 5;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"image\"");
						}
						if (result0 === null) {
							if (input.substr(pos, 5).toLowerCase() === "audio") {
								result0 = input.substr(pos, 5);
								pos += 5;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"audio\"");
							}
							if (result0 === null) {
								if (input.substr(pos, 5).toLowerCase() === "video") {
									result0 = input.substr(pos, 5);
									pos += 5;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"video\"");
								}
								if (result0 === null) {
									if (input.substr(pos, 11).toLowerCase() === "application") {
										result0 = input.substr(pos, 11);
										pos += 11;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\"application\"");
									}
									if (result0 === null) result0 = parse_extension_token();
								}
							}
						}
					}
					return result0;
				}
				function parse_composite_type() {
					var result0;
					if (input.substr(pos, 7).toLowerCase() === "message") {
						result0 = input.substr(pos, 7);
						pos += 7;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"message\"");
					}
					if (result0 === null) {
						if (input.substr(pos, 9).toLowerCase() === "multipart") {
							result0 = input.substr(pos, 9);
							pos += 9;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"multipart\"");
						}
						if (result0 === null) result0 = parse_extension_token();
					}
					return result0;
				}
				function parse_extension_token() {
					var result0 = parse_token();
					if (result0 === null) result0 = parse_x_token();
					return result0;
				}
				function parse_x_token() {
					var result0, result1;
					var pos0 = pos;
					if (input.substr(pos, 2).toLowerCase() === "x-") {
						result0 = input.substr(pos, 2);
						pos += 2;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"x-\"");
					}
					if (result0 !== null) {
						result1 = parse_token();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_m_subtype() {
					var result0 = parse_extension_token();
					if (result0 === null) result0 = parse_token();
					return result0;
				}
				function parse_m_parameter() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_m_value();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_m_value() {
					var result0 = parse_token();
					if (result0 === null) result0 = parse_quoted_string();
					return result0;
				}
				function parse_CSeq() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_CSeq_value();
					if (result0 !== null) {
						result1 = parse_LWS();
						if (result1 !== null) {
							result2 = parse_Method();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_CSeq_value() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_DIGIT();
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_DIGIT();
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset, cseq_value) {
						data.value = parseInt(cseq_value.join(""));
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Expires() {
					var result0;
					var pos0 = pos;
					result0 = parse_delta_seconds();
					if (result0 !== null) result0 = (function(offset, expires) {
						data = expires;
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Event() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_event_type();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_generic_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_generic_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, event_type) {
						data.event = event_type.join("").toLowerCase();
					})(pos0, result0[0]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_event_type() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_token_nodot();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						if (input.charCodeAt(pos) === 46) {
							result2 = ".";
							pos++;
						} else {
							result2 = null;
							if (reportFailures === 0) matchFailed("\".\"");
						}
						if (result2 !== null) {
							result3 = parse_token_nodot();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							if (input.charCodeAt(pos) === 46) {
								result2 = ".";
								pos++;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\".\"");
							}
							if (result2 !== null) {
								result3 = parse_token_nodot();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_From() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_SIP_URI_noparams();
					if (result0 === null) result0 = parse_name_addr();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_from_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_from_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						var tag = data.tag;
						try {
							data = new NameAddrHeader(data.uri, data.display_name, data.params);
							if (tag) data.setParam("tag", tag);
						} catch (e) {
							data = -1;
						}
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_from_param() {
					var result0 = parse_tag_param();
					if (result0 === null) result0 = parse_generic_param();
					return result0;
				}
				function parse_tag_param() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 3).toLowerCase() === "tag") {
						result0 = input.substr(pos, 3);
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"tag\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_token();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, tag) {
						data.tag = tag;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Max_Forwards() {
					var result0, result1;
					var pos0 = pos;
					result1 = parse_DIGIT();
					if (result1 !== null) {
						result0 = [];
						while (result1 !== null) {
							result0.push(result1);
							result1 = parse_DIGIT();
						}
					} else result0 = null;
					if (result0 !== null) result0 = (function(offset, forwards) {
						data = parseInt(forwards.join(""));
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Min_Expires() {
					var result0;
					var pos0 = pos;
					result0 = parse_delta_seconds();
					if (result0 !== null) result0 = (function(offset, min_expires) {
						data = min_expires;
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Name_Addr_Header() {
					var result0, result1, result2, result3, result4, result5, result6;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = [];
					result1 = parse_display_name();
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_display_name();
					}
					if (result0 !== null) {
						result1 = parse_LAQUOT();
						if (result1 !== null) {
							result2 = parse_SIP_URI();
							if (result2 !== null) {
								result3 = parse_RAQUOT();
								if (result3 !== null) {
									result4 = [];
									pos2 = pos;
									result5 = parse_SEMI();
									if (result5 !== null) {
										result6 = parse_generic_param();
										if (result6 !== null) result5 = [result5, result6];
										else {
											result5 = null;
											pos = pos2;
										}
									} else {
										result5 = null;
										pos = pos2;
									}
									while (result5 !== null) {
										result4.push(result5);
										pos2 = pos;
										result5 = parse_SEMI();
										if (result5 !== null) {
											result6 = parse_generic_param();
											if (result6 !== null) result5 = [result5, result6];
											else {
												result5 = null;
												pos = pos2;
											}
										} else {
											result5 = null;
											pos = pos2;
										}
									}
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						try {
							data = new NameAddrHeader(data.uri, data.display_name, data.params);
						} catch (e) {
							data = -1;
						}
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Proxy_Authenticate() {
					return parse_challenge();
				}
				function parse_challenge() {
					var result0, result1, result2, result3, result4, result5;
					var pos0 = pos, pos1;
					if (input.substr(pos, 6).toLowerCase() === "digest") {
						result0 = input.substr(pos, 6);
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"Digest\"");
					}
					if (result0 !== null) {
						result1 = parse_LWS();
						if (result1 !== null) {
							result2 = parse_digest_cln();
							if (result2 !== null) {
								result3 = [];
								pos1 = pos;
								result4 = parse_COMMA();
								if (result4 !== null) {
									result5 = parse_digest_cln();
									if (result5 !== null) result4 = [result4, result5];
									else {
										result4 = null;
										pos = pos1;
									}
								} else {
									result4 = null;
									pos = pos1;
								}
								while (result4 !== null) {
									result3.push(result4);
									pos1 = pos;
									result4 = parse_COMMA();
									if (result4 !== null) {
										result5 = parse_digest_cln();
										if (result5 !== null) result4 = [result4, result5];
										else {
											result4 = null;
											pos = pos1;
										}
									} else {
										result4 = null;
										pos = pos1;
									}
								}
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					if (result0 === null) result0 = parse_other_challenge();
					return result0;
				}
				function parse_other_challenge() {
					var result0, result1, result2, result3, result4, result5;
					var pos0 = pos, pos1;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = parse_LWS();
						if (result1 !== null) {
							result2 = parse_auth_param();
							if (result2 !== null) {
								result3 = [];
								pos1 = pos;
								result4 = parse_COMMA();
								if (result4 !== null) {
									result5 = parse_auth_param();
									if (result5 !== null) result4 = [result4, result5];
									else {
										result4 = null;
										pos = pos1;
									}
								} else {
									result4 = null;
									pos = pos1;
								}
								while (result4 !== null) {
									result3.push(result4);
									pos1 = pos;
									result4 = parse_COMMA();
									if (result4 !== null) {
										result5 = parse_auth_param();
										if (result5 !== null) result4 = [result4, result5];
										else {
											result4 = null;
											pos = pos1;
										}
									} else {
										result4 = null;
										pos = pos1;
									}
								}
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_auth_param() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_token();
							if (result2 === null) result2 = parse_quoted_string();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_digest_cln() {
					var result0 = parse_realm();
					if (result0 === null) {
						result0 = parse_domain();
						if (result0 === null) {
							result0 = parse_nonce();
							if (result0 === null) {
								result0 = parse_opaque();
								if (result0 === null) {
									result0 = parse_stale();
									if (result0 === null) {
										result0 = parse_algorithm();
										if (result0 === null) {
											result0 = parse_qop_options();
											if (result0 === null) result0 = parse_auth_param();
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_realm() {
					var result0, result1, result2;
					var pos0 = pos;
					if (input.substr(pos, 5).toLowerCase() === "realm") {
						result0 = input.substr(pos, 5);
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"realm\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_realm_value();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_realm_value() {
					var result0;
					var pos0 = pos;
					result0 = parse_quoted_string_clean();
					if (result0 !== null) result0 = (function(offset, realm) {
						data.realm = realm;
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_domain() {
					var result0, result1, result2, result3, result4, result5, result6;
					var pos0 = pos, pos1;
					if (input.substr(pos, 6).toLowerCase() === "domain") {
						result0 = input.substr(pos, 6);
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"domain\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_LDQUOT();
							if (result2 !== null) {
								result3 = parse_URI();
								if (result3 !== null) {
									result4 = [];
									pos1 = pos;
									result6 = parse_SP();
									if (result6 !== null) {
										result5 = [];
										while (result6 !== null) {
											result5.push(result6);
											result6 = parse_SP();
										}
									} else result5 = null;
									if (result5 !== null) {
										result6 = parse_URI();
										if (result6 !== null) result5 = [result5, result6];
										else {
											result5 = null;
											pos = pos1;
										}
									} else {
										result5 = null;
										pos = pos1;
									}
									while (result5 !== null) {
										result4.push(result5);
										pos1 = pos;
										result6 = parse_SP();
										if (result6 !== null) {
											result5 = [];
											while (result6 !== null) {
												result5.push(result6);
												result6 = parse_SP();
											}
										} else result5 = null;
										if (result5 !== null) {
											result6 = parse_URI();
											if (result6 !== null) result5 = [result5, result6];
											else {
												result5 = null;
												pos = pos1;
											}
										} else {
											result5 = null;
											pos = pos1;
										}
									}
									if (result4 !== null) {
										result5 = parse_RDQUOT();
										if (result5 !== null) result0 = [
											result0,
											result1,
											result2,
											result3,
											result4,
											result5
										];
										else {
											result0 = null;
											pos = pos0;
										}
									} else {
										result0 = null;
										pos = pos0;
									}
								} else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_URI() {
					var result0 = parse_absoluteURI();
					if (result0 === null) result0 = parse_abs_path();
					return result0;
				}
				function parse_nonce() {
					var result0, result1, result2;
					var pos0 = pos;
					if (input.substr(pos, 5).toLowerCase() === "nonce") {
						result0 = input.substr(pos, 5);
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"nonce\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_nonce_value();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_nonce_value() {
					var result0;
					var pos0 = pos;
					result0 = parse_quoted_string_clean();
					if (result0 !== null) result0 = (function(offset, nonce) {
						data.nonce = nonce;
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_opaque() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 6).toLowerCase() === "opaque") {
						result0 = input.substr(pos, 6);
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"opaque\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_quoted_string_clean();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, opaque) {
						data.opaque = opaque;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_stale() {
					var result0, result1, result2;
					var pos0 = pos, pos1;
					if (input.substr(pos, 5).toLowerCase() === "stale") {
						result0 = input.substr(pos, 5);
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"stale\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							pos1 = pos;
							if (input.substr(pos, 4).toLowerCase() === "true") {
								result2 = input.substr(pos, 4);
								pos += 4;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"true\"");
							}
							if (result2 !== null) result2 = (function(offset) {
								data.stale = true;
							})(pos1);
							if (result2 === null) pos = pos1;
							if (result2 === null) {
								pos1 = pos;
								if (input.substr(pos, 5).toLowerCase() === "false") {
									result2 = input.substr(pos, 5);
									pos += 5;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"false\"");
								}
								if (result2 !== null) result2 = (function(offset) {
									data.stale = false;
								})(pos1);
								if (result2 === null) pos = pos1;
							}
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_algorithm() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 9).toLowerCase() === "algorithm") {
						result0 = input.substr(pos, 9);
						pos += 9;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"algorithm\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							if (input.substr(pos, 3).toLowerCase() === "md5") {
								result2 = input.substr(pos, 3);
								pos += 3;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"MD5\"");
							}
							if (result2 === null) {
								if (input.substr(pos, 8).toLowerCase() === "md5-sess") {
									result2 = input.substr(pos, 8);
									pos += 8;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"MD5-sess\"");
								}
								if (result2 === null) result2 = parse_token();
							}
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, algorithm) {
						data.algorithm = algorithm.toUpperCase();
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_qop_options() {
					var result0, result1, result2, result3, result4, result5, result6;
					var pos0 = pos, pos1, pos2;
					if (input.substr(pos, 3).toLowerCase() === "qop") {
						result0 = input.substr(pos, 3);
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"qop\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_LDQUOT();
							if (result2 !== null) {
								pos1 = pos;
								result3 = parse_qop_value();
								if (result3 !== null) {
									result4 = [];
									pos2 = pos;
									if (input.charCodeAt(pos) === 44) {
										result5 = ",";
										pos++;
									} else {
										result5 = null;
										if (reportFailures === 0) matchFailed("\",\"");
									}
									if (result5 !== null) {
										result6 = parse_qop_value();
										if (result6 !== null) result5 = [result5, result6];
										else {
											result5 = null;
											pos = pos2;
										}
									} else {
										result5 = null;
										pos = pos2;
									}
									while (result5 !== null) {
										result4.push(result5);
										pos2 = pos;
										if (input.charCodeAt(pos) === 44) {
											result5 = ",";
											pos++;
										} else {
											result5 = null;
											if (reportFailures === 0) matchFailed("\",\"");
										}
										if (result5 !== null) {
											result6 = parse_qop_value();
											if (result6 !== null) result5 = [result5, result6];
											else {
												result5 = null;
												pos = pos2;
											}
										} else {
											result5 = null;
											pos = pos2;
										}
									}
									if (result4 !== null) result3 = [result3, result4];
									else {
										result3 = null;
										pos = pos1;
									}
								} else {
									result3 = null;
									pos = pos1;
								}
								if (result3 !== null) {
									result4 = parse_RDQUOT();
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos0;
									}
								} else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_qop_value() {
					var result0;
					var pos0 = pos;
					if (input.substr(pos, 8).toLowerCase() === "auth-int") {
						result0 = input.substr(pos, 8);
						pos += 8;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"auth-int\"");
					}
					if (result0 === null) {
						if (input.substr(pos, 4).toLowerCase() === "auth") {
							result0 = input.substr(pos, 4);
							pos += 4;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"auth\"");
						}
						if (result0 === null) result0 = parse_token();
					}
					if (result0 !== null) result0 = (function(offset, qop_value) {
						data.qop || (data.qop = []);
						data.qop.push(qop_value.toLowerCase());
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Proxy_Require() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_COMMA();
						if (result2 !== null) {
							result3 = parse_token();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_token();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Record_Route() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_rec_route();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_COMMA();
						if (result2 !== null) {
							result3 = parse_rec_route();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_rec_route();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						var idx, length = data.multi_header.length;
						for (idx = 0; idx < length; idx++) if (data.multi_header[idx].parsed === null) {
							data = null;
							break;
						}
						if (data !== null) data = data.multi_header;
						else data = -1;
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_rec_route() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_name_addr();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_generic_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_generic_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						var header;
						if (!data.multi_header) data.multi_header = [];
						try {
							header = new NameAddrHeader(data.uri, data.display_name, data.params);
							delete data.uri;
							delete data.display_name;
							delete data.params;
						} catch (e) {
							header = null;
						}
						data.multi_header.push({
							"possition": pos,
							"offset": offset,
							"parsed": header
						});
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Reason() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					if (input.substr(pos, 3).toLowerCase() === "sip") {
						result0 = input.substr(pos, 3);
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"SIP\"");
					}
					if (result0 === null) result0 = parse_token();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_reason_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_reason_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, protocol) {
						data.protocol = protocol.toLowerCase();
						if (!data.params) data.params = {};
						if (data.params.text && data.params.text[0] === "\"") {
							var text = data.params.text;
							data.text = text.substring(1, text.length - 1);
							delete data.params.text;
						}
					})(pos0, result0[0]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_reason_param() {
					var result0 = parse_reason_cause();
					if (result0 === null) result0 = parse_generic_param();
					return result0;
				}
				function parse_reason_cause() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 5).toLowerCase() === "cause") {
						result0 = input.substr(pos, 5);
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"cause\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result3 = parse_DIGIT();
							if (result3 !== null) {
								result2 = [];
								while (result3 !== null) {
									result2.push(result3);
									result3 = parse_DIGIT();
								}
							} else result2 = null;
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, cause) {
						data.cause = parseInt(cause.join(""));
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Require() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_COMMA();
						if (result2 !== null) {
							result3 = parse_token();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_token();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Route() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_route_param();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_COMMA();
						if (result2 !== null) {
							result3 = parse_route_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_route_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_route_param() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_name_addr();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_generic_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_generic_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Subscription_State() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_substate_value();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_subexp_params();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_subexp_params();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_substate_value() {
					var result0;
					var pos0 = pos;
					if (input.substr(pos, 6).toLowerCase() === "active") {
						result0 = input.substr(pos, 6);
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"active\"");
					}
					if (result0 === null) {
						if (input.substr(pos, 7).toLowerCase() === "pending") {
							result0 = input.substr(pos, 7);
							pos += 7;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"pending\"");
						}
						if (result0 === null) {
							if (input.substr(pos, 10).toLowerCase() === "terminated") {
								result0 = input.substr(pos, 10);
								pos += 10;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"terminated\"");
							}
							if (result0 === null) result0 = parse_token();
						}
					}
					if (result0 !== null) result0 = (function(offset) {
						data.state = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_subexp_params() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 6).toLowerCase() === "reason") {
						result0 = input.substr(pos, 6);
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"reason\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_event_reason_value();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, reason) {
						if (typeof reason !== "undefined") data.reason = reason;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					if (result0 === null) {
						pos0 = pos;
						pos1 = pos;
						if (input.substr(pos, 7).toLowerCase() === "expires") {
							result0 = input.substr(pos, 7);
							pos += 7;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"expires\"");
						}
						if (result0 !== null) {
							result1 = parse_EQUAL();
							if (result1 !== null) {
								result2 = parse_delta_seconds();
								if (result2 !== null) result0 = [
									result0,
									result1,
									result2
								];
								else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
						if (result0 !== null) result0 = (function(offset, expires) {
							if (typeof expires !== "undefined") data.expires = expires;
						})(pos0, result0[2]);
						if (result0 === null) pos = pos0;
						if (result0 === null) {
							pos0 = pos;
							pos1 = pos;
							if (input.substr(pos, 11).toLowerCase() === "retry_after") {
								result0 = input.substr(pos, 11);
								pos += 11;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"retry_after\"");
							}
							if (result0 !== null) {
								result1 = parse_EQUAL();
								if (result1 !== null) {
									result2 = parse_delta_seconds();
									if (result2 !== null) result0 = [
										result0,
										result1,
										result2
									];
									else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
							if (result0 !== null) result0 = (function(offset, retry_after) {
								if (typeof retry_after !== "undefined") data.retry_after = retry_after;
							})(pos0, result0[2]);
							if (result0 === null) pos = pos0;
							if (result0 === null) result0 = parse_generic_param();
						}
					}
					return result0;
				}
				function parse_event_reason_value() {
					var result0;
					if (input.substr(pos, 11).toLowerCase() === "deactivated") {
						result0 = input.substr(pos, 11);
						pos += 11;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"deactivated\"");
					}
					if (result0 === null) {
						if (input.substr(pos, 9).toLowerCase() === "probation") {
							result0 = input.substr(pos, 9);
							pos += 9;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"probation\"");
						}
						if (result0 === null) {
							if (input.substr(pos, 8).toLowerCase() === "rejected") {
								result0 = input.substr(pos, 8);
								pos += 8;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"rejected\"");
							}
							if (result0 === null) {
								if (input.substr(pos, 7).toLowerCase() === "timeout") {
									result0 = input.substr(pos, 7);
									pos += 7;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"timeout\"");
								}
								if (result0 === null) {
									if (input.substr(pos, 6).toLowerCase() === "giveup") {
										result0 = input.substr(pos, 6);
										pos += 6;
									} else {
										result0 = null;
										if (reportFailures === 0) matchFailed("\"giveup\"");
									}
									if (result0 === null) {
										if (input.substr(pos, 10).toLowerCase() === "noresource") {
											result0 = input.substr(pos, 10);
											pos += 10;
										} else {
											result0 = null;
											if (reportFailures === 0) matchFailed("\"noresource\"");
										}
										if (result0 === null) {
											if (input.substr(pos, 9).toLowerCase() === "invariant") {
												result0 = input.substr(pos, 9);
												pos += 9;
											} else {
												result0 = null;
												if (reportFailures === 0) matchFailed("\"invariant\"");
											}
											if (result0 === null) result0 = parse_token();
										}
									}
								}
							}
						}
					}
					return result0;
				}
				function parse_Subject() {
					var result0 = parse_TEXT_UTF8_TRIM();
					result0 = result0 !== null ? result0 : "";
					return result0;
				}
				function parse_Supported() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_COMMA();
						if (result2 !== null) {
							result3 = parse_token();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_token();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					result0 = result0 !== null ? result0 : "";
					return result0;
				}
				function parse_To() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_SIP_URI_noparams();
					if (result0 === null) result0 = parse_name_addr();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_to_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_to_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						var tag = data.tag;
						try {
							data = new NameAddrHeader(data.uri, data.display_name, data.params);
							if (tag) data.setParam("tag", tag);
						} catch (e) {
							data = -1;
						}
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_to_param() {
					var result0 = parse_tag_param();
					if (result0 === null) result0 = parse_generic_param();
					return result0;
				}
				function parse_Via() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_via_param();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_COMMA();
						if (result2 !== null) {
							result3 = parse_via_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_COMMA();
							if (result2 !== null) {
								result3 = parse_via_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_via_param() {
					var result0, result1, result2, result3, result4, result5;
					var pos0 = pos, pos1;
					result0 = parse_sent_protocol();
					if (result0 !== null) {
						result1 = parse_LWS();
						if (result1 !== null) {
							result2 = parse_sent_by();
							if (result2 !== null) {
								result3 = [];
								pos1 = pos;
								result4 = parse_SEMI();
								if (result4 !== null) {
									result5 = parse_via_params();
									if (result5 !== null) result4 = [result4, result5];
									else {
										result4 = null;
										pos = pos1;
									}
								} else {
									result4 = null;
									pos = pos1;
								}
								while (result4 !== null) {
									result3.push(result4);
									pos1 = pos;
									result4 = parse_SEMI();
									if (result4 !== null) {
										result5 = parse_via_params();
										if (result5 !== null) result4 = [result4, result5];
										else {
											result4 = null;
											pos = pos1;
										}
									} else {
										result4 = null;
										pos = pos1;
									}
								}
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_via_params() {
					var result0 = parse_via_ttl();
					if (result0 === null) {
						result0 = parse_via_maddr();
						if (result0 === null) {
							result0 = parse_via_received();
							if (result0 === null) {
								result0 = parse_via_branch();
								if (result0 === null) {
									result0 = parse_response_port();
									if (result0 === null) result0 = parse_generic_param();
								}
							}
						}
					}
					return result0;
				}
				function parse_via_ttl() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 3).toLowerCase() === "ttl") {
						result0 = input.substr(pos, 3);
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"ttl\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_ttl();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, via_ttl_value) {
						data.ttl = via_ttl_value;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_via_maddr() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 5).toLowerCase() === "maddr") {
						result0 = input.substr(pos, 5);
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"maddr\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_host();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, via_maddr) {
						data.maddr = via_maddr;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_via_received() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 8).toLowerCase() === "received") {
						result0 = input.substr(pos, 8);
						pos += 8;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"received\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_IPv4address();
							if (result2 === null) result2 = parse_IPv6address();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, via_received) {
						data.received = via_received;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_via_branch() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 6).toLowerCase() === "branch") {
						result0 = input.substr(pos, 6);
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"branch\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_token();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, via_branch) {
						data.branch = via_branch;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_response_port() {
					var result0, result1, result2;
					var pos0 = pos, pos1;
					if (input.substr(pos, 5).toLowerCase() === "rport") {
						result0 = input.substr(pos, 5);
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"rport\"");
					}
					if (result0 !== null) {
						pos1 = pos;
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_rport();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos1;
							}
						} else {
							result1 = null;
							pos = pos1;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_rport() {
					var result0, result1, result2, result3, result4;
					var pos0 = pos, pos1 = pos;
					result0 = parse_DIGIT();
					result0 = result0 !== null ? result0 : "";
					if (result0 !== null) {
						result1 = parse_DIGIT();
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) {
							result2 = parse_DIGIT();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) {
								result3 = parse_DIGIT();
								result3 = result3 !== null ? result3 : "";
								if (result3 !== null) {
									result4 = parse_DIGIT();
									result4 = result4 !== null ? result4 : "";
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, rport) {
						data.rport = parseInt(rport.join(""));
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_sent_protocol() {
					var result0, result1, result2, result3, result4;
					var pos0 = pos;
					result0 = parse_protocol_name();
					if (result0 !== null) {
						result1 = parse_SLASH();
						if (result1 !== null) {
							result2 = parse_token();
							if (result2 !== null) {
								result3 = parse_SLASH();
								if (result3 !== null) {
									result4 = parse_transport();
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos0;
									}
								} else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_protocol_name() {
					var result0;
					var pos0 = pos;
					if (input.substr(pos, 3).toLowerCase() === "sip") {
						result0 = input.substr(pos, 3);
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"SIP\"");
					}
					if (result0 === null) result0 = parse_token();
					if (result0 !== null) result0 = (function(offset, via_protocol) {
						data.protocol = via_protocol;
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_transport() {
					var result0;
					var pos0 = pos;
					if (input.substr(pos, 3).toLowerCase() === "udp") {
						result0 = input.substr(pos, 3);
						pos += 3;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"UDP\"");
					}
					if (result0 === null) {
						if (input.substr(pos, 3).toLowerCase() === "tcp") {
							result0 = input.substr(pos, 3);
							pos += 3;
						} else {
							result0 = null;
							if (reportFailures === 0) matchFailed("\"TCP\"");
						}
						if (result0 === null) {
							if (input.substr(pos, 3).toLowerCase() === "tls") {
								result0 = input.substr(pos, 3);
								pos += 3;
							} else {
								result0 = null;
								if (reportFailures === 0) matchFailed("\"TLS\"");
							}
							if (result0 === null) {
								if (input.substr(pos, 4).toLowerCase() === "sctp") {
									result0 = input.substr(pos, 4);
									pos += 4;
								} else {
									result0 = null;
									if (reportFailures === 0) matchFailed("\"SCTP\"");
								}
								if (result0 === null) result0 = parse_token();
							}
						}
					}
					if (result0 !== null) result0 = (function(offset, via_transport) {
						data.transport = via_transport;
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_sent_by() {
					var result0, result1, result2;
					var pos0 = pos, pos1;
					result0 = parse_via_host();
					if (result0 !== null) {
						pos1 = pos;
						result1 = parse_COLON();
						if (result1 !== null) {
							result2 = parse_via_port();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos1;
							}
						} else {
							result1 = null;
							pos = pos1;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_via_host() {
					var result0;
					var pos0 = pos;
					result0 = parse_IPv4address();
					if (result0 === null) {
						result0 = parse_IPv6reference();
						if (result0 === null) result0 = parse_hostname();
					}
					if (result0 !== null) result0 = (function(offset) {
						data.host = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_via_port() {
					var result0, result1, result2, result3, result4;
					var pos0 = pos, pos1 = pos;
					result0 = parse_DIGIT();
					result0 = result0 !== null ? result0 : "";
					if (result0 !== null) {
						result1 = parse_DIGIT();
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) {
							result2 = parse_DIGIT();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) {
								result3 = parse_DIGIT();
								result3 = result3 !== null ? result3 : "";
								if (result3 !== null) {
									result4 = parse_DIGIT();
									result4 = result4 !== null ? result4 : "";
									if (result4 !== null) result0 = [
										result0,
										result1,
										result2,
										result3,
										result4
									];
									else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, via_sent_by_port) {
						data.port = parseInt(via_sent_by_port.join(""));
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_ttl() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					result0 = parse_DIGIT();
					if (result0 !== null) {
						result1 = parse_DIGIT();
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) {
							result2 = parse_DIGIT();
							result2 = result2 !== null ? result2 : "";
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, ttl) {
						return parseInt(ttl.join(""));
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_WWW_Authenticate() {
					return parse_challenge();
				}
				function parse_Session_Expires() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_s_e_expires();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_s_e_params();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_s_e_params();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_s_e_expires() {
					var result0;
					var pos0 = pos;
					result0 = parse_delta_seconds();
					if (result0 !== null) result0 = (function(offset, expires) {
						data.expires = expires;
					})(pos0, result0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_s_e_params() {
					var result0 = parse_s_e_refresher();
					if (result0 === null) result0 = parse_generic_param();
					return result0;
				}
				function parse_s_e_refresher() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 9).toLowerCase() === "refresher") {
						result0 = input.substr(pos, 9);
						pos += 9;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"refresher\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							if (input.substr(pos, 3).toLowerCase() === "uac") {
								result2 = input.substr(pos, 3);
								pos += 3;
							} else {
								result2 = null;
								if (reportFailures === 0) matchFailed("\"uac\"");
							}
							if (result2 === null) {
								if (input.substr(pos, 3).toLowerCase() === "uas") {
									result2 = input.substr(pos, 3);
									pos += 3;
								} else {
									result2 = null;
									if (reportFailures === 0) matchFailed("\"uas\"");
								}
							}
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, s_e_refresher_value) {
						data.refresher = s_e_refresher_value.toLowerCase();
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_extension_header() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_token();
					if (result0 !== null) {
						result1 = parse_HCOLON();
						if (result1 !== null) {
							result2 = parse_header_value();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_header_value() {
					var result0 = [], result1 = parse_TEXT_UTF8char();
					if (result1 === null) {
						result1 = parse_UTF8_CONT();
						if (result1 === null) result1 = parse_LWS();
					}
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_TEXT_UTF8char();
						if (result1 === null) {
							result1 = parse_UTF8_CONT();
							if (result1 === null) result1 = parse_LWS();
						}
					}
					return result0;
				}
				function parse_message_body() {
					var result0 = [], result1 = parse_OCTET();
					while (result1 !== null) {
						result0.push(result1);
						result1 = parse_OCTET();
					}
					return result0;
				}
				function parse_uuid_URI() {
					var result0, result1;
					var pos0 = pos;
					if (input.substr(pos, 5) === "uuid:") {
						result0 = "uuid:";
						pos += 5;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"uuid:\"");
					}
					if (result0 !== null) {
						result1 = parse_uuid();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_uuid() {
					var result0, result1, result2, result3, result4, result5, result6, result7, result8;
					var pos0 = pos, pos1 = pos;
					result0 = parse_hex8();
					if (result0 !== null) {
						if (input.charCodeAt(pos) === 45) {
							result1 = "-";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"-\"");
						}
						if (result1 !== null) {
							result2 = parse_hex4();
							if (result2 !== null) {
								if (input.charCodeAt(pos) === 45) {
									result3 = "-";
									pos++;
								} else {
									result3 = null;
									if (reportFailures === 0) matchFailed("\"-\"");
								}
								if (result3 !== null) {
									result4 = parse_hex4();
									if (result4 !== null) {
										if (input.charCodeAt(pos) === 45) {
											result5 = "-";
											pos++;
										} else {
											result5 = null;
											if (reportFailures === 0) matchFailed("\"-\"");
										}
										if (result5 !== null) {
											result6 = parse_hex4();
											if (result6 !== null) {
												if (input.charCodeAt(pos) === 45) {
													result7 = "-";
													pos++;
												} else {
													result7 = null;
													if (reportFailures === 0) matchFailed("\"-\"");
												}
												if (result7 !== null) {
													result8 = parse_hex12();
													if (result8 !== null) result0 = [
														result0,
														result1,
														result2,
														result3,
														result4,
														result5,
														result6,
														result7,
														result8
													];
													else {
														result0 = null;
														pos = pos1;
													}
												} else {
													result0 = null;
													pos = pos1;
												}
											} else {
												result0 = null;
												pos = pos1;
											}
										} else {
											result0 = null;
											pos = pos1;
										}
									} else {
										result0 = null;
										pos = pos1;
									}
								} else {
									result0 = null;
									pos = pos1;
								}
							} else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, uuid) {
						data = input.substring(pos + 5, offset);
					})(pos0, result0[0]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_hex4() {
					var result0, result1, result2, result3;
					var pos0 = pos;
					result0 = parse_HEXDIG();
					if (result0 !== null) {
						result1 = parse_HEXDIG();
						if (result1 !== null) {
							result2 = parse_HEXDIG();
							if (result2 !== null) {
								result3 = parse_HEXDIG();
								if (result3 !== null) result0 = [
									result0,
									result1,
									result2,
									result3
								];
								else {
									result0 = null;
									pos = pos0;
								}
							} else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_hex8() {
					var result0, result1;
					var pos0 = pos;
					result0 = parse_hex4();
					if (result0 !== null) {
						result1 = parse_hex4();
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_hex12() {
					var result0, result1, result2;
					var pos0 = pos;
					result0 = parse_hex4();
					if (result0 !== null) {
						result1 = parse_hex4();
						if (result1 !== null) {
							result2 = parse_hex4();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos0;
							}
						} else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_Refer_To() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_SIP_URI_noparams();
					if (result0 === null) result0 = parse_name_addr();
					if (result0 !== null) {
						result1 = [];
						pos2 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_generic_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos2;
							}
						} else {
							result2 = null;
							pos = pos2;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos2 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_generic_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos2;
								}
							} else {
								result2 = null;
								pos = pos2;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						try {
							data = new NameAddrHeader(data.uri, data.display_name, data.params);
						} catch (e) {
							data = -1;
						}
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_Replaces() {
					var result0, result1, result2, result3;
					var pos0 = pos, pos1;
					result0 = parse_call_id();
					if (result0 !== null) {
						result1 = [];
						pos1 = pos;
						result2 = parse_SEMI();
						if (result2 !== null) {
							result3 = parse_replaces_param();
							if (result3 !== null) result2 = [result2, result3];
							else {
								result2 = null;
								pos = pos1;
							}
						} else {
							result2 = null;
							pos = pos1;
						}
						while (result2 !== null) {
							result1.push(result2);
							pos1 = pos;
							result2 = parse_SEMI();
							if (result2 !== null) {
								result3 = parse_replaces_param();
								if (result3 !== null) result2 = [result2, result3];
								else {
									result2 = null;
									pos = pos1;
								}
							} else {
								result2 = null;
								pos = pos1;
							}
						}
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos0;
						}
					} else {
						result0 = null;
						pos = pos0;
					}
					return result0;
				}
				function parse_call_id() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos, pos2;
					result0 = parse_word();
					if (result0 !== null) {
						pos2 = pos;
						if (input.charCodeAt(pos) === 64) {
							result1 = "@";
							pos++;
						} else {
							result1 = null;
							if (reportFailures === 0) matchFailed("\"@\"");
						}
						if (result1 !== null) {
							result2 = parse_word();
							if (result2 !== null) result1 = [result1, result2];
							else {
								result1 = null;
								pos = pos2;
							}
						} else {
							result1 = null;
							pos = pos2;
						}
						result1 = result1 !== null ? result1 : "";
						if (result1 !== null) result0 = [result0, result1];
						else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset) {
						data.call_id = input.substring(pos, offset);
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_replaces_param() {
					var result0 = parse_to_tag();
					if (result0 === null) {
						result0 = parse_from_tag();
						if (result0 === null) {
							result0 = parse_early_flag();
							if (result0 === null) result0 = parse_generic_param();
						}
					}
					return result0;
				}
				function parse_to_tag() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 6) === "to-tag") {
						result0 = "to-tag";
						pos += 6;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"to-tag\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_token();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, to_tag) {
						data.to_tag = to_tag;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_from_tag() {
					var result0, result1, result2;
					var pos0 = pos, pos1 = pos;
					if (input.substr(pos, 8) === "from-tag") {
						result0 = "from-tag";
						pos += 8;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"from-tag\"");
					}
					if (result0 !== null) {
						result1 = parse_EQUAL();
						if (result1 !== null) {
							result2 = parse_token();
							if (result2 !== null) result0 = [
								result0,
								result1,
								result2
							];
							else {
								result0 = null;
								pos = pos1;
							}
						} else {
							result0 = null;
							pos = pos1;
						}
					} else {
						result0 = null;
						pos = pos1;
					}
					if (result0 !== null) result0 = (function(offset, from_tag) {
						data.from_tag = from_tag;
					})(pos0, result0[2]);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function parse_early_flag() {
					var result0;
					var pos0 = pos;
					if (input.substr(pos, 10) === "early-only") {
						result0 = "early-only";
						pos += 10;
					} else {
						result0 = null;
						if (reportFailures === 0) matchFailed("\"early-only\"");
					}
					if (result0 !== null) result0 = (function(offset) {
						data.early_only = true;
					})(pos0);
					if (result0 === null) pos = pos0;
					return result0;
				}
				function cleanupExpected(expected) {
					expected.sort();
					var lastExpected = null;
					var cleanExpected = [];
					for (var i = 0; i < expected.length; i++) if (expected[i] !== lastExpected) {
						cleanExpected.push(expected[i]);
						lastExpected = expected[i];
					}
					return cleanExpected;
				}
				function computeErrorPosition() {
					var line = 1;
					var column = 1;
					var seenCR = false;
					for (var i = 0; i < Math.max(pos, rightmostFailuresPos); i++) {
						var ch = input.charAt(i);
						if (ch === "\n") {
							if (!seenCR) line++;
							column = 1;
							seenCR = false;
						} else if (ch === "\r" || ch === "\u2028" || ch === "\u2029") {
							line++;
							column = 1;
							seenCR = true;
						} else {
							column++;
							seenCR = false;
						}
					}
					return {
						line,
						column
					};
				}
				var URI = require_URI();
				var NameAddrHeader = require_NameAddrHeader();
				var data = {};
				if (parseFunctions[startRule]() === null || pos !== input.length) {
					var offset = Math.max(pos, rightmostFailuresPos);
					var found = offset < input.length ? input.charAt(offset) : null;
					var errorPosition = computeErrorPosition();
					new this.SyntaxError(cleanupExpected(rightmostFailuresExpected), found, offset, errorPosition.line, errorPosition.column);
					return -1;
				}
				return data;
			},
			toSource: function() {
				return this._source;
			}
		};
		result.SyntaxError = function(expected, found, offset, line, column) {
			function buildMessage(expected, found) {
				var expectedHumanized, foundHumanized;
				switch (expected.length) {
					case 0:
						expectedHumanized = "end of input";
						break;
					case 1:
						expectedHumanized = expected[0];
						break;
					default: expectedHumanized = expected.slice(0, expected.length - 1).join(", ") + " or " + expected[expected.length - 1];
				}
				foundHumanized = found ? quote(found) : "end of input";
				return "Expected " + expectedHumanized + " but " + foundHumanized + " found.";
			}
			this.name = "SyntaxError";
			this.expected = expected;
			this.found = found;
			this.message = buildMessage(expected, found);
			this.offset = offset;
			this.line = line;
			this.column = column;
		};
		result.SyntaxError.prototype = Error.prototype;
		return result;
	})();
}));
//#endregion
//#region node_modules/jssip/lib/Utils.js
var require_Utils = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.cloneObject = exports.cloneArray = exports.closeMediaStream = exports.calculateMD5 = exports.getRandomTestNetIP = exports.sipErrorCause = exports.headerize = exports.normalizeTarget = exports.escapeUser = exports.hostType = exports.newUUID = exports.newTag = exports.createRandomToken = exports.hasMethods = exports.isEmpty = exports.isDecimal = exports.isString = exports.isFunction = exports.str_utf8_length = void 0;
	var Constants_1 = require_Constants();
	var Grammar = require_Grammar();
	var URI = require_URI();
	var str_utf8_length = (string) => unescape(encodeURIComponent(string)).length;
	exports.str_utf8_length = str_utf8_length;
	var isFunction = (fn) => {
		if (fn !== void 0) return Object.prototype.toString.call(fn) === "[object Function]" ? true : false;
		else return false;
	};
	exports.isFunction = isFunction;
	var isString = (str) => {
		if (str !== void 0) return Object.prototype.toString.call(str) === "[object String]" ? true : false;
		else return false;
	};
	exports.isString = isString;
	var isDecimal = (num) => !isNaN(num) && parseFloat(num) === parseInt(num, 10);
	exports.isDecimal = isDecimal;
	var isEmpty = (value) => {
		return value === null || value === "" || value === void 0 || Array.isArray(value) && value.length === 0 || typeof value === "number" && isNaN(value);
	};
	exports.isEmpty = isEmpty;
	var hasMethods = function(obj, ...methodNames) {
		for (const methodName of methodNames) if ((0, exports.isFunction)(obj[methodName])) return false;
		return true;
	};
	exports.hasMethods = hasMethods;
	var createRandomToken = (size, base = 32) => {
		let i, r, token = "";
		for (i = 0; i < size; i++) {
			r = Math.random() * base | 0;
			token += r.toString(base);
		}
		return token;
	};
	exports.createRandomToken = createRandomToken;
	var newTag = () => (0, exports.createRandomToken)(10);
	exports.newTag = newTag;
	var newUUID = () => {
		return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
			const r = Math.random() * 16 | 0;
			return (c === "x" ? r : r & 3 | 8).toString(16);
		});
	};
	exports.newUUID = newUUID;
	var hostType = (host) => {
		if (!host) return;
		else {
			const parsed = Grammar.parse(host, "host");
			if (parsed !== -1) return parsed.host_type;
			return;
		}
	};
	exports.hostType = hostType;
	/**
	* Hex-escape a SIP URI user.
	* Don't hex-escape ':' (%3A), '+' (%2B), '?' (%3F"), '/' (%2F).
	*
	* Used by 'normalizeTarget'.
	*/
	var escapeUser = (user) => encodeURIComponent(decodeURIComponent(user)).replace(/%3A/gi, ":").replace(/%2B/gi, "+").replace(/%3F/gi, "?").replace(/%2F/gi, "/");
	exports.escapeUser = escapeUser;
	/**
	* Normalize SIP URI.
	* NOTE: It does not allow a SIP URI without username.
	* Accepts 'sip', 'sips' and 'tel' URIs and convert them into 'sip'.
	* Detects the domain part (if given) and properly hex-escapes the user portion.
	* If the user portion has only 'tel' number symbols the user portion is clean of 'tel' visual separators.
	*/
	var normalizeTarget = (target, domain) => {
		if (!target) return;
		else if (target instanceof URI) return target;
		else if (typeof target === "string") {
			const target_array = target.split("@");
			let target_user;
			let target_domain;
			switch (target_array.length) {
				case 1:
					if (!domain) return;
					target_user = target;
					target_domain = domain;
					break;
				case 2:
					target_user = target_array[0];
					target_domain = target_array[1];
					break;
				default:
					target_user = target_array.slice(0, target_array.length - 1).join("@");
					target_domain = target_array[target_array.length - 1];
			}
			target_user = target_user.replace(/^(sips?|tel):/i, "");
			if (/^[-.()]*\+?[0-9\-.()]+$/.test(target_user)) target_user = target_user.replace(/[-.()]/g, "");
			target = `${Constants_1.SIP}:${(0, exports.escapeUser)(target_user)}@${target_domain}`;
			let uri;
			if (uri = URI.parse(target)) return uri;
			else return;
		} else return;
	};
	exports.normalizeTarget = normalizeTarget;
	var headerize = (string) => {
		const exceptions = {
			"Call-Id": "Call-ID",
			Cseq: "CSeq",
			"Www-Authenticate": "WWW-Authenticate"
		};
		const name = string.toLowerCase().replace(/_/g, "-").split("-");
		let hname = "";
		const parts = name.length;
		let part = 0;
		for (; part < parts; part++) {
			if (part !== 0) hname += "-";
			hname += name[part].charAt(0).toUpperCase() + name[part].substring(1);
		}
		if (exceptions[hname]) hname = exceptions[hname];
		return hname;
	};
	exports.headerize = headerize;
	var sipErrorCause = (status_code) => {
		for (const cause in Constants_1.SIP_ERROR_CAUSES) if (Constants_1.SIP_ERROR_CAUSES[cause].includes(status_code)) return Constants_1.causes[cause];
		return Constants_1.causes.SIP_FAILURE_CODE;
	};
	exports.sipErrorCause = sipErrorCause;
	/**
	* Generate a random Test-Net IP (https://tools.ietf.org/html/rfc5735)
	*/
	var getRandomTestNetIP = () => {
		function getOctet(from, to) {
			return Math.floor(Math.random() * (to - from + 1) + from);
		}
		return `192.0.2.${getOctet(1, 254)}`;
	};
	exports.getRandomTestNetIP = getRandomTestNetIP;
	var calculateMD5 = (string) => {
		function rotateLeft(lValue, iShiftBits) {
			return lValue << iShiftBits | lValue >>> 32 - iShiftBits;
		}
		function addUnsigned(lX, lY) {
			const lX8 = lX & 2147483648;
			const lY8 = lY & 2147483648;
			const lX4 = lX & 1073741824;
			const lY4 = lY & 1073741824;
			const lResult = (lX & 1073741823) + (lY & 1073741823);
			if (lX4 & lY4) return lResult ^ 2147483648 ^ lX8 ^ lY8;
			if (lX4 | lY4) {
				if (lResult & 1073741824) return lResult ^ 3221225472 ^ lX8 ^ lY8;
				else return lResult ^ 1073741824 ^ lX8 ^ lY8;
			} else return lResult ^ lX8 ^ lY8;
		}
		function doF(x, y, z) {
			return x & y | ~x & z;
		}
		function doG(x, y, z) {
			return x & z | y & ~z;
		}
		function doH(x, y, z) {
			return x ^ y ^ z;
		}
		function doI(x, y, z) {
			return y ^ (x | ~z);
		}
		function doFF(a, b, c, d, x, s, ac) {
			a = addUnsigned(a, addUnsigned(addUnsigned(doF(b, c, d), x), ac));
			return addUnsigned(rotateLeft(a, s), b);
		}
		function doGG(a, b, c, d, x, s, ac) {
			a = addUnsigned(a, addUnsigned(addUnsigned(doG(b, c, d), x), ac));
			return addUnsigned(rotateLeft(a, s), b);
		}
		function doHH(a, b, c, d, x, s, ac) {
			a = addUnsigned(a, addUnsigned(addUnsigned(doH(b, c, d), x), ac));
			return addUnsigned(rotateLeft(a, s), b);
		}
		function doII(a, b, c, d, x, s, ac) {
			a = addUnsigned(a, addUnsigned(addUnsigned(doI(b, c, d), x), ac));
			return addUnsigned(rotateLeft(a, s), b);
		}
		function convertToWordArray(str) {
			let lWordCount;
			const lMessageLength = str.length;
			const lNumberOfWords_temp1 = lMessageLength + 8;
			const lNumberOfWords = ((lNumberOfWords_temp1 - lNumberOfWords_temp1 % 64) / 64 + 1) * 16;
			const lWordArray = new Array(lNumberOfWords - 1);
			let lBytePosition = 0;
			let lByteCount = 0;
			while (lByteCount < lMessageLength) {
				lWordCount = (lByteCount - lByteCount % 4) / 4;
				lBytePosition = lByteCount % 4 * 8;
				lWordArray[lWordCount] = (lWordArray[lWordCount] ?? 0) | str.charCodeAt(lByteCount) << lBytePosition;
				lByteCount++;
			}
			lWordCount = (lByteCount - lByteCount % 4) / 4;
			lBytePosition = lByteCount % 4 * 8;
			lWordArray[lWordCount] = (lWordArray[lWordCount] ?? 0) | 128 << lBytePosition;
			lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
			lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
			return lWordArray;
		}
		function wordToHex(lValue) {
			let wordToHexValue = "", wordToHexValue_temp = "", lByte, lCount = 0;
			for (; lCount <= 3; lCount++) {
				lByte = lValue >>> lCount * 8 & 255;
				wordToHexValue_temp = `0${lByte.toString(16)}`;
				wordToHexValue = wordToHexValue + wordToHexValue_temp.substr(wordToHexValue_temp.length - 2, 2);
			}
			return wordToHexValue;
		}
		function utf8Encode(str) {
			let utftext = "";
			for (let n = 0; n < str.length; n++) {
				const c = str.charCodeAt(n);
				if (c < 128) utftext += String.fromCharCode(c);
				else if (c > 127 && c < 2048) {
					utftext += String.fromCharCode(c >> 6 | 192);
					utftext += String.fromCharCode(c & 63 | 128);
				} else {
					utftext += String.fromCharCode(c >> 12 | 224);
					utftext += String.fromCharCode(c >> 6 & 63 | 128);
					utftext += String.fromCharCode(c & 63 | 128);
				}
			}
			return utftext;
		}
		let x = [];
		let k, AA, BB, CC, DD, a, b, c, d;
		const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
		const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
		const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
		const S41 = 6, S42 = 10, S43 = 15, S44 = 21;
		const w = (i) => x[i] ?? 0;
		string = utf8Encode(string);
		x = convertToWordArray(string);
		a = 1732584193;
		b = 4023233417;
		c = 2562383102;
		d = 271733878;
		for (k = 0; k < x.length; k += 16) {
			AA = a;
			BB = b;
			CC = c;
			DD = d;
			a = doFF(a, b, c, d, w(k + 0), S11, 3614090360);
			d = doFF(d, a, b, c, w(k + 1), S12, 3905402710);
			c = doFF(c, d, a, b, w(k + 2), S13, 606105819);
			b = doFF(b, c, d, a, w(k + 3), S14, 3250441966);
			a = doFF(a, b, c, d, w(k + 4), S11, 4118548399);
			d = doFF(d, a, b, c, w(k + 5), S12, 1200080426);
			c = doFF(c, d, a, b, w(k + 6), S13, 2821735955);
			b = doFF(b, c, d, a, w(k + 7), S14, 4249261313);
			a = doFF(a, b, c, d, w(k + 8), S11, 1770035416);
			d = doFF(d, a, b, c, w(k + 9), S12, 2336552879);
			c = doFF(c, d, a, b, w(k + 10), S13, 4294925233);
			b = doFF(b, c, d, a, w(k + 11), S14, 2304563134);
			a = doFF(a, b, c, d, w(k + 12), S11, 1804603682);
			d = doFF(d, a, b, c, w(k + 13), S12, 4254626195);
			c = doFF(c, d, a, b, w(k + 14), S13, 2792965006);
			b = doFF(b, c, d, a, w(k + 15), S14, 1236535329);
			a = doGG(a, b, c, d, w(k + 1), S21, 4129170786);
			d = doGG(d, a, b, c, w(k + 6), S22, 3225465664);
			c = doGG(c, d, a, b, w(k + 11), S23, 643717713);
			b = doGG(b, c, d, a, w(k + 0), S24, 3921069994);
			a = doGG(a, b, c, d, w(k + 5), S21, 3593408605);
			d = doGG(d, a, b, c, w(k + 10), S22, 38016083);
			c = doGG(c, d, a, b, w(k + 15), S23, 3634488961);
			b = doGG(b, c, d, a, w(k + 4), S24, 3889429448);
			a = doGG(a, b, c, d, w(k + 9), S21, 568446438);
			d = doGG(d, a, b, c, w(k + 14), S22, 3275163606);
			c = doGG(c, d, a, b, w(k + 3), S23, 4107603335);
			b = doGG(b, c, d, a, w(k + 8), S24, 1163531501);
			a = doGG(a, b, c, d, w(k + 13), S21, 2850285829);
			d = doGG(d, a, b, c, w(k + 2), S22, 4243563512);
			c = doGG(c, d, a, b, w(k + 7), S23, 1735328473);
			b = doGG(b, c, d, a, w(k + 12), S24, 2368359562);
			a = doHH(a, b, c, d, w(k + 5), S31, 4294588738);
			d = doHH(d, a, b, c, w(k + 8), S32, 2272392833);
			c = doHH(c, d, a, b, w(k + 11), S33, 1839030562);
			b = doHH(b, c, d, a, w(k + 14), S34, 4259657740);
			a = doHH(a, b, c, d, w(k + 1), S31, 2763975236);
			d = doHH(d, a, b, c, w(k + 4), S32, 1272893353);
			c = doHH(c, d, a, b, w(k + 7), S33, 4139469664);
			b = doHH(b, c, d, a, w(k + 10), S34, 3200236656);
			a = doHH(a, b, c, d, w(k + 13), S31, 681279174);
			d = doHH(d, a, b, c, w(k + 0), S32, 3936430074);
			c = doHH(c, d, a, b, w(k + 3), S33, 3572445317);
			b = doHH(b, c, d, a, w(k + 6), S34, 76029189);
			a = doHH(a, b, c, d, w(k + 9), S31, 3654602809);
			d = doHH(d, a, b, c, w(k + 12), S32, 3873151461);
			c = doHH(c, d, a, b, w(k + 15), S33, 530742520);
			b = doHH(b, c, d, a, w(k + 2), S34, 3299628645);
			a = doII(a, b, c, d, w(k + 0), S41, 4096336452);
			d = doII(d, a, b, c, w(k + 7), S42, 1126891415);
			c = doII(c, d, a, b, w(k + 14), S43, 2878612391);
			b = doII(b, c, d, a, w(k + 5), S44, 4237533241);
			a = doII(a, b, c, d, w(k + 12), S41, 1700485571);
			d = doII(d, a, b, c, w(k + 3), S42, 2399980690);
			c = doII(c, d, a, b, w(k + 10), S43, 4293915773);
			b = doII(b, c, d, a, w(k + 1), S44, 2240044497);
			a = doII(a, b, c, d, w(k + 8), S41, 1873313359);
			d = doII(d, a, b, c, w(k + 15), S42, 4264355552);
			c = doII(c, d, a, b, w(k + 6), S43, 2734768916);
			b = doII(b, c, d, a, w(k + 13), S44, 1309151649);
			a = doII(a, b, c, d, w(k + 4), S41, 4149444226);
			d = doII(d, a, b, c, w(k + 11), S42, 3174756917);
			c = doII(c, d, a, b, w(k + 2), S43, 718787259);
			b = doII(b, c, d, a, w(k + 9), S44, 3951481745);
			a = addUnsigned(a, AA);
			b = addUnsigned(b, BB);
			c = addUnsigned(c, CC);
			d = addUnsigned(d, DD);
		}
		return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
	};
	exports.calculateMD5 = calculateMD5;
	var closeMediaStream = (stream) => {
		if (!stream) return;
		try {
			let tracks;
			if (stream.getTracks) {
				tracks = stream.getTracks();
				for (const track of tracks) track.stop();
			} else {
				tracks = stream.getAudioTracks();
				for (const track of tracks) track.stop();
				tracks = stream.getVideoTracks();
				for (const track of tracks) track.stop();
			}
		} catch (error) {
			const legacyStream = stream;
			if (typeof legacyStream.stop === "function" || typeof legacyStream.stop === "object") legacyStream.stop();
		}
	};
	exports.closeMediaStream = closeMediaStream;
	var cloneArray = (array) => {
		return array?.slice() || [];
	};
	exports.cloneArray = cloneArray;
	var cloneObject = (obj, fallback = {}) => {
		return obj && Object.assign({}, obj) || fallback;
	};
	exports.cloneObject = cloneObject;
}));
//#endregion
//#region node_modules/jssip/lib/Logger.js
var require_Logger = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Logger = void 0;
	var debug_1 = require_src();
	var APP_NAME = "JsSIP";
	var Logger = class {
		#debug;
		#warn;
		#error;
		constructor(prefix) {
			if (prefix) {
				this.#debug = (0, debug_1.default)(`${APP_NAME}:${prefix}`);
				this.#warn = (0, debug_1.default)(`${APP_NAME}:WARN:${prefix}`);
				this.#error = (0, debug_1.default)(`${APP_NAME}:ERROR:${prefix}`);
			} else {
				this.#debug = (0, debug_1.default)(APP_NAME);
				this.#warn = (0, debug_1.default)(`${APP_NAME}:WARN`);
				this.#error = (0, debug_1.default)(`${APP_NAME}:ERROR`);
			}
			this.#debug.log = console.info.bind(console);
			this.#warn.log = console.warn.bind(console);
			this.#error.log = console.error.bind(console);
		}
		get debug() {
			return this.#debug;
		}
		get warn() {
			return this.#warn;
		}
		get error() {
			return this.#error;
		}
	};
	exports.Logger = Logger;
}));
//#endregion
//#region node_modules/sdp-transform/lib/grammar.js
var require_grammar = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var grammar = module.exports = {
		v: [{
			name: "version",
			reg: /^(\d*)$/
		}],
		o: [{
			name: "origin",
			reg: /^(\S*) (\d*) (\d*) (\S*) IP(\d) (\S*)/,
			names: [
				"username",
				"sessionId",
				"sessionVersion",
				"netType",
				"ipVer",
				"address"
			],
			format: "%s %s %d %s IP%d %s"
		}],
		s: [{ name: "name" }],
		i: [{ name: "description" }],
		u: [{ name: "uri" }],
		e: [{ name: "email" }],
		p: [{ name: "phone" }],
		z: [{ name: "timezones" }],
		r: [{ name: "repeats" }],
		t: [{
			name: "timing",
			reg: /^(\d*) (\d*)/,
			names: ["start", "stop"],
			format: "%d %d"
		}],
		c: [{
			name: "connection",
			reg: /^IN IP(\d) (\S*)/,
			names: ["version", "ip"],
			format: "IN IP%d %s"
		}],
		b: [{
			push: "bandwidth",
			reg: /^(TIAS|AS|CT|RR|RS):(\d*)/,
			names: ["type", "limit"],
			format: "%s:%s"
		}],
		m: [{
			reg: /^(\w*) (\d*) ([\w/]*)(?: (.*))?/,
			names: [
				"type",
				"port",
				"protocol",
				"payloads"
			],
			format: "%s %d %s %s"
		}],
		a: [
			{
				push: "rtp",
				reg: /^rtpmap:(\d*) ([\w\-.]*)(?:\s*\/(\d*)(?:\s*\/(\S*))?)?/,
				names: [
					"payload",
					"codec",
					"rate",
					"encoding"
				],
				format: function(o) {
					return o.encoding ? "rtpmap:%d %s/%s/%s" : o.rate ? "rtpmap:%d %s/%s" : "rtpmap:%d %s";
				}
			},
			{
				push: "fmtp",
				reg: /^fmtp:(\d*) ([\S| ]*)/,
				names: ["payload", "config"],
				format: "fmtp:%d %s"
			},
			{
				name: "control",
				reg: /^control:(.*)/,
				format: "control:%s"
			},
			{
				name: "rtcp",
				reg: /^rtcp:(\d*)(?: (\S*) IP(\d) (\S*))?/,
				names: [
					"port",
					"netType",
					"ipVer",
					"address"
				],
				format: function(o) {
					return o.address != null ? "rtcp:%d %s IP%d %s" : "rtcp:%d";
				}
			},
			{
				push: "rtcpFbTrrInt",
				reg: /^rtcp-fb:(\*|\d*) trr-int (\d*)/,
				names: ["payload", "value"],
				format: "rtcp-fb:%s trr-int %d"
			},
			{
				push: "rtcpFb",
				reg: /^rtcp-fb:(\*|\d*) ([\w-_]*)(?: ([\w-_]*))?/,
				names: [
					"payload",
					"type",
					"subtype"
				],
				format: function(o) {
					return o.subtype != null ? "rtcp-fb:%s %s %s" : "rtcp-fb:%s %s";
				}
			},
			{
				push: "ext",
				reg: /^extmap:(\d+)(?:\/(\w+))?(?: (urn:ietf:params:rtp-hdrext:encrypt))? (\S*)(?: (\S*))?/,
				names: [
					"value",
					"direction",
					"encrypt-uri",
					"uri",
					"config"
				],
				format: function(o) {
					return "extmap:%d" + (o.direction ? "/%s" : "%v") + (o["encrypt-uri"] ? " %s" : "%v") + " %s" + (o.config ? " %s" : "");
				}
			},
			{
				name: "extmapAllowMixed",
				reg: /^(extmap-allow-mixed)/
			},
			{
				push: "crypto",
				reg: /^crypto:(\d*) ([\w_]*) (\S*)(?: (\S*))?/,
				names: [
					"id",
					"suite",
					"config",
					"sessionConfig"
				],
				format: function(o) {
					return o.sessionConfig != null ? "crypto:%d %s %s %s" : "crypto:%d %s %s";
				}
			},
			{
				name: "setup",
				reg: /^setup:(\w*)/,
				format: "setup:%s"
			},
			{
				name: "connectionType",
				reg: /^connection:(new|existing)/,
				format: "connection:%s"
			},
			{
				name: "mid",
				reg: /^mid:([^\s]*)/,
				format: "mid:%s"
			},
			{
				name: "msid",
				reg: /^msid:(.*)/,
				format: "msid:%s"
			},
			{
				name: "ptime",
				reg: /^ptime:(\d*(?:\.\d*)*)/,
				format: "ptime:%d"
			},
			{
				name: "maxptime",
				reg: /^maxptime:(\d*(?:\.\d*)*)/,
				format: "maxptime:%d"
			},
			{
				name: "direction",
				reg: /^(sendrecv|recvonly|sendonly|inactive)/
			},
			{
				name: "icelite",
				reg: /^(ice-lite)/
			},
			{
				name: "iceUfrag",
				reg: /^ice-ufrag:(\S*)/,
				format: "ice-ufrag:%s"
			},
			{
				name: "icePwd",
				reg: /^ice-pwd:(\S*)/,
				format: "ice-pwd:%s"
			},
			{
				name: "fingerprint",
				reg: /^fingerprint:(\S*) (\S*)/,
				names: ["type", "hash"],
				format: "fingerprint:%s %s"
			},
			{
				push: "candidates",
				reg: /^candidate:(\S*) (\d*) (\S*) (\d*) (\S*) (\d*) typ (\S*)(?: raddr (\S*) rport (\d*))?(?: tcptype (\S*))?(?: generation (\d*))?(?: network-id (\d*))?(?: network-cost (\d*))?/,
				names: [
					"foundation",
					"component",
					"transport",
					"priority",
					"ip",
					"port",
					"type",
					"raddr",
					"rport",
					"tcptype",
					"generation",
					"network-id",
					"network-cost"
				],
				format: function(o) {
					var str = "candidate:%s %d %s %d %s %d typ %s";
					str += o.raddr != null ? " raddr %s rport %d" : "%v%v";
					str += o.tcptype != null ? " tcptype %s" : "%v";
					if (o.generation != null) str += " generation %d";
					str += o["network-id"] != null ? " network-id %d" : "%v";
					str += o["network-cost"] != null ? " network-cost %d" : "%v";
					return str;
				}
			},
			{
				name: "endOfCandidates",
				reg: /^(end-of-candidates)/
			},
			{
				name: "remoteCandidates",
				reg: /^remote-candidates:(.*)/,
				format: "remote-candidates:%s"
			},
			{
				name: "iceOptions",
				reg: /^ice-options:(\S*)/,
				format: "ice-options:%s"
			},
			{
				push: "ssrcs",
				reg: /^ssrc:(\d*) ([\w_-]*)(?::(.*))?/,
				names: [
					"id",
					"attribute",
					"value"
				],
				format: function(o) {
					var str = "ssrc:%d";
					if (o.attribute != null) {
						str += " %s";
						if (o.value != null) str += ":%s";
					}
					return str;
				}
			},
			{
				push: "ssrcGroups",
				reg: /^ssrc-group:([\x21\x23\x24\x25\x26\x27\x2A\x2B\x2D\x2E\w]*) (.*)/,
				names: ["semantics", "ssrcs"],
				format: "ssrc-group:%s %s"
			},
			{
				name: "msidSemantic",
				reg: /^msid-semantic:\s?(\w*) (\S*)/,
				names: ["semantic", "token"],
				format: "msid-semantic: %s %s"
			},
			{
				push: "groups",
				reg: /^group:(\w*) (.*)/,
				names: ["type", "mids"],
				format: "group:%s %s"
			},
			{
				name: "rtcpMux",
				reg: /^(rtcp-mux)/
			},
			{
				name: "rtcpRsize",
				reg: /^(rtcp-rsize)/
			},
			{
				name: "sctpmap",
				reg: /^sctpmap:([\w_/]*) (\S*)(?: (\S*))?/,
				names: [
					"sctpmapNumber",
					"app",
					"maxMessageSize"
				],
				format: function(o) {
					return o.maxMessageSize != null ? "sctpmap:%s %s %s" : "sctpmap:%s %s";
				}
			},
			{
				name: "xGoogleFlag",
				reg: /^x-google-flag:([^\s]*)/,
				format: "x-google-flag:%s"
			},
			{
				push: "rids",
				reg: /^rid:([\d\w]+) (\w+)(?: ([\S| ]*))?/,
				names: [
					"id",
					"direction",
					"params"
				],
				format: function(o) {
					return o.params ? "rid:%s %s %s" : "rid:%s %s";
				}
			},
			{
				push: "imageattrs",
				reg: /* @__PURE__ */ new RegExp("^imageattr:(\\d+|\\*)[\\s\\t]+(send|recv)[\\s\\t]+(\\*|\\[\\S+\\](?:[\\s\\t]+\\[\\S+\\])*)(?:[\\s\\t]+(recv|send)[\\s\\t]+(\\*|\\[\\S+\\](?:[\\s\\t]+\\[\\S+\\])*))?"),
				names: [
					"pt",
					"dir1",
					"attrs1",
					"dir2",
					"attrs2"
				],
				format: function(o) {
					return "imageattr:%s %s %s" + (o.dir2 ? " %s %s" : "");
				}
			},
			{
				name: "simulcast",
				reg: /* @__PURE__ */ new RegExp("^simulcast:(send|recv) ([a-zA-Z0-9\\-_~;,]+)(?:\\s?(send|recv) ([a-zA-Z0-9\\-_~;,]+))?$"),
				names: [
					"dir1",
					"list1",
					"dir2",
					"list2"
				],
				format: function(o) {
					return "simulcast:%s %s" + (o.dir2 ? " %s %s" : "");
				}
			},
			{
				name: "simulcast_03",
				reg: /^simulcast:[\s\t]+([\S+\s\t]+)$/,
				names: ["value"],
				format: "simulcast: %s"
			},
			{
				name: "framerate",
				reg: /^framerate:(\d+(?:$|\.\d+))/,
				format: "framerate:%s"
			},
			{
				name: "sourceFilter",
				reg: /^source-filter: *(excl|incl) (\S*) (IP4|IP6|\*) (\S*) (.*)/,
				names: [
					"filterMode",
					"netType",
					"addressTypes",
					"destAddress",
					"srcList"
				],
				format: "source-filter: %s %s %s %s %s"
			},
			{
				name: "bundleOnly",
				reg: /^(bundle-only)/
			},
			{
				name: "label",
				reg: /^label:(.+)/,
				format: "label:%s"
			},
			{
				name: "sctpPort",
				reg: /^sctp-port:(\d+)$/,
				format: "sctp-port:%s"
			},
			{
				name: "maxMessageSize",
				reg: /^max-message-size:(\d+)$/,
				format: "max-message-size:%s"
			},
			{
				push: "tsRefClocks",
				reg: /^ts-refclk:([^\s=]*)(?:=(\S*))?/,
				names: ["clksrc", "clksrcExt"],
				format: function(o) {
					return "ts-refclk:%s" + (o.clksrcExt != null ? "=%s" : "");
				}
			},
			{
				name: "mediaClk",
				reg: /^mediaclk:(?:id=(\S*))? *([^\s=]*)(?:=(\S*))?(?: *rate=(\d+)\/(\d+))?/,
				names: [
					"id",
					"mediaClockName",
					"mediaClockValue",
					"rateNumerator",
					"rateDenominator"
				],
				format: function(o) {
					var str = "mediaclk:";
					str += o.id != null ? "id=%s %s" : "%v%s";
					str += o.mediaClockValue != null ? "=%s" : "";
					str += o.rateNumerator != null ? " rate=%s" : "";
					str += o.rateDenominator != null ? "/%s" : "";
					return str;
				}
			},
			{
				name: "keywords",
				reg: /^keywds:(.+)$/,
				format: "keywds:%s"
			},
			{
				name: "content",
				reg: /^content:(.+)/,
				format: "content:%s"
			},
			{
				name: "bfcpFloorCtrl",
				reg: /^floorctrl:(c-only|s-only|c-s)/,
				format: "floorctrl:%s"
			},
			{
				name: "bfcpConfId",
				reg: /^confid:(\d+)/,
				format: "confid:%s"
			},
			{
				name: "bfcpUserId",
				reg: /^userid:(\d+)/,
				format: "userid:%s"
			},
			{
				name: "bfcpFloorId",
				reg: /^floorid:(.+) (?:m-stream|mstrm):(.+)/,
				names: ["id", "mStream"],
				format: "floorid:%s mstrm:%s"
			},
			{
				push: "invalid",
				names: ["value"]
			}
		]
	};
	Object.keys(grammar).forEach(function(key) {
		grammar[key].forEach(function(obj) {
			if (!obj.reg) obj.reg = /(.*)/;
			if (!obj.format) obj.format = "%s";
		});
	});
}));
//#endregion
//#region node_modules/sdp-transform/lib/parser.js
var require_parser = /* @__PURE__ */ __commonJSMin(((exports) => {
	var toIntIfInt = function(v) {
		return String(Number(v)) === v ? Number(v) : v;
	};
	var attachProperties = function(match, location, names, rawName) {
		if (rawName && !names) location[rawName] = toIntIfInt(match[1]);
		else for (var i = 0; i < names.length; i += 1) if (match[i + 1] != null) location[names[i]] = toIntIfInt(match[i + 1]);
	};
	var parseReg = function(obj, location, content) {
		var needsBlank = obj.name && obj.names;
		if (obj.push && !location[obj.push]) location[obj.push] = [];
		else if (needsBlank && !location[obj.name]) location[obj.name] = {};
		var keyLocation = obj.push ? {} : needsBlank ? location[obj.name] : location;
		attachProperties(content.match(obj.reg), keyLocation, obj.names, obj.name);
		if (obj.push) location[obj.push].push(keyLocation);
	};
	var grammar = require_grammar();
	var validLine = RegExp.prototype.test.bind(/^([a-z])=(.*)/);
	exports.parse = function(sdp) {
		var session = {}, media = [], location = session;
		sdp.split(/(\r\n|\r|\n)/).filter(validLine).forEach(function(l) {
			var type = l[0];
			var content = l.slice(2);
			if (type === "m") {
				media.push({
					rtp: [],
					fmtp: []
				});
				location = media[media.length - 1];
			}
			for (var j = 0; j < (grammar[type] || []).length; j += 1) {
				var obj = grammar[type][j];
				if (obj.reg.test(content)) return parseReg(obj, location, content);
			}
		});
		session.media = media;
		return session;
	};
	var paramReducer = function(acc, expr) {
		var s = expr.split(/=(.+)/, 2);
		if (s.length === 2) acc[s[0]] = toIntIfInt(s[1]);
		else if (s.length === 1 && expr.length > 1) acc[s[0]] = void 0;
		return acc;
	};
	exports.parseParams = function(str) {
		return str.split(/;\s?/).reduce(paramReducer, {});
	};
	exports.parseFmtpConfig = exports.parseParams;
	exports.parsePayloads = function(str) {
		return str.toString().split(" ").map(Number);
	};
	exports.parseRemoteCandidates = function(str) {
		var candidates = [];
		var parts = str.split(" ").map(toIntIfInt);
		for (var i = 0; i < parts.length; i += 3) candidates.push({
			component: parts[i],
			ip: parts[i + 1],
			port: parts[i + 2]
		});
		return candidates;
	};
	exports.parseImageAttributes = function(str) {
		return str.split(" ").map(function(item) {
			return item.substring(1, item.length - 1).split(",").reduce(paramReducer, {});
		});
	};
	exports.parseSimulcastStreamList = function(str) {
		return str.split(";").map(function(stream) {
			return stream.split(",").map(function(format) {
				var scid, paused = false;
				if (format[0] !== "~") scid = toIntIfInt(format);
				else {
					scid = toIntIfInt(format.substring(1, format.length));
					paused = true;
				}
				return {
					scid,
					paused
				};
			});
		});
	};
}));
//#endregion
//#region node_modules/sdp-transform/lib/writer.js
var require_writer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var grammar = require_grammar();
	var formatRegExp = /%[sdv%]/g;
	var format = function(formatStr) {
		var i = 1;
		var args = arguments;
		var len = args.length;
		return formatStr.replace(formatRegExp, function(x) {
			if (i >= len) return x;
			var arg = args[i];
			i += 1;
			switch (x) {
				case "%%": return "%";
				case "%s": return String(arg);
				case "%d": return Number(arg);
				case "%v": return "";
			}
		});
	};
	var makeLine = function(type, obj, location) {
		var str = obj.format instanceof Function ? obj.format(obj.push ? location : location[obj.name]) : obj.format;
		var args = [type + "=" + str];
		if (obj.names) for (var i = 0; i < obj.names.length; i += 1) {
			var n = obj.names[i];
			if (obj.name) args.push(location[obj.name][n]);
			else args.push(location[obj.names[i]]);
		}
		else args.push(location[obj.name]);
		return format.apply(null, args);
	};
	var defaultOuterOrder = [
		"v",
		"o",
		"s",
		"i",
		"u",
		"e",
		"p",
		"c",
		"b",
		"t",
		"r",
		"z",
		"a"
	];
	var defaultInnerOrder = [
		"i",
		"c",
		"b",
		"a"
	];
	module.exports = function(session, opts) {
		opts = opts || {};
		if (session.version == null) session.version = 0;
		if (session.name == null) session.name = " ";
		session.media.forEach(function(mLine) {
			if (mLine.payloads == null) mLine.payloads = "";
		});
		var outerOrder = opts.outerOrder || defaultOuterOrder;
		var innerOrder = opts.innerOrder || defaultInnerOrder;
		var sdp = [];
		outerOrder.forEach(function(type) {
			grammar[type].forEach(function(obj) {
				if (obj.name in session && session[obj.name] != null) sdp.push(makeLine(type, obj, session));
				else if (obj.push in session && session[obj.push] != null) session[obj.push].forEach(function(el) {
					sdp.push(makeLine(type, obj, el));
				});
			});
		});
		session.media.forEach(function(mLine) {
			sdp.push(makeLine("m", grammar.m[0], mLine));
			innerOrder.forEach(function(type) {
				grammar[type].forEach(function(obj) {
					if (obj.name in mLine && mLine[obj.name] != null) sdp.push(makeLine(type, obj, mLine));
					else if (obj.push in mLine && mLine[obj.push] != null) mLine[obj.push].forEach(function(el) {
						sdp.push(makeLine(type, obj, el));
					});
				});
			});
		});
		return sdp.join("\r\n") + "\r\n";
	};
}));
//#endregion
//#region node_modules/sdp-transform/lib/index.js
var require_lib = /* @__PURE__ */ __commonJSMin(((exports) => {
	var parser = require_parser();
	var writer = require_writer();
	exports.grammar = require_grammar();
	exports.write = writer;
	exports.parse = parser.parse;
	exports.parseParams = parser.parseParams;
	exports.parseFmtpConfig = parser.parseFmtpConfig;
	exports.parsePayloads = parser.parsePayloads;
	exports.parseRemoteCandidates = parser.parseRemoteCandidates;
	exports.parseImageAttributes = parser.parseImageAttributes;
	exports.parseSimulcastStreamList = parser.parseSimulcastStreamList;
}));
//#endregion
//#region node_modules/jssip/lib/SIPMessage.js
var require_SIPMessage = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.IncomingResponse = exports.IncomingRequest = exports.IncomingMessage = exports.InitialOutgoingInviteRequest = exports.OutgoingRequest = void 0;
	var JsSIP_C = require_Constants();
	var Logger_1 = require_Logger();
	var Grammar = require_Grammar();
	var Utils_1 = require_Utils();
	var NameAddrHeader = require_NameAddrHeader();
	var sdp_transform = require_lib();
	var logger = new Logger_1.Logger("SIPMessage");
	/**
	* -param {String} method request method
	* -param {String} ruri request uri
	* -param {UA} ua
	* -param {Object} params parameters that will have priority over ua.configuration parameters:
	* <br>
	*  - cseq, call_id, from_tag, from_uri, from_display_name, to_uri, to_tag, route_set
	* -param {Object} [headers] extra headers
	* -param {String} [body]
	*/
	var OutgoingRequest = class OutgoingRequest {
		ua;
		headers;
		method;
		ruri;
		body;
		extraHeaders;
		to;
		from;
		call_id;
		cseq;
		constructor(method, ruri, ua, params, extraHeaders, body) {
			if (!method || !ruri || !ua) throw new TypeError("missing or invalid \"method\", \"ruri\" or \"ua\" parameter");
			params = params || {};
			this.ua = ua;
			this.headers = {};
			this.method = method;
			this.ruri = ruri;
			this.body = body;
			this.extraHeaders = (0, Utils_1.cloneArray)(extraHeaders);
			if (this.ua.configuration.extra_headers) this.extraHeaders = this.extraHeaders.concat(this.ua.configuration.extra_headers);
			if (params.route_set) this.setHeader("route", params.route_set);
			else if (ua.configuration.use_preloaded_route) this.setHeader("route", `<${ua.transport.sip_uri};lr>`);
			this.setHeader("via", "");
			this.setHeader("max-forwards", JsSIP_C.MAX_FORWARDS);
			const to_uri = params.to_uri || ruri;
			const to_params = params.to_tag ? { tag: params.to_tag } : null;
			const to_display_name = typeof params.to_display_name !== "undefined" ? params.to_display_name : null;
			this.to = new NameAddrHeader(to_uri, to_display_name, to_params);
			this.setHeader("to", this.to.toString());
			const from_uri = params.from_uri || ua.configuration.uri;
			const from_params = { tag: params.from_tag || (0, Utils_1.newTag)() };
			let display_name;
			if (typeof params.from_display_name !== "undefined") display_name = params.from_display_name;
			else if (ua.configuration.display_name) display_name = ua.configuration.display_name;
			else display_name = null;
			this.from = new NameAddrHeader(from_uri, display_name, from_params);
			this.setHeader("from", this.from.toString());
			const call_id = params.call_id || ua.configuration.jssip_id + (0, Utils_1.createRandomToken)(15);
			this.call_id = call_id;
			this.setHeader("call-id", call_id);
			const cseq = params.cseq || Math.floor(Math.random() * 1e4);
			this.cseq = cseq;
			this.setHeader("cseq", `${cseq} ${method}`);
		}
		/**
		* Replace the the given header by the given value.
		* -param {String} name header name
		* -param {String | Array} value header value
		*/
		setHeader(name, value) {
			const regexp = new RegExp(`^\\s*${name}\\s*:`, "i");
			for (let idx = 0; idx < this.extraHeaders.length; idx++) if (regexp.test(this.extraHeaders[idx])) this.extraHeaders.splice(idx, 1);
			this.headers[(0, Utils_1.headerize)(name)] = Array.isArray(value) ? value : [value];
		}
		/**
		* Get the value of the given header name at the given position.
		* -param {String} name header name
		* -returns {String|undefined} Returns the specified header, null if header doesn't exist.
		*/
		getHeader(name) {
			const headers = this.headers[(0, Utils_1.headerize)(name)];
			if (headers) {
				if (headers[0]) return headers[0];
			} else {
				const regexp = new RegExp(`^\\s*${name}\\s*:`, "i");
				for (const header of this.extraHeaders) if (regexp.test(header)) return header.substring(header.indexOf(":") + 1).trim();
			}
		}
		/**
		* Get the header/s of the given name.
		* -param {String} name header name
		* -returns {Array} Array with all the headers of the specified name.
		*/
		getHeaders(name) {
			const headers = this.headers[(0, Utils_1.headerize)(name)];
			const result = [];
			if (headers) {
				for (const header of headers) result.push(header);
				return result;
			} else {
				const regexp = new RegExp(`^\\s*${name}\\s*:`, "i");
				for (const header of this.extraHeaders) if (regexp.test(header)) result.push(header.substring(header.indexOf(":") + 1).trim());
				return result;
			}
		}
		/**
		* Verify the existence of the given header.
		* -param {String} name header name
		* -returns {boolean} true if header with given name exists, false otherwise
		*/
		hasHeader(name) {
			if (this.headers[(0, Utils_1.headerize)(name)]) return true;
			else {
				const regexp = new RegExp(`^\\s*${name}\\s*:`, "i");
				for (const header of this.extraHeaders) if (regexp.test(header)) return true;
			}
			return false;
		}
		/**
		* Parse the current body as a SDP and store the resulting object
		* into this.sdp.
		* -param {Boolean} force: Parse even if this.sdp already exists.
		*
		* Returns this.sdp.
		*/
		parseSDP(force) {
			if (!force && this.sdp) return this.sdp;
			else {
				this.sdp = sdp_transform.parse(this.body || "");
				return this.sdp;
			}
		}
		toString() {
			let msg = `${this.method} ${this.ruri} SIP/2.0\r\n`;
			for (const headerName in this.headers) if (Object.prototype.hasOwnProperty.call(this.headers, headerName)) for (const headerValue of this.headers[headerName]) msg += `${headerName}: ${headerValue}\r\n`;
			for (const header of this.extraHeaders) msg += `${header.trim()}\r\n`;
			const supported = [];
			switch (this.method) {
				case JsSIP_C.REGISTER:
					supported.push("path", "gruu");
					break;
				case JsSIP_C.INVITE:
					if (this.ua.configuration.session_timers) supported.push("timer");
					if (this.ua.contact.pub_gruu || this.ua.contact.temp_gruu) supported.push("gruu");
					supported.push("ice", "replaces");
					break;
				case JsSIP_C.UPDATE:
					if (this.ua.configuration.session_timers) supported.push("timer");
					supported.push("ice");
			}
			supported.push("outbound");
			const userAgent = this.ua.configuration.user_agent || JsSIP_C.USER_AGENT;
			msg += `Allow: ${JsSIP_C.ALLOWED_METHODS}\r\n`;
			msg += `Supported: ${supported}\r\n`;
			msg += `User-Agent: ${userAgent}\r\n`;
			if (this.body) {
				const length = (0, Utils_1.str_utf8_length)(this.body);
				msg += `Content-Length: ${length}\r\n\r\n`;
				msg += this.body;
			} else msg += "Content-Length: 0\r\n\r\n";
			return msg;
		}
		clone() {
			const request = new OutgoingRequest(this.method, this.ruri, this.ua);
			Object.keys(this.headers).forEach((name) => {
				request.headers[name] = this.headers[name].slice();
			});
			request.body = this.body;
			request.extraHeaders = (0, Utils_1.cloneArray)(this.extraHeaders);
			request.to = this.to;
			request.from = this.from;
			request.call_id = this.call_id;
			request.cseq = this.cseq;
			return request;
		}
	};
	exports.OutgoingRequest = OutgoingRequest;
	exports.InitialOutgoingInviteRequest = class InitialOutgoingInviteRequest extends OutgoingRequest {
		transaction = null;
		constructor(ruri, ua, params, extraHeaders, body) {
			super(JsSIP_C.INVITE, ruri, ua, params, extraHeaders, body);
		}
		cancel(reason) {
			this.transaction.cancel(reason);
		}
		clone() {
			const request = new InitialOutgoingInviteRequest(this.ruri, this.ua);
			Object.keys(this.headers).forEach((name) => {
				request.headers[name] = this.headers[name].slice();
			});
			request.body = this.body;
			request.extraHeaders = (0, Utils_1.cloneArray)(this.extraHeaders);
			request.to = this.to;
			request.from = this.from;
			request.call_id = this.call_id;
			request.cseq = this.cseq;
			request.transaction = this.transaction;
			return request;
		}
	};
	var IncomingMessage = class IncomingMessage {
		/**
		* Insert a header of the given name and value into the last position of the
		* given header store.
		*/
		static addHeader(headers, name, value) {
			const header = { raw: value };
			name = (0, Utils_1.headerize)(name);
			const existing = headers[name];
			if (existing) existing.push(header);
			else headers[name] = [header];
		}
		/**
		* Replace the value of the given header by the value.
		*/
		static setHeader(headers, name, value) {
			headers[(0, Utils_1.headerize)(name)] = [{ raw: value }];
		}
		/**
		* Get the value of the given header name at the first position, or undefined
		* if the header field is not present.
		*/
		static getHeader(headers, name) {
			const header = headers[(0, Utils_1.headerize)(name)];
			if (header?.[0]) return header[0].raw;
		}
		/**
		* Get the header/s of the given name.
		*/
		static getHeaders(headers, name) {
			const found = headers[(0, Utils_1.headerize)(name)];
			const result = [];
			if (!found) return [];
			for (const header of found) result.push(header.raw);
			return result;
		}
		/**
		* Verify the existence of the given header.
		*/
		static hasHeader(headers, name) {
			return headers[(0, Utils_1.headerize)(name)] ? true : false;
		}
		/**
		* Parse the given header on the given index, caching the result.
		*/
		/**
		* Parse the given header on the given index, caching the result. Returns
		* undefined if the header field is not present or cannot be parsed.
		*/
		static parseHeader(headers, name, idx = 0) {
			name = (0, Utils_1.headerize)(name);
			const found = headers[name];
			if (!found) {
				logger.debug(`header "${name}" not present`);
				return;
			} else if (idx >= found.length) {
				logger.debug(`not so many "${name}" headers present`);
				return;
			}
			const header = found[idx];
			const value = header.raw;
			if (header.parsed) return header.parsed;
			const parsed = Grammar.parse(value, name.replace(/-/g, "_"));
			if (parsed === -1) {
				found.splice(idx, 1);
				logger.debug(`error parsing "${name}" header field with value "${value}"`);
				return;
			} else {
				header.parsed = parsed;
				return parsed;
			}
		}
		data;
		headers;
		method;
		via;
		via_branch;
		call_id;
		cseq;
		from;
		from_tag;
		to;
		to_tag;
		body;
		sdp;
		session_expires;
		session_expires_refresher;
		refer_to;
		replaces;
		event;
		constructor({ data, headers, method, via, via_branch, call_id, cseq, from, from_tag, to, to_tag, body, session_expires, session_expires_refresher, refer_to, replaces, event }) {
			this.data = data;
			this.headers = headers;
			this.method = method;
			this.via = via;
			this.via_branch = via_branch;
			this.call_id = call_id;
			this.cseq = cseq;
			this.from = from;
			this.from_tag = from_tag;
			this.to = to;
			this.to_tag = to_tag;
			this.body = body;
			this.sdp = null;
			this.session_expires = session_expires;
			this.session_expires_refresher = session_expires_refresher;
			this.refer_to = refer_to;
			this.replaces = replaces;
			this.event = event;
		}
		/**
		* Insert a header of the given name and value into the last position of the
		* header array.
		*/
		addHeader(name, value) {
			IncomingMessage.addHeader(this.headers, name, value);
		}
		/**
		* Get the value of the given header name at the given position.
		*/
		getHeader(name) {
			return IncomingMessage.getHeader(this.headers, name);
		}
		/**
		* Get the header/s of the given name.
		*/
		getHeaders(name) {
			return IncomingMessage.getHeaders(this.headers, name);
		}
		/**
		* Verify the existence of the given header.
		*/
		hasHeader(name) {
			return IncomingMessage.hasHeader(this.headers, name);
		}
		/**
		* Parse the given header on the given index.
		* -param {String} name header name
		* -param {Number} [idx=0] header index
		* -returns {Object|undefined} Parsed header object, undefined if the header
		*  is not present or in case of a parsing error.
		*/
		parseHeader(name, idx = 0) {
			return IncomingMessage.parseHeader(this.headers, name, idx);
		}
		/**
		* Message Header attribute selector. Alias of parseHeader.
		* -param {String} name header name
		* -param {Number} [idx=0] header index
		* -returns {Object|undefined} Parsed header object, undefined if the header
		*  is not present or in case of a parsing error.
		*
		* -example
		* message.s('via',3).port
		*/
		s(name, idx) {
			return this.parseHeader(name, idx);
		}
		/**
		* Replace the value of the given header by the value.
		* -param {String} name header name
		* -param {String} value header value
		*/
		setHeader(name, value) {
			IncomingMessage.setHeader(this.headers, name, value);
		}
		/**
		* Parse the current body as a SDP and store the resulting object
		* into this.sdp.
		* -param {Boolean} force: Parse even if this.sdp already exists.
		*
		* Returns this.sdp.
		*/
		parseSDP(force) {
			if (!force && this.sdp) return this.sdp;
			else {
				this.sdp = sdp_transform.parse(this.body || "");
				return this.sdp;
			}
		}
		toString() {
			return this.data;
		}
	};
	exports.IncomingMessage = IncomingMessage;
	var IncomingRequest = class extends IncomingMessage {
		ua;
		ruri;
		transport;
		server_transaction;
		constructor({ ua, ruri, ...params }) {
			super(params);
			this.ua = ua;
			this.ruri = ruri;
			this.transport = null;
			this.server_transaction = null;
		}
		/**
		* Stateful reply.
		* -param {Number} code status code
		* -param {String} reason reason phrase
		* -param {Object} headers extra headers
		* -param {String} body body
		* -param {Function} [onSuccess] onSuccess callback
		* -param {Function} [onFailure] onFailure callback
		*/
		reply(code, reason, extraHeaders, body, onSuccess, onFailure) {
			const supported = [];
			let to = this.getHeader("To");
			const status_code = code || null;
			reason = reason || null;
			if (!status_code || status_code < 100 || status_code > 699) throw new TypeError(`Invalid status_code: ${status_code}`);
			else if (reason && typeof reason !== "string" && !(reason instanceof String)) throw new TypeError(`Invalid reason_phrase: ${reason}`);
			reason = reason || JsSIP_C.REASON_PHRASE[status_code] || "";
			extraHeaders = (0, Utils_1.cloneArray)(extraHeaders);
			if (this.ua.configuration.extra_headers) extraHeaders = extraHeaders.concat(this.ua.configuration.extra_headers);
			let response = `SIP/2.0 ${status_code} ${reason}\r\n`;
			if (this.method === JsSIP_C.INVITE && status_code > 100 && status_code <= 200) {
				const headers = this.getHeaders("record-route");
				for (const header of headers) response += `Record-Route: ${header}\r\n`;
			}
			const vias = this.getHeaders("via");
			for (const via of vias) response += `Via: ${via}\r\n`;
			if (!this.to_tag && status_code > 100) to += `;tag=${(0, Utils_1.newTag)()}`;
			else if (this.to_tag && !this.to.hasParam("tag")) to += `;tag=${this.to_tag}`;
			response += `To: ${to}\r\n`;
			response += `From: ${this.getHeader("From")}\r\n`;
			response += `Call-ID: ${this.call_id}\r\n`;
			response += `CSeq: ${this.cseq} ${this.method}\r\n`;
			for (const header of extraHeaders) response += `${header.trim()}\r\n`;
			switch (this.method) {
				case JsSIP_C.INVITE:
					if (this.ua.configuration.session_timers) supported.push("timer");
					if (this.ua.contact.pub_gruu || this.ua.contact.temp_gruu) supported.push("gruu");
					supported.push("ice", "replaces");
					break;
				case JsSIP_C.UPDATE:
					if (this.ua.configuration.session_timers) supported.push("timer");
					if (body) supported.push("ice");
					supported.push("replaces");
			}
			supported.push("outbound");
			if (this.method === JsSIP_C.OPTIONS) {
				response += `Allow: ${JsSIP_C.ALLOWED_METHODS}\r\n`;
				response += `Accept: ${JsSIP_C.ACCEPTED_BODY_TYPES}\r\n`;
			} else if (status_code === 405) response += `Allow: ${JsSIP_C.ALLOWED_METHODS}\r\n`;
			else if (status_code === 415) response += `Accept: ${JsSIP_C.ACCEPTED_BODY_TYPES}\r\n`;
			response += `Supported: ${supported}\r\n`;
			if (body) {
				const length = (0, Utils_1.str_utf8_length)(body);
				response += "Content-Type: application/sdp\r\n";
				response += `Content-Length: ${length}\r\n\r\n`;
				response += body;
			} else response += `Content-Length: 0\r\n\r\n`;
			this.server_transaction.receiveResponse(status_code, response, onSuccess, onFailure);
		}
		/**
		* Stateless reply.
		* -param {Number} code status code
		* -param {String} reason reason phrase
		*/
		reply_sl(code = null, reason = null) {
			const vias = this.getHeaders("via");
			if (!code || code < 100 || code > 699) throw new TypeError(`Invalid status_code: ${code}`);
			else if (reason && typeof reason !== "string" && !(reason instanceof String)) throw new TypeError(`Invalid reason_phrase: ${reason}`);
			reason = reason || JsSIP_C.REASON_PHRASE[code] || "";
			let response = `SIP/2.0 ${code} ${reason}\r\n`;
			for (const via of vias) response += `Via: ${via}\r\n`;
			let to = this.getHeader("To");
			if (!this.to_tag && code > 100) to += `;tag=${(0, Utils_1.newTag)()}`;
			else if (this.to_tag && !this.to.hasParam("tag")) to += `;tag=${this.to_tag}`;
			response += `To: ${to}\r\n`;
			response += `From: ${this.getHeader("From")}\r\n`;
			response += `Call-ID: ${this.call_id}\r\n`;
			response += `CSeq: ${this.cseq} ${this.method}\r\n`;
			if (this.ua.configuration.extra_headers) for (const header of this.ua.configuration.extra_headers) response += `${header.trim()}\r\n`;
			response += `Content-Length: 0\r\n\r\n`;
			this.transport.send(response);
		}
	};
	exports.IncomingRequest = IncomingRequest;
	var IncomingResponse = class extends IncomingMessage {
		status_code;
		reason_phrase;
		constructor({ status_code, reason_phrase, ...params }) {
			super(params);
			this.status_code = status_code;
			this.reason_phrase = reason_phrase;
		}
	};
	exports.IncomingResponse = IncomingResponse;
}));
//#endregion
//#region node_modules/jssip/lib/DigestAuthentication.js
var require_DigestAuthentication = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.DigestAuthentication = void 0;
	var Logger_1 = require_Logger();
	var Utils_1 = require_Utils();
	var logger = new Logger_1.Logger("DigestAuthentication");
	var DigestAuthentication = class {
		#credentials;
		#nc = 0;
		#ncHex = "00000000";
		#cnonce;
		#algorithm;
		#realm;
		#nonce;
		#opaque;
		#stale;
		#qop;
		#method;
		#uri;
		#ha1;
		#response;
		constructor(credentials) {
			this.#credentials = credentials;
		}
		/**
		* Get the generated Digest "response" value.
		*
		* NOTE: Exposed for testing purposes only.
		*/
		get response() {
			return this.#response;
		}
		get(parameter) {
			switch (parameter) {
				case "realm": return this.#realm;
				case "ha1": return this.#ha1;
				default:
					logger.warn("get() | cannot get \"%s\" parameter", parameter);
					return;
			}
		}
		/**
		* Performs Digest authentication given a SIP request and the challenge
		* received in a response to that request.
		* Returns true if auth was successfully generated, false otherwise.
		*/
		authenticate({ method, ruri, body }, challenge, cnonce = null) {
			this.#algorithm = challenge.algorithm;
			this.#realm = challenge.realm;
			this.#nonce = challenge.nonce;
			this.#opaque = challenge.opaque;
			this.#stale = challenge.stale;
			if (this.#algorithm) {
				if (this.#algorithm !== "MD5") {
					logger.warn("authenticate() | challenge with Digest algorithm different than \"MD5\", authentication aborted");
					return false;
				}
			} else this.#algorithm = "MD5";
			if (!this.#nonce) {
				logger.warn("authenticate() | challenge without Digest nonce, authentication aborted");
				return false;
			}
			if (!this.#realm) {
				logger.warn("authenticate() | challenge without Digest realm, authentication aborted");
				return false;
			}
			if (!this.#credentials.password) {
				if (!this.#credentials.ha1) {
					logger.warn("authenticate() | no plain SIP password nor ha1 provided, authentication aborted");
					return false;
				}
				if (this.#credentials.realm !== this.#realm) {
					logger.warn("authenticate() | no plain SIP password, and stored `realm` does not match the given `realm`, cannot authenticate [stored:\"%s\", given:\"%s\"]", this.#credentials.realm, this.#realm);
					return false;
				}
			}
			if (challenge.qop) {
				if (challenge.qop.includes("auth-int")) this.#qop = "auth-int";
				else if (challenge.qop.includes("auth")) this.#qop = "auth";
				else {
					logger.warn("authenticate() | challenge without Digest qop different than \"auth\" or \"auth-int\", authentication aborted");
					return false;
				}
			} else this.#qop = void 0;
			this.#method = method;
			this.#uri = ruri;
			this.#cnonce = cnonce || (0, Utils_1.createRandomToken)(12);
			this.#nc += 1;
			const hex = Number(this.#nc).toString(16);
			this.#ncHex = "00000000".substr(0, 8 - hex.length) + hex;
			if (this.#nc === 4294967296) {
				this.#nc = 1;
				this.#ncHex = "00000001";
			}
			if (this.#credentials.password) this.#ha1 = (0, Utils_1.calculateMD5)(`${this.#credentials.username}:${this.#realm}:${this.#credentials.password}`);
			else this.#ha1 = this.#credentials.ha1;
			let a2;
			let ha2;
			if (this.#qop === "auth") {
				a2 = `${this.#method}:${this.#uri}`;
				ha2 = (0, Utils_1.calculateMD5)(a2);
				logger.debug("authenticate() | using qop=auth [a2:\"%s\"]", a2);
				this.#response = (0, Utils_1.calculateMD5)(`${this.#ha1}:${this.#nonce}:${this.#ncHex}:${this.#cnonce}:auth:${ha2}`);
			} else if (this.#qop === "auth-int") {
				a2 = `${this.#method}:${this.#uri}:${(0, Utils_1.calculateMD5)(body ? body : "")}`;
				ha2 = (0, Utils_1.calculateMD5)(a2);
				logger.debug("authenticate() | using qop=auth-int [a2:\"%s\"]", a2);
				this.#response = (0, Utils_1.calculateMD5)(`${this.#ha1}:${this.#nonce}:${this.#ncHex}:${this.#cnonce}:auth-int:${ha2}`);
			} else if (this.#qop === void 0) {
				a2 = `${this.#method}:${this.#uri}`;
				ha2 = (0, Utils_1.calculateMD5)(a2);
				logger.debug("authenticate() | using qop=null [a2:\"%s\"]", a2);
				this.#response = (0, Utils_1.calculateMD5)(`${this.#ha1}:${this.#nonce}:${ha2}`);
			}
			logger.debug("authenticate() | response generated");
			return true;
		}
		/**
		* Return the Proxy-Authorization or WWW-Authorization header value.
		*/
		toString() {
			const auth_params = [];
			if (!this.#response) throw new Error("response field does not exist, cannot generate Authorization header");
			auth_params.push(`algorithm=${this.#algorithm}`);
			auth_params.push(`username="${this.#credentials.username}"`);
			auth_params.push(`realm="${this.#realm}"`);
			auth_params.push(`nonce="${this.#nonce}"`);
			auth_params.push(`uri="${this.#uri}"`);
			auth_params.push(`response="${this.#response}"`);
			if (this.#opaque) auth_params.push(`opaque="${this.#opaque}"`);
			if (this.#qop) {
				auth_params.push(`qop=${this.#qop}`);
				auth_params.push(`cnonce="${this.#cnonce}"`);
				auth_params.push(`nc=${this.#ncHex}`);
			}
			return `Digest ${auth_params.join(", ")}`;
		}
	};
	exports.DigestAuthentication = DigestAuthentication;
}));
//#endregion
//#region node_modules/jssip/lib/Timers.js
var require_Timers = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.PROVISIONAL_RESPONSE_INTERVAL = exports.TIMER_M = exports.TIMER_L = exports.TIMER_K = exports.TIMER_J = exports.TIMER_I = exports.TIMER_H = exports.TIMER_F = exports.TIMER_D = exports.TIMER_B = exports.T4 = exports.T2 = exports.T1 = void 0;
	exports.T1 = 500;
	exports.T2 = 4e3;
	exports.T4 = 5e3;
	exports.TIMER_B = 64 * exports.T1;
	exports.TIMER_D = 0 * exports.T1;
	exports.TIMER_F = 64 * exports.T1;
	exports.TIMER_H = 64 * exports.T1;
	exports.TIMER_I = 0 * exports.T1;
	exports.TIMER_J = 0 * exports.T1;
	exports.TIMER_K = 0 * exports.T4;
	exports.TIMER_L = 64 * exports.T1;
	exports.TIMER_M = 64 * exports.T1;
	exports.PROVISIONAL_RESPONSE_INTERVAL = 6e4;
}));
//#endregion
//#region node_modules/jssip/lib/Transactions.js
var require_Transactions = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.InviteServerTransaction = exports.NonInviteServerTransaction = exports.AckClientTransaction = exports.InviteClientTransaction = exports.NonInviteClientTransaction = exports.Type = exports.Status = void 0;
	exports.checkTransaction = checkTransaction;
	var events_1 = __require("events");
	var JsSIP_C = require_Constants();
	var Logger_1 = require_Logger();
	var SIPMessage = require_SIPMessage();
	var Timers = require_Timers();
	var loggernict = new Logger_1.Logger("NonInviteClientTransaction");
	var loggerict = new Logger_1.Logger("InviteClientTransaction");
	var loggeract = new Logger_1.Logger("AckClientTransaction");
	var loggernist = new Logger_1.Logger("NonInviteServerTransaction");
	var loggerist = new Logger_1.Logger("InviteServerTransaction");
	/**
	* Transaction states.
	*/
	var Status;
	(function(Status) {
		Status[Status["TRYING"] = 1] = "TRYING";
		Status[Status["PROCEEDING"] = 2] = "PROCEEDING";
		Status[Status["CALLING"] = 3] = "CALLING";
		Status[Status["ACCEPTED"] = 4] = "ACCEPTED";
		Status[Status["COMPLETED"] = 5] = "COMPLETED";
		Status[Status["TERMINATED"] = 6] = "TERMINATED";
		Status[Status["CONFIRMED"] = 7] = "CONFIRMED";
	})(Status || (exports.Status = Status = {}));
	/**
	* Transaction types, each also being the key of the corresponding registry in
	* the UA.
	*/
	var Type;
	(function(Type) {
		Type["NON_INVITE_CLIENT"] = "nict";
		Type["NON_INVITE_SERVER"] = "nist";
		Type["INVITE_CLIENT"] = "ict";
		Type["INVITE_SERVER"] = "ist";
	})(Type || (exports.Type = Type = {}));
	var NonInviteClientTransaction = class extends events_1.EventEmitter {
		type;
		id;
		ua;
		transport;
		request;
		eventHandlers;
		state;
		F;
		K;
		constructor(ua, transport, request, eventHandlers) {
			super();
			this.type = Type.NON_INVITE_CLIENT;
			this.id = `z9hG4bK${Math.floor(Math.random() * 1e7)}`;
			this.ua = ua;
			this.transport = transport;
			this.request = request;
			this.eventHandlers = eventHandlers;
			let via = `SIP/2.0/${transport.via_transport}`;
			via += ` ${ua.configuration.via_host};branch=${this.id}`;
			this.request.setHeader("via", via);
			this.ua.newTransaction(this);
		}
		stateChanged(state) {
			this.state = state;
			this.emit("stateChanged");
		}
		send() {
			this.stateChanged(Status.TRYING);
			this.F = setTimeout(() => {
				this.timer_F();
			}, Timers.TIMER_F);
			if (!this.transport.send(this.request)) this.onTransportError();
		}
		onTransportError() {
			loggernict.debug(`transport error occurred, deleting transaction ${this.id}`);
			clearTimeout(this.F);
			clearTimeout(this.K);
			this.stateChanged(Status.TERMINATED);
			this.ua.destroyTransaction(this);
			this.eventHandlers.onTransportError();
		}
		timer_F() {
			loggernict.debug(`Timer F expired for transaction ${this.id}`);
			this.stateChanged(Status.TERMINATED);
			this.ua.destroyTransaction(this);
			this.eventHandlers.onRequestTimeout();
		}
		timer_K() {
			this.stateChanged(Status.TERMINATED);
			this.ua.destroyTransaction(this);
		}
		receiveResponse(response) {
			const status_code = response.status_code;
			if (status_code < 200) switch (this.state) {
				case Status.TRYING:
				case Status.PROCEEDING:
					this.stateChanged(Status.PROCEEDING);
					this.eventHandlers.onReceiveResponse(response);
			}
			else switch (this.state) {
				case Status.TRYING:
				case Status.PROCEEDING:
					this.stateChanged(Status.COMPLETED);
					clearTimeout(this.F);
					if (status_code === 408) this.eventHandlers.onRequestTimeout();
					else this.eventHandlers.onReceiveResponse(response);
					this.K = setTimeout(() => {
						this.timer_K();
					}, Timers.TIMER_K);
					break;
				case Status.COMPLETED:
			}
		}
	};
	exports.NonInviteClientTransaction = NonInviteClientTransaction;
	var InviteClientTransaction = class extends events_1.EventEmitter {
		type;
		id;
		ua;
		transport;
		request;
		eventHandlers;
		state;
		B;
		D;
		M;
		constructor(ua, transport, request, eventHandlers) {
			super();
			this.type = Type.INVITE_CLIENT;
			this.id = `z9hG4bK${Math.floor(Math.random() * 1e7)}`;
			this.ua = ua;
			this.transport = transport;
			this.request = request;
			this.eventHandlers = eventHandlers;
			request.transaction = this;
			let via = `SIP/2.0/${transport.via_transport}`;
			via += ` ${ua.configuration.via_host};branch=${this.id}`;
			this.request.setHeader("via", via);
			this.ua.newTransaction(this);
		}
		stateChanged(state) {
			this.state = state;
			this.emit("stateChanged");
		}
		send() {
			this.stateChanged(Status.CALLING);
			this.B = setTimeout(() => {
				this.timer_B();
			}, Timers.TIMER_B);
			if (!this.transport.send(this.request)) this.onTransportError();
		}
		onTransportError() {
			clearTimeout(this.B);
			clearTimeout(this.D);
			clearTimeout(this.M);
			if (this.state !== Status.ACCEPTED) {
				loggerict.debug(`transport error occurred, deleting transaction ${this.id}`);
				this.eventHandlers.onTransportError();
			}
			this.stateChanged(Status.TERMINATED);
			this.ua.destroyTransaction(this);
		}
		timer_M() {
			loggerict.debug(`Timer M expired for transaction ${this.id}`);
			if (this.state === Status.ACCEPTED) {
				clearTimeout(this.B);
				this.stateChanged(Status.TERMINATED);
				this.ua.destroyTransaction(this);
			}
		}
		timer_B() {
			loggerict.debug(`Timer B expired for transaction ${this.id}`);
			if (this.state === Status.CALLING) {
				this.stateChanged(Status.TERMINATED);
				this.ua.destroyTransaction(this);
				this.eventHandlers.onRequestTimeout();
			}
		}
		timer_D() {
			loggerict.debug(`Timer D expired for transaction ${this.id}`);
			clearTimeout(this.B);
			this.stateChanged(Status.TERMINATED);
			this.ua.destroyTransaction(this);
		}
		sendACK(response) {
			const ack = new SIPMessage.OutgoingRequest(JsSIP_C.ACK, this.request.ruri, this.ua, {
				route_set: this.request.getHeaders("route"),
				call_id: this.request.getHeader("call-id"),
				cseq: this.request.cseq
			});
			ack.setHeader("from", this.request.getHeader("from"));
			ack.setHeader("via", this.request.getHeader("via"));
			ack.setHeader("to", response.getHeader("to"));
			this.D = setTimeout(() => {
				this.timer_D();
			}, Timers.TIMER_D);
			this.transport.send(ack);
		}
		cancel(reason) {
			if (this.state !== Status.PROCEEDING) return;
			const cancel = new SIPMessage.OutgoingRequest(JsSIP_C.CANCEL, this.request.ruri, this.ua, {
				route_set: this.request.getHeaders("route"),
				call_id: this.request.getHeader("call-id"),
				cseq: this.request.cseq
			});
			cancel.setHeader("from", this.request.getHeader("from"));
			cancel.setHeader("via", this.request.getHeader("via"));
			cancel.setHeader("to", this.request.getHeader("to"));
			if (reason) cancel.setHeader("reason", reason);
			this.transport.send(cancel);
		}
		receiveResponse(response) {
			const status_code = response.status_code;
			if (status_code >= 100 && status_code <= 199) switch (this.state) {
				case Status.CALLING:
					this.stateChanged(Status.PROCEEDING);
					this.eventHandlers.onReceiveResponse(response);
					break;
				case Status.PROCEEDING: this.eventHandlers.onReceiveResponse(response);
			}
			else if (status_code >= 200 && status_code <= 299) switch (this.state) {
				case Status.CALLING:
				case Status.PROCEEDING:
					this.stateChanged(Status.ACCEPTED);
					this.M = setTimeout(() => {
						this.timer_M();
					}, Timers.TIMER_M);
					this.eventHandlers.onReceiveResponse(response);
					break;
				case Status.ACCEPTED: this.eventHandlers.onReceiveResponse(response);
			}
			else if (status_code >= 300 && status_code <= 699) switch (this.state) {
				case Status.CALLING:
				case Status.PROCEEDING:
					this.stateChanged(Status.COMPLETED);
					this.sendACK(response);
					this.eventHandlers.onReceiveResponse(response);
					break;
				case Status.COMPLETED: this.sendACK(response);
			}
		}
	};
	exports.InviteClientTransaction = InviteClientTransaction;
	var AckClientTransaction = class extends events_1.EventEmitter {
		id;
		transport;
		request;
		eventHandlers;
		constructor(ua, transport, request, eventHandlers) {
			super();
			this.id = `z9hG4bK${Math.floor(Math.random() * 1e7)}`;
			this.transport = transport;
			this.request = request;
			this.eventHandlers = eventHandlers;
			let via = `SIP/2.0/${transport.via_transport}`;
			via += ` ${ua.configuration.via_host};branch=${this.id}`;
			this.request.setHeader("via", via);
		}
		send() {
			if (!this.transport.send(this.request)) this.onTransportError();
		}
		onTransportError() {
			loggeract.debug(`transport error occurred for transaction ${this.id}`);
			this.eventHandlers.onTransportError();
		}
	};
	exports.AckClientTransaction = AckClientTransaction;
	var NonInviteServerTransaction = class extends events_1.EventEmitter {
		type;
		id;
		ua;
		transport;
		request;
		last_response;
		state;
		transportError;
		J;
		constructor(ua, transport, request) {
			super();
			this.type = Type.NON_INVITE_SERVER;
			this.id = request.via_branch;
			this.ua = ua;
			this.transport = transport;
			this.request = request;
			this.last_response = "";
			request.server_transaction = this;
			this.state = Status.TRYING;
			ua.newTransaction(this);
		}
		stateChanged(state) {
			this.state = state;
			this.emit("stateChanged");
		}
		timer_J() {
			loggernist.debug(`Timer J expired for transaction ${this.id}`);
			this.stateChanged(Status.TERMINATED);
			this.ua.destroyTransaction(this);
		}
		onTransportError() {
			if (!this.transportError) {
				this.transportError = true;
				loggernist.debug(`transport error occurred, deleting transaction ${this.id}`);
				clearTimeout(this.J);
				this.stateChanged(Status.TERMINATED);
				this.ua.destroyTransaction(this);
			}
		}
		receiveResponse(status_code, response, onSuccess, onFailure) {
			if (status_code === 100) switch (this.state) {
				case Status.TRYING:
					this.stateChanged(Status.PROCEEDING);
					if (!this.transport.send(response)) this.onTransportError();
					break;
				case Status.PROCEEDING:
					this.last_response = response;
					if (!this.transport.send(response)) {
						this.onTransportError();
						if (onFailure) onFailure();
					} else if (onSuccess) onSuccess();
			}
			else if (status_code >= 200 && status_code <= 699) switch (this.state) {
				case Status.TRYING:
				case Status.PROCEEDING:
					this.stateChanged(Status.COMPLETED);
					this.last_response = response;
					this.J = setTimeout(() => {
						this.timer_J();
					}, Timers.TIMER_J);
					if (!this.transport.send(response)) {
						this.onTransportError();
						if (onFailure) onFailure();
					} else if (onSuccess) onSuccess();
					break;
				case Status.COMPLETED:
			}
		}
	};
	exports.NonInviteServerTransaction = NonInviteServerTransaction;
	var InviteServerTransaction = class extends events_1.EventEmitter {
		type;
		id;
		ua;
		transport;
		request;
		last_response;
		state;
		resendProvisionalTimer;
		transportError;
		H;
		I;
		L;
		constructor(ua, transport, request) {
			super();
			this.type = Type.INVITE_SERVER;
			this.id = request.via_branch;
			this.ua = ua;
			this.transport = transport;
			this.request = request;
			this.last_response = "";
			request.server_transaction = this;
			this.state = Status.PROCEEDING;
			ua.newTransaction(this);
			this.resendProvisionalTimer = null;
			request.reply(100);
		}
		stateChanged(state) {
			this.state = state;
			this.emit("stateChanged");
		}
		timer_H() {
			loggerist.debug(`Timer H expired for transaction ${this.id}`);
			if (this.state === Status.COMPLETED) loggerist.debug("ACK not received, dialog will be terminated");
			this.stateChanged(Status.TERMINATED);
			this.ua.destroyTransaction(this);
		}
		timer_I() {
			this.stateChanged(Status.TERMINATED);
			this.ua.destroyTransaction(this);
		}
		timer_L() {
			loggerist.debug(`Timer L expired for transaction ${this.id}`);
			if (this.state === Status.ACCEPTED) {
				this.stateChanged(Status.TERMINATED);
				this.ua.destroyTransaction(this);
			}
		}
		onTransportError() {
			if (!this.transportError) {
				this.transportError = true;
				loggerist.debug(`transport error occurred, deleting transaction ${this.id}`);
				if (this.resendProvisionalTimer !== null) {
					clearInterval(this.resendProvisionalTimer);
					this.resendProvisionalTimer = null;
				}
				clearTimeout(this.L);
				clearTimeout(this.H);
				clearTimeout(this.I);
				this.stateChanged(Status.TERMINATED);
				this.ua.destroyTransaction(this);
			}
		}
		resend_provisional() {
			if (!this.transport.send(this.last_response)) this.onTransportError();
		}
		receiveResponse(status_code, response, onSuccess, onFailure) {
			if (status_code >= 100 && status_code <= 199) switch (this.state) {
				case Status.PROCEEDING:
					if (!this.transport.send(response)) this.onTransportError();
					this.last_response = response;
			}
			if (status_code > 100 && status_code <= 199 && this.state === Status.PROCEEDING) {
				if (this.resendProvisionalTimer === null) this.resendProvisionalTimer = setInterval(() => {
					this.resend_provisional();
				}, Timers.PROVISIONAL_RESPONSE_INTERVAL);
			} else if (status_code >= 200 && status_code <= 299) {
				const was_proceeding = this.state === Status.PROCEEDING;
				switch (this.state) {
					case Status.PROCEEDING:
					case Status.ACCEPTED:
						if (was_proceeding) {
							this.stateChanged(Status.ACCEPTED);
							this.last_response = response;
							this.L = setTimeout(() => {
								this.timer_L();
							}, Timers.TIMER_L);
							if (this.resendProvisionalTimer !== null) {
								clearInterval(this.resendProvisionalTimer);
								this.resendProvisionalTimer = null;
							}
						}
						if (!this.transport.send(response)) {
							this.onTransportError();
							if (onFailure) onFailure();
						} else if (onSuccess) onSuccess();
				}
			} else if (status_code >= 300 && status_code <= 699) switch (this.state) {
				case Status.PROCEEDING:
					if (this.resendProvisionalTimer !== null) {
						clearInterval(this.resendProvisionalTimer);
						this.resendProvisionalTimer = null;
					}
					if (!this.transport.send(response)) {
						this.onTransportError();
						if (onFailure) onFailure();
					} else {
						this.stateChanged(Status.COMPLETED);
						this.H = setTimeout(() => {
							this.timer_H();
						}, Timers.TIMER_H);
						if (onSuccess) onSuccess();
					}
			}
		}
	};
	exports.InviteServerTransaction = InviteServerTransaction;
	/**
	* INVITE:
	*  _true_ if retransmission
	*  _false_ new request
	*
	* ACK:
	*  _true_  ACK to non2xx response
	*  _false_ ACK must be passed to TU (accepted state)
	*          ACK to 2xx response
	*
	* CANCEL:
	*  _true_  no matching invite transaction
	*  _false_ matching invite transaction and no final response sent
	*
	* OTHER:
	*  _true_  retransmission
	*  _false_ new request
	*/
	function checkTransaction({ _transactions }, request) {
		switch (request.method) {
			case JsSIP_C.INVITE: {
				const tr = _transactions.ist[request.via_branch];
				if (tr) {
					switch (tr.state) {
						case Status.PROCEEDING:
							tr.transport.send(tr.last_response);
							break;
						case Status.ACCEPTED:
					}
					return true;
				}
				break;
			}
			case JsSIP_C.ACK: {
				const tr = _transactions.ist[request.via_branch];
				if (tr) {
					if (tr.state === Status.ACCEPTED) return false;
					else if (tr.state === Status.COMPLETED) {
						tr.state = Status.CONFIRMED;
						tr.I = setTimeout(() => {
							tr.timer_I();
						}, Timers.TIMER_I);
						return true;
					}
				} else return false;
				break;
			}
			case JsSIP_C.CANCEL: {
				const tr = _transactions.ist[request.via_branch];
				if (tr) {
					request.reply_sl(200);
					if (tr.state === Status.PROCEEDING) return false;
					else return true;
				} else {
					request.reply_sl(481);
					return true;
				}
			}
			default: {
				const tr = _transactions.nist[request.via_branch];
				if (tr) {
					switch (tr.state) {
						case Status.TRYING: break;
						case Status.PROCEEDING:
						case Status.COMPLETED: tr.transport.send(tr.last_response);
					}
					return true;
				}
				break;
			}
		}
	}
}));
//#endregion
//#region node_modules/jssip/lib/RequestSender.js
var require_RequestSender$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.RequestSender = void 0;
	var JsSIP_C = require_Constants();
	var DigestAuthentication_1 = require_DigestAuthentication();
	var Logger_1 = require_Logger();
	var Transactions = require_Transactions();
	var logger = new Logger_1.Logger("RequestSender");
	var DEFAULT_EVENT_HANDLERS = {
		onRequestTimeout: () => {},
		onTransportError: () => {},
		onReceiveResponse: () => {},
		onAuthenticated: () => {}
	};
	var RequestSender = class {
		clientTransaction;
		#ua;
		#eventHandlers;
		#method;
		#request;
		#auth = null;
		#challenged = false;
		#staled = false;
		constructor(ua, request, eventHandlers) {
			this.#ua = ua;
			this.#method = request.method;
			this.#request = request;
			this.#eventHandlers = Object.assign(eventHandlers, {
				onRequestTimeout: eventHandlers.onRequestTimeout || DEFAULT_EVENT_HANDLERS.onRequestTimeout,
				onTransportError: eventHandlers.onTransportError || DEFAULT_EVENT_HANDLERS.onTransportError,
				onReceiveResponse: eventHandlers.onReceiveResponse || DEFAULT_EVENT_HANDLERS.onReceiveResponse,
				onAuthenticated: eventHandlers.onAuthenticated || DEFAULT_EVENT_HANDLERS.onAuthenticated
			});
			if (ua.status === ua.C.STATUS_USER_CLOSED && this.#method !== JsSIP_C.BYE && this.#method !== JsSIP_C.ACK) this.#eventHandlers.onTransportError();
		}
		/**
		* Create the client transaction and send the message.
		*/
		send() {
			const eventHandlers = {
				onRequestTimeout: () => {
					this.#eventHandlers.onRequestTimeout();
				},
				onTransportError: () => {
					this.#eventHandlers.onTransportError();
				},
				onReceiveResponse: (response) => {
					this.#receiveResponse(response);
				}
			};
			switch (this.#method) {
				case "INVITE":
					this.clientTransaction = new Transactions.InviteClientTransaction(this.#ua, this.#ua.transport, this.#request, eventHandlers);
					break;
				case "ACK":
					this.clientTransaction = new Transactions.AckClientTransaction(this.#ua, this.#ua.transport, this.#request, eventHandlers);
					break;
				default: this.clientTransaction = new Transactions.NonInviteClientTransaction(this.#ua, this.#ua.transport, this.#request, eventHandlers);
			}
			if (this.#ua.configuration.authorization_jwt) this.#request.setHeader("Authorization", this.#ua.configuration.authorization_jwt);
			this.clientTransaction.send();
		}
		/**
		* Called from client transaction when receiving a correct response to the request.
		* Authenticate request if needed or pass the response back to the applicant.
		*/
		#receiveResponse(response) {
			let challenge;
			let authorization_header_name;
			const status_code = response.status_code;
			if ((status_code === 401 || status_code === 407) && (this.#ua.configuration.password !== null || this.#ua.configuration.ha1 !== null)) {
				if (response.status_code === 401) {
					challenge = response.parseHeader("www-authenticate");
					authorization_header_name = "authorization";
				} else {
					challenge = response.parseHeader("proxy-authenticate");
					authorization_header_name = "proxy-authorization";
				}
				if (!challenge) {
					logger.debug(`${response.status_code} with wrong or missing challenge, cannot authenticate`);
					this.#eventHandlers.onReceiveResponse(response);
					return;
				}
				if (!this.#challenged || !this.#staled && challenge.stale === true) {
					if (!this.#auth) this.#auth = new DigestAuthentication_1.DigestAuthentication({
						username: this.#ua.configuration.authorization_user,
						password: this.#ua.configuration.password,
						realm: this.#ua.configuration.realm,
						ha1: this.#ua.configuration.ha1
					});
					if (!this.#auth.authenticate(this.#request, challenge)) {
						this.#eventHandlers.onReceiveResponse(response);
						return;
					}
					this.#challenged = true;
					this.#ua.set("realm", this.#auth.get("realm"));
					this.#ua.set("ha1", this.#auth.get("ha1"));
					if (challenge.stale) this.#staled = true;
					this.#request = this.#request.clone();
					this.#request.cseq += 1;
					this.#request.setHeader("cseq", `${this.#request.cseq} ${this.#method}`);
					this.#request.setHeader(authorization_header_name, this.#auth.toString());
					this.#eventHandlers.onAuthenticated(this.#request);
					this.send();
				} else this.#eventHandlers.onReceiveResponse(response);
			} else this.#eventHandlers.onReceiveResponse(response);
		}
	};
	exports.RequestSender = RequestSender;
}));
//#endregion
//#region node_modules/jssip/lib/Registrator.js
var require_Registrator = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { Logger } = require_Logger();
	var Utils = require_Utils();
	var JsSIP_C = require_Constants();
	var SIPMessage = require_SIPMessage();
	var { RequestSender } = require_RequestSender$1();
	var logger = new Logger("Registrator");
	var MIN_REGISTER_EXPIRES = 10;
	module.exports = class Registrator {
		constructor(ua, transport) {
			this._reg_id = 1;
			this._ua = ua;
			this._transport = transport;
			this._registrar = ua.configuration.registrar_server;
			this._expires = ua.configuration.register_expires;
			this._call_id = Utils.createRandomToken(22);
			this._cseq = 0;
			this._to_uri = ua.configuration.uri;
			this._registrationTimer = null;
			this._registering = false;
			this._registered = false;
			this._contact = this._ua.contact.toString();
			this._contact += ";+sip.ice";
			this._extraHeaders = [];
			this._extraContactParams = "";
			this._sipInstance = `"<urn:uuid:${this._ua.configuration.instance_id}>"`;
			this._contact += `;reg-id=${this._reg_id}`;
			this._contact += `;+sip.instance=${this._sipInstance}`;
		}
		get registered() {
			return this._registered;
		}
		setExtraHeaders(extraHeaders) {
			if (!Array.isArray(extraHeaders)) extraHeaders = [];
			this._extraHeaders = extraHeaders.slice();
		}
		setExtraContactParams(extraContactParams) {
			if (!(extraContactParams instanceof Object)) extraContactParams = {};
			this._extraContactParams = "";
			for (const param_key in extraContactParams) if (Object.prototype.hasOwnProperty.call(extraContactParams, param_key)) {
				const param_value = extraContactParams[param_key];
				this._extraContactParams += `;${param_key}`;
				if (param_value) this._extraContactParams += `=${param_value}`;
			}
		}
		register() {
			if (this._registering) {
				logger.debug("Register request in progress...");
				return;
			}
			const extraHeaders = Utils.cloneArray(this._extraHeaders);
			let contactValue;
			if (this._expires) {
				contactValue = `${this._contact};expires=${this._expires}${this._extraContactParams}`;
				extraHeaders.push(`Expires: ${this._expires}`);
			} else contactValue = `${this._contact}${this._extraContactParams}`;
			extraHeaders.push(`Contact: ${contactValue}`);
			let fromTag = Utils.newTag();
			if (this._ua.configuration.register_from_tag_trail) {
				if (typeof this._ua.configuration.register_from_tag_trail === "function") fromTag += this._ua.configuration.register_from_tag_trail();
				else fromTag += this._ua.configuration.register_from_tag_trail;
			}
			const request = new SIPMessage.OutgoingRequest(JsSIP_C.REGISTER, this._registrar, this._ua, {
				to_uri: this._to_uri,
				call_id: this._call_id,
				cseq: this._cseq += 1,
				from_tag: fromTag
			}, extraHeaders);
			const request_sender = new RequestSender(this._ua, request, {
				onRequestTimeout: () => {
					this._registrationFailure(null, JsSIP_C.causes.REQUEST_TIMEOUT);
				},
				onTransportError: () => {
					this._registrationFailure(null, JsSIP_C.causes.CONNECTION_ERROR);
				},
				onAuthenticated: () => {
					this._cseq += 1;
				},
				onReceiveResponse: (response) => {
					if (response.cseq !== this._cseq) return;
					if (this._registrationTimer !== null) {
						clearTimeout(this._registrationTimer);
						this._registrationTimer = null;
					}
					switch (true) {
						case /^1[0-9]{2}$/.test(response.status_code): break;
						case /^2[0-9]{2}$/.test(response.status_code): {
							this._registering = false;
							if (!response.hasHeader("Contact")) {
								logger.debug("no Contact header in response to REGISTER, response ignored");
								break;
							}
							const contacts = response.headers["Contact"].reduce((a, b) => a.concat(b.parsed), []);
							let contact = contacts.find((element) => this._sipInstance === element.getParam("+sip.instance") && this._reg_id === parseInt(element.getParam("reg-id")));
							if (!contact) contact = contacts.find((element) => element.uri.user === this._ua.contact.uri.user);
							if (!contact) {
								logger.debug("no Contact header pointing to us, response ignored");
								break;
							}
							let expires = contact.getParam("expires");
							if (!expires && response.hasHeader("expires")) expires = response.getHeader("expires");
							if (!expires) expires = this._expires;
							expires = Number(expires);
							const granted_expires = expires;
							if (expires < MIN_REGISTER_EXPIRES) expires = MIN_REGISTER_EXPIRES;
							const timeout = expires > 64 ? expires * 1e3 / 2 + Math.floor((expires / 2 - 32) * 1e3 * Math.random()) : expires * 1e3 - 5e3;
							this._registrationTimer = setTimeout(() => {
								this._registrationTimer = null;
								if (this._ua.listeners("registrationExpiring").length === 0) this.register();
								else this._ua.emit("registrationExpiring");
							}, timeout);
							if (contact.hasParam("temp-gruu")) this._ua.contact.temp_gruu = contact.getParam("temp-gruu").replace(/"/g, "");
							if (contact.hasParam("pub-gruu")) this._ua.contact.pub_gruu = contact.getParam("pub-gruu").replace(/"/g, "");
							if (!this._registered) {
								this._registered = true;
								this._ua.registered({
									response,
									expires: granted_expires
								});
							} else this._ua.registrationRefreshed({
								response,
								expires: granted_expires
							});
							break;
						}
						case /^423$/.test(response.status_code):
							if (response.hasHeader("min-expires")) {
								this._expires = Number(response.getHeader("min-expires"));
								if (this._expires < MIN_REGISTER_EXPIRES) this._expires = MIN_REGISTER_EXPIRES;
								this._registering = false;
								this.register();
							} else {
								logger.debug("423 response received for REGISTER without Min-Expires");
								this._registrationFailure(response, JsSIP_C.causes.SIP_FAILURE_CODE);
							}
							break;
						default: {
							const cause = Utils.sipErrorCause(response.status_code);
							this._registrationFailure(response, cause);
						}
					}
				}
			});
			this._registering = true;
			request_sender.send();
		}
		unregister(options = {}) {
			if (!this._registered) {
				logger.debug("already unregistered");
				return;
			}
			this._registered = false;
			if (this._registrationTimer !== null) {
				clearTimeout(this._registrationTimer);
				this._registrationTimer = null;
			}
			const extraHeaders = Utils.cloneArray(this._extraHeaders);
			if (options.all) extraHeaders.push(`Contact: *${this._extraContactParams}`);
			else extraHeaders.push(`Contact: ${this._contact};expires=0${this._extraContactParams}`);
			extraHeaders.push("Expires: 0");
			const request = new SIPMessage.OutgoingRequest(JsSIP_C.REGISTER, this._registrar, this._ua, {
				to_uri: this._to_uri,
				call_id: this._call_id,
				cseq: this._cseq += 1
			}, extraHeaders);
			new RequestSender(this._ua, request, {
				onRequestTimeout: () => {
					this._unregistered(null, JsSIP_C.causes.REQUEST_TIMEOUT);
				},
				onTransportError: () => {
					this._unregistered(null, JsSIP_C.causes.CONNECTION_ERROR);
				},
				onAuthenticated: () => {
					this._cseq += 1;
				},
				onReceiveResponse: (response) => {
					switch (true) {
						case /^1[0-9]{2}$/.test(response.status_code): break;
						case /^2[0-9]{2}$/.test(response.status_code):
							this._unregistered(response);
							break;
						default: {
							const cause = Utils.sipErrorCause(response.status_code);
							this._unregistered(response, cause);
						}
					}
				}
			}).send();
		}
		close() {
			if (this._registered) this.unregister();
		}
		onTransportClosed() {
			this._registering = false;
			if (this._registrationTimer !== null) {
				clearTimeout(this._registrationTimer);
				this._registrationTimer = null;
			}
			if (this._registered) {
				this._registered = false;
				this._ua.unregistered({});
			}
		}
		_registrationFailure(response, cause) {
			this._registering = false;
			this._ua.registrationFailed({
				response: response || null,
				cause
			});
			if (this._registered) {
				this._registered = false;
				this._ua.unregistered({
					response: response || null,
					cause
				});
			}
		}
		_unregistered(response, cause) {
			this._registering = false;
			this._registered = false;
			this._ua.unregistered({
				response: response || null,
				cause: cause || null
			});
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/Dialog/RequestSender.js
var require_RequestSender = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var JsSIP_C = require_Constants();
	var Transactions = require_Transactions();
	var { RequestSender } = require_RequestSender$1();
	var EventHandlers = {
		onRequestTimeout: () => {},
		onTransportError: () => {},
		onSuccessResponse: () => {},
		onErrorResponse: () => {},
		onAuthenticated: () => {},
		onDialogError: () => {}
	};
	module.exports = class DialogRequestSender {
		constructor(dialog, request, eventHandlers) {
			this._dialog = dialog;
			this._ua = dialog._ua;
			this._request = request;
			this._eventHandlers = eventHandlers;
			this._reattempt = false;
			this._reattemptTimer = null;
			for (const handler in EventHandlers) if (Object.prototype.hasOwnProperty.call(EventHandlers, handler)) {
				if (!this._eventHandlers[handler]) this._eventHandlers[handler] = EventHandlers[handler];
			}
		}
		get request() {
			return this._request;
		}
		send() {
			const request_sender = new RequestSender(this._ua, this._request, {
				onRequestTimeout: () => {
					this._eventHandlers.onRequestTimeout();
				},
				onTransportError: () => {
					this._eventHandlers.onTransportError();
				},
				onAuthenticated: (request) => {
					this._eventHandlers.onAuthenticated(request);
				},
				onReceiveResponse: (response) => {
					this._receiveResponse(response);
				}
			});
			request_sender.send();
			if ((this._request.method === JsSIP_C.INVITE || this._request.method === JsSIP_C.UPDATE && this._request.body) && request_sender.clientTransaction.state !== Transactions.Status.TERMINATED) {
				this._dialog.uac_pending_reply = true;
				const stateChanged = () => {
					if (request_sender.clientTransaction.state === Transactions.Status.ACCEPTED || request_sender.clientTransaction.state === Transactions.Status.COMPLETED || request_sender.clientTransaction.state === Transactions.Status.TERMINATED) {
						request_sender.clientTransaction.removeListener("stateChanged", stateChanged);
						this._dialog.uac_pending_reply = false;
					}
				};
				request_sender.clientTransaction.on("stateChanged", stateChanged);
			}
		}
		_receiveResponse(response) {
			if (response.status_code === 408 || response.status_code === 481) this._eventHandlers.onDialogError(response);
			else if (response.method === JsSIP_C.INVITE && response.status_code === 491) {
				if (this._reattempt) this._eventHandlers.onErrorResponse(response);
				else {
					this._request.cseq = this._dialog.local_seqnum += 1;
					this._reattemptTimer = setTimeout(() => {
						if (!this._dialog.isTerminated()) {
							this._reattempt = true;
							this.send();
						}
					}, 1e3);
				}
			} else if (response.status_code >= 200 && response.status_code < 300) this._eventHandlers.onSuccessResponse(response);
			else if (response.status_code >= 300) this._eventHandlers.onErrorResponse(response);
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/Dialog.js
var require_Dialog = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { Logger } = require_Logger();
	var SIPMessage = require_SIPMessage();
	var JsSIP_C = require_Constants();
	var Transactions = require_Transactions();
	var Dialog_RequestSender = require_RequestSender();
	var Utils = require_Utils();
	var logger = new Logger("Dialog");
	var C = {
		STATUS_EARLY: 1,
		STATUS_CONFIRMED: 2,
		STATUS_TERMINATED: 3
	};
	module.exports = class Dialog {
		static get C() {
			return C;
		}
		constructor(owner, message, type, state = C.STATUS_CONFIRMED) {
			this._owner = owner;
			this._ua = owner._ua;
			this._uac_pending_reply = false;
			this._uas_pending_reply = false;
			if (!message.hasHeader("contact")) return { error: "unable to create a Dialog without Contact header field" };
			if (message instanceof SIPMessage.IncomingResponse) state = message.status_code < 200 ? C.STATUS_EARLY : C.STATUS_CONFIRMED;
			const contact = message.parseHeader("contact");
			if (type === "UAS") {
				this._id = {
					call_id: message.call_id,
					local_tag: message.to_tag,
					remote_tag: message.from_tag,
					toString() {
						return this.call_id + this.local_tag + this.remote_tag;
					}
				};
				this._state = state;
				this._remote_seqnum = message.cseq;
				this._local_uri = message.parseHeader("to").uri;
				this._remote_uri = message.parseHeader("from").uri;
				this._remote_target = contact.uri;
				this._route_set = message.getHeaders("record-route");
				this._incoming_ack_seqnum = message.cseq;
				this._outgoing_ack_seqnum = null;
			} else if (type === "UAC") {
				this._id = {
					call_id: message.call_id,
					local_tag: message.from_tag,
					remote_tag: message.to_tag,
					toString() {
						return this.call_id + this.local_tag + this.remote_tag;
					}
				};
				this._state = state;
				this._local_seqnum = message.cseq;
				this._local_uri = message.parseHeader("from").uri;
				this._remote_uri = message.parseHeader("to").uri;
				this._remote_target = contact.uri;
				this._route_set = message.getHeaders("record-route").reverse();
				this._incoming_ack_seqnum = null;
				this._outgoing_ack_seqnum = this._local_seqnum;
			}
			this._ua.newDialog(this);
			logger.debug(`new ${type} dialog created with status ${this._state === C.STATUS_EARLY ? "EARLY" : "CONFIRMED"}`);
		}
		get id() {
			return this._id;
		}
		get local_seqnum() {
			return this._local_seqnum;
		}
		set local_seqnum(num) {
			this._local_seqnum = num;
		}
		get owner() {
			return this._owner;
		}
		get uac_pending_reply() {
			return this._uac_pending_reply;
		}
		set uac_pending_reply(pending) {
			this._uac_pending_reply = pending;
		}
		get uas_pending_reply() {
			return this._uas_pending_reply;
		}
		isTerminated() {
			return this._state === C.STATUS_TERMINATED;
		}
		update(message, type) {
			this._state = C.STATUS_CONFIRMED;
			logger.debug(`dialog ${this._id.toString()}  changed to CONFIRMED state`);
			if (type === "UAC") this._route_set = message.getHeaders("record-route").reverse();
		}
		terminate() {
			logger.debug(`dialog ${this._id.toString()} deleted`);
			this._ua.destroyDialog(this);
			this._state = C.STATUS_TERMINATED;
		}
		sendRequest(method, options = {}) {
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const eventHandlers = Utils.cloneObject(options.eventHandlers);
			const body = options.body || null;
			const request = this._createRequest(method, extraHeaders, body);
			const onAuthenticated = eventHandlers.onAuthenticated || (() => {});
			eventHandlers.onAuthenticated = (_request) => {
				this._local_seqnum += 1;
				if (request.method === JsSIP_C.INVITE) this._outgoing_ack_seqnum = this._local_seqnum;
				onAuthenticated(_request);
			};
			new Dialog_RequestSender(this, request, eventHandlers).send();
			return request;
		}
		receiveRequest(request) {
			if (!this._checkInDialogRequest(request)) return;
			if (request.method === JsSIP_C.ACK && this._incoming_ack_seqnum !== null) this._incoming_ack_seqnum = null;
			else if (request.method === JsSIP_C.INVITE) this._incoming_ack_seqnum = request.cseq;
			this._owner.receiveRequest(request);
		}
		_createRequest(method, extraHeaders, body) {
			extraHeaders = Utils.cloneArray(extraHeaders);
			if (!this._local_seqnum) this._local_seqnum = Math.floor(Math.random() * 1e4);
			const cseq = method === JsSIP_C.CANCEL || method === JsSIP_C.ACK ? this._outgoing_ack_seqnum : this._local_seqnum += 1;
			if (method === JsSIP_C.INVITE) this._outgoing_ack_seqnum = cseq;
			return new SIPMessage.OutgoingRequest(method, this._remote_target, this._ua, {
				cseq,
				call_id: this._id.call_id,
				from_uri: this._local_uri,
				from_tag: this._id.local_tag,
				to_uri: this._remote_uri,
				to_tag: this._id.remote_tag,
				route_set: this._route_set
			}, extraHeaders, body);
		}
		_checkInDialogRequest(request) {
			if (!this._remote_seqnum) this._remote_seqnum = request.cseq;
			else if (request.cseq < this._remote_seqnum) {
				if (request.method === JsSIP_C.ACK) {
					if (this._incoming_ack_seqnum === null || request.cseq !== this._incoming_ack_seqnum) return false;
				} else {
					request.reply(500);
					return false;
				}
			} else if (request.cseq > this._remote_seqnum) this._remote_seqnum = request.cseq;
			if (request.method === JsSIP_C.INVITE || request.method === JsSIP_C.UPDATE && request.body) {
				if (this._uac_pending_reply === true) request.reply(491);
				else if (this._uas_pending_reply === true) {
					const retryAfter = (Math.random() * 10 | 0) + 1;
					request.reply(500, null, [`Retry-After:${retryAfter}`]);
					return false;
				} else {
					this._uas_pending_reply = true;
					const stateChanged = () => {
						if (request.server_transaction.state === Transactions.Status.ACCEPTED || request.server_transaction.state === Transactions.Status.COMPLETED || request.server_transaction.state === Transactions.Status.TERMINATED) {
							request.server_transaction.removeListener("stateChanged", stateChanged);
							this._uas_pending_reply = false;
						}
					};
					request.server_transaction.on("stateChanged", stateChanged);
				}
				if (request.hasHeader("contact")) request.server_transaction.on("stateChanged", () => {
					if (request.server_transaction.state === Transactions.Status.ACCEPTED) this._remote_target = request.parseHeader("contact").uri;
				});
			} else if (request.method === JsSIP_C.NOTIFY) {
				if (request.hasHeader("contact")) request.server_transaction.on("stateChanged", () => {
					if (request.server_transaction.state === Transactions.Status.COMPLETED) this._remote_target = request.parseHeader("contact").uri;
				});
			}
			return true;
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/RTCSession/DTMF.js
var require_DTMF = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter$8 = __require("events").EventEmitter;
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var Exceptions = require_Exceptions();
	var Utils = require_Utils();
	var logger = new Logger("RTCSession:DTMF");
	var C = {
		MIN_DURATION: 70,
		MAX_DURATION: 6e3,
		DEFAULT_DURATION: 100,
		MIN_INTER_TONE_GAP: 50,
		DEFAULT_INTER_TONE_GAP: 500
	};
	module.exports = class DTMF extends EventEmitter$8 {
		constructor(session) {
			super();
			this._session = session;
			this._direction = null;
			this._tone = null;
			this._duration = null;
			this._request = null;
		}
		get tone() {
			return this._tone;
		}
		get duration() {
			return this._duration;
		}
		send(tone, options = {}) {
			if (tone === void 0) throw new TypeError("Not enough arguments");
			this._direction = "outgoing";
			if (this._session.status !== this._session.C.STATUS_CONFIRMED && this._session.status !== this._session.C.STATUS_WAITING_FOR_ACK && this._session.status !== this._session.C.STATUS_1XX_RECEIVED) throw new Exceptions.InvalidStateError(this._session.status);
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			this.eventHandlers = Utils.cloneObject(options.eventHandlers);
			if (typeof tone === "string") tone = tone.toUpperCase();
			else if (typeof tone === "number") tone = tone.toString();
			else throw new TypeError(`Invalid tone: ${tone}`);
			if (!tone.match(/^[0-9A-DR#*]$/)) throw new TypeError(`Invalid tone: ${tone}`);
			else this._tone = tone;
			this._duration = options.duration;
			extraHeaders.push("Content-Type: application/dtmf-relay");
			let body = `Signal=${this._tone}\r\n`;
			body += `Duration=${this._duration}`;
			this._session.newDTMF({
				originator: "local",
				dtmf: this,
				request: this._request
			});
			this._session.sendRequest(JsSIP_C.INFO, {
				extraHeaders,
				eventHandlers: {
					onSuccessResponse: (response) => {
						this.emit("succeeded", {
							originator: "remote",
							response
						});
					},
					onErrorResponse: (response) => {
						if (this.eventHandlers.onFailed) this.eventHandlers.onFailed();
						this.emit("failed", {
							originator: "remote",
							response
						});
					},
					onRequestTimeout: () => {
						this._session.onRequestTimeout();
					},
					onTransportError: () => {
						this._session.onTransportError();
					},
					onDialogError: () => {
						this._session.onDialogError();
					}
				},
				body
			});
		}
		init_incoming(request) {
			const reg_tone = /^(Signal\s*?=\s*?)([0-9A-D#*]{1})(\s)?.*/;
			const reg_duration = /^(Duration\s?=\s?)([0-9]{1,4})(\s)?.*/;
			this._direction = "incoming";
			this._request = request;
			request.reply(200);
			if (request.body) {
				const body = request.body.split("\n");
				if (body.length >= 1) {
					if (reg_tone.test(body[0])) this._tone = body[0].replace(reg_tone, "$2");
				}
				if (body.length >= 2) {
					if (reg_duration.test(body[1])) this._duration = parseInt(body[1].replace(reg_duration, "$2"), 10);
				}
			}
			if (!this._duration) this._duration = C.DEFAULT_DURATION;
			if (!this._tone) logger.debug("invalid INFO DTMF received, discarded");
			else this._session.newDTMF({
				originator: "remote",
				dtmf: this,
				request
			});
		}
	};
	/**
	* Expose C object.
	*/
	module.exports.C = C;
}));
//#endregion
//#region node_modules/jssip/lib/RTCSession/Info.js
var require_Info = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter$7 = __require("events").EventEmitter;
	var JsSIP_C = require_Constants();
	var Exceptions = require_Exceptions();
	var Utils = require_Utils();
	module.exports = class Info extends EventEmitter$7 {
		constructor(session) {
			super();
			this._session = session;
			this._direction = null;
			this._contentType = null;
			this._body = null;
		}
		get contentType() {
			return this._contentType;
		}
		get body() {
			return this._body;
		}
		send(contentType, body, options = {}) {
			this._direction = "outgoing";
			if (contentType === void 0) throw new TypeError("Not enough arguments");
			if (this._session.status !== this._session.C.STATUS_CONFIRMED && this._session.status !== this._session.C.STATUS_WAITING_FOR_ACK) throw new Exceptions.InvalidStateError(this._session.status);
			this._contentType = contentType;
			this._body = body;
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			extraHeaders.push(`Content-Type: ${contentType}`);
			this._session.newInfo({
				originator: "local",
				info: this,
				request: this.request
			});
			this._session.sendRequest(JsSIP_C.INFO, {
				extraHeaders,
				eventHandlers: {
					onSuccessResponse: (response) => {
						this.emit("succeeded", {
							originator: "remote",
							response
						});
					},
					onErrorResponse: (response) => {
						this.emit("failed", {
							originator: "remote",
							response
						});
					},
					onTransportError: () => {
						this._session.onTransportError();
					},
					onRequestTimeout: () => {
						this._session.onRequestTimeout();
					},
					onDialogError: () => {
						this._session.onDialogError();
					}
				},
				body
			});
		}
		init_incoming(request) {
			this._direction = "incoming";
			this.request = request;
			request.reply(200);
			this._contentType = request.hasHeader("Content-Type") ? request.getHeader("Content-Type").toLowerCase() : void 0;
			this._body = request.body;
			this._session.newInfo({
				originator: "remote",
				info: this,
				request
			});
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/RTCSession/ReferNotifier.js
var require_ReferNotifier = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var logger = new Logger("RTCSession:ReferNotifier");
	var C = {
		event_type: "refer",
		body_type: "message/sipfrag;version=2.0",
		expires: 300
	};
	module.exports = class ReferNotifier {
		constructor(session, id, expires) {
			this._session = session;
			this._id = id;
			this._expires = expires || C.expires;
			this._active = true;
			this.notify(100);
		}
		notify(code, reason) {
			logger.debug("notify()");
			if (this._active === false) return;
			reason = reason || JsSIP_C.REASON_PHRASE[code] || "";
			let state;
			if (code >= 200) state = "terminated;reason=noresource";
			else state = `active;expires=${this._expires}`;
			this._session.sendRequest(JsSIP_C.NOTIFY, {
				extraHeaders: [
					`Event: ${C.event_type};id=${this._id}`,
					`Subscription-State: ${state}`,
					`Content-Type: ${C.body_type}`
				],
				body: `SIP/2.0 ${code} ${reason}`,
				eventHandlers: { onErrorResponse() {
					this._active = false;
				} }
			});
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/RTCSession/ReferSubscriber.js
var require_ReferSubscriber = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter$6 = __require("events").EventEmitter;
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var Grammar = require_Grammar();
	var Utils = require_Utils();
	var logger = new Logger("RTCSession:ReferSubscriber");
	module.exports = class ReferSubscriber extends EventEmitter$6 {
		constructor(session) {
			super();
			this._id = null;
			this._session = session;
		}
		get id() {
			return this._id;
		}
		sendRefer(target, options = {}) {
			logger.debug("sendRefer()");
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const eventHandlers = Utils.cloneObject(options.eventHandlers);
			for (const event in eventHandlers) if (Object.prototype.hasOwnProperty.call(eventHandlers, event)) this.on(event, eventHandlers[event]);
			let replaces = null;
			if (options.replaces) {
				const dialog = options.replaces._dialog;
				if (dialog) {
					replaces = dialog.id.call_id;
					replaces += `;to-tag=${dialog.id.remote_tag}`;
					replaces += `;from-tag=${dialog.id.local_tag}`;
				} else {
					replaces = options.replaces._request.call_id;
					replaces += `;to-tag=${options.replaces._to_tag}`;
					replaces += `;from-tag=${options.replaces._from_tag}`;
				}
				replaces = encodeURIComponent(replaces);
			}
			const referTo = `Refer-To: <${target}${replaces ? `?Replaces=${replaces}` : ""}>`;
			extraHeaders.push(referTo);
			if (!extraHeaders.some((header) => header.toLowerCase().startsWith("referred-by:"))) {
				const referredBy = `Referred-By: <${this._session._ua._configuration.uri.scheme}:${this._session._ua._configuration.uri.user}@${this._session._ua._configuration.uri.host}>`;
				extraHeaders.push(referredBy);
			}
			extraHeaders.push(`Contact: ${this._session.contact}`);
			const request = this._session.sendRequest(JsSIP_C.REFER, {
				extraHeaders,
				eventHandlers: {
					onSuccessResponse: (response) => {
						this._requestSucceeded(response);
					},
					onErrorResponse: (response) => {
						this._requestFailed(response, JsSIP_C.causes.REJECTED);
					},
					onTransportError: () => {
						this._requestFailed(null, JsSIP_C.causes.CONNECTION_ERROR);
					},
					onRequestTimeout: () => {
						this._requestFailed(null, JsSIP_C.causes.REQUEST_TIMEOUT);
					},
					onDialogError: () => {
						this._requestFailed(null, JsSIP_C.causes.DIALOG_ERROR);
					},
					onAuthenticated: (_request) => {
						this._id = _request.cseq;
						this.emit("authenticated");
					}
				}
			});
			this._id = request.cseq;
		}
		receiveNotify(request) {
			logger.debug("receiveNotify()");
			if (!request.body) return;
			const status_line = Grammar.parse(request.body.trim().split("\r\n", 1)[0], "Status_Line");
			if (status_line === -1) {
				logger.debug(`receiveNotify() | error parsing NOTIFY body: "${request.body}"`);
				return;
			}
			switch (true) {
				case /^100$/.test(status_line.status_code):
					this.emit("trying", {
						request,
						status_line
					});
					break;
				case /^1[0-9]{2}$/.test(status_line.status_code):
					this.emit("progress", {
						request,
						status_line
					});
					break;
				case /^2[0-9]{2}$/.test(status_line.status_code):
					this.emit("accepted", {
						request,
						status_line
					});
					break;
				default: this.emit("failed", {
					request,
					status_line
				});
			}
		}
		_requestSucceeded(response) {
			logger.debug("REFER succeeded");
			logger.debug("emit \"requestSucceeded\"");
			this.emit("requestSucceeded", { response });
		}
		_requestFailed(response, cause) {
			logger.debug("REFER failed");
			logger.debug("emit \"requestFailed\"");
			this.emit("requestFailed", {
				response: response || null,
				cause
			});
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/RTCSession.js
var require_RTCSession = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter$5 = __require("events").EventEmitter;
	var sdp_transform = require_lib();
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var Exceptions = require_Exceptions();
	var Transactions = require_Transactions();
	var Utils = require_Utils();
	var Timers = require_Timers();
	var SIPMessage = require_SIPMessage();
	var Dialog = require_Dialog();
	var { RequestSender } = require_RequestSender$1();
	var RTCSession_DTMF = require_DTMF();
	var RTCSession_Info = require_Info();
	var RTCSession_ReferNotifier = require_ReferNotifier();
	var RTCSession_ReferSubscriber = require_ReferSubscriber();
	var URI = require_URI();
	var logger = new Logger("RTCSession");
	var C = {
		STATUS_NULL: 0,
		STATUS_INVITE_SENT: 1,
		STATUS_1XX_RECEIVED: 2,
		STATUS_INVITE_RECEIVED: 3,
		STATUS_WAITING_FOR_ANSWER: 4,
		STATUS_ANSWERED: 5,
		STATUS_WAITING_FOR_ACK: 6,
		STATUS_CANCELED: 7,
		STATUS_TERMINATED: 8,
		STATUS_CONFIRMED: 9
	};
	/**
	* Local variables.
	*/
	var holdMediaTypes = ["audio", "video"];
	module.exports = class RTCSession extends EventEmitter$5 {
		/**
		* Expose C object.
		*/
		static get C() {
			return C;
		}
		constructor(ua) {
			logger.debug("new");
			super();
			this._id = null;
			this._ua = ua;
			this._status = C.STATUS_NULL;
			this._dialog = null;
			this._earlyDialogs = {};
			this._contact = null;
			this._from_tag = null;
			this._to_tag = null;
			this._connection = null;
			this._connectionPromiseQueue = Promise.resolve();
			this._request = null;
			this._is_canceled = false;
			this._cancel_reason = "";
			this._is_confirmed = false;
			this._late_sdp = false;
			this._rtcOfferConstraints = null;
			this._rtcAnswerConstraints = null;
			this._localMediaStream = null;
			this._localMediaStreamLocallyGenerated = false;
			this._rtcReady = true;
			this._iceReady = false;
			this._timers = {
				ackTimer: null,
				expiresTimer: null,
				invite2xxTimer: null,
				userNoAnswerTimer: null
			};
			this._direction = null;
			this._local_identity = null;
			this._remote_identity = null;
			this._start_time = null;
			this._end_time = null;
			this._tones = null;
			this._audioMuted = false;
			this._videoMuted = false;
			this._localHold = false;
			this._remoteHold = false;
			this._sessionTimers = {
				enabled: this._ua.configuration.session_timers,
				refreshMethod: this._ua.configuration.session_timers_refresh_method,
				defaultExpires: JsSIP_C.SESSION_EXPIRES,
				currentExpires: null,
				running: false,
				refresher: false,
				timer: null
			};
			this._referSubscribers = {};
			this._data = {};
		}
		/**
		* User API
		*/
		get C() {
			return C;
		}
		get causes() {
			return JsSIP_C.causes;
		}
		get id() {
			return this._id;
		}
		get connection() {
			return this._connection;
		}
		get contact() {
			return this._contact;
		}
		get direction() {
			return this._direction;
		}
		get local_identity() {
			return this._local_identity;
		}
		get remote_identity() {
			return this._remote_identity;
		}
		get start_time() {
			return this._start_time;
		}
		get end_time() {
			return this._end_time;
		}
		get data() {
			return this._data;
		}
		set data(_data) {
			this._data = _data;
		}
		get status() {
			return this._status;
		}
		isInProgress() {
			switch (this._status) {
				case C.STATUS_NULL:
				case C.STATUS_INVITE_SENT:
				case C.STATUS_1XX_RECEIVED:
				case C.STATUS_INVITE_RECEIVED:
				case C.STATUS_WAITING_FOR_ANSWER: return true;
				default: return false;
			}
		}
		isEstablished() {
			switch (this._status) {
				case C.STATUS_ANSWERED:
				case C.STATUS_WAITING_FOR_ACK:
				case C.STATUS_CONFIRMED: return true;
				default: return false;
			}
		}
		isEnded() {
			switch (this._status) {
				case C.STATUS_CANCELED:
				case C.STATUS_TERMINATED: return true;
				default: return false;
			}
		}
		isMuted() {
			return {
				audio: this._audioMuted,
				video: this._videoMuted
			};
		}
		isOnHold() {
			return {
				local: this._localHold,
				remote: this._remoteHold
			};
		}
		connect(target, options = {}, initCallback) {
			logger.debug("connect()");
			const originalTarget = target;
			const eventHandlers = Utils.cloneObject(options.eventHandlers);
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const mediaConstraints = Utils.cloneObject(options.mediaConstraints, {
				audio: true,
				video: true
			});
			const mediaStream = options.mediaStream || null;
			const pcConfig = Utils.cloneObject(options.pcConfig, { iceServers: [] });
			const rtcConstraints = options.rtcConstraints || null;
			const rtcOfferConstraints = options.rtcOfferConstraints || null;
			this._rtcOfferConstraints = rtcOfferConstraints;
			this._rtcAnswerConstraints = options.rtcAnswerConstraints || null;
			this._data = options.data || this._data;
			if (target === void 0) throw new TypeError("Not enough arguments");
			if (this._status !== C.STATUS_NULL) throw new Exceptions.InvalidStateError(this._status);
			if (!window.RTCPeerConnection) throw new Exceptions.NotSupportedError("WebRTC not supported");
			target = this._ua.normalizeTarget(target);
			if (!target) throw new TypeError(`Invalid target: ${originalTarget}`);
			if (this._sessionTimers.enabled) {
				if (Utils.isDecimal(options.sessionTimersExpires)) {
					if (options.sessionTimersExpires >= JsSIP_C.MIN_SESSION_EXPIRES) this._sessionTimers.defaultExpires = options.sessionTimersExpires;
					else this._sessionTimers.defaultExpires = JsSIP_C.SESSION_EXPIRES;
				}
			}
			for (const event in eventHandlers) if (Object.prototype.hasOwnProperty.call(eventHandlers, event)) this.on(event, eventHandlers[event]);
			this._from_tag = Utils.newTag();
			const anonymous = options.anonymous || false;
			const requestParams = { from_tag: this._from_tag };
			this._contact = this._ua.contact.toString({
				anonymous,
				outbound: true
			});
			if (anonymous) {
				requestParams.from_display_name = "Anonymous";
				requestParams.from_uri = new URI("sip", "anonymous", "anonymous.invalid");
				extraHeaders.push(`P-Preferred-Identity: ${this._ua.configuration.uri.toString()}`);
				extraHeaders.push("Privacy: id");
			} else if (options.fromUserName) {
				requestParams.from_uri = new URI("sip", options.fromUserName, this._ua.configuration.uri.host);
				extraHeaders.push(`P-Preferred-Identity: ${this._ua.configuration.uri.toString()}`);
			}
			if (options.fromDisplayName) requestParams.from_display_name = options.fromDisplayName;
			extraHeaders.push(`Contact: ${this._contact}`);
			extraHeaders.push("Content-Type: application/sdp");
			if (this._sessionTimers.enabled) extraHeaders.push(`Session-Expires: ${this._sessionTimers.defaultExpires}${this._ua.configuration.session_timers_force_refresher ? ";refresher=uac" : ""}`);
			this._request = new SIPMessage.InitialOutgoingInviteRequest(target, this._ua, requestParams, extraHeaders);
			this._id = this._request.call_id + this._from_tag;
			this._createRTCConnection(pcConfig, rtcConstraints);
			this._direction = "outgoing";
			this._local_identity = this._request.from;
			this._remote_identity = this._request.to;
			if (initCallback) initCallback(this);
			this._newRTCSession("local", this._request);
			this._sendInitialRequest(mediaConstraints, rtcOfferConstraints, mediaStream);
		}
		init_incoming(request, initCallback) {
			logger.debug("init_incoming()");
			let expires;
			const contentType = request.hasHeader("Content-Type") ? request.getHeader("Content-Type").toLowerCase() : void 0;
			if (request.body && contentType !== "application/sdp") {
				request.reply(415);
				return;
			}
			this._status = C.STATUS_INVITE_RECEIVED;
			this._from_tag = request.from_tag;
			this._id = request.call_id + this._from_tag;
			this._request = request;
			this._contact = this._ua.contact.toString();
			if (request.hasHeader("expires")) expires = request.getHeader("expires") * 1e3;
			request.to_tag = Utils.newTag();
			if (!this._createDialog(request, "UAS", true)) {
				request.reply(500, "Missing Contact header field");
				return;
			}
			if (request.body) this._late_sdp = false;
			else this._late_sdp = true;
			this._status = C.STATUS_WAITING_FOR_ANSWER;
			this._timers.userNoAnswerTimer = setTimeout(() => {
				request.reply(408);
				this._failed("local", null, JsSIP_C.causes.NO_ANSWER);
			}, this._ua.configuration.no_answer_timeout);
			if (expires) this._timers.expiresTimer = setTimeout(() => {
				if (this._status === C.STATUS_WAITING_FOR_ANSWER) {
					request.reply(487);
					this._failed("system", null, JsSIP_C.causes.EXPIRES);
				}
			}, expires);
			this._direction = "incoming";
			this._local_identity = request.to;
			this._remote_identity = request.from;
			if (initCallback) initCallback(this);
			this._newRTCSession("remote", request);
			if (this._status === C.STATUS_TERMINATED) return;
			request.reply(180, null, [`Contact: ${this._contact}`]);
			this._progress("local", null);
		}
		/**
		* Answer the call.
		*/
		answer(options = {}) {
			logger.debug("answer()");
			const request = this._request;
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const mediaConstraints = Utils.cloneObject(options.mediaConstraints);
			const mediaStream = options.mediaStream || null;
			const pcConfig = Utils.cloneObject(options.pcConfig, { iceServers: [] });
			const rtcConstraints = options.rtcConstraints || null;
			const rtcAnswerConstraints = options.rtcAnswerConstraints || null;
			const rtcOfferConstraints = Utils.cloneObject(options.rtcOfferConstraints);
			let tracks;
			let peerHasAudioLine = false;
			let peerHasVideoLine = false;
			let peerOffersFullAudio = false;
			let peerOffersFullVideo = false;
			this._rtcAnswerConstraints = rtcAnswerConstraints;
			this._rtcOfferConstraints = options.rtcOfferConstraints || null;
			this._data = options.data || this._data;
			if (this._direction !== "incoming") throw new Exceptions.NotSupportedError("\"answer\" not supported for outgoing RTCSession");
			if (this._status !== C.STATUS_WAITING_FOR_ANSWER) throw new Exceptions.InvalidStateError(this._status);
			if (this._sessionTimers.enabled) {
				if (Utils.isDecimal(options.sessionTimersExpires)) {
					if (options.sessionTimersExpires >= JsSIP_C.MIN_SESSION_EXPIRES) this._sessionTimers.defaultExpires = options.sessionTimersExpires;
					else this._sessionTimers.defaultExpires = JsSIP_C.SESSION_EXPIRES;
				}
			}
			this._status = C.STATUS_ANSWERED;
			if (!this._createDialog(request, "UAS")) {
				request.reply(500, "Error creating dialog");
				return;
			}
			clearTimeout(this._timers.userNoAnswerTimer);
			extraHeaders.unshift(`Contact: ${this._contact}`);
			const sdp = request.parseSDP();
			if (!Array.isArray(sdp.media)) sdp.media = [sdp.media];
			for (const m of sdp.media) {
				if (m.type === "audio") {
					peerHasAudioLine = true;
					if (!m.direction || m.direction === "sendrecv") peerOffersFullAudio = true;
				}
				if (m.type === "video") {
					peerHasVideoLine = true;
					if (!m.direction || m.direction === "sendrecv") peerOffersFullVideo = true;
				}
			}
			if (mediaStream && mediaConstraints.audio === false) {
				tracks = mediaStream.getAudioTracks();
				for (const track of tracks) mediaStream.removeTrack(track);
			}
			if (mediaStream && mediaConstraints.video === false) {
				tracks = mediaStream.getVideoTracks();
				for (const track of tracks) mediaStream.removeTrack(track);
			}
			if (!mediaStream && mediaConstraints.audio === void 0) mediaConstraints.audio = peerOffersFullAudio;
			if (!mediaStream && mediaConstraints.video === void 0) mediaConstraints.video = peerOffersFullVideo;
			if (!mediaStream && !peerHasAudioLine && !rtcOfferConstraints.offerToReceiveAudio) mediaConstraints.audio = false;
			if (!mediaStream && !peerHasVideoLine && !rtcOfferConstraints.offerToReceiveVideo) mediaConstraints.video = false;
			this._createRTCConnection(pcConfig, rtcConstraints);
			Promise.resolve().then(() => {
				if (mediaStream) return mediaStream;
				else if (mediaConstraints.audio || mediaConstraints.video) {
					this._localMediaStreamLocallyGenerated = true;
					return navigator.mediaDevices.getUserMedia(mediaConstraints).catch((error) => {
						if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
						request.reply(480);
						this._failed("local", null, JsSIP_C.causes.USER_DENIED_MEDIA_ACCESS);
						logger.warn("emit \"getusermediafailed\" [error:%o]", error);
						this.emit("getusermediafailed", error);
						throw new Error("getUserMedia() failed");
					});
				}
			}).then((stream) => {
				if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
				this._localMediaStream = stream;
				if (stream) stream.getTracks().forEach((track) => {
					this._connection.addTrack(track, stream);
				});
			}).then(() => {
				if (this._late_sdp) return;
				const e = {
					originator: "remote",
					type: "offer",
					sdp: request.body
				};
				logger.debug("emit \"sdp\"");
				this.emit("sdp", e);
				const offer = new RTCSessionDescription({
					type: "offer",
					sdp: e.sdp
				});
				this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => this._connection.setRemoteDescription(offer)).catch((error) => {
					request.reply(488);
					this._failed("system", null, JsSIP_C.causes.WEBRTC_ERROR);
					logger.warn("emit \"peerconnection:setremotedescriptionfailed\" [error:%o]", error);
					this.emit("peerconnection:setremotedescriptionfailed", error);
					throw new Error("peerconnection.setRemoteDescription() failed");
				});
				return this._connectionPromiseQueue;
			}).then(() => {
				if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
				this._connecting(request);
				if (!this._late_sdp) return this._createLocalDescription("answer", rtcAnswerConstraints).catch(() => {
					request.reply(500);
					throw new Error("_createLocalDescription() failed");
				});
				else return this._createLocalDescription("offer", this._rtcOfferConstraints).catch(() => {
					request.reply(500);
					throw new Error("_createLocalDescription() failed");
				});
			}).then((desc) => {
				if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
				this._handleSessionTimersInIncomingRequest(request, extraHeaders);
				request.reply(200, null, extraHeaders, desc, () => {
					this._status = C.STATUS_WAITING_FOR_ACK;
					this._setInvite2xxTimer(request, desc);
					this._setACKTimer();
					this._accepted("local");
				}, () => {
					this._failed("system", null, JsSIP_C.causes.CONNECTION_ERROR);
				});
			}).catch((error) => {
				if (this._status === C.STATUS_TERMINATED) return;
				logger.warn(`answer() failed: ${error.message}`);
				this._failed("system", error.message, JsSIP_C.causes.INTERNAL_ERROR);
			});
		}
		/**
		* Terminate the call.
		*/
		terminate(options = {}) {
			logger.debug("terminate()");
			const cause = options.cause || JsSIP_C.causes.BYE;
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const body = options.body;
			let cancel_reason;
			let status_code = options.status_code;
			let reason_phrase = options.reason_phrase;
			if (this._status === C.STATUS_TERMINATED) throw new Exceptions.InvalidStateError(this._status);
			switch (this._status) {
				case C.STATUS_NULL:
				case C.STATUS_INVITE_SENT:
				case C.STATUS_1XX_RECEIVED:
					logger.debug("canceling session");
					if (status_code && (status_code < 200 || status_code >= 700)) throw new TypeError(`Invalid status_code: ${status_code}`);
					else if (status_code) {
						reason_phrase = reason_phrase || JsSIP_C.REASON_PHRASE[status_code] || "";
						cancel_reason = `SIP ;cause=${status_code} ;text="${reason_phrase}"`;
					}
					if (this._status === C.STATUS_NULL || this._status === C.STATUS_INVITE_SENT) {
						this._is_canceled = true;
						this._cancel_reason = cancel_reason;
					} else if (this._status === C.STATUS_1XX_RECEIVED) this._request.cancel(cancel_reason);
					this._status = C.STATUS_CANCELED;
					this._failed("local", null, JsSIP_C.causes.CANCELED);
					break;
				case C.STATUS_WAITING_FOR_ANSWER:
				case C.STATUS_ANSWERED:
					logger.debug("rejecting session");
					status_code = status_code || 480;
					if (status_code < 300 || status_code >= 700) throw new TypeError(`Invalid status_code: ${status_code}`);
					this._request.reply(status_code, reason_phrase, extraHeaders, body);
					this._failed("local", null, JsSIP_C.causes.REJECTED);
					break;
				case C.STATUS_WAITING_FOR_ACK:
				case C.STATUS_CONFIRMED:
					logger.debug("terminating session");
					reason_phrase = options.reason_phrase || JsSIP_C.REASON_PHRASE[status_code] || "";
					if (status_code && (status_code < 200 || status_code >= 700)) throw new TypeError(`Invalid status_code: ${status_code}`);
					else if (status_code) extraHeaders.push(`Reason: SIP ;cause=${status_code}; text="${reason_phrase}"`);
					if (this._status === C.STATUS_WAITING_FOR_ACK && this._direction === "incoming" && this._request.server_transaction.state !== Transactions.Status.TERMINATED) {
						const dialog = this._dialog;
						this.receiveRequest = ({ method }) => {
							if (method === JsSIP_C.ACK) {
								this.sendRequest(JsSIP_C.BYE, {
									extraHeaders,
									body
								});
								dialog.terminate();
							}
						};
						this._request.server_transaction.on("stateChanged", () => {
							if (this._request.server_transaction.state === Transactions.Status.TERMINATED) {
								this.sendRequest(JsSIP_C.BYE, {
									extraHeaders,
									body
								});
								dialog.terminate();
							}
						});
						this._ended("local", null, cause);
						this._dialog = dialog;
						this._ua.newDialog(dialog);
					} else {
						this.sendRequest(JsSIP_C.BYE, {
							extraHeaders,
							body
						});
						this._ended("local", null, cause);
					}
			}
		}
		sendDTMF(tones, options = {}) {
			logger.debug("sendDTMF() | tones: %s", tones);
			let duration = options.duration || null;
			let interToneGap = options.interToneGap || null;
			const transportType = options.transportType || JsSIP_C.DTMF_TRANSPORT.INFO;
			if (tones === void 0) throw new TypeError("Not enough arguments");
			if (this._status !== C.STATUS_CONFIRMED && this._status !== C.STATUS_WAITING_FOR_ACK && this._status !== C.STATUS_1XX_RECEIVED) throw new Exceptions.InvalidStateError(this._status);
			if (transportType !== JsSIP_C.DTMF_TRANSPORT.INFO && transportType !== JsSIP_C.DTMF_TRANSPORT.RFC2833) throw new TypeError(`invalid transportType: ${transportType}`);
			if (typeof tones === "number") tones = tones.toString();
			if (!tones || typeof tones !== "string" || !tones.match(/^[0-9A-DR#*,]+$/i)) throw new TypeError(`Invalid tones: ${tones}`);
			if (duration && !Utils.isDecimal(duration)) throw new TypeError(`Invalid tone duration: ${duration}`);
			else if (!duration) duration = RTCSession_DTMF.C.DEFAULT_DURATION;
			else if (duration < RTCSession_DTMF.C.MIN_DURATION) {
				logger.debug(`"duration" value is lower than the minimum allowed, setting it to ${RTCSession_DTMF.C.MIN_DURATION} milliseconds`);
				duration = RTCSession_DTMF.C.MIN_DURATION;
			} else if (duration > RTCSession_DTMF.C.MAX_DURATION) {
				logger.debug(`"duration" value is greater than the maximum allowed, setting it to ${RTCSession_DTMF.C.MAX_DURATION} milliseconds`);
				duration = RTCSession_DTMF.C.MAX_DURATION;
			} else duration = Math.abs(duration);
			options.duration = duration;
			if (interToneGap && !Utils.isDecimal(interToneGap)) throw new TypeError(`Invalid interToneGap: ${interToneGap}`);
			else if (!interToneGap) interToneGap = RTCSession_DTMF.C.DEFAULT_INTER_TONE_GAP;
			else if (interToneGap < RTCSession_DTMF.C.MIN_INTER_TONE_GAP) {
				logger.debug(`"interToneGap" value is lower than the minimum allowed, setting it to ${RTCSession_DTMF.C.MIN_INTER_TONE_GAP} milliseconds`);
				interToneGap = RTCSession_DTMF.C.MIN_INTER_TONE_GAP;
			} else interToneGap = Math.abs(interToneGap);
			if (transportType === JsSIP_C.DTMF_TRANSPORT.RFC2833) {
				const sender = this._getDTMFRTPSender();
				if (sender) {
					tones = sender.toneBuffer + tones;
					sender.insertDTMF(tones, duration, interToneGap);
				}
				return;
			}
			if (this._tones) {
				this._tones += tones;
				return;
			}
			this._tones = tones;
			_sendDTMF.call(this);
			function _sendDTMF() {
				let timeout;
				if (this._status === C.STATUS_TERMINATED || !this._tones) {
					this._tones = null;
					return;
				}
				const tone = this._tones[0];
				this._tones = this._tones.substring(1);
				if (tone === ",") timeout = 2e3;
				else {
					const dtmf = new RTCSession_DTMF(this);
					options.eventHandlers = { onFailed: () => {
						this._tones = null;
					} };
					dtmf.send(tone, options);
					timeout = duration + interToneGap;
				}
				setTimeout(_sendDTMF.bind(this), timeout);
			}
		}
		sendInfo(contentType, body, options = {}) {
			logger.debug("sendInfo()");
			if (this._status !== C.STATUS_CONFIRMED && this._status !== C.STATUS_WAITING_FOR_ACK && this._status !== C.STATUS_1XX_RECEIVED) throw new Exceptions.InvalidStateError(this._status);
			new RTCSession_Info(this).send(contentType, body, options);
		}
		/**
		* Mute
		*/
		mute(options = {
			audio: true,
			video: false
		}) {
			logger.debug("mute()");
			let audioMuted = false, videoMuted = false;
			if (this._audioMuted === false && options.audio) {
				audioMuted = true;
				this._audioMuted = true;
				this._toggleMuteAudio(true);
			}
			if (this._videoMuted === false && options.video) {
				videoMuted = true;
				this._videoMuted = true;
				this._toggleMuteVideo(true);
			}
			if (audioMuted === true || videoMuted === true) this._onmute({
				audio: audioMuted,
				video: videoMuted
			});
		}
		/**
		* Unmute
		*/
		unmute(options = {
			audio: true,
			video: true
		}) {
			logger.debug("unmute()");
			let audioUnMuted = false, videoUnMuted = false;
			if (this._audioMuted === true && options.audio) {
				audioUnMuted = true;
				this._audioMuted = false;
				if (this._localHold === false) this._toggleMuteAudio(false);
			}
			if (this._videoMuted === true && options.video) {
				videoUnMuted = true;
				this._videoMuted = false;
				if (this._localHold === false) this._toggleMuteVideo(false);
			}
			if (audioUnMuted === true || videoUnMuted === true) this._onunmute({
				audio: audioUnMuted,
				video: videoUnMuted
			});
		}
		/**
		* Hold
		*/
		hold(options = {}, done) {
			logger.debug("hold()");
			if (this._status !== C.STATUS_WAITING_FOR_ACK && this._status !== C.STATUS_CONFIRMED) return false;
			if (this._localHold === true) return false;
			if (!this.isReadyToReOffer()) return false;
			this._localHold = true;
			this._onhold("local");
			const eventHandlers = {
				succeeded: () => {
					if (done) done();
				},
				failed: () => {
					this.terminate({
						cause: JsSIP_C.causes.WEBRTC_ERROR,
						status_code: 500,
						reason_phrase: "Hold Failed"
					});
				}
			};
			if (options.useUpdate) this._sendUpdate({
				sdpOffer: true,
				eventHandlers,
				extraHeaders: options.extraHeaders
			});
			else this._sendReinvite({
				eventHandlers,
				extraHeaders: options.extraHeaders
			});
			return true;
		}
		unhold(options = {}, done) {
			logger.debug("unhold()");
			if (this._status !== C.STATUS_WAITING_FOR_ACK && this._status !== C.STATUS_CONFIRMED) return false;
			if (this._localHold === false) return false;
			if (!this.isReadyToReOffer()) return false;
			this._localHold = false;
			this._onunhold("local");
			const eventHandlers = {
				succeeded: () => {
					if (done) done();
				},
				failed: () => {
					this.terminate({
						cause: JsSIP_C.causes.WEBRTC_ERROR,
						status_code: 500,
						reason_phrase: "Unhold Failed"
					});
				}
			};
			if (options.useUpdate) this._sendUpdate({
				sdpOffer: true,
				eventHandlers,
				extraHeaders: options.extraHeaders
			});
			else this._sendReinvite({
				eventHandlers,
				extraHeaders: options.extraHeaders
			});
			return true;
		}
		renegotiate(options = {}, done) {
			logger.debug("renegotiate()");
			const rtcOfferConstraints = options.rtcOfferConstraints || null;
			if (this._status !== C.STATUS_WAITING_FOR_ACK && this._status !== C.STATUS_CONFIRMED) return false;
			if (!this.isReadyToReOffer()) return false;
			const eventHandlers = {
				succeeded: () => {
					if (done) done();
				},
				failed: () => {
					this.terminate({
						cause: JsSIP_C.causes.WEBRTC_ERROR,
						status_code: 500,
						reason_phrase: "Media Renegotiation Failed"
					});
				}
			};
			this._setLocalMediaStatus();
			if (options.useUpdate) this._sendUpdate({
				sdpOffer: true,
				eventHandlers,
				rtcOfferConstraints,
				extraHeaders: options.extraHeaders
			});
			else this._sendReinvite({
				eventHandlers,
				rtcOfferConstraints,
				extraHeaders: options.extraHeaders
			});
			return true;
		}
		/**
		* Refer
		*/
		refer(target, options) {
			logger.debug("refer()");
			const originalTarget = target;
			if (this._status !== C.STATUS_WAITING_FOR_ACK && this._status !== C.STATUS_CONFIRMED) return false;
			target = this._ua.normalizeTarget(target);
			if (!target) throw new TypeError(`Invalid target: ${originalTarget}`);
			const referSubscriber = new RTCSession_ReferSubscriber(this);
			referSubscriber.sendRefer(target, options);
			let id = referSubscriber.id;
			this._referSubscribers[id] = referSubscriber;
			referSubscriber.on("requestFailed", () => {
				delete this._referSubscribers[id];
			});
			referSubscriber.on("accepted", () => {
				delete this._referSubscribers[id];
			});
			referSubscriber.on("failed", () => {
				delete this._referSubscribers[id];
			});
			referSubscriber.on("authenticated", () => {
				delete this._referSubscribers[id];
				id = referSubscriber.id;
				this._referSubscribers[id] = referSubscriber;
			});
			return referSubscriber;
		}
		/**
		* Send a generic in-dialog Request
		*/
		sendRequest(method, options) {
			logger.debug("sendRequest()");
			if (this._dialog) return this._dialog.sendRequest(method, options);
			else {
				const dialogsArray = Object.values(this._earlyDialogs);
				if (dialogsArray.length > 0) return dialogsArray[0].sendRequest(method, options);
				logger.warn("sendRequest() | no valid early dialog found");
				return;
			}
		}
		/**
		* In dialog Request Reception
		*/
		receiveRequest(request) {
			logger.debug("receiveRequest()");
			if (request.method === JsSIP_C.CANCEL) {
				if (this._status === C.STATUS_WAITING_FOR_ANSWER || this._status === C.STATUS_ANSWERED) {
					this._status = C.STATUS_CANCELED;
					this._request.reply(487);
					this._failed("remote", request, JsSIP_C.causes.CANCELED);
				}
			} else switch (request.method) {
				case JsSIP_C.ACK:
					if (this._status !== C.STATUS_WAITING_FOR_ACK) return;
					this._status = C.STATUS_CONFIRMED;
					clearTimeout(this._timers.ackTimer);
					clearTimeout(this._timers.invite2xxTimer);
					if (this._late_sdp) {
						if (!request.body) {
							this.terminate({
								cause: JsSIP_C.causes.MISSING_SDP,
								status_code: 400
							});
							break;
						}
						const e = {
							originator: "remote",
							type: "answer",
							sdp: request.body
						};
						logger.debug("emit \"sdp\"");
						this.emit("sdp", e);
						const answer = new RTCSessionDescription({
							type: "answer",
							sdp: e.sdp
						});
						this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => this._connection.setRemoteDescription(answer)).then(() => {
							if (!this._is_confirmed) this._confirmed("remote", request);
						}).catch((error) => {
							this.terminate({
								cause: JsSIP_C.causes.BAD_MEDIA_DESCRIPTION,
								status_code: 488
							});
							logger.warn("emit \"peerconnection:setremotedescriptionfailed\" [error:%o]", error);
							this.emit("peerconnection:setremotedescriptionfailed", error);
						});
					} else if (!this._is_confirmed) this._confirmed("remote", request);
					break;
				case JsSIP_C.BYE:
					if (this._status === C.STATUS_CONFIRMED || this._status === C.STATUS_WAITING_FOR_ACK) {
						request.reply(200);
						this._ended("remote", request, JsSIP_C.causes.BYE);
					} else if (this._status === C.STATUS_INVITE_RECEIVED || this._status === C.STATUS_WAITING_FOR_ANSWER) {
						request.reply(200);
						this._request.reply(487, "BYE Received");
						this._ended("remote", request, JsSIP_C.causes.BYE);
					} else request.reply(403, "Wrong Status");
					break;
				case JsSIP_C.INVITE:
					if (this._status === C.STATUS_CONFIRMED) {
						if (request.hasHeader("replaces")) this._receiveReplaces(request);
						else this._receiveReinvite(request);
					} else request.reply(403, "Wrong Status");
					break;
				case JsSIP_C.INFO:
					if (this._status === C.STATUS_1XX_RECEIVED || this._status === C.STATUS_WAITING_FOR_ANSWER || this._status === C.STATUS_ANSWERED || this._status === C.STATUS_WAITING_FOR_ACK || this._status === C.STATUS_CONFIRMED) {
						const contentType = request.hasHeader("Content-Type") ? request.getHeader("Content-Type").toLowerCase() : void 0;
						if (contentType && contentType.match(/^application\/dtmf-relay/i)) new RTCSession_DTMF(this).init_incoming(request);
						else if (contentType !== void 0) new RTCSession_Info(this).init_incoming(request);
						else request.reply(415);
					} else request.reply(403, "Wrong Status");
					break;
				case JsSIP_C.UPDATE:
					if (this._status === C.STATUS_CONFIRMED) this._receiveUpdate(request);
					else request.reply(403, "Wrong Status");
					break;
				case JsSIP_C.REFER:
					if (this._status === C.STATUS_CONFIRMED) this._receiveRefer(request);
					else request.reply(403, "Wrong Status");
					break;
				case JsSIP_C.NOTIFY:
					if (this._status === C.STATUS_CONFIRMED) this._receiveNotify(request);
					else request.reply(403, "Wrong Status");
					break;
				default: request.reply(501);
			}
		}
		/**
		* Session Callbacks
		*/
		onTransportError() {
			logger.warn("onTransportError()");
			if (this._status !== C.STATUS_TERMINATED) this.terminate({
				status_code: 500,
				reason_phrase: JsSIP_C.causes.CONNECTION_ERROR,
				cause: JsSIP_C.causes.CONNECTION_ERROR
			});
		}
		onRequestTimeout() {
			logger.warn("onRequestTimeout()");
			if (this._status !== C.STATUS_TERMINATED) this.terminate({
				status_code: 408,
				reason_phrase: JsSIP_C.causes.REQUEST_TIMEOUT,
				cause: JsSIP_C.causes.REQUEST_TIMEOUT
			});
		}
		onDialogError() {
			logger.warn("onDialogError()");
			if (this._status !== C.STATUS_TERMINATED) this.terminate({
				status_code: 500,
				reason_phrase: JsSIP_C.causes.DIALOG_ERROR,
				cause: JsSIP_C.causes.DIALOG_ERROR
			});
		}
		newDTMF(data) {
			logger.debug("newDTMF()");
			this.emit("newDTMF", data);
		}
		newInfo(data) {
			logger.debug("newInfo()");
			this.emit("newInfo", data);
		}
		/**
		* Check if RTCSession is ready for an outgoing re-INVITE or UPDATE with SDP.
		*/
		isReadyToReOffer() {
			if (!this._rtcReady) {
				logger.debug("isReadyToReOffer() | internal WebRTC status not ready");
				return false;
			}
			if (!this._dialog) {
				logger.debug("isReadyToReOffer() | session not established yet");
				return false;
			}
			if (this._dialog.uac_pending_reply === true || this._dialog.uas_pending_reply === true) {
				logger.debug("isReadyToReOffer() | there is another INVITE/UPDATE transaction in progress");
				return false;
			}
			return true;
		}
		_close() {
			logger.debug("close()");
			if (this._localMediaStream && this._localMediaStreamLocallyGenerated) {
				logger.debug("close() | closing local MediaStream");
				Utils.closeMediaStream(this._localMediaStream);
			}
			if (this._status === C.STATUS_TERMINATED) return;
			this._status = C.STATUS_TERMINATED;
			if (this._connection) try {
				this._connection.close();
			} catch (error) {
				logger.warn("close() | error closing the RTCPeerConnection: %o", error);
			}
			for (const timer in this._timers) if (Object.prototype.hasOwnProperty.call(this._timers, timer)) clearTimeout(this._timers[timer]);
			clearTimeout(this._sessionTimers.timer);
			if (this._dialog) {
				this._dialog.terminate();
				delete this._dialog;
			}
			for (const dialog in this._earlyDialogs) if (Object.prototype.hasOwnProperty.call(this._earlyDialogs, dialog)) {
				this._earlyDialogs[dialog].terminate();
				delete this._earlyDialogs[dialog];
			}
			for (const subscriber in this._referSubscribers) if (Object.prototype.hasOwnProperty.call(this._referSubscribers, subscriber)) delete this._referSubscribers[subscriber];
			this._ua.destroyRTCSession(this);
		}
		/**
		* Private API.
		*/
		/**
		* RFC3261 13.3.1.4
		* Response retransmissions cannot be accomplished by transaction layer
		*  since it is destroyed when receiving the first 2xx answer
		*/
		_setInvite2xxTimer(request, body) {
			let timeout = Timers.T1;
			function invite2xxRetransmission() {
				if (this._status !== C.STATUS_WAITING_FOR_ACK) return;
				request.reply(200, null, [`Contact: ${this._contact}`], body);
				if (timeout < Timers.T2) {
					timeout = timeout * 2;
					if (timeout > Timers.T2) timeout = Timers.T2;
				}
				this._timers.invite2xxTimer = setTimeout(invite2xxRetransmission.bind(this), timeout);
			}
			this._timers.invite2xxTimer = setTimeout(invite2xxRetransmission.bind(this), timeout);
		}
		/**
		* RFC3261 14.2
		* If a UAS generates a 2xx response and never receives an ACK,
		*  it SHOULD generate a BYE to terminate the dialog.
		*/
		_setACKTimer() {
			this._timers.ackTimer = setTimeout(() => {
				if (this._status === C.STATUS_WAITING_FOR_ACK) {
					logger.debug("no ACK received, terminating the session");
					clearTimeout(this._timers.invite2xxTimer);
					this.sendRequest(JsSIP_C.BYE);
					this._ended("remote", null, JsSIP_C.causes.NO_ACK);
				}
			}, Timers.TIMER_H);
		}
		_createRTCConnection(pcConfig, rtcConstraints) {
			this._connection = new RTCPeerConnection(pcConfig, rtcConstraints);
			this._connection.addEventListener("iceconnectionstatechange", () => {
				if (this._connection.iceConnectionState === "failed") this.terminate({
					cause: JsSIP_C.causes.RTP_TIMEOUT,
					status_code: 408,
					reason_phrase: JsSIP_C.causes.RTP_TIMEOUT
				});
			});
			logger.debug("emit \"peerconnection\"");
			this.emit("peerconnection", { peerconnection: this._connection });
		}
		_createLocalDescription(type, constraints) {
			logger.debug("createLocalDescription()");
			if (type !== "offer" && type !== "answer") throw new Error(`createLocalDescription() | invalid type "${type}"`);
			const connection = this._connection;
			this._rtcReady = false;
			return Promise.resolve().then(() => {
				if (type === "offer") return connection.createOffer(constraints).catch((error) => {
					logger.warn("emit \"peerconnection:createofferfailed\" [error:%o]", error);
					this.emit("peerconnection:createofferfailed", error);
					return Promise.reject(error);
				});
				else return connection.createAnswer(constraints).catch((error) => {
					logger.warn("emit \"peerconnection:createanswerfailed\" [error:%o]", error);
					this.emit("peerconnection:createanswerfailed", error);
					return Promise.reject(error);
				});
			}).then((desc) => {
				return connection.setLocalDescription(desc).catch((error) => {
					this._rtcReady = true;
					logger.warn("emit \"peerconnection:setlocaldescriptionfailed\" [error:%o]", error);
					this.emit("peerconnection:setlocaldescriptionfailed", error);
					return Promise.reject(error);
				});
			}).then(() => {
				/**
				* Resolve right away if:
				* - 'connection.iceGatheringState' is 'complete' and no 'iceRestart' constraint is set.
				* - 'connection.iceGatheringState' is 'gathering' and 'iceReady' is true.
				*/
				const iceRestart = constraints && constraints.iceRestart;
				if (connection.iceGatheringState === "complete" && !iceRestart || connection.iceGatheringState === "gathering" && this._iceReady) {
					this._rtcReady = true;
					const e = {
						originator: "local",
						type,
						sdp: connection.localDescription.sdp
					};
					logger.debug("emit \"sdp\"");
					this.emit("sdp", e);
					return Promise.resolve(e.sdp);
				}
				return new Promise((resolve) => {
					let finished = false;
					let iceCandidateListener;
					let iceGatheringStateListener;
					this._iceReady = false;
					const ready = () => {
						if (finished) return;
						connection.removeEventListener("icecandidate", iceCandidateListener);
						connection.removeEventListener("icegatheringstatechange", iceGatheringStateListener);
						finished = true;
						this._rtcReady = true;
						this._iceReady = true;
						const e = {
							originator: "local",
							type,
							sdp: connection.localDescription.sdp
						};
						logger.debug("emit \"sdp\"");
						this.emit("sdp", e);
						resolve(e.sdp);
					};
					connection.addEventListener("icecandidate", iceCandidateListener = (event) => {
						const candidate = event.candidate;
						if (candidate) this.emit("icecandidate", {
							candidate,
							ready
						});
						else ready();
					});
					connection.addEventListener("icegatheringstatechange", iceGatheringStateListener = () => {
						if (connection.iceGatheringState === "complete") ready();
					});
				});
			});
		}
		/**
		* Dialog Management
		*/
		_createDialog(message, type, early) {
			const local_tag = type === "UAS" ? message.to_tag : message.from_tag;
			const remote_tag = type === "UAS" ? message.from_tag : message.to_tag;
			const id = message.call_id + local_tag + remote_tag;
			let early_dialog = this._earlyDialogs[id];
			if (early) {
				if (early_dialog) return true;
				else {
					early_dialog = new Dialog(this, message, type, Dialog.C.STATUS_EARLY);
					if (early_dialog.error) {
						logger.debug(early_dialog.error);
						this._failed("remote", message, JsSIP_C.causes.INTERNAL_ERROR);
						return false;
					} else {
						this._earlyDialogs[id] = early_dialog;
						return true;
					}
				}
			} else {
				this._from_tag = message.from_tag;
				this._to_tag = message.to_tag;
				if (early_dialog) {
					early_dialog.update(message, type);
					this._dialog = early_dialog;
					delete this._earlyDialogs[id];
					return true;
				}
				const dialog = new Dialog(this, message, type);
				if (dialog.error) {
					logger.debug(dialog.error);
					this._failed("remote", message, JsSIP_C.causes.INTERNAL_ERROR);
					return false;
				} else {
					this._dialog = dialog;
					return true;
				}
			}
		}
		/**
		* In dialog INVITE Reception
		*/
		_receiveReinvite(request) {
			logger.debug("receiveReinvite()");
			const contentType = request.hasHeader("Content-Type") ? request.getHeader("Content-Type").toLowerCase() : void 0;
			const data = {
				request,
				callback: void 0,
				reject: reject.bind(this)
			};
			let rejected = false;
			function reject(options = {}) {
				rejected = true;
				const status_code = options.status_code || 403;
				const reason_phrase = options.reason_phrase || "";
				const extraHeaders = Utils.cloneArray(options.extraHeaders);
				if (this._status !== C.STATUS_CONFIRMED) return false;
				if (status_code < 300 || status_code >= 700) throw new TypeError(`Invalid status_code: ${status_code}`);
				request.reply(status_code, reason_phrase, extraHeaders);
			}
			this.emit("reinvite", data);
			if (rejected) return;
			this._late_sdp = false;
			if (!request.body) {
				this._late_sdp = true;
				if (this._remoteHold) {
					this._remoteHold = false;
					this._onunhold("remote");
				}
				this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => this._createLocalDescription("offer", this._rtcOfferConstraints)).then((sdp) => {
					sendAnswer.call(this, sdp);
				}).catch(() => {
					request.reply(500);
				});
				return;
			}
			if (contentType !== "application/sdp") {
				logger.debug("invalid Content-Type");
				request.reply(415);
				return;
			}
			this._processInDialogSdpOffer(request).then((desc) => {
				if (this._status === C.STATUS_TERMINATED) return;
				sendAnswer.call(this, desc);
			}).catch((error) => {
				logger.warn(error);
			});
			function sendAnswer(desc) {
				const extraHeaders = [`Contact: ${this._contact}`];
				this._handleSessionTimersInIncomingRequest(request, extraHeaders);
				if (this._late_sdp) desc = this._mangleOffer(desc);
				request.reply(200, null, extraHeaders, desc, () => {
					this._status = C.STATUS_WAITING_FOR_ACK;
					this._setInvite2xxTimer(request, desc);
					this._setACKTimer();
				});
				if (typeof data.callback === "function") data.callback();
			}
		}
		/**
		* In dialog UPDATE Reception
		*/
		_receiveUpdate(request) {
			logger.debug("receiveUpdate()");
			const contentType = request.hasHeader("Content-Type") ? request.getHeader("Content-Type").toLowerCase() : void 0;
			const data = {
				request,
				callback: void 0,
				reject: reject.bind(this)
			};
			let rejected = false;
			function reject(options = {}) {
				rejected = true;
				const status_code = options.status_code || 403;
				const reason_phrase = options.reason_phrase || "";
				const extraHeaders = Utils.cloneArray(options.extraHeaders);
				if (this._status !== C.STATUS_CONFIRMED) return false;
				if (status_code < 300 || status_code >= 700) throw new TypeError(`Invalid status_code: ${status_code}`);
				request.reply(status_code, reason_phrase, extraHeaders);
			}
			this.emit("update", data);
			if (rejected) return;
			if (!request.body) {
				sendAnswer.call(this, null);
				return;
			}
			if (contentType !== "application/sdp") {
				logger.debug("invalid Content-Type");
				request.reply(415);
				return;
			}
			this._processInDialogSdpOffer(request).then((desc) => {
				if (this._status === C.STATUS_TERMINATED) return;
				sendAnswer.call(this, desc);
			}).catch((error) => {
				logger.warn(error);
			});
			function sendAnswer(desc) {
				const extraHeaders = [`Contact: ${this._contact}`];
				this._handleSessionTimersInIncomingRequest(request, extraHeaders);
				request.reply(200, null, extraHeaders, desc);
				if (typeof data.callback === "function") data.callback();
			}
		}
		_processInDialogSdpOffer(request) {
			logger.debug("_processInDialogSdpOffer()");
			const sdp = request.parseSDP();
			let hold = false;
			for (const m of sdp.media) {
				if (holdMediaTypes.indexOf(m.type) === -1) continue;
				const direction = m.direction || sdp.direction || "sendrecv";
				if (direction === "sendonly" || direction === "inactive") hold = true;
				else {
					hold = false;
					break;
				}
			}
			const e = {
				originator: "remote",
				type: "offer",
				sdp: request.body
			};
			logger.debug("emit \"sdp\"");
			this.emit("sdp", e);
			const offer = new RTCSessionDescription({
				type: "offer",
				sdp: e.sdp
			});
			this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => {
				if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
				return this._connection.setRemoteDescription(offer).catch((error) => {
					request.reply(488);
					logger.warn("emit \"peerconnection:setremotedescriptionfailed\" [error:%o]", error);
					this.emit("peerconnection:setremotedescriptionfailed", error);
					throw error;
				});
			}).then(() => {
				if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
				if (this._remoteHold === true && hold === false) {
					this._remoteHold = false;
					this._onunhold("remote");
				} else if (this._remoteHold === false && hold === true) {
					this._remoteHold = true;
					this._onhold("remote");
				}
			}).then(() => {
				if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
				return this._createLocalDescription("answer", this._rtcAnswerConstraints).catch((error) => {
					request.reply(500);
					logger.warn("emit \"peerconnection:createtelocaldescriptionfailed\" [error:%o]", error);
					throw error;
				});
			}).catch((error) => {
				logger.warn("_processInDialogSdpOffer() failed [error: %o]", error);
			});
			return this._connectionPromiseQueue;
		}
		/**
		* In dialog Refer Reception
		*/
		_receiveRefer(request) {
			logger.debug("receiveRefer()");
			if (!request.refer_to) {
				logger.debug("no Refer-To header field present in REFER");
				request.reply(400);
				return;
			}
			if (request.refer_to.uri.scheme !== JsSIP_C.SIP) {
				logger.debug("Refer-To header field points to a non-SIP URI scheme");
				request.reply(416);
				return;
			}
			request.reply(202);
			const notifier = new RTCSession_ReferNotifier(this, request.cseq);
			logger.debug("emit \"refer\"");
			this.emit("refer", {
				request,
				accept: (initCallback, options) => {
					accept.call(this, initCallback, options);
				},
				reject: () => {
					reject.call(this);
				}
			});
			function accept(initCallback, options = {}) {
				initCallback = typeof initCallback === "function" ? initCallback : null;
				if (this._status !== C.STATUS_WAITING_FOR_ACK && this._status !== C.STATUS_CONFIRMED) return false;
				const session = new RTCSession(this._ua);
				session.on("progress", ({ response }) => {
					notifier.notify(response.status_code, response.reason_phrase);
				});
				session.on("accepted", ({ response }) => {
					notifier.notify(response.status_code, response.reason_phrase);
				});
				session.on("_failed", ({ message, cause }) => {
					if (message) notifier.notify(message.status_code, message.reason_phrase);
					else notifier.notify(487, cause);
				});
				if (request.refer_to.uri.hasHeader("replaces")) {
					const replaces = decodeURIComponent(request.refer_to.uri.getHeader("replaces"));
					options.extraHeaders = Utils.cloneArray(options.extraHeaders);
					options.extraHeaders.push(`Replaces: ${replaces}`);
				}
				const target_uri = request.refer_to.uri.clone();
				target_uri.clearHeaders();
				session.connect(target_uri, options, initCallback);
			}
			function reject() {
				notifier.notify(603);
			}
		}
		/**
		* In dialog Notify Reception
		*/
		_receiveNotify(request) {
			logger.debug("receiveNotify()");
			if (!request.event) request.reply(400);
			switch (request.event.event) {
				case "refer": {
					let id;
					let referSubscriber;
					if (request.event.params && request.event.params.id) {
						id = request.event.params.id;
						referSubscriber = this._referSubscribers[id];
					} else if (Object.keys(this._referSubscribers).length === 1) referSubscriber = this._referSubscribers[Object.keys(this._referSubscribers)[0]];
					else {
						request.reply(400, "Missing event id parameter");
						return;
					}
					if (!referSubscriber) {
						request.reply(481, "Subscription does not exist");
						return;
					}
					referSubscriber.receiveNotify(request);
					request.reply(200);
					break;
				}
				default: request.reply(489);
			}
		}
		/**
		* INVITE with Replaces Reception
		*/
		_receiveReplaces(request) {
			logger.debug("receiveReplaces()");
			function accept(initCallback) {
				if (this._status !== C.STATUS_WAITING_FOR_ACK && this._status !== C.STATUS_CONFIRMED) return false;
				const session = new RTCSession(this._ua);
				session.on("confirmed", () => {
					this.terminate();
				});
				session.init_incoming(request, initCallback);
			}
			function reject() {
				logger.debug("Replaced INVITE rejected by the user");
				request.reply(486);
			}
			this.emit("replaces", {
				request,
				accept: (initCallback) => {
					accept.call(this, initCallback);
				},
				reject: () => {
					reject.call(this);
				}
			});
		}
		/**
		* Initial Request Sender
		*/
		_sendInitialRequest(mediaConstraints, rtcOfferConstraints, mediaStream) {
			const request_sender = new RequestSender(this._ua, this._request, {
				onRequestTimeout: () => {
					this.onRequestTimeout();
				},
				onTransportError: () => {
					this.onTransportError();
				},
				onAuthenticated: (request) => {
					this._request = request;
				},
				onReceiveResponse: (response) => {
					this._receiveInviteResponse(response);
				}
			});
			Promise.resolve().then(() => {
				if (mediaStream) return mediaStream;
				else if (mediaConstraints.audio || mediaConstraints.video) {
					this._localMediaStreamLocallyGenerated = true;
					return navigator.mediaDevices.getUserMedia(mediaConstraints).catch((error) => {
						if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
						this._failed("local", null, JsSIP_C.causes.USER_DENIED_MEDIA_ACCESS);
						logger.warn("emit \"getusermediafailed\" [error:%o]", error);
						this.emit("getusermediafailed", error);
						throw error;
					});
				}
			}).then((stream) => {
				if (this._status === C.STATUS_TERMINATED) throw new Error("terminated");
				this._localMediaStream = stream;
				if (stream) stream.getTracks().forEach((track) => {
					this._connection.addTrack(track, stream);
				});
				this._connecting(this._request);
				return this._createLocalDescription("offer", rtcOfferConstraints).catch((error) => {
					this._failed("local", null, JsSIP_C.causes.WEBRTC_ERROR);
					throw error;
				});
			}).then((desc) => {
				if (this._is_canceled || this._status === C.STATUS_TERMINATED) throw new Error("terminated");
				this._request.body = desc;
				this._status = C.STATUS_INVITE_SENT;
				logger.debug("emit \"sending\" [request:%o]", this._request);
				this.emit("sending", { request: this._request });
				request_sender.send();
			}).catch((error) => {
				if (this._status === C.STATUS_TERMINATED) return;
				logger.warn(error);
			});
		}
		/**
		* Get DTMF RTCRtpSender.
		*/
		_getDTMFRTPSender() {
			const sender = this._connection.getSenders().find((rtpSender) => {
				return rtpSender.track && rtpSender.track.kind === "audio";
			});
			if (!(sender && sender.dtmf)) {
				logger.warn("sendDTMF() | no local audio track to send DTMF with");
				return;
			}
			return sender.dtmf;
		}
		/**
		* Reception of Response for Initial INVITE
		*/
		_receiveInviteResponse(response) {
			logger.debug("receiveInviteResponse()");
			if (this._dialog && response.status_code >= 200 && response.status_code <= 299) {
				if (this._dialog.id.call_id === response.call_id && this._dialog.id.local_tag === response.from_tag && this._dialog.id.remote_tag === response.to_tag) {
					this.sendRequest(JsSIP_C.ACK);
					return;
				} else {
					const dialog = new Dialog(this, response, "UAC");
					if (dialog.error !== void 0) {
						logger.debug(dialog.error);
						return;
					}
					this.sendRequest(JsSIP_C.ACK);
					this.sendRequest(JsSIP_C.BYE);
					return;
				}
			}
			if (this._is_canceled) {
				if (response.status_code >= 100 && response.status_code < 200) this._request.cancel(this._cancel_reason);
				else if (response.status_code >= 200 && response.status_code < 299) this._acceptAndTerminate(response);
				return;
			}
			if (this._status !== C.STATUS_INVITE_SENT && this._status !== C.STATUS_1XX_RECEIVED) return;
			switch (true) {
				case /^100$/.test(response.status_code):
					this._status = C.STATUS_1XX_RECEIVED;
					break;
				case /^1[0-9]{2}$/.test(response.status_code): {
					if (!response.to_tag) {
						logger.debug("1xx response received without to tag");
						break;
					}
					if (response.hasHeader("contact")) {
						if (!this._createDialog(response, "UAC", true)) break;
					}
					this._status = C.STATUS_1XX_RECEIVED;
					if (!response.body) {
						this._progress("remote", response);
						break;
					}
					const e = {
						originator: "remote",
						type: "answer",
						sdp: response.body
					};
					logger.debug("emit \"sdp\"");
					this.emit("sdp", e);
					const answer = new RTCSessionDescription({
						type: "answer",
						sdp: e.sdp
					});
					this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => this._connection.setRemoteDescription(answer)).then(() => this._progress("remote", response)).catch((error) => {
						logger.warn("emit \"peerconnection:setremotedescriptionfailed\" [error:%o]", error);
						this.emit("peerconnection:setremotedescriptionfailed", error);
					});
					break;
				}
				case /^2[0-9]{2}$/.test(response.status_code): {
					this._status = C.STATUS_CONFIRMED;
					if (!response.body) {
						this._acceptAndTerminate(response, 400, JsSIP_C.causes.MISSING_SDP);
						this._failed("remote", response, JsSIP_C.causes.BAD_MEDIA_DESCRIPTION);
						break;
					}
					if (!this._createDialog(response, "UAC")) break;
					const e = {
						originator: "remote",
						type: "answer",
						sdp: response.body
					};
					logger.debug("emit \"sdp\"");
					this.emit("sdp", e);
					const answer = new RTCSessionDescription({
						type: "answer",
						sdp: e.sdp
					});
					this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => {
						if (this._connection.signalingState === "stable") return this._connection.createOffer(this._rtcOfferConstraints).then((offer) => this._connection.setLocalDescription(offer)).catch((error) => {
							this._acceptAndTerminate(response, 500, error.toString());
							this._failed("local", response, JsSIP_C.causes.WEBRTC_ERROR);
						});
					}).then(() => {
						this._connection.setRemoteDescription(answer).then(() => {
							this._handleSessionTimersInIncomingResponse(response);
							this._accepted("remote", response);
							this.sendRequest(JsSIP_C.ACK);
							this._confirmed("local", null);
						}).catch((error) => {
							this._acceptAndTerminate(response, 488, "Not Acceptable Here");
							this._failed("remote", response, JsSIP_C.causes.BAD_MEDIA_DESCRIPTION);
							logger.warn("emit \"peerconnection:setremotedescriptionfailed\" [error:%o]", error);
							this.emit("peerconnection:setremotedescriptionfailed", error);
						});
					});
					break;
				}
				default: {
					const cause = Utils.sipErrorCause(response.status_code);
					this._failed("remote", response, cause);
				}
			}
		}
		/**
		* Send Re-INVITE
		*/
		_sendReinvite(options = {}) {
			logger.debug("sendReinvite()");
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const eventHandlers = Utils.cloneObject(options.eventHandlers);
			const rtcOfferConstraints = options.rtcOfferConstraints || this._rtcOfferConstraints || null;
			let succeeded = false;
			extraHeaders.push(`Contact: ${this._contact}`);
			extraHeaders.push("Content-Type: application/sdp");
			if (this._sessionTimers.running) extraHeaders.push(`Session-Expires: ${this._sessionTimers.currentExpires};refresher=${this._sessionTimers.refresher ? "uac" : "uas"}`);
			this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => this._createLocalDescription("offer", rtcOfferConstraints)).then((sdp) => {
				sdp = this._mangleOffer(sdp);
				const e = {
					originator: "local",
					type: "offer",
					sdp
				};
				logger.debug("emit \"sdp\"");
				this.emit("sdp", e);
				this.sendRequest(JsSIP_C.INVITE, {
					extraHeaders,
					body: sdp,
					eventHandlers: {
						onSuccessResponse: (response) => {
							onSucceeded.call(this, response);
							succeeded = true;
						},
						onErrorResponse: (response) => {
							onFailed.call(this, response);
						},
						onTransportError: () => {
							this.onTransportError();
						},
						onRequestTimeout: () => {
							this.onRequestTimeout();
						},
						onDialogError: () => {
							this.onDialogError();
						}
					}
				});
			}).catch(() => {
				onFailed();
			});
			function onSucceeded(response) {
				if (this._status === C.STATUS_TERMINATED) return;
				this.sendRequest(JsSIP_C.ACK);
				if (succeeded) return;
				this._handleSessionTimersInIncomingResponse(response);
				if (!response.body) {
					onFailed.call(this);
					return;
				} else if (!response.hasHeader("Content-Type") || response.getHeader("Content-Type").toLowerCase() !== "application/sdp") {
					onFailed.call(this);
					return;
				}
				const e = {
					originator: "remote",
					type: "answer",
					sdp: response.body
				};
				logger.debug("emit \"sdp\"");
				this.emit("sdp", e);
				const answer = new RTCSessionDescription({
					type: "answer",
					sdp: e.sdp
				});
				this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => this._connection.setRemoteDescription(answer)).then(() => {
					if (eventHandlers.succeeded) eventHandlers.succeeded(response);
				}).catch((error) => {
					onFailed.call(this);
					logger.warn("emit \"peerconnection:setremotedescriptionfailed\" [error:%o]", error);
					this.emit("peerconnection:setremotedescriptionfailed", error);
				});
			}
			function onFailed(response) {
				if (eventHandlers.failed) eventHandlers.failed(response);
			}
		}
		/**
		* Send UPDATE
		*/
		_sendUpdate(options = {}) {
			logger.debug("sendUpdate()");
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const eventHandlers = Utils.cloneObject(options.eventHandlers);
			const rtcOfferConstraints = options.rtcOfferConstraints || this._rtcOfferConstraints || null;
			const sdpOffer = options.sdpOffer || false;
			let succeeded = false;
			extraHeaders.push(`Contact: ${this._contact}`);
			if (this._sessionTimers.running) extraHeaders.push(`Session-Expires: ${this._sessionTimers.currentExpires};refresher=${this._sessionTimers.refresher ? "uac" : "uas"}`);
			if (sdpOffer) {
				extraHeaders.push("Content-Type: application/sdp");
				this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => this._createLocalDescription("offer", rtcOfferConstraints)).then((sdp) => {
					sdp = this._mangleOffer(sdp);
					const e = {
						originator: "local",
						type: "offer",
						sdp
					};
					logger.debug("emit \"sdp\"");
					this.emit("sdp", e);
					this.sendRequest(JsSIP_C.UPDATE, {
						extraHeaders,
						body: sdp,
						eventHandlers: {
							onSuccessResponse: (response) => {
								onSucceeded.call(this, response);
								succeeded = true;
							},
							onErrorResponse: (response) => {
								onFailed.call(this, response);
							},
							onTransportError: () => {
								this.onTransportError();
							},
							onRequestTimeout: () => {
								this.onRequestTimeout();
							},
							onDialogError: () => {
								this.onDialogError();
							}
						}
					});
				}).catch(() => {
					onFailed.call(this);
				});
			} else this.sendRequest(JsSIP_C.UPDATE, {
				extraHeaders,
				eventHandlers: {
					onSuccessResponse: (response) => {
						onSucceeded.call(this, response);
					},
					onErrorResponse: (response) => {
						onFailed.call(this, response);
					},
					onTransportError: () => {
						this.onTransportError();
					},
					onRequestTimeout: () => {
						this.onRequestTimeout();
					},
					onDialogError: () => {
						this.onDialogError();
					}
				}
			});
			function onSucceeded(response) {
				if (this._status === C.STATUS_TERMINATED) return;
				if (succeeded) return;
				this._handleSessionTimersInIncomingResponse(response);
				if (sdpOffer) {
					if (!response.body) {
						onFailed.call(this);
						return;
					} else if (!response.hasHeader("Content-Type") || response.getHeader("Content-Type").toLowerCase() !== "application/sdp") {
						onFailed.call(this);
						return;
					}
					const e = {
						originator: "remote",
						type: "answer",
						sdp: response.body
					};
					logger.debug("emit \"sdp\"");
					this.emit("sdp", e);
					const answer = new RTCSessionDescription({
						type: "answer",
						sdp: e.sdp
					});
					this._connectionPromiseQueue = this._connectionPromiseQueue.then(() => this._connection.setRemoteDescription(answer)).then(() => {
						if (eventHandlers.succeeded) eventHandlers.succeeded(response);
					}).catch((error) => {
						onFailed.call(this);
						logger.warn("emit \"peerconnection:setremotedescriptionfailed\" [error:%o]", error);
						this.emit("peerconnection:setremotedescriptionfailed", error);
					});
				} else if (eventHandlers.succeeded) eventHandlers.succeeded(response);
			}
			function onFailed(response) {
				if (eventHandlers.failed) eventHandlers.failed(response);
			}
		}
		_acceptAndTerminate(response, status_code, reason_phrase) {
			logger.debug("acceptAndTerminate()");
			const extraHeaders = [];
			if (status_code) {
				reason_phrase = reason_phrase || JsSIP_C.REASON_PHRASE[status_code] || "";
				extraHeaders.push(`Reason: SIP ;cause=${status_code}; text="${reason_phrase}"`);
			}
			if (this._dialog || this._createDialog(response, "UAC")) {
				this.sendRequest(JsSIP_C.ACK);
				this.sendRequest(JsSIP_C.BYE, { extraHeaders });
			}
			this._status = C.STATUS_TERMINATED;
		}
		/**
		* Correctly set the SDP direction attributes if the call is on local hold
		*/
		_mangleOffer(sdp) {
			if (!this._localHold && !this._remoteHold) return sdp;
			sdp = sdp_transform.parse(sdp);
			if (this._localHold && !this._remoteHold) {
				logger.debug("mangleOffer() | me on hold, mangling offer");
				for (const m of sdp.media) {
					if (holdMediaTypes.indexOf(m.type) === -1) continue;
					if (!m.direction) m.direction = "sendonly";
					else if (m.direction === "sendrecv") m.direction = "sendonly";
					else if (m.direction === "recvonly") m.direction = "inactive";
				}
			} else if (this._localHold && this._remoteHold) {
				logger.debug("mangleOffer() | both on hold, mangling offer");
				for (const m of sdp.media) {
					if (holdMediaTypes.indexOf(m.type) === -1) continue;
					m.direction = "inactive";
				}
			} else if (this._remoteHold) {
				logger.debug("mangleOffer() | remote on hold, mangling offer");
				for (const m of sdp.media) {
					if (holdMediaTypes.indexOf(m.type) === -1) continue;
					if (!m.direction) m.direction = "recvonly";
					else if (m.direction === "sendrecv") m.direction = "recvonly";
					else if (m.direction === "recvonly") m.direction = "inactive";
				}
			}
			return sdp_transform.write(sdp);
		}
		_setLocalMediaStatus() {
			let enableAudio = true, enableVideo = true;
			if (this._localHold || this._remoteHold) {
				enableAudio = false;
				enableVideo = false;
			}
			if (this._audioMuted) enableAudio = false;
			if (this._videoMuted) enableVideo = false;
			this._toggleMuteAudio(!enableAudio);
			this._toggleMuteVideo(!enableVideo);
		}
		/**
		* Handle SessionTimers for an incoming INVITE or UPDATE.
		* @param  {IncomingRequest} request
		* @param  {Array} responseExtraHeaders  Extra headers for the 200 response.
		*/
		_handleSessionTimersInIncomingRequest(request, responseExtraHeaders) {
			if (!this._sessionTimers.enabled) return;
			let session_expires_refresher;
			if (request.session_expires && request.session_expires >= JsSIP_C.MIN_SESSION_EXPIRES) {
				this._sessionTimers.currentExpires = request.session_expires;
				session_expires_refresher = request.session_expires_refresher || "uas";
			} else {
				this._sessionTimers.currentExpires = this._sessionTimers.defaultExpires;
				session_expires_refresher = "uas";
			}
			responseExtraHeaders.push(`Session-Expires: ${this._sessionTimers.currentExpires};refresher=${session_expires_refresher}`);
			this._sessionTimers.refresher = session_expires_refresher === "uas";
			this._runSessionTimer();
		}
		/**
		* Handle SessionTimers for an incoming response to INVITE or UPDATE.
		* @param  {IncomingResponse} response
		*/
		_handleSessionTimersInIncomingResponse(response) {
			if (!this._sessionTimers.enabled) return;
			let session_expires_refresher;
			if (response.session_expires && response.session_expires >= JsSIP_C.MIN_SESSION_EXPIRES) {
				this._sessionTimers.currentExpires = response.session_expires;
				session_expires_refresher = response.session_expires_refresher || "uac";
			} else {
				this._sessionTimers.currentExpires = this._sessionTimers.defaultExpires;
				session_expires_refresher = "uac";
			}
			this._sessionTimers.refresher = session_expires_refresher === "uac";
			this._runSessionTimer();
		}
		_runSessionTimer() {
			const expires = this._sessionTimers.currentExpires;
			this._sessionTimers.running = true;
			clearTimeout(this._sessionTimers.timer);
			if (this._sessionTimers.refresher) this._sessionTimers.timer = setTimeout(() => {
				if (this._status === C.STATUS_TERMINATED) return;
				if (!this.isReadyToReOffer()) return;
				logger.debug("runSessionTimer() | sending session refresh request");
				if (this._sessionTimers.refreshMethod === JsSIP_C.UPDATE) this._sendUpdate();
				else this._sendReinvite();
			}, expires * 500);
			else this._sessionTimers.timer = setTimeout(() => {
				if (this._status === C.STATUS_TERMINATED) return;
				logger.warn("runSessionTimer() | timer expired, terminating the session");
				this.terminate({
					cause: JsSIP_C.causes.REQUEST_TIMEOUT,
					status_code: 408,
					reason_phrase: "Session Timer Expired"
				});
			}, expires * 1100);
		}
		_toggleMuteAudio(mute) {
			const senders = this._connection.getSenders().filter((sender) => {
				return sender.track && sender.track.kind === "audio";
			});
			for (const sender of senders) sender.track.enabled = !mute;
		}
		_toggleMuteVideo(mute) {
			const senders = this._connection.getSenders().filter((sender) => {
				return sender.track && sender.track.kind === "video";
			});
			for (const sender of senders) sender.track.enabled = !mute;
		}
		_newRTCSession(originator, request) {
			logger.debug("newRTCSession()");
			this._ua.newRTCSession(this, {
				originator,
				session: this,
				request
			});
		}
		_connecting(request) {
			logger.debug("session connecting");
			logger.debug("emit \"connecting\"");
			this.emit("connecting", { request });
		}
		_progress(originator, response) {
			logger.debug("session progress");
			logger.debug("emit \"progress\"");
			this.emit("progress", {
				originator,
				response: response || null
			});
		}
		_accepted(originator, message) {
			logger.debug("session accepted");
			this._start_time = /* @__PURE__ */ new Date();
			logger.debug("emit \"accepted\"");
			this.emit("accepted", {
				originator,
				response: message || null
			});
		}
		_confirmed(originator, ack) {
			logger.debug("session confirmed");
			this._is_confirmed = true;
			logger.debug("emit \"confirmed\"");
			this.emit("confirmed", {
				originator,
				ack: ack || null
			});
		}
		_ended(originator, message, cause) {
			logger.debug("session ended");
			this._end_time = /* @__PURE__ */ new Date();
			this._close();
			logger.debug("emit \"ended\"");
			this.emit("ended", {
				originator,
				message: message || null,
				cause
			});
		}
		_failed(originator, message, cause) {
			logger.debug("session failed");
			logger.debug("emit \"_failed\"");
			this.emit("_failed", {
				originator,
				message: message || null,
				cause
			});
			this._close();
			logger.debug("emit \"failed\"");
			this.emit("failed", {
				originator,
				message: message || null,
				cause
			});
		}
		_onhold(originator) {
			logger.debug("session onhold");
			this._setLocalMediaStatus();
			logger.debug("emit \"hold\"");
			this.emit("hold", { originator });
		}
		_onunhold(originator) {
			logger.debug("session onunhold");
			this._setLocalMediaStatus();
			logger.debug("emit \"unhold\"");
			this.emit("unhold", { originator });
		}
		_onmute({ audio, video }) {
			logger.debug("session onmute");
			this._setLocalMediaStatus();
			logger.debug("emit \"muted\"");
			this.emit("muted", {
				audio,
				video
			});
		}
		_onunmute({ audio, video }) {
			logger.debug("session onunmute");
			this._setLocalMediaStatus();
			logger.debug("emit \"unmuted\"");
			this.emit("unmuted", {
				audio,
				video
			});
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/Subscriber.js
var require_Subscriber = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter$4 = __require("events").EventEmitter;
	var Exceptions = require_Exceptions();
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var Utils = require_Utils();
	var Grammar = require_Grammar();
	var SIPMessage = require_SIPMessage();
	var { RequestSender } = require_RequestSender$1();
	var Dialog = require_Dialog();
	var logger = new Logger("Subscriber");
	/**
	* Termination codes.
	*/
	var C = {
		SUBSCRIBE_RESPONSE_TIMEOUT: 0,
		SUBSCRIBE_TRANSPORT_ERROR: 1,
		SUBSCRIBE_NON_OK_RESPONSE: 2,
		SUBSCRIBE_WRONG_OK_RESPONSE: 3,
		SUBSCRIBE_AUTHENTICATION_FAILED: 4,
		UNSUBSCRIBE_TIMEOUT: 5,
		FINAL_NOTIFY_RECEIVED: 6,
		WRONG_NOTIFY_RECEIVED: 7,
		UA_STOPPED: 8,
		STATE_PENDING: 0,
		STATE_ACTIVE: 1,
		STATE_TERMINATED: 2,
		STATE_INIT: 3,
		STATE_WAITING_NOTIFY: 4,
		DEFAULT_EXPIRES_SEC: 900,
		FINAL_NOTIFY_TIMEOUT_SEC: 32
	};
	/**
	* RFC 6665 Subscriber implementation.
	*/
	module.exports = class Subscriber extends EventEmitter$4 {
		/**
		* Expose C object.
		*/
		static get C() {
			return C;
		}
		/**
		* @param {UA} ua - reference to JsSIP.UA
		* @param {string} target
		* @param {string} eventName - Event header value. May end with optional ;id=xxx
		* @param {string} accept - Accept header value.
		*
		* @param {SubscriberOption} options - optional parameters.
		*   @param {number} expires - Expires header value. Default is 900.
		*   @param {string} contentType - Content-Type header value. Used for SUBSCRIBE with body
		*   @param {string} allowEvents - Allow-Events header value.
		*   @param {RequestParams} params - Will have priority over ua.configuration.
		*      If set please define: to_uri, to_display_name, from_uri, from_display_name
		*   @param {Array<string>} extraHeaders - Additional SIP headers.
		*/
		constructor(ua, target, eventName, accept, { expires, contentType, allowEvents, params, extraHeaders } = {}) {
			logger.debug("new");
			super();
			if (!target) throw new TypeError("Not enough arguments: Missing target");
			if (!eventName) throw new TypeError("Not enough arguments: Missing eventName");
			if (!accept) throw new TypeError("Not enough arguments: Missing accept");
			const event_header = Grammar.parse(eventName, "Event");
			if (event_header === -1) throw new TypeError("Missing Event header field");
			this._ua = ua;
			this._target = this._ua.normalizeTarget(target);
			if (!this._target) throw new TypeError(`Invalid target: ${target}`);
			if (!Utils.isDecimal(expires) || expires <= 0) expires = C.DEFAULT_EXPIRES_SEC;
			this._expires = expires;
			this._content_type = contentType;
			this._params = Utils.cloneObject(params);
			if (!this._params.from_uri) this._params.from_uri = this._ua.configuration.uri;
			this._params.from_tag = Utils.newTag();
			this._params.to_tag = null;
			this._params.call_id = Utils.createRandomToken(20);
			if (this._params.cseq === void 0) this._params.cseq = Math.floor(Math.random() * 1e4 + 1);
			this._state = C.STATE_INIT;
			this._dialog = null;
			this._accepted = false;
			this._initial_cseq = null;
			this._expires_timer = null;
			this._expires_timestamp = null;
			this._terminated = false;
			this._event_name = event_header.event;
			this._event_id = event_header.params && event_header.params.id;
			let eventValue = this._event_name;
			if (this._event_id) eventValue += `;id=${this._event_id}`;
			this._headers = Utils.cloneArray(extraHeaders);
			this._headers = this._headers.concat([
				`Event: ${eventValue}`,
				`Expires: ${this._expires}`,
				`Accept: ${accept}`
			]);
			if (!this._headers.find((header) => header.startsWith("Contact"))) {
				const contact = `Contact: ${this._ua._contact.toString()}`;
				this._headers.push(contact);
			}
			if (allowEvents) this._headers.push(`Allow-Events: ${allowEvents}`);
			this._queue = [];
			this._data = {};
		}
		get C() {
			return C;
		}
		/**
		* Get dialog state.
		*/
		get state() {
			return this._state;
		}
		/**
		* Get dialog id.
		*/
		get id() {
			return this._dialog ? this._dialog.id : null;
		}
		get data() {
			return this._data;
		}
		set data(_data) {
			this._data = _data;
		}
		onRequestTimeout() {
			this._terminateDialog(C.SUBSCRIBE_RESPONSE_TIMEOUT);
		}
		onTransportError() {
			this._terminateDialog(C.SUBSCRIBE_TRANSPORT_ERROR);
		}
		/**
		* Whether this subscriber is still waiting for the NOTIFY that creates the
		* subscription dialog and the given NOTIFY belongs to its initial SUBSCRIBE.
		*
		* RFC 6665 4.1.2.4: the first NOTIFY may arrive before the 2xx response to
		* the initial SUBSCRIBE, in which case it is the one creating the dialog.
		*
		* @param {string} call_id - Call-ID of the received NOTIFY.
		* @param {string} to_tag - To tag of the received NOTIFY.
		*/
		matchEarlyNotify(call_id, to_tag) {
			return this._dialog === null && this._state === C.STATE_WAITING_NOTIFY && call_id === this._params.call_id && to_tag === this._params.from_tag;
		}
		/**
		* UA callback. Process the NOTIFY that arrived before the 2xx response to
		* the initial SUBSCRIBE. It creates the subscription dialog (RFC 6665
		* 4.1.2.4).
		*/
		receiveEarlyNotify(request) {
			const dialog = new Dialog(this, request, "UAS");
			if (dialog.error) {
				logger.warn(dialog.error);
				request.reply(400);
				return;
			}
			dialog.local_seqnum = this._initial_cseq;
			this._dialog = dialog;
			logger.debug("dialog created by the NOTIFY preceding the SUBSCRIBE 2xx");
			dialog.receiveRequest(request);
		}
		/**
		* Dialog callback.
		*/
		receiveRequest(request) {
			if (request.method !== JsSIP_C.NOTIFY) {
				logger.warn("received non-NOTIFY request");
				request.reply(405);
				return;
			}
			const event_header = request.parseHeader("Event");
			if (!event_header) {
				logger.warn("missing Event header");
				request.reply(400);
				this._terminateDialog(C.WRONG_NOTIFY_RECEIVED);
				return;
			}
			const event_name = event_header.event;
			const event_id = event_header.params && event_header.params.id;
			if (event_name !== this._event_name || event_id !== this._event_id) {
				logger.warn("Event header does not match the one in SUBSCRIBE request");
				request.reply(489);
				this._terminateDialog(C.WRONG_NOTIFY_RECEIVED);
				return;
			}
			const subs_state = request.parseHeader("subscription-state");
			if (!subs_state) {
				logger.warn("missing Subscription-State header");
				request.reply(400);
				this._terminateDialog(C.WRONG_NOTIFY_RECEIVED);
				return;
			}
			const new_state = this._parseSubscriptionState(subs_state.state);
			if (new_state === void 0) {
				logger.warn(`Invalid Subscription-State header value: ${subs_state.state}`);
				request.reply(400);
				this._terminateDialog(C.WRONG_NOTIFY_RECEIVED);
				return;
			}
			request.reply(200);
			const prev_state = this._state;
			if (prev_state !== C.STATE_TERMINATED && new_state !== C.STATE_TERMINATED) {
				this._state = new_state;
				if (subs_state.expires !== void 0) {
					const expires = subs_state.expires;
					const expires_timestamp = (/* @__PURE__ */ new Date()).getTime() + expires * 1e3;
					if (this._expires_timestamp - expires_timestamp > 2e3) {
						logger.debug("update sending re-SUBSCRIBE time");
						this._scheduleSubscribe(expires);
					}
				}
			}
			if (prev_state !== C.STATE_PENDING && new_state === C.STATE_PENDING) {
				logger.debug("emit \"pending\"");
				this.emit("pending");
			} else if (prev_state !== C.STATE_ACTIVE && new_state === C.STATE_ACTIVE) {
				logger.debug("emit \"active\"");
				this.emit("active");
			}
			const body = request.body;
			const is_final = new_state === C.STATE_TERMINATED;
			if (body) {
				const content_type = request.getHeader("content-type");
				logger.debug("emit \"notify\"");
				this.emit("notify", is_final, request, body, content_type);
			}
			if (is_final) {
				const reason = subs_state.reason;
				let retry_after = void 0;
				if (subs_state.params && subs_state.params["retry-after"] !== void 0) retry_after = parseInt(subs_state.params["retry-after"]);
				this._terminateDialog(C.FINAL_NOTIFY_RECEIVED, reason, retry_after);
			}
		}
		/**
		* User API
		*/
		/**
		* Send the initial (non-fetch)  and subsequent subscribe.
		* @param {string} body - subscribe request body.
		*/
		subscribe(body = null) {
			logger.debug("subscribe()");
			if (this._state === C.STATE_INIT) this._sendInitialSubscribe(body, this._headers);
			else this._sendSubsequentSubscribe(body, this._headers);
		}
		/**
		* terminate.
		* Send un-subscribe or fetch-subscribe (with Expires: 0).
		* @param {string} body - un-subscribe request body
		*/
		terminate(body = null) {
			logger.debug("terminate()");
			if (this._state === C.STATE_INIT) throw new Exceptions.InvalidStateError(this._state);
			if (this._terminated) return;
			this._terminated = true;
			clearTimeout(this._expires_timer);
			this._expires_timer = null;
			const headers = this._headers.map((header) => {
				return header.startsWith("Expires") ? "Expires: 0" : header;
			});
			this._sendSubsequentSubscribe(body, headers);
		}
		/**
		* Private API.
		*/
		_terminateDialog(terminationCode, reason = void 0, retryAfter = void 0, response = void 0) {
			if (this._state === C.STATE_TERMINATED) return;
			this._state = C.STATE_TERMINATED;
			clearTimeout(this._expires_timer);
			if (this._dialog) {
				this._dialog.terminate();
				this._dialog = null;
			}
			this._ua.destroySubscriber(this);
			logger.debug(`emit "terminated" code=${terminationCode}`);
			this.emit("terminated", terminationCode, reason, retryAfter, response);
		}
		_sendInitialSubscribe(body, headers) {
			if (body) {
				if (!this._content_type) throw new TypeError("content_type is undefined");
				headers = Utils.cloneArray(headers);
				headers.push(`Content-Type: ${this._content_type}`);
			}
			this._state = C.STATE_WAITING_NOTIFY;
			this._ua.newSubscriber(this);
			const request = new SIPMessage.OutgoingRequest(JsSIP_C.SUBSCRIBE, this._target, this._ua, this._params, headers, body);
			this._initial_cseq = request.cseq;
			new RequestSender(this._ua, request, {
				onRequestTimeout: () => {
					this.onRequestTimeout();
				},
				onTransportError: () => {
					this.onTransportError();
				},
				onAuthenticated: (authenticated_request) => {
					this._initial_cseq = authenticated_request.cseq;
					if (this._dialog) this._dialog.local_seqnum = this._initial_cseq;
				},
				onReceiveResponse: (response) => {
					this._receiveSubscribeResponse(response);
				}
			}).send();
		}
		_sendSubsequentSubscribe(body, headers) {
			if (this._state === C.STATE_TERMINATED) return;
			if (!this._dialog) {
				logger.debug("enqueue subscribe");
				this._queue.push({
					body,
					headers: Utils.cloneArray(headers)
				});
				return;
			}
			if (body) {
				if (!this._content_type) throw new TypeError("content_type is undefined");
				headers = Utils.cloneArray(headers);
				headers.push(`Content-Type: ${this._content_type}`);
			}
			this._dialog.sendRequest(JsSIP_C.SUBSCRIBE, {
				body,
				extraHeaders: headers,
				eventHandlers: {
					onRequestTimeout: () => {
						this.onRequestTimeout();
					},
					onTransportError: () => {
						this.onTransportError();
					},
					onSuccessResponse: (response) => {
						this._receiveSubscribeResponse(response);
					},
					onErrorResponse: (response) => {
						this._receiveSubscribeResponse(response);
					},
					onDialogError: (response) => {
						this._receiveSubscribeResponse(response);
					}
				}
			});
		}
		_receiveSubscribeResponse(response) {
			if (this._state === C.STATE_TERMINATED) return;
			if (response.status_code >= 200 && response.status_code < 300) {
				if (this._dialog === null) {
					const dialog = new Dialog(this, response, "UAC");
					if (dialog.error) {
						logger.warn(dialog.error);
						this._terminateDialog(C.SUBSCRIBE_WRONG_OK_RESPONSE, void 0, void 0, response);
						return;
					}
					this._dialog = dialog;
				}
				if (!this._accepted) {
					this._accepted = true;
					logger.debug("emit \"accepted\"");
					this.emit("accepted");
					const queue = this._queue;
					this._queue = [];
					for (const subscribe of queue) {
						logger.debug("dequeue subscribe");
						this._sendSubsequentSubscribe(subscribe.body, subscribe.headers);
					}
				}
				if (this._terminated) {
					if (this._ua.status === this._ua.C.STATUS_USER_CLOSED) this._terminateDialog(C.UA_STOPPED, void 0, void 0, response);
					else this._scheduleFinalNotifyTimeout();
					return;
				}
				const expires_value = response.getHeader("expires");
				let expires = parseInt(expires_value);
				if (!Utils.isDecimal(expires) || expires <= 0) {
					logger.warn(`response without Expires header, setting a default value of ${C.DEFAULT_EXPIRES_SEC}`);
					expires = C.DEFAULT_EXPIRES_SEC;
				}
				if (expires > 0) this._scheduleSubscribe(expires);
			} else if (response.status_code === 401 || response.status_code === 407) this._terminateDialog(C.SUBSCRIBE_AUTHENTICATION_FAILED, void 0, void 0, response);
			else if (response.status_code >= 300) this._terminateDialog(C.SUBSCRIBE_NON_OK_RESPONSE, void 0, void 0, response);
		}
		_scheduleSubscribe(expires) {
			const timeout = expires >= 140 ? expires * 1e3 / 2 + Math.floor((expires / 2 - 70) * 1e3 * Math.random()) : expires * 1e3 - 5e3;
			this._expires_timestamp = (/* @__PURE__ */ new Date()).getTime() + expires * 1e3;
			logger.debug(`next SUBSCRIBE will be sent in ${Math.floor(timeout / 1e3)} sec`);
			clearTimeout(this._expires_timer);
			this._expires_timer = setTimeout(() => {
				this._expires_timer = null;
				this._sendSubsequentSubscribe(null, this._headers);
			}, timeout);
		}
		_scheduleFinalNotifyTimeout() {
			clearTimeout(this._expires_timer);
			this._expires_timer = setTimeout(() => {
				this._expires_timer = null;
				logger.debug("no final NOTIFY received after un-SUBSCRIBE");
				this._terminateDialog(C.UNSUBSCRIBE_TIMEOUT);
			}, C.FINAL_NOTIFY_TIMEOUT_SEC * 1e3);
		}
		_parseSubscriptionState(strState) {
			switch (strState) {
				case "pending": return C.STATE_PENDING;
				case "active": return C.STATE_ACTIVE;
				case "terminated": return C.STATE_TERMINATED;
				case "init": return C.STATE_INIT;
				case "notify_wait": return C.STATE_WAITING_NOTIFY;
				default: return;
			}
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/Notifier.js
var require_Notifier = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter$3 = __require("events").EventEmitter;
	var Exceptions = require_Exceptions();
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var Utils = require_Utils();
	var Dialog = require_Dialog();
	var logger = new Logger("Notifier");
	/**
	* Termination codes.
	*/
	var C = {
		NOTIFY_RESPONSE_TIMEOUT: 0,
		NOTIFY_TRANSPORT_ERROR: 1,
		NOTIFY_NON_OK_RESPONSE: 2,
		NOTIFY_AUTHENTICATION_FAILED: 3,
		FINAL_NOTIFY_SENT: 4,
		UNSUBSCRIBE_RECEIVED: 5,
		SUBSCRIPTION_EXPIRED: 6,
		STATE_PENDING: 0,
		STATE_ACTIVE: 1,
		STATE_TERMINATED: 2,
		DEFAULT_EXPIRES_SEC: 900
	};
	/**
	* RFC 6665 Notifier implementation.
	*/
	module.exports = class Notifier extends EventEmitter$3 {
		/**
		* Expose C object.
		*/
		static get C() {
			return C;
		}
		static init_incoming(request, callback) {
			try {
				Notifier.checkSubscribe(request);
			} catch (error) {
				logger.warn("Notifier.init_incoming: invalid request. Error: ", error.message);
				request.reply(405);
				return;
			}
			callback();
		}
		static checkSubscribe(subscribe) {
			if (!subscribe) throw new TypeError("Not enough arguments. Missing subscribe request");
			if (subscribe.method !== JsSIP_C.SUBSCRIBE) throw new TypeError("Invalid method for Subscribe request");
			if (!subscribe.hasHeader("contact")) throw new TypeError("Missing Contact header in subscribe request");
			if (!subscribe.hasHeader("event")) throw new TypeError("Missing Event header in subscribe request");
			const expires = subscribe.getHeader("expires");
			if (expires) {
				const parsed_expires = parseInt(expires);
				if (!Utils.isDecimal(parsed_expires) || parsed_expires < 0) throw new TypeError("Invalid Expires header field in subscribe request");
			}
		}
		/**
		* @param {UA} ua - JsSIP User Agent instance.
		* @param {IncomingRequest} subscribe - Subscribe request.
		* @param {string} contentType - Content-Type header value.
		* @param {NotifierOptions} options - Optional parameters.
		*   @param {Array<string>}  extraHeaders - Additional SIP headers.
		*   @param {string} allowEvents - Allow-Events header value.
		*   @param {boolean} pending - Set initial dialog state as "pending".
		*   @param {number} defaultExpires - Default expires value (seconds).
		*/
		constructor(ua, subscribe, contentType, { extraHeaders, allowEvents, pending, defaultExpires }) {
			logger.debug("new");
			super();
			if (!contentType) throw new TypeError("Not enough arguments. Missing contentType");
			Notifier.checkSubscribe(subscribe);
			const eventName = subscribe.getHeader("event");
			this._ua = ua;
			this._initial_subscribe = subscribe;
			this._expires_timestamp = null;
			this._expires_timer = null;
			this._defaultExpires = defaultExpires || C.DEFAULT_EXPIRES_SEC;
			this._state = pending ? C.STATE_PENDING : C.STATE_ACTIVE;
			this._content_type = contentType;
			this._headers = Utils.cloneArray(extraHeaders);
			this._headers.push(`Event: ${eventName}`);
			this._contact = this._headers.find((header) => header.startsWith("Contact"));
			if (!this._contact) {
				this._contact = `Contact: ${this._ua._contact.toString()}`;
				this._headers.push(this._contact);
			}
			if (allowEvents) this._headers.push(`Allow-Events: ${allowEvents}`);
			this._target = subscribe.from.uri.user;
			subscribe.to_tag = Utils.newTag();
			this._data = {};
		}
		get C() {
			return C;
		}
		/**
		* Get dialog state.
		*/
		get state() {
			return this._state;
		}
		/**
		* Get dialog id.
		*/
		get id() {
			return this._dialog ? this._dialog.id : null;
		}
		get data() {
			return this._data;
		}
		set data(_data) {
			this._data = _data;
		}
		/**
		* Dialog callback.
		* Called also for initial subscribe.
		* Supported RFC 6665 4.4.3: initial fetch subscribe (with expires: 0).
		*/
		receiveRequest(request) {
			if (request.method !== JsSIP_C.SUBSCRIBE) {
				request.reply(405);
				return;
			}
			this._setExpires(request);
			if (!this._dialog) this._dialog = new Dialog(this, request, "UAS");
			request.reply(200, null, [`Expires: ${this._expires}`, `${this._contact}`]);
			const body = request.body;
			const content_type = request.getHeader("content-type");
			const is_unsubscribe = this._expires === 0;
			if (!is_unsubscribe) this._setExpiresTimer();
			logger.debug("emit \"subscribe\"");
			this.emit("subscribe", is_unsubscribe, request, body, content_type);
			if (is_unsubscribe) this._terminateDialog(C.UNSUBSCRIBE_RECEIVED);
		}
		/**
		* User API
		*/
		/**
		* Call this method after creating the Notifier instance and setting the event handlers.
		*/
		start() {
			logger.debug("start()");
			if (this._state === C.STATE_TERMINATED) throw new Exceptions.InvalidStateError(this._state);
			this.receiveRequest(this._initial_subscribe);
		}
		/**
		* Switch pending dialog state to active.
		*/
		setActiveState() {
			logger.debug("setActiveState()");
			if (this._state === C.STATE_TERMINATED) throw new Exceptions.InvalidStateError(this._state);
			if (this._state === C.STATE_PENDING) this._state = C.STATE_ACTIVE;
		}
		/**
		*  Send the initial and subsequent notify request.
		*  @param {string} body - notify request body.
		*/
		notify(body = null) {
			logger.debug("notify()");
			if (this._state === C.STATE_TERMINATED) throw new Exceptions.InvalidStateError(this._state);
			const expires = Math.floor((this._expires_timestamp - (/* @__PURE__ */ new Date()).getTime()) / 1e3);
			if (expires <= 0) {
				if (!this._expires_timer) logger.error("expires timer is not set");
				clearTimeout(this._expires_timer);
				this.terminate(body, "timeout");
			} else this._sendNotify([`;expires=${expires}`], body);
		}
		/**
		*  Terminate. (Send the final NOTIFY request).
		*
		* @param {string} body - Notify message body.
		* @param {string} reason - Set Subscription-State reason parameter.
		* @param {number} retryAfter - Set Subscription-State retry-after parameter.
		*/
		terminate(body = null, reason = null, retryAfter = null) {
			logger.debug("terminate()");
			if (this._state === C.STATE_TERMINATED) return;
			const subsStateParameters = [];
			if (reason) subsStateParameters.push(`;reason=${reason}`);
			if (retryAfter !== null) subsStateParameters.push(`;retry-after=${retryAfter}`);
			this._sendNotify(subsStateParameters, body, null, "terminated");
			this._terminateDialog(reason === "timeout" ? C.SUBSCRIPTION_EXPIRED : C.FINAL_NOTIFY_SENT);
		}
		/**
		* Private API
		*/
		_terminateDialog(termination_code) {
			if (this._state === C.STATE_TERMINATED) return;
			this._state = C.STATE_TERMINATED;
			clearTimeout(this._expires_timer);
			if (this._dialog) {
				this._dialog.terminate();
				this._dialog = null;
			}
			logger.debug(`emit "terminated" code=${termination_code}`);
			this.emit("terminated", termination_code);
		}
		_setExpires(request) {
			if (request.hasHeader("expires")) this._expires = parseInt(request.getHeader("expires"));
			else {
				this._expires = this._defaultExpires;
				logger.debug(`missing Expires header field, default value set: ${this._expires}`);
			}
		}
		/**
		* @param {Array<string>} subsStateParams subscription state parameters.
		* @param {String} body Notify body
		* @param {Array<string>} extraHeaders
		*/
		_sendNotify(subsStateParameters, body = null, extraHeaders = null, state = null) {
			if (this._state === C.STATE_TERMINATED) {
				logger.warn("final notify already sent");
				return;
			}
			let subsState = `Subscription-State: ${state || this._parseState()}`;
			for (const param of subsStateParameters) subsState += param;
			let headers = Utils.cloneArray(this._headers);
			headers.push(subsState);
			if (extraHeaders) headers = headers.concat(extraHeaders);
			if (body) headers.push(`Content-Type: ${this._content_type}`);
			this._dialog.sendRequest(JsSIP_C.NOTIFY, {
				body,
				extraHeaders: headers,
				eventHandlers: {
					onRequestTimeout: () => {
						this._terminateDialog(C.NOTIFY_RESPONSE_TIMEOUT);
					},
					onTransportError: () => {
						this._terminateDialog(C.NOTIFY_TRANSPORT_ERROR);
					},
					onErrorResponse: (response) => {
						if (response.status_code === 401 || response.status_code === 407) this._terminateDialog(C.NOTIFY_AUTHENTICATION_FAILED);
						else this._terminateDialog(C.NOTIFY_NON_OK_RESPONSE);
					},
					onDialogError: () => {
						this._terminateDialog(C.NOTIFY_NON_OK_RESPONSE);
					}
				}
			});
		}
		_setExpiresTimer() {
			this._expires_timestamp = (/* @__PURE__ */ new Date()).getTime() + this._expires * 1e3;
			clearTimeout(this._expires_timer);
			this._expires_timer = setTimeout(() => {
				if (this._state === C.STATE_TERMINATED) return;
				logger.debug("emit \"expired\"");
				this.emit("expired");
				this.terminate(null, "timeout");
			}, this._expires * 1e3);
		}
		_parseState() {
			switch (this._state) {
				case C.STATE_PENDING: return "pending";
				case C.STATE_ACTIVE: return "active";
				case C.STATE_TERMINATED: return "terminated";
				default: throw new TypeError("wrong state value");
			}
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/Message.js
var require_Message = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter$2 = __require("events").EventEmitter;
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var SIPMessage = require_SIPMessage();
	var Utils = require_Utils();
	var { RequestSender } = require_RequestSender$1();
	var Exceptions = require_Exceptions();
	var URI = require_URI();
	var logger = new Logger("Message");
	module.exports = class Message extends EventEmitter$2 {
		constructor(ua) {
			super();
			this._ua = ua;
			this._request = null;
			this._closed = false;
			this._direction = null;
			this._local_identity = null;
			this._remote_identity = null;
			this._is_replied = false;
			this._data = {};
		}
		get direction() {
			return this._direction;
		}
		get local_identity() {
			return this._local_identity;
		}
		get remote_identity() {
			return this._remote_identity;
		}
		send(target, body, options = {}) {
			const originalTarget = target;
			if (target === void 0 || body === void 0) throw new TypeError("Not enough arguments");
			target = this._ua.normalizeTarget(target);
			if (!target) throw new TypeError(`Invalid target: ${originalTarget}`);
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const eventHandlers = Utils.cloneObject(options.eventHandlers);
			const contentType = options.contentType || "text/plain";
			const requestParams = {};
			if (options.fromUserName) {
				requestParams.from_uri = new URI("sip", options.fromUserName, this._ua.configuration.uri.host);
				extraHeaders.push(`P-Preferred-Identity: ${this._ua.configuration.uri.toString()}`);
			}
			if (options.fromDisplayName) requestParams.from_display_name = options.fromDisplayName;
			for (const event in eventHandlers) if (Object.prototype.hasOwnProperty.call(eventHandlers, event)) this.on(event, eventHandlers[event]);
			extraHeaders.push(`Content-Type: ${contentType}`);
			this._request = new SIPMessage.OutgoingRequest(JsSIP_C.MESSAGE, target, this._ua, requestParams, extraHeaders);
			if (body) this._request.body = body;
			const request_sender = new RequestSender(this._ua, this._request, {
				onRequestTimeout: () => {
					this._onRequestTimeout();
				},
				onTransportError: () => {
					this._onTransportError();
				},
				onReceiveResponse: (response) => {
					this._receiveResponse(response);
				}
			});
			this._newMessage("local", this._request);
			request_sender.send();
		}
		init_incoming(request) {
			this._request = request;
			this._newMessage("remote", request);
			if (!this._is_replied) {
				this._is_replied = true;
				request.reply(200);
			}
			this._close();
		}
		/**
		* Accept the incoming Message
		* Only valid for incoming Messages
		*/
		accept(options = {}) {
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const body = options.body;
			if (this._direction !== "incoming") throw new Exceptions.NotSupportedError("\"accept\" not supported for outgoing Message");
			if (this._is_replied) throw new Error("incoming Message already replied");
			this._is_replied = true;
			this._request.reply(200, null, extraHeaders, body);
		}
		/**
		* Reject the incoming Message
		* Only valid for incoming Messages
		*/
		reject(options = {}) {
			const status_code = options.status_code || 480;
			const reason_phrase = options.reason_phrase;
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const body = options.body;
			if (this._direction !== "incoming") throw new Exceptions.NotSupportedError("\"reject\" not supported for outgoing Message");
			if (this._is_replied) throw new Error("incoming Message already replied");
			if (status_code < 300 || status_code >= 700) throw new TypeError(`Invalid status_code: ${status_code}`);
			this._is_replied = true;
			this._request.reply(status_code, reason_phrase, extraHeaders, body);
		}
		_receiveResponse(response) {
			if (this._closed) return;
			switch (true) {
				case /^1[0-9]{2}$/.test(response.status_code): break;
				case /^2[0-9]{2}$/.test(response.status_code):
					this._succeeded("remote", response);
					break;
				default: {
					const cause = Utils.sipErrorCause(response.status_code);
					this._failed("remote", response, cause);
					break;
				}
			}
		}
		_onRequestTimeout() {
			if (this._closed) return;
			this._failed("system", null, JsSIP_C.causes.REQUEST_TIMEOUT);
		}
		_onTransportError() {
			if (this._closed) return;
			this._failed("system", null, JsSIP_C.causes.CONNECTION_ERROR);
		}
		_close() {
			this._closed = true;
			this._ua.destroyMessage(this);
		}
		/**
		* Internal Callbacks
		*/
		_newMessage(originator, request) {
			if (originator === "remote") {
				this._direction = "incoming";
				this._local_identity = request.to;
				this._remote_identity = request.from;
			} else if (originator === "local") {
				this._direction = "outgoing";
				this._local_identity = request.from;
				this._remote_identity = request.to;
			}
			this._ua.newMessage(this, {
				originator,
				message: this,
				request
			});
		}
		_failed(originator, response, cause) {
			logger.debug("MESSAGE failed");
			this._close();
			logger.debug("emit \"failed\"");
			this.emit("failed", {
				originator,
				response: response || null,
				cause
			});
		}
		_succeeded(originator, response) {
			logger.debug("MESSAGE succeeded");
			this._close();
			logger.debug("emit \"succeeded\"");
			this.emit("succeeded", {
				originator,
				response
			});
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/Options.js
var require_Options = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter$1 = __require("events").EventEmitter;
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var SIPMessage = require_SIPMessage();
	var Utils = require_Utils();
	var { RequestSender } = require_RequestSender$1();
	var Exceptions = require_Exceptions();
	var logger = new Logger("Options");
	module.exports = class Options extends EventEmitter$1 {
		constructor(ua) {
			super();
			this._ua = ua;
			this._request = null;
			this._closed = false;
			this._direction = null;
			this._local_identity = null;
			this._remote_identity = null;
			this._is_replied = false;
			this._data = {};
		}
		get direction() {
			return this._direction;
		}
		get local_identity() {
			return this._local_identity;
		}
		get remote_identity() {
			return this._remote_identity;
		}
		send(target, body, options = {}) {
			const originalTarget = target;
			if (target === void 0) throw new TypeError("A target is required for OPTIONS");
			target = this._ua.normalizeTarget(target);
			if (!target) throw new TypeError(`Invalid target: ${originalTarget}`);
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const eventHandlers = Utils.cloneObject(options.eventHandlers);
			const contentType = options.contentType || "application/sdp";
			for (const event in eventHandlers) if (Object.prototype.hasOwnProperty.call(eventHandlers, event)) this.on(event, eventHandlers[event]);
			extraHeaders.push(`Content-Type: ${contentType}`);
			this._request = new SIPMessage.OutgoingRequest(JsSIP_C.OPTIONS, target, this._ua, null, extraHeaders);
			if (body) this._request.body = body;
			const request_sender = new RequestSender(this._ua, this._request, {
				onRequestTimeout: () => {
					this._onRequestTimeout();
				},
				onTransportError: () => {
					this._onTransportError();
				},
				onReceiveResponse: (response) => {
					this._receiveResponse(response);
				}
			});
			this._newOptions("local", this._request);
			request_sender.send();
		}
		init_incoming(request) {
			this._request = request;
			this._newOptions("remote", request);
			if (!this._is_replied) {
				this._is_replied = true;
				request.reply(200);
			}
			this._close();
		}
		/**
		* Accept the incoming Options
		* Only valid for incoming Options
		*/
		accept(options = {}) {
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const body = options.body;
			if (this._direction !== "incoming") throw new Exceptions.NotSupportedError("\"accept\" not supported for outgoing Options");
			if (this._is_replied) throw new Error("incoming Options already replied");
			this._is_replied = true;
			this._request.reply(200, null, extraHeaders, body);
		}
		/**
		* Reject the incoming Options
		* Only valid for incoming Options
		*/
		reject(options = {}) {
			const status_code = options.status_code || 480;
			const reason_phrase = options.reason_phrase;
			const extraHeaders = Utils.cloneArray(options.extraHeaders);
			const body = options.body;
			if (this._direction !== "incoming") throw new Exceptions.NotSupportedError("\"reject\" not supported for outgoing Options");
			if (this._is_replied) throw new Error("incoming Options already replied");
			if (status_code < 300 || status_code >= 700) throw new TypeError(`Invalid status_code: ${status_code}`);
			this._is_replied = true;
			this._request.reply(status_code, reason_phrase, extraHeaders, body);
		}
		_receiveResponse(response) {
			if (this._closed) return;
			switch (true) {
				case /^1[0-9]{2}$/.test(response.status_code): break;
				case /^2[0-9]{2}$/.test(response.status_code):
					this._succeeded("remote", response);
					break;
				default: {
					const cause = Utils.sipErrorCause(response.status_code);
					this._failed("remote", response, cause);
					break;
				}
			}
		}
		_onRequestTimeout() {
			if (this._closed) return;
			this._failed("system", null, JsSIP_C.causes.REQUEST_TIMEOUT);
		}
		_onTransportError() {
			if (this._closed) return;
			this._failed("system", null, JsSIP_C.causes.CONNECTION_ERROR);
		}
		_close() {
			this._closed = true;
			this._ua.destroyMessage(this);
		}
		/**
		* Internal Callbacks
		*/
		_newOptions(originator, request) {
			if (originator === "remote") {
				this._direction = "incoming";
				this._local_identity = request.to;
				this._remote_identity = request.from;
			} else if (originator === "local") {
				this._direction = "outgoing";
				this._local_identity = request.from;
				this._remote_identity = request.to;
			}
			this._ua.newOptions(this, {
				originator,
				message: this,
				request
			});
		}
		_failed(originator, response, cause) {
			logger.debug("OPTIONS failed");
			this._close();
			logger.debug("emit \"failed\"");
			this.emit("failed", {
				originator,
				response: response || null,
				cause
			});
		}
		_succeeded(originator, response) {
			logger.debug("OPTIONS succeeded");
			this._close();
			logger.debug("emit \"succeeded\"");
			this.emit("succeeded", {
				originator,
				response
			});
		}
	};
}));
//#endregion
//#region node_modules/jssip/lib/Socket.js
var require_Socket = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.isSocket = void 0;
	var Logger_1 = require_Logger();
	var Utils_1 = require_Utils();
	var Grammar = require_Grammar();
	var logger = new Logger_1.Logger("Socket");
	var isSocket = (socket) => {
		if (Array.isArray(socket)) return false;
		if (typeof socket === "undefined") {
			logger.warn("undefined JsSIP.Socket instance");
			return false;
		}
		const candidate = socket;
		try {
			if (!(0, Utils_1.isString)(candidate.url)) {
				logger.warn("missing or invalid JsSIP.Socket url property");
				throw new Error("Missing or invalid JsSIP.Socket url property");
			}
			if (!(0, Utils_1.isString)(candidate.via_transport)) {
				logger.warn("missing or invalid JsSIP.Socket via_transport property");
				throw new Error("Missing or invalid JsSIP.Socket via_transport property");
			}
			if (Grammar.parse(candidate.sip_uri, "SIP_URI") === -1) {
				logger.warn("missing or invalid JsSIP.Socket sip_uri property");
				throw new Error("missing or invalid JsSIP.Socket sip_uri property");
			}
		} catch (error) {
			return false;
		}
		try {
			[
				"connect",
				"disconnect",
				"send"
			].forEach((method) => {
				if (!(0, Utils_1.isFunction)(candidate[method])) {
					logger.warn(`missing or invalid JsSIP.Socket method: ${method}`);
					throw new Error(`Missing or invalid JsSIP.Socket method: ${method}`);
				}
			});
		} catch (error) {
			return false;
		}
		return true;
	};
	exports.isSocket = isSocket;
}));
//#endregion
//#region node_modules/jssip/lib/Transport.js
var require_Transport = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Transport = void 0;
	var Logger_1 = require_Logger();
	var Socket_1 = require_Socket();
	var Constants_1 = require_Constants();
	var logger = new Logger_1.Logger("Transport");
	/**
	* Constants
	*/
	var C = {
		STATUS_CONNECTED: 0,
		STATUS_CONNECTING: 1,
		STATUS_DISCONNECTED: 2,
		SOCKET_STATUS_READY: 0,
		SOCKET_STATUS_ERROR: 1,
		recovery_options: {
			min_interval: Constants_1.CONNECTION_RECOVERY_MIN_INTERVAL,
			max_interval: Constants_1.CONNECTION_RECOVERY_MAX_INTERVAL
		}
	};
	var Transport = class {
		#status;
		#socket;
		#sockets = [];
		#recovery_options;
		#recover_attempts = 0;
		#recovery_timer;
		#close_requested = false;
		#textDecoder;
		constructor(sockets, recovery_options = C.recovery_options) {
			logger.debug("new()");
			this.#status = C.STATUS_DISCONNECTED;
			this.#recovery_options = recovery_options;
			try {
				this.#textDecoder = new TextDecoder("utf8");
			} catch (error) {
				logger.warn(`cannot use TextDecoder: ${error}`);
			}
			if (typeof sockets === "undefined") throw new TypeError("Invalid argument. undefined 'sockets' argument");
			if (!(sockets instanceof Array)) sockets = [sockets];
			sockets.forEach((socket) => {
				if (!(0, Socket_1.isSocket)(socket.socket)) throw new TypeError("Invalid argument. invalid 'JsSIP.Socket' instance");
				if (socket.weight && !Number(socket.weight)) throw new TypeError("Invalid argument. 'weight' attribute is not a number");
				this.#sockets.push({
					socket: socket.socket,
					weight: socket.weight ?? 0,
					status: C.SOCKET_STATUS_READY
				});
			});
			this.#socket = this.#getSocket();
		}
		/**
		* Instance Methods
		*/
		get via_transport() {
			return this.#socket.via_transport;
		}
		get url() {
			return this.#socket.url;
		}
		get sip_uri() {
			return this.#socket.sip_uri;
		}
		get sockets() {
			return this.#sockets;
		}
		get recovery_options() {
			return this.#recovery_options;
		}
		connect() {
			logger.debug("connect()");
			if (this.isConnected()) {
				logger.debug("Transport is already connected");
				return;
			} else if (this.isConnecting()) {
				logger.debug("Transport is connecting");
				return;
			}
			this.#close_requested = false;
			this.#status = C.STATUS_CONNECTING;
			this.onconnecting({
				socket: this.#socket,
				attempts: this.#recover_attempts
			});
			if (!this.#close_requested) {
				this.#socket.onconnect = this.#onConnect.bind(this);
				this.#socket.ondisconnect = this.#onDisconnect.bind(this);
				this.#socket.ondata = this.#onData.bind(this);
				this.#socket.connect();
			}
		}
		disconnect() {
			logger.debug("close()");
			this.#close_requested = true;
			this.#recover_attempts = 0;
			this.#status = C.STATUS_DISCONNECTED;
			if (this.#recovery_timer !== void 0) {
				clearTimeout(this.#recovery_timer);
				this.#recovery_timer = void 0;
			}
			this.#socket.onconnect = () => {};
			this.#socket.ondisconnect = () => {};
			this.#socket.ondata = () => {};
			this.#socket.disconnect();
			this.ondisconnect({
				socket: this.#socket,
				error: false
			});
		}
		send(data) {
			logger.debug("send()");
			if (!this.isConnected()) {
				logger.warn("unable to send message, transport is not connected");
				return false;
			}
			const message = data.toString();
			logger.debug(`sending message:\n\n${message}\n`);
			return this.#socket.send(message);
		}
		isConnected() {
			return this.#status === C.STATUS_CONNECTED;
		}
		isConnecting() {
			return this.#status === C.STATUS_CONNECTING;
		}
		/**
		* Private API.
		*/
		#reconnect() {
			this.#recover_attempts += 1;
			let k = Math.floor(Math.random() * Math.pow(2, this.#recover_attempts) + 1);
			if (k < this.#recovery_options.min_interval) k = this.#recovery_options.min_interval;
			else if (k > this.#recovery_options.max_interval) k = this.#recovery_options.max_interval;
			logger.debug(`reconnection attempt: ${this.#recover_attempts}. next connection attempt in ${k} seconds`);
			this.#recovery_timer = setTimeout(() => {
				if (!this.#close_requested && !(this.isConnected() || this.isConnecting())) {
					this.#socket = this.#getSocket();
					this.connect();
				}
			}, k * 1e3);
		}
		/**
		* get the next available socket with higher weight
		*/
		#getSocket() {
			let candidates = [];
			this.#sockets.forEach((socket) => {
				if (socket.status === C.SOCKET_STATUS_ERROR) return;
				else if (candidates.length === 0) candidates.push(socket);
				else if (socket.weight > candidates[0].weight) candidates = [socket];
				else if (socket.weight === candidates[0].weight) candidates.push(socket);
			});
			if (candidates.length === 0) {
				this.#sockets.forEach((socket) => {
					socket.status = C.SOCKET_STATUS_READY;
				});
				return this.#getSocket();
			}
			const idx = Math.floor(Math.random() * candidates.length);
			return candidates[idx].socket;
		}
		/**
		* Socket Event Handlers
		*/
		#onConnect() {
			this.#recover_attempts = 0;
			this.#status = C.STATUS_CONNECTED;
			if (this.#recovery_timer !== void 0) {
				clearTimeout(this.#recovery_timer);
				this.#recovery_timer = void 0;
			}
			this.onconnect({ socket: this });
		}
		#onDisconnect(error, code, reason) {
			this.#status = C.STATUS_DISCONNECTED;
			this.ondisconnect({
				socket: this.#socket,
				error,
				code,
				reason
			});
			if (this.#close_requested) return;
			else this.#sockets.forEach((socket) => {
				if (this.#socket === socket.socket) socket.status = C.SOCKET_STATUS_ERROR;
			});
			this.#reconnect();
		}
		#onData(data) {
			if (data === "\r\n\r\n") {
				logger.debug("received message with double-CRLF Keep Alive request");
				try {
					this.#socket.send("\r\n");
				} catch (error) {
					logger.warn(`error sending Keep Alive response: ${error}`);
				}
				return;
			}
			if (data === "\r\n") {
				logger.debug("received message with CRLF Keep Alive response");
				return;
			}
			let message;
			if (typeof data !== "string") {
				try {
					if (this.#textDecoder) message = this.#textDecoder.decode(data);
					else message = String.fromCharCode.apply(null, Array.from(new Uint8Array(data)));
				} catch (error) {
					logger.debug(`received binary message failed to be converted into string: ${error}`);
					return;
				}
				logger.debug(`received binary message:\n\n${message}\n`);
			} else {
				message = data;
				logger.debug(`received text message:\n\n${message}\n`);
			}
			this.ondata({
				transport: this,
				message
			});
		}
	};
	exports.Transport = Transport;
}));
//#endregion
//#region node_modules/jssip/lib/IncomingMessageBuilder.js
var require_IncomingMessageBuilder = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.IncomingMessageBuilder = void 0;
	var Logger_1 = require_Logger();
	var Grammar = require_Grammar();
	var SIPMessage_1 = require_SIPMessage();
	var logger = new Logger_1.Logger("IncomingMessageBuilder");
	/**
	* Collects the header fields of an incoming SIP message as they are scanned
	* and, once the whole message has been read, builds the corresponding
	* `IncomingRequest` or `IncomingResponse`.
	*
	* It exists so that every mandatory field of an `IncomingMessage` is provided
	* at construction time, rather than assigned onto a half built instance.
	*/
	var IncomingMessageBuilder = class {
		#headers = {};
		#via;
		#via_branch;
		#call_id;
		#cseq;
		#cseq_method;
		#from;
		#to;
		#from_tag;
		#to_tag;
		#session_expires;
		#session_expires_refresher;
		#refer_to;
		#replaces;
		#event;
		/**
		* Whether the given header field is present.
		*/
		hasHeader(name) {
			return SIPMessage_1.IncomingMessage.hasHeader(this.#headers, name);
		}
		/**
		* Value of the given header field, or undefined if not present.
		*/
		getHeader(name) {
			return SIPMessage_1.IncomingMessage.getHeader(this.#headers, name);
		}
		/**
		* Interpret a single raw header field, storing it and, when it is a well
		* known one, extracting the message attributes it carries.
		*
		* Returns false if the header field is present but cannot be parsed.
		*/
		addRawHeader(name, value) {
			let parsed;
			switch (name.toLowerCase()) {
				case "via":
				case "v":
					SIPMessage_1.IncomingMessage.addHeader(this.#headers, "via", value);
					if (SIPMessage_1.IncomingMessage.getHeaders(this.#headers, "via").length === 1) {
						parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "Via");
						if (parsed) {
							this.#via = parsed;
							this.#via_branch = parsed.branch;
						}
					} else parsed = 0;
					break;
				case "from":
				case "f":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "from", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "from");
					if (parsed) {
						this.#from = parsed;
						this.#from_tag = parsed.getParam("tag");
					}
					break;
				case "to":
				case "t":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "to", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "to");
					if (parsed) {
						this.#to = parsed;
						this.#to_tag = parsed.getParam("tag");
					}
					break;
				case "record-route":
					parsed = Grammar.parse(value, "Record_Route");
					if (parsed === -1) parsed = void 0;
					else for (const header of parsed) {
						SIPMessage_1.IncomingMessage.addHeader(this.#headers, "record-route", value.substring(header.possition, header.offset));
						this.#headers["Record-Route"][SIPMessage_1.IncomingMessage.getHeaders(this.#headers, "record-route").length - 1].parsed = header.parsed;
					}
					break;
				case "call-id":
				case "i":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "call-id", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "call-id");
					if (parsed) this.#call_id = value;
					break;
				case "contact":
				case "m":
					parsed = Grammar.parse(value, "Contact");
					if (parsed === -1) parsed = void 0;
					else for (const header of parsed) {
						SIPMessage_1.IncomingMessage.addHeader(this.#headers, "contact", value.substring(header.possition, header.offset));
						this.#headers["Contact"][SIPMessage_1.IncomingMessage.getHeaders(this.#headers, "contact").length - 1].parsed = header.parsed;
					}
					break;
				case "content-length":
				case "l":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "content-length", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "content-length");
					break;
				case "content-type":
				case "c":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "content-type", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "content-type");
					break;
				case "cseq":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "cseq", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "cseq");
					if (parsed) {
						this.#cseq = parsed.value;
						this.#cseq_method = parsed.method;
					}
					break;
				case "max-forwards":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "max-forwards", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "max-forwards");
					break;
				case "www-authenticate":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "www-authenticate", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "www-authenticate");
					break;
				case "proxy-authenticate":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "proxy-authenticate", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "proxy-authenticate");
					break;
				case "session-expires":
				case "x":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "session-expires", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "session-expires");
					if (parsed) {
						this.#session_expires = parsed.expires;
						this.#session_expires_refresher = parsed.refresher;
					}
					break;
				case "refer-to":
				case "r":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "refer-to", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "refer-to");
					if (parsed) this.#refer_to = parsed;
					break;
				case "replaces":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "replaces", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "replaces");
					if (parsed) this.#replaces = parsed;
					break;
				case "event":
				case "o":
					SIPMessage_1.IncomingMessage.setHeader(this.#headers, "event", value);
					parsed = SIPMessage_1.IncomingMessage.parseHeader(this.#headers, "event");
					if (parsed) this.#event = parsed;
					break;
				default:
					SIPMessage_1.IncomingMessage.addHeader(this.#headers, name, value);
					parsed = 0;
			}
			return parsed !== void 0;
		}
		/**
		* Build the `IncomingRequest`, or undefined if a mandatory header field is
		* missing.
		*/
		buildRequest(ua, data, method, ruri, body) {
			const params = this.#params(data, method, body);
			if (!params) return;
			return new SIPMessage_1.IncomingRequest({
				...params,
				ua,
				ruri
			});
		}
		/**
		* Build the `IncomingResponse`, or undefined if a mandatory header field is
		* missing.
		*/
		buildResponse(data, status_code, reason_phrase, body) {
			if (this.#cseq_method === void 0) {
				logger.debug("missing mandatory header field : cseq, dropping message");
				return;
			}
			const params = this.#params(data, this.#cseq_method, body);
			if (!params) return;
			return new SIPMessage_1.IncomingResponse({
				...params,
				status_code,
				reason_phrase
			});
		}
		#params(data, method, body) {
			if (this.#from === void 0) {
				logger.debug("missing mandatory header field : from, dropping message");
				return;
			}
			if (this.#to === void 0) {
				logger.debug("missing mandatory header field : to, dropping message");
				return;
			}
			return {
				data,
				headers: this.#headers,
				method,
				via: this.#via,
				via_branch: this.#via_branch,
				call_id: this.#call_id,
				cseq: this.#cseq,
				from: this.#from,
				from_tag: this.#from_tag,
				to: this.#to,
				to_tag: this.#to_tag,
				body,
				session_expires: this.#session_expires,
				session_expires_refresher: this.#session_expires_refresher,
				refer_to: this.#refer_to,
				replaces: this.#replaces,
				event: this.#event
			};
		}
	};
	exports.IncomingMessageBuilder = IncomingMessageBuilder;
}));
//#endregion
//#region node_modules/jssip/lib/Parser.js
var require_Parser = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.parseMessage = void 0;
	var Logger_1 = require_Logger();
	var Grammar = require_Grammar();
	var IncomingMessageBuilder_1 = require_IncomingMessageBuilder();
	var logger = new Logger_1.Logger("Parser");
	/**
	* Parse SIP Message
	*/
	var parseMessage = (data, ua) => {
		let bodyStart;
		let headerEnd = data.indexOf("\r\n");
		if (headerEnd === -1) {
			logger.warn("parseMessage() | no CRLF found, not a SIP message");
			return;
		}
		const firstLine = data.substring(0, headerEnd);
		const parsed = Grammar.parse(firstLine, "Request_Response");
		if (parsed === -1) {
			logger.warn(`parseMessage() | error parsing first line of SIP message: "${firstLine}"`);
			return;
		}
		const builder = new IncomingMessageBuilder_1.IncomingMessageBuilder();
		let headerStart = headerEnd + 2;
		while (true) {
			headerEnd = getHeader(data, headerStart);
			if (headerEnd === -2) {
				bodyStart = headerStart + 2;
				break;
			} else if (headerEnd === -1) {
				logger.warn("parseMessage() | malformed message");
				return;
			}
			const result = parseHeader(builder, data, headerStart, headerEnd);
			if (result !== true) {
				logger.warn("parseMessage() |", result.error);
				return;
			}
			headerStart = headerEnd + 2;
		}
		let body;
		if (builder.hasHeader("content-length")) {
			const contentLength = builder.getHeader("content-length");
			body = data.substr(bodyStart, Number(contentLength));
		} else body = data.substring(bodyStart);
		if ("status_code" in parsed) return builder.buildResponse(data, parsed.status_code, parsed.reason_phrase, body);
		if (!parsed.uri) {
			logger.warn(`parseMessage() | unsupported Request-URI scheme in "${firstLine}"`);
			return;
		}
		return builder.buildRequest(ua, data, parsed.method, parsed.uri, body);
	};
	exports.parseMessage = parseMessage;
	/**
	* Extract and parse every header of a SIP message.
	*/
	function getHeader(data, headerStart) {
		let start = headerStart;
		let end = 0;
		let partialEnd = 0;
		if (data.substring(start, start + 2).match(/(^\r\n)/)) return -2;
		while (end === 0) {
			partialEnd = data.indexOf("\r\n", start);
			if (partialEnd === -1) return partialEnd;
			if (!data.substring(partialEnd + 2, partialEnd + 4).match(/(^\r\n)/) && data.charAt(partialEnd + 2).match(/(^\s+)/)) start = partialEnd + 2;
			else end = partialEnd;
		}
		return end;
	}
	function parseHeader(builder, data, headerStart, headerEnd) {
		const hcolonIndex = data.indexOf(":", headerStart);
		const headerName = data.substring(headerStart, hcolonIndex).trim();
		const headerValue = data.substring(hcolonIndex + 1, headerEnd).trim();
		if (!builder.addRawHeader(headerName, headerValue)) return { error: `error parsing header "${headerName}"` };
		return true;
	}
}));
//#endregion
//#region node_modules/jssip/lib/sanityCheck.js
var require_sanityCheck = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.sanityCheck = void 0;
	var JsSIP_C = require_Constants();
	var Logger_1 = require_Logger();
	var SIPMessage_1 = require_SIPMessage();
	var Utils = require_Utils();
	var logger = new Logger_1.Logger("sanityCheck");
	var all = [minimumHeaders];
	var requests = [
		rfc3261_8_2_2_1,
		rfc3261_16_3_4,
		rfc3261_18_3_request,
		rfc3261_8_2_2_2
	];
	var responses = [rfc3261_8_1_3_3, rfc3261_18_3_response];
	var sanityCheck = (message, ua, transport) => {
		for (const check of all) if (!check(message, transport, ua)) return false;
		if (message instanceof SIPMessage_1.IncomingRequest) {
			for (const check of requests) if (!check(message, transport, ua)) return false;
		} else if (message instanceof SIPMessage_1.IncomingResponse) {
			for (const check of responses) if (!check(message, transport, ua)) return false;
		}
		return true;
	};
	exports.sanityCheck = sanityCheck;
	function rfc3261_8_2_2_1(message, transport) {
		if (message.to.uri.scheme !== "sip") {
			reply(message, transport, 416);
			return false;
		}
		return true;
	}
	function rfc3261_16_3_4(message, transport, ua) {
		if (!message.to_tag) {
			if (message.call_id?.substring(0, 5) === ua.configuration.jssip_id) {
				reply(message, transport, 482);
				return false;
			}
		}
		return true;
	}
	function rfc3261_18_3_request(message, transport) {
		if (Utils.str_utf8_length(message.body) < Number(message.getHeader("content-length"))) {
			reply(message, transport, 400);
			return false;
		}
		return true;
	}
	function rfc3261_8_2_2_2(message, transport, ua) {
		const fromTag = message.from_tag;
		const call_id = message.call_id;
		const cseq = message.cseq;
		if (message.to_tag) return true;
		if (message.method === JsSIP_C.INVITE) {
			if (ua._transactions.ist[String(message.via_branch)]) return false;
			else for (const tr of Object.values(ua._transactions.ist)) if (tr.request.from_tag === fromTag && tr.request.call_id === call_id && tr.request.cseq === cseq) {
				reply(message, transport, 482);
				return false;
			}
		} else if (ua._transactions.nist[String(message.via_branch)]) return false;
		else for (const tr of Object.values(ua._transactions.nist)) if (tr.request.from_tag === fromTag && tr.request.call_id === call_id && tr.request.cseq === cseq) {
			reply(message, transport, 482);
			return false;
		}
		return true;
	}
	function rfc3261_8_1_3_3(message) {
		if (message.getHeaders("via").length > 1) {
			logger.debug("more than one Via header field present in the response, dropping the response");
			return false;
		}
		return true;
	}
	function rfc3261_18_3_response(message) {
		if (Utils.str_utf8_length(message.body) < Number(message.getHeader("content-length"))) {
			logger.debug("message body length is lower than the value in Content-Length header field, dropping the response");
			return false;
		}
		return true;
	}
	function minimumHeaders(message) {
		for (const header of [
			"from",
			"to",
			"call_id",
			"cseq",
			"via"
		]) if (!message.hasHeader(header)) {
			logger.debug(`missing mandatory header field : ${header}, dropping the response`);
			return false;
		}
		return true;
	}
	function reply(message, transport, status_code) {
		const vias = message.getHeaders("via");
		let response = `SIP/2.0 ${status_code} ${JsSIP_C.REASON_PHRASE[status_code]}\r\n`;
		for (const via of vias) response += `Via: ${via}\r\n`;
		const to = message.getHeader("To");
		const toTag = message.to_tag ? "" : `;tag=${Utils.newTag()}`;
		response += `To: ${to}${toTag}\r\n`;
		response += `From: ${message.getHeader("From")}\r\n`;
		response += `Call-ID: ${message.call_id}\r\n`;
		response += `CSeq: ${message.cseq} ${message.method}\r\n`;
		response += "\r\n";
		transport.send(response);
	}
}));
//#endregion
//#region node_modules/jssip/lib/Configuration.js
var require_Configuration = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.load = exports.DEFAULT_CONFIGURATION = void 0;
	var Constants_1 = require_Constants();
	var Exceptions_1 = require_Exceptions();
	var Grammar = require_Grammar();
	var Socket_1 = require_Socket();
	var Utils_1 = require_Utils();
	var URI = require_URI();
	exports.DEFAULT_CONFIGURATION = {
		authorization_user: null,
		password: null,
		realm: null,
		ha1: null,
		authorization_jwt: null,
		display_name: null,
		uri: null,
		contact_uri: null,
		instance_id: null,
		use_preloaded_route: false,
		session_timers: true,
		session_timers_refresh_method: Constants_1.UPDATE,
		session_timers_force_refresher: false,
		no_answer_timeout: 60,
		register: true,
		register_expires: 600,
		register_from_tag_trail: "",
		registrar_server: null,
		sockets: null,
		connection_recovery_max_interval: Constants_1.CONNECTION_RECOVERY_MAX_INTERVAL,
		connection_recovery_min_interval: Constants_1.CONNECTION_RECOVERY_MIN_INTERVAL,
		extra_headers: null,
		via_host: `${(0, Utils_1.createRandomToken)(12)}.invalid`
	};
	var checks = {
		mandatory: {
			sockets(sockets) {
				const _sockets = [];
				if ((0, Socket_1.isSocket)(sockets)) _sockets.push({ socket: sockets });
				else if (Array.isArray(sockets) && sockets.length) {
					for (const socket of sockets) if (Object.prototype.hasOwnProperty.call(socket, "socket") && (0, Socket_1.isSocket)(socket.socket)) _sockets.push(socket);
					else if ((0, Socket_1.isSocket)(socket)) _sockets.push({ socket });
				} else return;
				return _sockets;
			},
			uri(value) {
				let uri = String(value);
				if (!/^sip:/i.test(uri)) uri = `${Constants_1.SIP}:${uri}`;
				const parsed = URI.parse(uri);
				if (!parsed) return;
				else if (!parsed.user) return;
				else return parsed;
			}
		},
		optional: {
			authorization_user(value) {
				const authorization_user = String(value);
				if (Grammar.parse(`"${authorization_user}"`, "quoted_string") === -1) return;
				else return authorization_user;
			},
			authorization_jwt(authorization_jwt) {
				if (typeof authorization_jwt === "string") return authorization_jwt;
			},
			user_agent(user_agent) {
				if (typeof user_agent === "string") return user_agent;
			},
			connection_recovery_max_interval(connection_recovery_max_interval) {
				if ((0, Utils_1.isDecimal)(connection_recovery_max_interval)) {
					const value = Number(connection_recovery_max_interval);
					if (value > 0) return value;
				}
			},
			connection_recovery_min_interval(connection_recovery_min_interval) {
				if ((0, Utils_1.isDecimal)(connection_recovery_min_interval)) {
					const value = Number(connection_recovery_min_interval);
					if (value > 0) return value;
				}
			},
			contact_uri(contact_uri) {
				if (typeof contact_uri === "string") {
					const uri = Grammar.parse(contact_uri, "SIP_URI");
					if (uri !== -1) return uri;
				}
			},
			display_name(value) {
				if (typeof value === "string" || typeof value === "number") return value;
			},
			instance_id(value) {
				let instance_id = String(value);
				if (/^uuid:/i.test(instance_id)) instance_id = instance_id.substr(5);
				if (Grammar.parse(instance_id, "uuid") === -1) return;
				else return instance_id;
			},
			no_answer_timeout(no_answer_timeout) {
				if ((0, Utils_1.isDecimal)(no_answer_timeout)) {
					const value = Number(no_answer_timeout);
					if (value > 0) return value;
				}
			},
			session_timers(session_timers) {
				if (typeof session_timers === "boolean") return session_timers;
			},
			session_timers_refresh_method(method) {
				if (typeof method === "string") {
					method = method.toUpperCase();
					if (method === Constants_1.INVITE || method === Constants_1.UPDATE) return method;
				}
			},
			session_timers_force_refresher(session_timers_force_refresher) {
				if (typeof session_timers_force_refresher === "boolean") return session_timers_force_refresher;
			},
			password(password) {
				return String(password);
			},
			realm(realm) {
				return String(realm);
			},
			ha1(ha1) {
				return String(ha1);
			},
			register(register) {
				if (typeof register === "boolean") return register;
			},
			register_expires(register_expires) {
				if ((0, Utils_1.isDecimal)(register_expires)) {
					const value = Number(register_expires);
					if (value >= 0) return value;
				}
			},
			register_from_tag_trail(value) {
				if (typeof value === "function") return value;
				return String(value);
			},
			registrar_server(value) {
				let registrar_server = String(value);
				if (!/^sip:/i.test(registrar_server)) registrar_server = `${Constants_1.SIP}:${registrar_server}`;
				const parsed = URI.parse(registrar_server);
				if (!parsed) return;
				else if (parsed.user) return;
				else return parsed;
			},
			use_preloaded_route(use_preloaded_route) {
				if (typeof use_preloaded_route === "boolean") return use_preloaded_route;
			},
			extra_headers(extra_headers) {
				const _extraHeaders = [];
				if (Array.isArray(extra_headers) && extra_headers.length) {
					for (const header of extra_headers) if (typeof header === "string") _extraHeaders.push(header);
				} else return;
				return _extraHeaders;
			}
		}
	};
	function assign(dst, key, value) {
		dst[key] = value;
	}
	var load = (dst, src) => {
		for (const parameter of Object.keys(checks.mandatory)) if (!Object.prototype.hasOwnProperty.call(src, parameter)) throw new Exceptions_1.ConfigurationError(parameter);
		else {
			const value = src[parameter];
			const checked_value = checks.mandatory[parameter](value);
			if (checked_value !== void 0) assign(dst, parameter, checked_value);
			else throw new Exceptions_1.ConfigurationError(parameter, value);
		}
		for (const parameter of Object.keys(checks.optional)) if (Object.prototype.hasOwnProperty.call(src, parameter)) {
			const value = src[parameter];
			if ((0, Utils_1.isEmpty)(value)) continue;
			const checked_value = checks.optional[parameter](value);
			if (checked_value !== void 0) assign(dst, parameter, checked_value);
			else throw new Exceptions_1.ConfigurationError(parameter, value);
		}
	};
	exports.load = load;
}));
//#endregion
//#region node_modules/jssip/lib/UA.js
var require_UA = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter = __require("events").EventEmitter;
	var { Logger } = require_Logger();
	var JsSIP_C = require_Constants();
	var Registrator = require_Registrator();
	var RTCSession = require_RTCSession();
	var Subscriber = require_Subscriber();
	var Notifier = require_Notifier();
	var Message = require_Message();
	var Options = require_Options();
	var Transactions = require_Transactions();
	var { Transport } = require_Transport();
	var Utils = require_Utils();
	var Exceptions = require_Exceptions();
	var URI = require_URI();
	var Parser = require_Parser();
	var SIPMessage = require_SIPMessage();
	var { sanityCheck } = require_sanityCheck();
	var config = require_Configuration();
	var logger = new Logger("UA");
	var CLOSE_TIMEOUT = 2e3;
	var C = {
		STATUS_INIT: 0,
		STATUS_READY: 1,
		STATUS_USER_CLOSED: 2,
		STATUS_NOT_READY: 3,
		CONFIGURATION_ERROR: 1,
		NETWORK_ERROR: 2
	};
	/**
	* The User-Agent class.
	* @class JsSIP.UA
	* @param {Object} configuration Configuration parameters.
	* @throws {JsSIP.Exceptions.ConfigurationError} If a configuration parameter is invalid.
	* @throws {TypeError} If no configuration is given.
	*/
	module.exports = class UA extends EventEmitter {
		static get C() {
			return C;
		}
		constructor(configuration) {
			if (!configuration) throw new TypeError("Not enough arguments");
			const sensitiveKeys = [
				"password",
				"ha1",
				"authorization_jwt"
			];
			logger.debug("new() [configuration:%o]", Object.entries(configuration).filter(([key]) => !sensitiveKeys.includes(key)));
			super();
			this._cache = { credentials: {} };
			this._configuration = Object.assign({}, config.DEFAULT_CONFIGURATION);
			this._dynConfiguration = {};
			this._dialogs = {};
			this._applicants = {};
			this._sessions = {};
			this._subscribers = /* @__PURE__ */ new Set();
			this._transport = null;
			this._contact = null;
			this._status = C.STATUS_INIT;
			this._error = null;
			this._transactions = {
				nist: {},
				nict: {},
				ist: {},
				ict: {}
			};
			this._data = {};
			this._closeTimer = null;
			try {
				this._loadConfig(configuration);
			} catch (error) {
				this._status = C.STATUS_NOT_READY;
				this._error = C.CONFIGURATION_ERROR;
				throw error;
			}
			this._registrator = new Registrator(this);
		}
		get C() {
			return C;
		}
		get status() {
			return this._status;
		}
		get contact() {
			return this._contact;
		}
		get configuration() {
			return this._configuration;
		}
		get transport() {
			return this._transport;
		}
		/**
		* Connect to the server if status = STATUS_INIT.
		* Resume UA after being closed.
		*/
		start() {
			logger.debug("start()");
			if (this._status === C.STATUS_INIT) this._transport.connect();
			else if (this._status === C.STATUS_USER_CLOSED) {
				logger.debug("restarting UA");
				if (this._closeTimer !== null) {
					clearTimeout(this._closeTimer);
					this._closeTimer = null;
					this._transport.disconnect();
				}
				this._status = C.STATUS_INIT;
				this._transport.connect();
			} else if (this._status === C.STATUS_READY) logger.debug("UA is in READY status, not restarted");
			else logger.debug("ERROR: connection is down, Auto-Recovery system is trying to reconnect");
			this._dynConfiguration.register = this._configuration.register;
		}
		/**
		* Register.
		*/
		register() {
			logger.debug("register()");
			this._dynConfiguration.register = true;
			this._registrator.register();
		}
		/**
		* Unregister.
		*/
		unregister(options) {
			logger.debug("unregister()");
			this._dynConfiguration.register = false;
			this._registrator.unregister(options);
		}
		/**
		* Get the Registrator instance.
		*/
		registrator() {
			return this._registrator;
		}
		/**
		* Registration state.
		*/
		isRegistered() {
			return this._registrator.registered;
		}
		/**
		* Connection state.
		*/
		isConnected() {
			return this._transport.isConnected();
		}
		/**
		* Make an outgoing call.
		*
		* -param {String} target
		* -param {Object} [options]
		*
		* -throws {TypeError}
		*
		*/
		call(target, options) {
			logger.debug("call()");
			const session = new RTCSession(this);
			session.connect(target, options);
			return session;
		}
		/**
		* Send a message.
		*
		* -param {String} target
		* -param {String} body
		* -param {Object} [options]
		*
		* -throws {TypeError}
		*
		*/
		sendMessage(target, body, options) {
			logger.debug("sendMessage()");
			const message = new Message(this);
			message.send(target, body, options);
			return message;
		}
		/**
		* Create subscriber instance
		*/
		subscribe(target, eventName, accept, options) {
			logger.debug("subscribe()");
			return new Subscriber(this, target, eventName, accept, options);
		}
		/**
		* Create notifier instance
		*/
		notify(subscribe, contentType, options) {
			logger.debug("notify()");
			return new Notifier(this, subscribe, contentType, options);
		}
		/**
		* Send a SIP OPTIONS.
		*
		* -param {String} target
		* -param {String} [body]
		* -param {Object} [options]
		*
		* -throws {TypeError}
		*
		*/
		sendOptions(target, body, options) {
			logger.debug("sendOptions()");
			const message = new Options(this);
			message.send(target, body, options);
			return message;
		}
		/**
		* Terminate ongoing sessions.
		*/
		terminateSessions(options) {
			logger.debug("terminateSessions()");
			for (const idx in this._sessions) if (!this._sessions[idx].isEnded()) this._sessions[idx].terminate(options);
		}
		/**
		* Gracefully close.
		*
		*/
		stop() {
			logger.debug("stop()");
			this._dynConfiguration = {};
			if (this._status === C.STATUS_USER_CLOSED) {
				logger.debug("UA already closed");
				return;
			}
			this._registrator.close();
			for (const session in this._sessions) if (Object.prototype.hasOwnProperty.call(this._sessions, session)) {
				logger.debug(`closing session ${session}`);
				try {
					this._sessions[session].terminate();
				} catch (error) {}
			}
			for (const subscriber of this._subscribers) {
				logger.debug("closing subscriber");
				try {
					subscriber.terminate();
				} catch (error) {}
			}
			for (const applicant in this._applicants) if (Object.prototype.hasOwnProperty.call(this._applicants, applicant)) try {
				this._applicants[applicant].close();
			} catch (error) {}
			this._status = C.STATUS_USER_CLOSED;
			this._closeTimer = setTimeout(() => this._close(), CLOSE_TIMEOUT);
			this._mayClose();
		}
		/**
		* Normalice a string into a valid SIP request URI
		* -param {String} target
		* -returns {JsSIP.URI|undefined}
		*/
		normalizeTarget(target) {
			return Utils.normalizeTarget(target, this._configuration.hostport_params);
		}
		/**
		* Allow retrieving configuration and autogenerated fields in runtime.
		*/
		get(parameter) {
			switch (parameter) {
				case "authorization_user": return this._configuration.authorization_user;
				case "realm": return this._configuration.realm;
				case "ha1": return this._configuration.ha1;
				case "authorization_jwt": return this._configuration.authorization_jwt;
				default:
					logger.warn("get() | cannot get \"%s\" parameter in runtime", parameter);
					return;
			}
		}
		/**
		* Allow configuration changes in runtime.
		* Returns true if the parameter could be set.
		*/
		set(parameter, value) {
			switch (parameter) {
				case "authorization_user":
					this._configuration.authorization_user = String(value);
					break;
				case "password":
					this._configuration.password = String(value);
					break;
				case "realm":
					this._configuration.realm = String(value);
					break;
				case "ha1":
					this._configuration.ha1 = String(value);
					this._configuration.password = null;
					break;
				case "authorization_jwt":
					this._configuration.authorization_jwt = String(value);
					break;
				case "display_name":
					this._configuration.display_name = value;
					break;
				case "extra_headers":
					this._configuration.extra_headers = value;
					break;
				default:
					logger.warn("set() | cannot set \"%s\" parameter in runtime", parameter);
					return false;
			}
			return true;
		}
		/**
		* new Transaction
		*/
		newTransaction(transaction) {
			this._transactions[transaction.type][transaction.id] = transaction;
			this.emit("newTransaction", { transaction });
		}
		/**
		* Transaction destroyed.
		*/
		destroyTransaction(transaction) {
			delete this._transactions[transaction.type][transaction.id];
			this.emit("transactionDestroyed", { transaction });
			this._mayClose();
		}
		/**
		* new Dialog
		*/
		newDialog(dialog) {
			this._dialogs[dialog.id] = dialog;
		}
		/**
		* Dialog destroyed.
		*/
		destroyDialog(dialog) {
			delete this._dialogs[dialog.id];
		}
		/**
		*  new Message
		*/
		newMessage(message, data) {
			this._applicants[message] = message;
			this.emit("newMessage", data);
		}
		/**
		*  new Options
		*/
		newOptions(message, data) {
			this._applicants[message] = message;
			this.emit("newOptions", data);
		}
		/**
		*  Message destroyed.
		*/
		destroyMessage(message) {
			delete this._applicants[message];
		}
		/**
		* Subscriber sent its initial SUBSCRIBE.
		*/
		newSubscriber(subscriber) {
			this._subscribers.add(subscriber);
		}
		/**
		* Subscriber terminated.
		*/
		destroySubscriber(subscriber) {
			this._subscribers.delete(subscriber);
		}
		/**
		* new RTCSession
		*/
		newRTCSession(session, data) {
			this._sessions[session.id] = session;
			this.emit("newRTCSession", data);
		}
		/**
		* RTCSession destroyed.
		*/
		destroyRTCSession(session) {
			delete this._sessions[session.id];
			this._mayClose();
		}
		/**
		* Registered
		*/
		registered(data) {
			this.emit("registered", data);
		}
		/**
		* Registration Refreshed
		*/
		registrationRefreshed(data) {
			this.emit("registrationRefreshed", data);
		}
		/**
		* Unregistered
		*/
		unregistered(data) {
			this.emit("unregistered", data);
		}
		/**
		* Registration Failed
		*/
		registrationFailed(data) {
			this.emit("registrationFailed", data);
		}
		/**
		* Request reception
		*/
		receiveRequest(request) {
			const method = request.method;
			if (!this._doesRuriPointToUs(request.ruri)) {
				logger.debug("Request-URI does not point to us");
				if (request.method !== JsSIP_C.ACK) request.reply_sl(404);
				return;
			}
			if (request.ruri.scheme === JsSIP_C.SIPS) {
				request.reply_sl(416);
				return;
			}
			if (Transactions.checkTransaction(this, request)) return;
			if (method === JsSIP_C.INVITE) new Transactions.InviteServerTransaction(this, this._transport, request);
			else if (method !== JsSIP_C.ACK && method !== JsSIP_C.CANCEL) new Transactions.NonInviteServerTransaction(this, this._transport, request);
			if (method === JsSIP_C.OPTIONS) {
				if (this.listeners("newOptions").length === 0) {
					request.reply(200);
					return;
				}
				new Options(this).init_incoming(request);
			} else if (method === JsSIP_C.MESSAGE) {
				if (this.listeners("newMessage").length === 0) {
					request.reply(405);
					return;
				}
				new Message(this).init_incoming(request);
			} else if (method === JsSIP_C.SUBSCRIBE) {
				if (this.listeners("newSubscribe").length === 0) {
					request.reply(405);
					return;
				}
			} else if (method === JsSIP_C.INVITE) {
				if (!request.to_tag && this.listeners("newRTCSession").length === 0) {
					request.reply(405);
					return;
				}
			}
			let dialog;
			let session;
			if (!request.to_tag) switch (method) {
				case JsSIP_C.INVITE:
					if (window.RTCPeerConnection) {
						if (request.hasHeader("replaces")) {
							const replaces = request.replaces;
							dialog = this._findDialog(replaces.call_id, replaces.from_tag, replaces.to_tag);
							if (dialog) {
								session = dialog.owner;
								if (!session.isEnded()) session.receiveRequest(request);
								else request.reply(603);
							} else request.reply(481);
						} else {
							session = new RTCSession(this);
							session.init_incoming(request);
						}
					} else {
						logger.warn("INVITE received but WebRTC is not supported");
						request.reply(488);
					}
					break;
				case JsSIP_C.BYE:
					request.reply(481);
					break;
				case JsSIP_C.CANCEL:
					session = this._findSession(request);
					if (session) session.receiveRequest(request);
					else logger.debug("received CANCEL request for a non existent session");
					break;
				case JsSIP_C.ACK: break;
				case JsSIP_C.NOTIFY:
					this.emit("sipEvent", {
						event: request.event,
						request
					});
					request.reply(200);
					break;
				case JsSIP_C.SUBSCRIBE:
					Notifier.init_incoming(request, () => {
						this.emit("newSubscribe", {
							event: request.event,
							request
						});
					});
					break;
				default: request.reply(405);
			}
			else {
				dialog = this._findDialog(request.call_id, request.from_tag, request.to_tag);
				if (dialog) dialog.receiveRequest(request);
				else if (method === JsSIP_C.NOTIFY) {
					session = this._findSession(request);
					if (session) session.receiveRequest(request);
					else {
						const subscriber = this._findEarlyNotifySubscriber(request);
						if (subscriber) subscriber.receiveEarlyNotify(request);
						else {
							logger.debug("received NOTIFY request for a non existent subscription");
							request.reply(481, "Subscription does not exist");
						}
					}
				} else if (method !== JsSIP_C.ACK) request.reply(481);
			}
		}
		/**
		* Whether the UA has anything left to wait for.
		*
		* Sessions are looked at besides the transactions because a session sits
		* here with none of its own once its dialog is confirmed. Subscribers and
		* applicants are not: each is destroyed while handling the response to its
		* last request, a tick before the transaction that carried it.
		*/
		_isIdle() {
			return Object.keys(this._sessions).length === 0 && Object.keys(this._transactions.nict).length === 0 && Object.keys(this._transactions.nist).length === 0 && Object.keys(this._transactions.ict).length === 0 && Object.keys(this._transactions.ist).length === 0;
		}
		/**
		* Ends the shutdown begun by stop().
		*/
		_close() {
			this._closeTimer = null;
			this._transport.disconnect();
		}
		/**
		* Closes a stopping UA as soon as what was pending when it was stopped is
		* done with, instead of waiting for the whole CLOSE_TIMEOUT.
		*/
		_mayClose() {
			if (this._closeTimer === null || !this._isIdle()) return;
			clearTimeout(this._closeTimer);
			this._close();
		}
		/**
		* Whether the Request-URI of an incoming request addresses this UA.
		*/
		_doesRuriPointToUs(ruri) {
			if (ruri.user === this._configuration.uri.user || ruri.user === this._contact.uri.user) return true;
			for (const gruu of [this._contact.pub_gruu, this._contact.temp_gruu]) {
				const uri = gruu ? URI.parse(gruu) : void 0;
				if (uri && uri.toAor() === ruri.toAor() && uri.getParam("gr") === ruri.getParam("gr")) return true;
			}
			return false;
		}
		/**
		* Get the session to which the request belongs to, if any.
		*/
		_findSession({ call_id, from_tag, to_tag }) {
			const sessionIDa = call_id + from_tag;
			const sessionA = this._sessions[sessionIDa];
			const sessionIDb = call_id + to_tag;
			const sessionB = this._sessions[sessionIDb];
			if (sessionA) return sessionA;
			else if (sessionB) return sessionB;
			else return null;
		}
		/**
		* Get the subscriber whose dialog is created by the given NOTIFY, if any.
		*
		* RFC 6665 4.1.2.4: the first NOTIFY of a subscription may arrive before
		* the 2xx response to the initial SUBSCRIBE, so there is no dialog yet.
		* Only a subscriber still waiting for that first NOTIFY matches; any later
		* NOTIFY is routed by `_findDialog()`.
		*/
		_findEarlyNotifySubscriber({ call_id, to_tag }) {
			for (const subscriber of this._subscribers) if (subscriber.matchEarlyNotify(call_id, to_tag)) return subscriber;
			return null;
		}
		/**
		* Get the dialog to which the request belongs to, if any.
		*/
		_findDialog(call_id, from_tag, to_tag) {
			let id = call_id + from_tag + to_tag;
			let dialog = this._dialogs[id];
			if (dialog) return dialog;
			else {
				id = call_id + to_tag + from_tag;
				dialog = this._dialogs[id];
				if (dialog) return dialog;
				else return null;
			}
		}
		_loadConfig(configuration) {
			config.load(this._configuration, configuration);
			if (this._configuration.display_name === 0) this._configuration.display_name = "0";
			if (!this._configuration.instance_id) this._configuration.instance_id = Utils.newUUID();
			this._configuration.jssip_id = Utils.createRandomToken(5);
			const hostport_params = this._configuration.uri.clone();
			hostport_params.user = null;
			this._configuration.hostport_params = hostport_params.toString().replace(/^sip:/i, "");
			try {
				this._transport = new Transport(this._configuration.sockets, {
					max_interval: this._configuration.connection_recovery_max_interval,
					min_interval: this._configuration.connection_recovery_min_interval
				});
				this._transport.onconnecting = onTransportConnecting.bind(this);
				this._transport.onconnect = onTransportConnect.bind(this);
				this._transport.ondisconnect = onTransportDisconnect.bind(this);
				this._transport.ondata = onTransportData.bind(this);
			} catch (error) {
				logger.warn(error);
				throw new Exceptions.ConfigurationError("sockets", this._configuration.sockets);
			}
			delete this._configuration.sockets;
			if (!this._configuration.authorization_user) this._configuration.authorization_user = this._configuration.uri.user;
			if (!this._configuration.registrar_server) {
				const registrar_server = this._configuration.uri.clone();
				registrar_server.user = null;
				registrar_server.clearParams();
				registrar_server.clearHeaders();
				this._configuration.registrar_server = registrar_server;
			}
			this._configuration.no_answer_timeout *= 1e3;
			if (this._configuration.contact_uri) this._configuration.via_host = this._configuration.contact_uri.host;
			else this._configuration.contact_uri = new URI("sip", Utils.createRandomToken(8), this._configuration.via_host, null, { transport: "ws" });
			this._contact = {
				pub_gruu: null,
				temp_gruu: null,
				uri: this._configuration.contact_uri,
				toString(options = {}) {
					const anonymous = options.anonymous || null;
					const outbound = options.outbound || null;
					let contact = "<";
					if (anonymous) contact += this.temp_gruu || "sip:anonymous@anonymous.invalid;transport=ws";
					else contact += this.pub_gruu || this.uri.toString();
					if (outbound && (anonymous ? !this.temp_gruu : !this.pub_gruu)) contact += ";ob";
					contact += ">";
					return contact;
				}
			};
			const writable_parameters = [
				"authorization_user",
				"password",
				"realm",
				"ha1",
				"authorization_jwt",
				"display_name",
				"register",
				"extra_headers"
			];
			for (const parameter in this._configuration) if (Object.prototype.hasOwnProperty.call(this._configuration, parameter)) {
				if (writable_parameters.indexOf(parameter) !== -1) Object.defineProperty(this._configuration, parameter, {
					writable: true,
					configurable: false
				});
				else Object.defineProperty(this._configuration, parameter, {
					writable: false,
					configurable: false
				});
			}
			logger.debug("configuration parameters after validation:");
			for (const parameter in this._configuration) if (Object.prototype.hasOwnProperty.call(config.DEFAULT_CONFIGURATION, parameter)) switch (parameter) {
				case "uri":
				case "registrar_server":
					logger.debug(`- ${parameter}: ${this._configuration[parameter]}`);
					break;
				case "password":
				case "ha1":
				case "authorization_jwt":
					logger.debug(`- ${parameter}: NOT SHOWN`);
					break;
				default: logger.debug(`- ${parameter}: ${JSON.stringify(this._configuration[parameter])}`);
			}
		}
	};
	/**
	* Transport event handlers
	*/
	function onTransportConnecting(data) {
		this.emit("connecting", data);
	}
	function onTransportConnect(data) {
		if (this._status === C.STATUS_USER_CLOSED) return;
		this._status = C.STATUS_READY;
		this._error = null;
		this.emit("connected", data);
		if (this._dynConfiguration.register) this._registrator.register();
	}
	function onTransportDisconnect(data) {
		for (const type of [
			"nict",
			"ict",
			"nist",
			"ist"
		]) for (const id in this._transactions[type]) if (Object.prototype.hasOwnProperty.call(this._transactions[type], id)) this._transactions[type][id].onTransportError();
		this.emit("disconnected", data);
		this._registrator.onTransportClosed();
		if (this._status !== C.STATUS_USER_CLOSED) {
			this._status = C.STATUS_NOT_READY;
			this._error = C.NETWORK_ERROR;
		}
	}
	function onTransportData(data) {
		const transport = data.transport;
		let message = data.message;
		message = Parser.parseMessage(message, this);
		if (!message) return;
		if (this._status === C.STATUS_USER_CLOSED && message instanceof SIPMessage.IncomingRequest) return;
		if (!sanityCheck(message, this, transport)) return;
		if (message instanceof SIPMessage.IncomingRequest) {
			message.transport = transport;
			this.receiveRequest(message);
		} else if (message instanceof SIPMessage.IncomingResponse) {
			let transaction;
			switch (message.method) {
				case JsSIP_C.INVITE:
					transaction = this._transactions.ict[message.via_branch];
					if (transaction) transaction.receiveResponse(message);
					break;
				case JsSIP_C.ACK: break;
				default:
					transaction = this._transactions.nict[message.via_branch];
					if (transaction) transaction.receiveResponse(message);
			}
		}
	}
}));
//#endregion
//#region node_modules/jssip/lib/WebSocketInterface.js
var require_WebSocketInterface = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.WebSocketInterface = void 0;
	var Logger_1 = require_Logger();
	var Grammar = require_Grammar();
	var logger = new Logger_1.Logger("WebSocketInterface");
	var WebSocketInterface = class {
		#url;
		#sip_uri;
		#via_transport;
		#ws;
		constructor(url) {
			logger.debug("new() [url:\"%s\"]", url);
			this.#url = url;
			this.#ws = null;
			const parsed_url = Grammar.parse(url, "absoluteURI");
			if (parsed_url === -1) {
				logger.warn(`invalid WebSocket URI: ${url}`);
				throw new TypeError(`Invalid argument: ${url}`);
			} else if (parsed_url.scheme !== "wss" && parsed_url.scheme !== "ws") {
				logger.warn(`invalid WebSocket URI scheme: ${parsed_url.scheme}`);
				throw new TypeError(`Invalid argument: ${url}`);
			} else {
				this.#sip_uri = `sip:${parsed_url.host}${parsed_url.port ? `:${parsed_url.port}` : ""};transport=ws`;
				this.#via_transport = parsed_url.scheme.toUpperCase();
			}
		}
		get via_transport() {
			return this.#via_transport;
		}
		set via_transport(value) {
			this.#via_transport = value.toUpperCase();
		}
		get sip_uri() {
			return this.#sip_uri;
		}
		get url() {
			return this.#url;
		}
		connect() {
			logger.debug("connect()");
			if (this.isConnected()) {
				logger.debug(`WebSocket ${this.#url} is already connected`);
				return;
			} else if (this.isConnecting()) {
				logger.debug(`WebSocket ${this.#url} is connecting`);
				return;
			}
			if (this.#ws) this.disconnect();
			logger.debug(`connecting to WebSocket ${this.#url}`);
			try {
				this.#ws = new WebSocket(this.#url, "sip");
				this.#ws.binaryType = "arraybuffer";
				this.#ws.onopen = this.#onOpen.bind(this);
				this.#ws.onclose = this.#onClose.bind(this);
				this.#ws.onmessage = this.#onMessage.bind(this);
				this.#ws.onerror = this.#onError.bind(this);
			} catch (error) {
				this.#onError(error);
			}
		}
		disconnect() {
			logger.debug("disconnect()");
			if (this.#ws) {
				this.#ws.onopen = () => {};
				this.#ws.onclose = () => {};
				this.#ws.onmessage = () => {};
				this.#ws.onerror = () => {};
				this.#ws.close();
				this.#ws = null;
			}
		}
		send(message) {
			logger.debug("send()");
			if (this.#ws && this.isConnected()) {
				this.#ws.send(message);
				return true;
			} else {
				logger.warn("unable to send message, WebSocket is not open");
				return false;
			}
		}
		isConnected() {
			return this.#ws !== null && this.#ws.readyState === this.#ws.OPEN;
		}
		isConnecting() {
			return this.#ws !== null && this.#ws.readyState === this.#ws.CONNECTING;
		}
		/**
		* WebSocket Event Handlers
		*/
		#onOpen() {
			logger.debug(`WebSocket ${this.#url} connected`);
			this.onconnect();
		}
		#onClose({ wasClean, code, reason }) {
			logger.debug(`WebSocket ${this.#url} closed`);
			if (wasClean === false) logger.debug("WebSocket abrupt disconnection");
			this.ondisconnect(!wasClean, code, reason);
		}
		#onMessage({ data }) {
			logger.debug("received WebSocket message");
			this.ondata(data);
		}
		#onError(e) {
			logger.warn(`WebSocket ${this.#url} error: `, e);
		}
	};
	exports.WebSocketInterface = WebSocketInterface;
}));
//#endregion
//#region node_modules/jssip/lib/JsSIP.js
var require_JsSIP = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var pkg = (init_package(), __toCommonJS(package_exports).default);
	var C = require_Constants();
	var Exceptions = require_Exceptions();
	var Utils = require_Utils();
	var UA = require_UA();
	var URI = require_URI();
	var NameAddrHeader = require_NameAddrHeader();
	var Grammar = require_Grammar();
	var { WebSocketInterface } = require_WebSocketInterface();
	var debug = require_src()("JsSIP");
	var RTCSession = require_RTCSession();
	debug("version %s", pkg.version);
	/**
	* Expose the JsSIP module.
	*/
	module.exports = {
		C,
		Exceptions,
		Utils,
		UA,
		URI,
		NameAddrHeader,
		WebSocketInterface,
		Grammar,
		RTCSession,
		debug: require_src(),
		get name() {
			return pkg.title;
		},
		get version() {
			return pkg.version;
		}
	};
}));
//#endregion
export { require_JsSIP as t };
