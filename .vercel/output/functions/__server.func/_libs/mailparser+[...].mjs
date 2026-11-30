import { a as __toCommonJS, n as __esmMin, o as __toESM, r as __exportAll, t as __commonJSMin } from "../_runtime.mjs";
import { n as libmime } from "./imapflow+[...].mjs";
import { n as require_flowed_decoder, t as require_mailsplit } from "./@zone-eu/mailsplit+[...].mjs";
import { t as require_he } from "./he.mjs";
import { t as convert } from "./html-to-text+htmlparser2.mjs";
import { t as LinkifyIt } from "./linkify-it+uc.micro.mjs";
import { Transform } from "node:stream";
import crypto from "node:crypto";
//#region node_modules/nodemailer/dist/esm/addressparser/index.js
var import_flowed_decoder = /* @__PURE__ */ __toESM(require_flowed_decoder(), 1);
var import_mailsplit = /* @__PURE__ */ __toESM(require_mailsplit(), 1);
var import_he = /* @__PURE__ */ __toESM(require_he(), 1);
/** The token is an operator, a text run otherwise */
var TOKEN_OPERATOR = 1;
/** The next character continues the same run without whitespace in between */
var TOKEN_NO_BREAK = 2;
/** The text run holds characters its value leaves out or changes, so it is no plain slice */
var TOKEN_DIRTY = 4;
/** A backslash escapes the next character in the text run, inside a quoted string or a comment */
var TOKEN_ESCAPES = 8;
/** The text run opens on a character an escaping backslash in front of it has escaped */
var TOKEN_STARTS_ESCAPED = 16;
/**
* The tokens of an address field, kept as offsets into it.
*
* Every token used to be an object of its own, an operator for every ',' and a value string
* for every run of text, and a list of one letter names, 'a,a,a,...', took some 65 times its
* size in tokens before any address was read. A token is now three numbers in one typed
* array, its kind and the range of the field it covers, and its value is sliced off the field
* when it is read. The few text runs whose value differs from their slice, as they hold an
* escaping backslash, a line break or a control character, are rebuilt once and kept aside.
*/
var TokenList = class {
	constructor(str) {
		this.str = str;
		this.slots = /* @__PURE__ */ new Int32Array(48);
		this.length = 0;
		this.cleaned = /* @__PURE__ */ new Map();
	}
	/**
	* Appends a token
	*
	* @param kind Kind and flags of the token
	* @param start Offset of its first character
	* @param end Offset just past its last character
	* @return Index of the token
	*/
	push(kind, start, end) {
		if ((this.length + 1) * 3 > this.slots.length) {
			const grown = new Int32Array(this.slots.length * 2);
			grown.set(this.slots);
			this.slots = grown;
		}
		const at = this.length * 3;
		this.slots[at] = kind;
		this.slots[at + 1] = start;
		this.slots[at + 2] = end;
		return this.length++;
	}
	/**
	* The character of an operator token, an empty string for a text run
	*/
	operatorAt(index) {
		const at = index * 3;
		return this.slots[at] & TOKEN_OPERATOR ? this.str.charAt(this.slots[at + 1]) : "";
	}
	/**
	* Whether a token is an operator
	*/
	isOperator(index) {
		return (this.slots[index * 3] & TOKEN_OPERATOR) !== 0;
	}
	/**
	* Whether the next character continues the run of a token without whitespace in between
	*/
	noBreak(index) {
		return (this.slots[index * 3] & TOKEN_NO_BREAK) !== 0;
	}
	/**
	* Value of a token
	*/
	value(index) {
		const cleaned = this.cleaned.get(index);
		if (cleaned !== void 0) return cleaned;
		return this.str.slice(this.slots[index * 3 + 1], this.slots[index * 3 + 2]);
	}
};
/**
* A domain literal that ends an address. dtext includes '@' (RFC 5322 3.4.1), so the '@'
* in front of the literal is the one that splits the domain off, not the last one: reading
* 'a@[x@evil.com]' at its last '@' made it an address at evil.com.
*/
var DOMAIN_LITERAL_TAIL = /@(\[[^[\]\\]*\])$/;
/**
* Offset of the '@' that splits the domain off an address, or -1 when there is none
*
* @param address Address to split
* @return Offset of the '@'
*/
function _domainAt(address) {
	const literal = address.charAt(address.length - 1) === "]" ? DOMAIN_LITERAL_TAIL.exec(address) : null;
	return literal ? address.length - literal[1].length - 1 : address.lastIndexOf("@");
}
/**
* Restores the quoting of a local part that was read out of a quoted string.
*
* RFC 5321 allows '@' inside a quoted local part, so handing '"user@evil.com"@good.com'
* on as the bare 'user@evil.com@good.com' leaves it to the consumer which '@' splits the
* domain off. Getting that wrong is a misrouting vector, so the quotes go back on. The
* same holds for the other specials: a ',' or a ';' that loses its quotes reads as a
* recipient separator once the consumer puts the address back into a header.
*
* This module has no dependencies so that it can ship on its own, which is why the two
* grammar tests below are spelled out here instead of shared with src/mime-node. Keeping
* only what is ambiguous quoted is deliberate, mime-node applies the stricter RFC 5321
* dot-atom rule on top of this when it emits an address.
*
* @param address Address with an unquoted local part
* @return Address with the local part as a quoted-string
*/
function _quoteLocalPart(address) {
	const lastAt = _domainAt(address);
	if (lastAt < 0) return address;
	const user = address.substr(0, lastAt);
	if (/^[^\s"(),:;<>@[\\\]]+$/.test(user) || /^"(?:[^"\\]|\\[\s\S])*"$/.test(user)) return address;
	return "\"" + user.replace(/["\\]/g, "\\$&") + "\"@" + address.substr(lastAt + 1);
}
/**
* Reached for every parsed address, so it is built once rather than per call.
*/
var HAS_WHITESPACE = /\s/;
/**
* An addr-spec that carries its whitespace legally, inside a quoted local part. The
* optional tail is the malformed shape: a real mailbox with wreckage trailing it.
*/
var QUOTED_LOCAL_ADDR = /^("(?:[^"\\]|\\[\s\S])*"@\S+)(?:\s+([\s\S]+))?$/;
/**
* One run holding a single '@' and no whitespace, the shape an addr-spec has to have.
*/
var ADDR_SPEC = /^[^@\s]+@[^@\s]+$/;
/**
* The same with a domain literal for the domain, which may hold an '@' of its own.
*/
var LITERAL_ADDR_SPEC = /^[^@\s]+@\[[^[\]\\\s]*\]$/;
/**
* The '@' and domain that follow a quoted local part in the same run.
*/
var QUOTED_LOCAL_DOMAIN = /^@(?:[^@\s"]+|\[[^[\]\\\s]*\])$/;
/**
* Whether a whitespace free run reads as an addr-spec under the strict grammar
*
* @param value Run to check
* @return true when it does
*/
function _isAddrSpec(value) {
	return ADDR_SPEC.test(value) || LITERAL_ADDR_SPEC.test(value);
}
/**
* The looser reading applied once the strict one finds nothing, which tolerates the
* further '@' that a domain should not have but malformed headers carry anyway.
*/
var LOOSE_ADDR_SPEC = /^[^@\s]+@\S+$/;
/**
* An addr-spec sitting inside free text, together with the whitespace around it. Sticky
* on purpose: it is run at the one offset _looseAddressStart picks rather than being let
* loose to search, see there.
*/
var LOOSE_TEXT_ADDR = /\s*\b[^@\s]+@[^\s]+\b\s*/y;
/**
* The characters JS `\s` matches, which the scan below has to agree with to land on the
* same match the pattern would.
*/
function _isSpaceCode(code) {
	return code === 32 || code >= 9 && code <= 13 || code === 160 || code === 5760 || code >= 8192 && code <= 8202 || code === 8232 || code === 8233 || code === 8239 || code === 8287 || code === 12288 || code === 65279;
}
/**
* The characters JS `\w` matches without the unicode flag, the set the `\b` in
* LOOSE_TEXT_ADDR is read against. charCodeAt off either end of the string gives NaN,
* which compares false throughout, so out of range reads as the non-word the pattern
* treats them as.
*/
function _isWordCode(code) {
	return code >= 48 && code <= 57 || code >= 65 && code <= 90 || code >= 97 && code <= 122 || code === 95;
}
/**
* Whether `\b` holds at an offset
*/
function _isBoundary(text, at) {
	return _isWordCode(text.charCodeAt(at - 1)) !== _isWordCode(text.charCodeAt(at));
}
/**
* Offset of the first '@' in `text` between `from` and `to`, or -1 when the range holds none.
*
* indexOf would scan on to the end of the value, and the value here is a whole header. The
* walk below steps one whitespace delimited run at a time and only ever uses a '@' that sits
* inside the run it is on, so an unbounded probe rescans everything behind that run once per
* run and grows with the square of the header: 400KB of free text carrying no '@' took a
* quarter of a second. GHSA-v53p-9fqp-m79j took the pattern search out of this walk and left
* the probe unbounded behind it.
*
* @param text Text to look in
* @param from Offset to start at
* @param to Offset to stop before
* @return Offset of the '@', or -1
*/
function _indexOfAt(text, from, to) {
	for (let i = from; i < to; i++) if (text.charCodeAt(i) === 64) return i;
	return -1;
}
/**
* A quoted-string a value opens with.
*/
var LEADING_QUOTED_STRING = /^"(?:[^"\\]|\\[\s\S])*"/;
/**
* Drops the whitespace on either side of the '@' at an offset.
*
* obs-local-part and obs-domain allow CFWS around the '@' (RFC 5322 4.4), so 'user @ good.com'
* names user@good.com. Kept, the whitespace went into the envelope as '"user "@ good.com'.
* The scan is by index, a pattern such as /\s+@/ backtracks over a long whitespace run that
* no '@' follows.
*
* @param value Value holding the '@'
* @param at Offset of the '@', or -1
* @return The value with the whitespace beside that '@' removed
*/
function _joinAtSpacing(value, at) {
	if (at < 0) return value;
	let start = at;
	while (start > 0 && _isSpaceCode(value.charCodeAt(start - 1))) start--;
	let end = at + 1;
	while (end < value.length && _isSpaceCode(value.charCodeAt(end))) end++;
	return start === at && end === at + 1 ? value : value.slice(0, start) + "@" + value.slice(end);
}
/**
* Drops the whitespace beside the '@' that splits the domain off a value. That is the '@'
* right after a quoted local part the value opens with, or else the only '@' it holds outside
* any quoted string. With several it is not clear which one the whitespace belongs to, and
* '<x@evil.com @good.com>' is left to the addr-spec recovery to read as it always has.
*
* @param value Value to clean up
* @return The value with the whitespace beside that '@' removed
*/
function _collapseAtSpacing(value) {
	const quoted = LEADING_QUOTED_STRING.exec(value);
	if (quoted) {
		let at = quoted[0].length;
		while (at < value.length && _isSpaceCode(value.charCodeAt(at))) at++;
		if (value.charAt(at) === "@" && value.indexOf("@", at + 1) < 0) return _joinAtSpacing(value, at);
	}
	const at = value.indexOf("@");
	if (at < 0 || value.indexOf("@", at + 1) >= 0 || value.lastIndexOf("\"") > at) return value;
	return _joinAtSpacing(value, at);
}
/**
* Finds the offset LOOSE_TEXT_ADDR matches at, or -1 when it does not match at all.
*
* Letting the pattern search for itself is quadratic: '[^@\s]+' is retried from every
* offset and rescans the run to the next '@' each time, so 140KB of header holding no
* usable '@' blocks the event loop for about ten seconds (GHSA-v53p-9fqp-m79j). The search is also unnecessary.
* '[^@\s]+' crosses neither whitespace nor a '@', so a match can only begin at the head of
* a whitespace delimited run or just past a '@' inside one, and '[^\s]+\b' gives characters
* back until it lands on a boundary, so the only end it can take in that run is the last
* boundary in it. Both are found in one pass, and the pattern is then run at that single
* offset.
*
* @param text Free text to look in
* @return Offset to match at, or -1
*/
function _looseAddressStart(text) {
	const len = text.length;
	let pos = 0;
	while (pos < len) {
		while (pos < len && _isSpaceCode(text.charCodeAt(pos))) pos++;
		if (pos >= len) break;
		const runStart = pos;
		let runEnd = pos;
		while (runEnd < len && !_isSpaceCode(text.charCodeAt(runEnd))) runEnd++;
		let at = _indexOfAt(text, runStart, runEnd);
		if (at >= 0) {
			let lastBoundary = -1;
			for (let k = runEnd; k > runStart; k--) if (_isBoundary(text, k)) {
				lastBoundary = k;
				break;
			}
			let atomStart = runStart;
			while (lastBoundary >= 0 && at >= 0) {
				if (at > atomStart && runEnd > at + 1 && lastBoundary > at + 1) {
					for (let start = atomStart; start < at; start++) if (_isBoundary(text, start)) {
						if (start > runStart) return start;
						let padded = runStart;
						while (padded > 0 && _isSpaceCode(text.charCodeAt(padded - 1))) padded--;
						return padded;
					}
				}
				atomStart = at + 1;
				at = _indexOfAt(text, atomStart, runEnd);
			}
		}
		pos = runEnd;
	}
	return -1;
}
/**
* Recovers the addr-spec from an angle-addr that came back holding unquoted whitespace.
*
* A malformed header can put more than a mailbox between the angle brackets, most often
* because the generator wrote the recipient twice: '<user@example.com user@example.com>'
* or '<example.com user@example.com>'. Whitespace is not addr-spec, so the whole run can
* never be a mailbox anyone could deliver to, and passing it on as the address loses the
* recipient that is sitting right there in the header.
*
* The run that still reads as an addr-spec is kept and whatever is left over becomes
* display text rather than being dropped. Candidates are read strictly first and then
* under the looser grammar, the same two tiers the unquoted-text branch below applies to
* the same problem, so that '<a@b@c.com junk>' and a bare 'a@b@c.com junk' agree on the
* recipient. When several runs qualify the first wins, which is what that branch's looser
* tier does within a token.
*
* A quoted local part is left alone: RFC 5321 allows whitespace inside it, so
* '<"user name"@example.com>' is well formed and means exactly what it says.
*
* @param data Collected address parts, mutated in place
*/
function _recoverAddrSpec(data) {
	data.address = _collapseAtSpacing(data.address);
	if (!HAS_WHITESPACE.test(data.address)) return;
	let address;
	let rest;
	const quoted = data.address.match(QUOTED_LOCAL_ADDR);
	if (quoted) {
		if (!quoted[2]) return;
		address = quoted[1];
		rest = [quoted[2]];
	} else {
		if (data.address.indexOf("\"") >= 0) return;
		const parts = data.address.split(/\s+/);
		let addrIndex = parts.findIndex(_isAddrSpec);
		if (addrIndex < 0) addrIndex = parts.findIndex((part) => LOOSE_ADDR_SPEC.test(part));
		if (addrIndex < 0) return;
		address = parts.splice(addrIndex, 1)[0];
		rest = parts;
	}
	data.address = address;
	data.text = [data.text].concat(rest).filter((part) => part).join(" ");
}
/**
* Takes the RFC 5322 comments out of the contents of an angle-addr.
*
* The tokenizer tracks a single open operator, so once '<' is open a '(' is plain text and
* a comment inside the brackets reached the address verbatim: 'Name <user@example.com(x)evil.com>'
* put 'user@example.com(x)evil.com' into the envelope, a value that is no mailbox and that a
* receiver stripping the comment reads as 'user@example.comevil.com' (GHSA-g73g-hqqh-jr95).
* A comment is folding whitespace, so it is read as a space that splits two atoms and as
* nothing next to an '@', the same rule the token walk applies outside the brackets. Quoted
* strings and domain literals are copied through untouched, a '(' in there is not a comment.
* An unexpected '<' outside them drops everything in front of it, comments included.
*
* RFC 822 also let an angle-addr name the relays to go through in front of the mailbox,
* '<@relay1,@relay2:user@example.com>', which RFC 5322 still parses as obs-route. The route
* is not part of the mailbox, and folded into the local part it made
* '"@relay1,@relay2:user"@example.com' a recipient that does not exist. A local part can not
* start with '@', so contents that do, up to the first ':' outside a domain literal and in
* front of any quoted string, are a route and are dropped, as long as a mailbox with an '@'
* of its own follows.
*
* @param address Contents of the angle brackets
* @return The address with the comments removed, and the text of the comments
*/
function _stripAddressComments(address) {
	const comments = [];
	let result = "";
	let comment = "";
	let depth = 0;
	let closer = "";
	let lastChar = "";
	let pendingSpace = false;
	let firstChar = "";
	let quoteSeen = false;
	let routeEnd = -1;
	for (let i = 0, len = address.length; i < len; i++) {
		const chr = address.charAt(i);
		if (depth) {
			if (chr === "\\" && i < len - 1) comment += address.charAt(++i);
			else if (chr === "(") {
				depth++;
				comment += chr;
			} else if (chr === ")" && !--depth) {
				comments.push(comment.trim());
				comment = "";
				pendingSpace = lastChar !== "@";
			} else comment += chr;
			continue;
		}
		if (pendingSpace && chr !== "(") {
			pendingSpace = false;
			if (chr !== "@" && chr !== "<" && !_isSpaceCode(address.charCodeAt(i))) {
				result += " ";
				lastChar = " ";
			}
		}
		if (closer) {
			if (chr === "\\" && closer === "\"" && i < len - 1) {
				result += chr + address.charAt(++i);
				lastChar = address.charAt(i);
				continue;
			}
			if (chr === closer) closer = "";
		} else if (chr === "\"") {
			closer = "\"";
			quoteSeen = true;
		} else if (chr === ":" && routeEnd < 0 && firstChar === "@" && !quoteSeen) routeEnd = result.length + 1;
		else if (chr === "[") closer = "]";
		else if (chr === "(") {
			depth = 1;
			continue;
		} else if (chr === "<") {
			result = "";
			lastChar = "";
			comments.length = 0;
			firstChar = "";
			quoteSeen = false;
			routeEnd = -1;
			continue;
		}
		result += chr;
		lastChar = chr;
		if (!firstChar && !_isSpaceCode(address.charCodeAt(i))) firstChar = chr;
	}
	if (routeEnd >= 0 && result.indexOf("@", routeEnd) >= 0) result = result.slice(routeEnd);
	if (depth) comments.push(comment.trim());
	return {
		address: result.trim(),
		comments: comments.filter((text) => text)
	};
}
/**
* Walks the tokens of one entry of an address list and sorts them into the runs of display
* text, angle-addr and comment they belong to
*
* @param tokens Tokens of the whole address list
* @param from Index of the first token of the entry
* @param to Index just past the last token of the entry
* @return The collected runs, and whether the display text came out of a comment
*/
function _collectAddressParts(tokens, from, to) {
	let state = "text";
	const data = {
		address: [],
		comment: [],
		text: [],
		textWasQuoted: [],
		quotedLocalAt: []
	};
	let insideQuotes = false;
	let lastTextPureQuoted = false;
	const lastChars = {
		address: "",
		comment: "",
		text: ""
	};
	for (let i = from; i < to; i++) {
		const value = tokens.value(i);
		const prevOperator = i > from ? tokens.operatorAt(i - 1) : "";
		const prevNoBreak = i > from && tokens.noBreak(i - 1);
		if (tokens.isOperator(i)) switch (value) {
			case "<":
				state = "address";
				insideQuotes = false;
				break;
			case "(":
				state = "comment";
				insideQuotes = false;
				break;
			case "\"":
				insideQuotes = !insideQuotes;
				state = "text";
				break;
			default:
				state = "text";
				insideQuotes = false;
		}
		else {
			const opensAfterEmptyQuotedString = prevOperator === "\"" && prevNoBreak && i > from + 1 && tokens.operatorAt(i - 2) === "\"";
			const parts = data[state];
			if (prevNoBreak && parts.length && (prevOperator !== ")" || lastChars[state] === "@" || value.charAt(0) === "@")) {
				const last = data[state].length - 1;
				if (state === "text" && !insideQuotes) {
					if (lastTextPureQuoted && value.charAt(0) === "@") data.quotedLocalAt[last] = data.text[last].length;
					lastTextPureQuoted = false;
				}
				data[state][last] += value;
				lastChars[state] = value.charAt(value.length - 1);
				if (state === "text" && insideQuotes) data.textWasQuoted[last] = true;
			} else {
				data[state].push(value);
				lastChars[state] = value.charAt(value.length - 1);
				if (state === "text") {
					data.textWasQuoted.push(insideQuotes || opensAfterEmptyQuotedString);
					data.quotedLocalAt.push(opensAfterEmptyQuotedString && value.charAt(0) === "@" ? 0 : -1);
					lastTextPureQuoted = insideQuotes;
				}
			}
		}
	}
	let textFromComment = false;
	if (!data.text.length && data.comment.length) {
		data.text = data.comment;
		data.comment = [];
		textFromComment = true;
	}
	return {
		data,
		textFromComment
	};
}
/**
* Name of a group, from the tokens in front of its ':'. A comment names it when no text does,
* as it names a mailbox.
*
* @param tokens Tokens of the whole address list
* @param from Index of the first token in front of the ':'
* @param to Index of the ':'
* @return Name of the group
*/
function _groupName(tokens, from, to) {
	return _collectAddressParts(tokens, from, to).data.text.join(" ");
}
/**
* Converts tokens for a single address into an address object
*
* @param tokens Tokens of the whole address list
* @param from Index of the first token of this address
* @param to Index just past the last token of this address
* @return Address object
*/
function _handleAddress(tokens, from, to) {
	const collected = _collectAddressParts(tokens, from, to);
	const data = collected.data;
	let textFromComment = collected.textFromComment;
	const addressComments = [];
	const addressParts = [];
	for (const part of data.address) {
		const stripped = _stripAddressComments(part);
		for (const comment of stripped.comments) addressComments.push(comment);
		if (stripped.address) addressParts.push(stripped.address);
	}
	data.address = addressParts;
	if (!data.address.length && data.text.length && !textFromComment) {
		const candidates = data.text.map((part) => _collapseAtSpacing(part));
		for (let i = 0; i < data.text.length; i++) {
			const local = data.quotedLocalAt[i];
			const quotedLocal = data.textWasQuoted[i] && local >= 0 && QUOTED_LOCAL_DOMAIN.test(data.text[i].slice(local)) ? _quoteLocalPart(data.text[i]) : "";
			if (quotedLocal || !data.textWasQuoted[i] && _isAddrSpec(candidates[i])) {
				data.address = [quotedLocal || candidates[i]];
				data.text.splice(i, 1);
				data.textWasQuoted.splice(i, 1);
				data.quotedLocalAt.splice(i, 1);
				break;
			}
		}
		if (!data.address.length) {
			let extracted = false;
			for (let i = 0; i < data.text.length; i++) if (!data.textWasQuoted[i]) {
				const part = candidates[i];
				let remainder = data.text[i];
				const at = _looseAddressStart(part);
				if (at >= 0) {
					LOOSE_TEXT_ADDR.lastIndex = at;
					const match = LOOSE_TEXT_ADDR.exec(part);
					if (match) {
						data.address = [match[0].trim()];
						extracted = true;
						remainder = part.slice(0, at) + " " + part.slice(at + match[0].length);
					}
				}
				data.text[i] = remainder.trim();
				if (extracted) break;
			}
		}
	}
	if (!data.text.length && data.comment.length) {
		data.text = data.comment;
		data.comment = [];
	}
	if (data.address.length > 1) data.text = data.text.concat(data.address.splice(1));
	const addressFromQuotedText = !data.address.length && data.textWasQuoted.some((wasQuoted) => wasQuoted);
	data.text = data.text.join(" ");
	data.address = data.address.join(" ");
	if (addressFromQuotedText && data.text.indexOf("@") >= 0) {
		data.address = _quoteLocalPart(_joinAtSpacing(data.text, _domainAt(data.text)));
		data.text = "";
	}
	_recoverAddrSpec(data);
	if (!data.text && addressComments.length) {
		data.text = addressComments.join(" ");
		textFromComment = true;
	}
	const address = {
		address: data.address || (textFromComment ? "" : data.text) || "",
		name: data.text || data.address || ""
	};
	if (address.address === address.name) {
		if (/@/.test(address.address || "")) address.name = "";
		else address.address = "";
	}
	return address;
}
/**
* Creates a Tokenizer object for tokenizing address field strings
*
* @constructor
* @param str Address field string
*/
var Tokenizer = class {
	constructor(str) {
		this.str = (str || "").toString();
		this.operatorCurrent = "";
		this.operatorExpecting = "";
		this.node = -1;
		this.escaped = false;
		this.inDomainLiteral = false;
		this.afterAt = false;
		this.inGroup = false;
		this.innerQuoted = false;
		this.innerComment = 0;
		this.innerLiteral = false;
		this.innerEscaped = false;
		this.list = new TokenList(this.str);
		/**
		* Operator tokens and which tokens are expected to end the sequence
		*/
		this.operators = {
			"\"": "\"",
			"(": ")",
			"<": ">",
			",": "",
			":": "",
			";": ""
		};
	}
	/**
	* Tokenizes the original input string
	*
	* @return An array of operator|text tokens
	*/
	tokenize() {
		const str = this.str;
		const len = str.length;
		for (let i = 0; i < len; i++) this.checkChar(str.charAt(i), i);
		this._closeText(len);
		const list = this.list;
		const slots = list.slots;
		let kept = 0;
		for (let i = 0, count = list.length; i < count; i++) {
			const kind = slots[i * 3];
			let start = slots[i * 3 + 1];
			let end = slots[i * 3 + 2];
			if (kind & TOKEN_DIRTY) {
				const value = this._cleanValue(start, end, kind).trim();
				if (!value) continue;
				list.cleaned.set(kept, value);
			} else if (!(kind & TOKEN_OPERATOR)) {
				while (start < end && _isSpaceCode(str.charCodeAt(start))) start++;
				while (end > start && _isSpaceCode(str.charCodeAt(end - 1))) end--;
				if (start === end) continue;
			}
			slots[kept * 3] = kind;
			slots[kept * 3 + 1] = start;
			slots[kept * 3 + 2] = end;
			kept++;
		}
		list.length = kept;
		return list;
	}
	/**
	* Ends the text run being collected, if there is one
	*
	* @param end Offset just past its last character
	*/
	_closeText(end) {
		if (this.node >= 0) {
			this.list.slots[this.node * 3 + 2] = end;
			this.node = -1;
		}
	}
	/**
	* Rebuilds the value of a text run that is no plain slice of the field, applying the
	* rules checkChar collects characters by: an escaping backslash is dropped, a line break
	* reads as a space and any other control character is left out
	*
	* @param start Offset of the first character of the run
	* @param end Offset just past its last character
	* @param kind Kind and flags of the run
	* @return Value of the run
	*/
	_cleanValue(start, end, kind) {
		const str = this.str;
		const escapes = (kind & TOKEN_ESCAPES) !== 0;
		let escaped = (kind & TOKEN_STARTS_ESCAPED) !== 0;
		let value = "";
		for (let i = start; i < end; i++) {
			const chr = str.charAt(i);
			if (escapes && !escaped && chr === "\\") {
				escaped = true;
				continue;
			}
			escaped = false;
			if (chr === "\n") value += " ";
			else if (chr.charCodeAt(0) >= 33 || chr === " " || chr === "	") value += chr;
		}
		return value;
	}
	/**
	* Checks if a character is an operator or text and acts accordingly
	*
	* @param chr Character from the address field
	* @param i Offset of the character in the field
	*/
	checkChar(chr, i) {
		if (!this.escaped && !this.operatorExpecting) {
			if (!this.inDomainLiteral && chr === "[" && this.afterAt) this.inDomainLiteral = true;
			else if (this.inDomainLiteral && (chr === "]" || chr === "," || chr === ";")) this.inDomainLiteral = false;
		}
		let nested = false;
		if (this.operatorExpecting === ">") {
			nested = this._trackInner(chr);
			if (!nested && chr === ";" && this.inGroup) {
				this._closeText(i);
				this.operatorExpecting = "";
				this._resetInner();
			}
		} else if (this.operatorExpecting === ")" && !this.escaped) {
			if (chr === "(") this.innerComment++;
			else if (chr === ")" && this.innerComment) {
				this.innerComment--;
				nested = true;
			}
		}
		if (this.escaped) {} else if (chr === this.operatorExpecting && !nested) {
			const nextChr = this.str.charAt(i + 1);
			this._closeText(i);
			this.list.push(nextChr && ![
				" ",
				"	",
				"\r",
				"\n",
				",",
				";"
			].includes(nextChr) ? 3 : TOKEN_OPERATOR, i, i + 1);
			if (chr !== ")") this.afterAt = false;
			this.operatorExpecting = "";
			this.escaped = false;
			this._resetInner();
			return;
		} else if (!this.operatorExpecting && !(this.inDomainLiteral && chr === ":") && chr in this.operators) {
			this._closeText(i);
			this.list.push(TOKEN_OPERATOR, i, i + 1);
			if (chr === ":") this.inGroup = true;
			else if (chr === ";") this.inGroup = false;
			if (chr !== "(") this.afterAt = false;
			this.operatorExpecting = this.operators[chr];
			this.escaped = false;
			this._resetInner();
			return;
		} else if ([
			"\"",
			"'",
			")"
		].includes(this.operatorExpecting) && chr === "\\") {
			this.escaped = true;
			if (this.node >= 0) this.list.slots[this.node * 3] |= TOKEN_DIRTY;
			return;
		}
		if (this.node < 0) this.node = this.list.push((this.operatorExpecting === "\"" || this.operatorExpecting === ")" ? TOKEN_ESCAPES : 0) | (this.escaped ? TOKEN_STARTS_ESCAPED : 0), i, i);
		if (chr === "\n") {
			chr = " ";
			this.list.slots[this.node * 3] |= TOKEN_DIRTY;
		}
		if (chr.charCodeAt(0) >= 33 || chr === " " || chr === "	") {
			if (!this.operatorExpecting && chr !== " " && chr !== "	") this.afterAt = chr === "@";
		} else this.list.slots[this.node * 3] |= TOKEN_DIRTY;
		this.escaped = false;
	}
	/**
	* Tracks the quoted strings, comments and domain literals inside an angle-addr, which its
	* closer must not be read from. A backslash escapes the next character inside a quoted
	* string and a comment. A domain literal opens right after an "@" and ends at the "]".
	* dtext holds the list separators as well, and inside the brackets they never split the
	* list anyway.
	*
	* @param chr Character from the address field
	* @return true while the character sits inside one of them, the one that closes it included
	*/
	_trackInner(chr) {
		if (this.innerEscaped) {
			this.innerEscaped = false;
			return true;
		}
		if (this.innerQuoted) {
			if (chr === "\\") this.innerEscaped = true;
			else if (chr === "\"") this.innerQuoted = false;
			return true;
		}
		if (this.innerComment) {
			if (chr === "\\") this.innerEscaped = true;
			else if (chr === "(") this.innerComment++;
			else if (chr === ")") this.innerComment--;
			return true;
		}
		if (this.innerLiteral) {
			if (chr === "]") this.innerLiteral = false;
			return true;
		}
		if (chr === "\"") {
			this.innerQuoted = true;
			return true;
		}
		if (chr === "(") {
			this.innerComment = 1;
			return true;
		}
		if (chr === "[" && this.afterAt) {
			this.innerLiteral = true;
			return true;
		}
		if (!_isSpaceCode(chr.charCodeAt(0))) this.afterAt = chr === "@";
		return false;
	}
	/**
	* Forgets the nesting collected for the operator that just opened or ended
	*/
	_resetInner() {
		this.innerQuoted = false;
		this.innerComment = 0;
		this.innerLiteral = false;
		this.innerEscaped = false;
	}
};
/**
* Folds the fragments an unquoted display name holding a comma is split into back together.
*
* "Joe Foo, PhD <joe@example.com>" is split on the comma into
* [{name:"Joe Foo", address:""}, {name:"PhD", address:"joe@example.com"}]. A name-only entry
* followed by an entry with both name and address is recombined. Walked back to front so
* that a run of fragments folds into one entry in a single pass. Splicing each fragment out
* of the list instead would cost O(n^2).
*
* @param list Parsed entries, in order
* @return The entries with the fragments folded in
*/
function _mergeNameFragments(list) {
	const merged = [];
	for (let i = list.length - 1; i >= 0; i--) {
		const current = list[i];
		const next = merged.length ? merged[merged.length - 1] : null;
		if (next && current.address === "" && current.name && !current.group && next.address && next.name) next.name = current.name + ", " + next.name;
		else merged.push(current);
	}
	return merged.reverse();
}
/**
* Parses an address list, groups included, in a single pass over its tokens.
*
* A group used to be cut out of the field at the ';' that ends it and parsed again as an
* address list of its own, recursively, so every level of nesting parsed what was left of
* the field once more and the depth had to be capped. RFC 5322 does not nest groups at all,
* and the nested ones were flattened anyway. The tokens are now walked once: a ':' opens a
* group, its members are read as they come, a ';' closes it. A ':' inside an open group
* stands for a group nested in it, whose name is dropped and whose members belong to the
* outer one, which is how they were flattened before. The first ';' ends the group, nested
* or not, as it did.
*
* @param str Address field
* @return An array of address objects
*/
function _parseAddressList(str) {
	const tokens = new Tokenizer(str).tokenize();
	const parsedAddresses = [];
	let group = null;
	let members = [];
	let from = 0;
	for (let i = 0, len = tokens.length; i <= len; i++) {
		const operator = i < len ? tokens.operatorAt(i) : "";
		if (i < len && operator !== "," && operator !== ";" && operator !== ":") continue;
		if (operator === ":") {
			if (!group) {
				group = {
					name: _groupName(tokens, from, i),
					group: []
				};
				members = [];
			}
			from = i + 1;
			continue;
		}
		if (i > from) {
			const address = _handleAddress(tokens, from, i);
			if (group) members.push(address);
			else parsedAddresses.push(address);
		}
		from = i + 1;
		if (group && (operator === ";" || i === len)) {
			group.group = _mergeNameFragments(members);
			parsedAddresses.push(group);
			group = null;
		}
	}
	return _mergeNameFragments(parsedAddresses);
}
function addressparser(str, options) {
	const parsedAddresses = _parseAddressList(str);
	if (options?.flatten) {
		const flatAddresses = [];
		const walkAddressList = (list) => {
			list.forEach((entry) => {
				if (entry.group) return walkAddressList(entry.group);
				flatAddresses.push(entry);
			});
		};
		walkAddressList(parsedAddresses);
		return flatAddresses;
	}
	return parsedAddresses;
}
//#endregion
//#region node_modules/tlds/index.json
var tlds_exports = /* @__PURE__ */ __exportAll({ default: () => tlds_default });
var tlds_default;
var init_tlds = __esmMin((() => {
	tlds_default = /*#__PURE__*/ JSON.parse("[\"aaa\",\"aarp\",\"abb\",\"abbott\",\"abbvie\",\"abc\",\"able\",\"abogado\",\"abudhabi\",\"ac\",\"academy\",\"accenture\",\"accountant\",\"accountants\",\"aco\",\"actor\",\"ad\",\"ads\",\"adult\",\"ae\",\"aeg\",\"aero\",\"aetna\",\"af\",\"afl\",\"africa\",\"ag\",\"agakhan\",\"agency\",\"ai\",\"aig\",\"airbus\",\"airforce\",\"airtel\",\"akdn\",\"al\",\"alibaba\",\"alipay\",\"allfinanz\",\"allstate\",\"ally\",\"alsace\",\"alstom\",\"am\",\"amazon\",\"americanexpress\",\"americanfamily\",\"amex\",\"amfam\",\"amica\",\"amsterdam\",\"analytics\",\"android\",\"anquan\",\"anz\",\"ao\",\"aol\",\"apartments\",\"app\",\"apple\",\"aq\",\"aquarelle\",\"ar\",\"arab\",\"aramco\",\"archi\",\"army\",\"arpa\",\"art\",\"arte\",\"as\",\"asda\",\"asia\",\"associates\",\"at\",\"athleta\",\"attorney\",\"au\",\"auction\",\"audi\",\"audible\",\"audio\",\"auspost\",\"author\",\"auto\",\"autos\",\"aw\",\"aws\",\"ax\",\"axa\",\"az\",\"azure\",\"ba\",\"baby\",\"baidu\",\"banamex\",\"band\",\"bank\",\"bar\",\"barcelona\",\"barclaycard\",\"barclays\",\"barefoot\",\"bargains\",\"baseball\",\"basketball\",\"bauhaus\",\"bayern\",\"bb\",\"bbc\",\"bbt\",\"bbva\",\"bcg\",\"bcn\",\"bd\",\"be\",\"beats\",\"beauty\",\"beer\",\"berlin\",\"best\",\"bestbuy\",\"bet\",\"bf\",\"bg\",\"bh\",\"bharti\",\"bi\",\"bible\",\"bid\",\"bike\",\"bing\",\"bingo\",\"bio\",\"biz\",\"bj\",\"black\",\"blackfriday\",\"blockbuster\",\"blog\",\"bloomberg\",\"blue\",\"bm\",\"bms\",\"bmw\",\"bn\",\"bnpparibas\",\"bo\",\"boats\",\"boehringer\",\"bofa\",\"bom\",\"bond\",\"boo\",\"book\",\"booking\",\"bosch\",\"bostik\",\"boston\",\"bot\",\"boutique\",\"box\",\"br\",\"bradesco\",\"bridgestone\",\"broadway\",\"broker\",\"brother\",\"brussels\",\"bs\",\"bt\",\"build\",\"builders\",\"business\",\"buy\",\"buzz\",\"bv\",\"bw\",\"by\",\"bz\",\"bzh\",\"ca\",\"cab\",\"cafe\",\"cal\",\"call\",\"calvinklein\",\"cam\",\"camera\",\"camp\",\"canon\",\"capetown\",\"capital\",\"capitalone\",\"car\",\"caravan\",\"cards\",\"care\",\"career\",\"careers\",\"cars\",\"casa\",\"case\",\"cash\",\"casino\",\"cat\",\"catering\",\"catholic\",\"cba\",\"cbn\",\"cbre\",\"cc\",\"cd\",\"center\",\"ceo\",\"cern\",\"cf\",\"cfa\",\"cfd\",\"cg\",\"ch\",\"chanel\",\"channel\",\"charity\",\"chase\",\"chat\",\"cheap\",\"chintai\",\"christmas\",\"chrome\",\"church\",\"ci\",\"cipriani\",\"circle\",\"cisco\",\"citadel\",\"citi\",\"citic\",\"city\",\"ck\",\"cl\",\"claims\",\"cleaning\",\"click\",\"clinic\",\"clinique\",\"clothing\",\"cloud\",\"club\",\"clubmed\",\"cm\",\"cn\",\"co\",\"coach\",\"codes\",\"coffee\",\"college\",\"cologne\",\"com\",\"commbank\",\"community\",\"company\",\"compare\",\"computer\",\"comsec\",\"condos\",\"construction\",\"consulting\",\"contact\",\"contractors\",\"cooking\",\"cool\",\"coop\",\"corsica\",\"country\",\"coupon\",\"coupons\",\"courses\",\"cpa\",\"cr\",\"credit\",\"creditcard\",\"creditunion\",\"cricket\",\"crown\",\"crs\",\"cruise\",\"cruises\",\"cu\",\"cuisinella\",\"cv\",\"cw\",\"cx\",\"cy\",\"cymru\",\"cyou\",\"cz\",\"dad\",\"dance\",\"data\",\"date\",\"dating\",\"datsun\",\"day\",\"dclk\",\"dds\",\"de\",\"deal\",\"dealer\",\"deals\",\"degree\",\"delivery\",\"dell\",\"deloitte\",\"delta\",\"democrat\",\"dental\",\"dentist\",\"desi\",\"design\",\"dev\",\"dhl\",\"diamonds\",\"diet\",\"digital\",\"direct\",\"directory\",\"discount\",\"discover\",\"dish\",\"diy\",\"dj\",\"dk\",\"dm\",\"dnp\",\"do\",\"docs\",\"doctor\",\"dog\",\"domains\",\"dot\",\"download\",\"drive\",\"dtv\",\"dubai\",\"dupont\",\"durban\",\"dvag\",\"dvr\",\"dz\",\"earth\",\"eat\",\"ec\",\"eco\",\"edeka\",\"edu\",\"education\",\"ee\",\"eg\",\"email\",\"emerck\",\"energy\",\"engineer\",\"engineering\",\"enterprises\",\"epson\",\"equipment\",\"er\",\"ericsson\",\"erni\",\"es\",\"esq\",\"estate\",\"et\",\"eu\",\"eurovision\",\"eus\",\"events\",\"exchange\",\"expert\",\"exposed\",\"express\",\"extraspace\",\"fage\",\"fail\",\"fairwinds\",\"faith\",\"family\",\"fan\",\"fans\",\"farm\",\"farmers\",\"fashion\",\"fast\",\"fedex\",\"feedback\",\"ferrari\",\"ferrero\",\"fi\",\"fidelity\",\"fido\",\"film\",\"final\",\"finance\",\"financial\",\"fire\",\"firestone\",\"firmdale\",\"fish\",\"fishing\",\"fit\",\"fitness\",\"fj\",\"fk\",\"flickr\",\"flights\",\"flir\",\"florist\",\"flowers\",\"fly\",\"fm\",\"fo\",\"foo\",\"food\",\"football\",\"ford\",\"forex\",\"forsale\",\"forum\",\"foundation\",\"fox\",\"fr\",\"free\",\"fresenius\",\"frl\",\"frogans\",\"frontier\",\"ftr\",\"fujitsu\",\"fun\",\"fund\",\"furniture\",\"futbol\",\"fyi\",\"ga\",\"gal\",\"gallery\",\"gallo\",\"gallup\",\"game\",\"games\",\"gap\",\"garden\",\"gay\",\"gb\",\"gbiz\",\"gd\",\"gdn\",\"ge\",\"gea\",\"gent\",\"genting\",\"george\",\"gf\",\"gg\",\"ggee\",\"gh\",\"gi\",\"gift\",\"gifts\",\"gives\",\"giving\",\"gl\",\"glass\",\"gle\",\"global\",\"globo\",\"gm\",\"gmail\",\"gmbh\",\"gmo\",\"gmx\",\"gn\",\"godaddy\",\"gold\",\"goldpoint\",\"golf\",\"goo\",\"goodyear\",\"goog\",\"google\",\"gop\",\"got\",\"gov\",\"gp\",\"gq\",\"gr\",\"grainger\",\"graphics\",\"gratis\",\"green\",\"gripe\",\"grocery\",\"group\",\"gs\",\"gt\",\"gu\",\"gucci\",\"guge\",\"guide\",\"guitars\",\"guru\",\"gw\",\"gy\",\"hair\",\"hamburg\",\"hangout\",\"haus\",\"hbo\",\"hdfc\",\"hdfcbank\",\"health\",\"healthcare\",\"help\",\"helsinki\",\"here\",\"hermes\",\"hiphop\",\"hisamitsu\",\"hitachi\",\"hiv\",\"hk\",\"hkt\",\"hm\",\"hn\",\"hockey\",\"holdings\",\"holiday\",\"homedepot\",\"homegoods\",\"homes\",\"homesense\",\"honda\",\"horse\",\"hospital\",\"host\",\"hosting\",\"hot\",\"hotels\",\"hotmail\",\"house\",\"how\",\"hr\",\"hsbc\",\"ht\",\"hu\",\"hughes\",\"hyatt\",\"hyundai\",\"ibm\",\"icbc\",\"ice\",\"icu\",\"id\",\"ie\",\"ieee\",\"ifm\",\"ikano\",\"il\",\"im\",\"imamat\",\"imdb\",\"immo\",\"immobilien\",\"in\",\"inc\",\"industries\",\"infiniti\",\"info\",\"ing\",\"ink\",\"institute\",\"insurance\",\"insure\",\"int\",\"international\",\"intuit\",\"investments\",\"io\",\"ipiranga\",\"iq\",\"ir\",\"irish\",\"is\",\"ismaili\",\"ist\",\"istanbul\",\"it\",\"itau\",\"itv\",\"jaguar\",\"java\",\"jcb\",\"je\",\"jeep\",\"jetzt\",\"jewelry\",\"jio\",\"jll\",\"jm\",\"jmp\",\"jnj\",\"jo\",\"jobs\",\"joburg\",\"jot\",\"joy\",\"jp\",\"jpmorgan\",\"jprs\",\"juegos\",\"juniper\",\"kaufen\",\"kddi\",\"ke\",\"kerryhotels\",\"kerryproperties\",\"kfh\",\"kg\",\"kh\",\"ki\",\"kia\",\"kids\",\"kim\",\"kindle\",\"kitchen\",\"kiwi\",\"km\",\"kn\",\"koeln\",\"komatsu\",\"kosher\",\"kp\",\"kpmg\",\"kpn\",\"kr\",\"krd\",\"kred\",\"kuokgroup\",\"kw\",\"ky\",\"kyoto\",\"kz\",\"la\",\"lacaixa\",\"lamborghini\",\"lamer\",\"land\",\"landrover\",\"lanxess\",\"lasalle\",\"lat\",\"latino\",\"latrobe\",\"law\",\"lawyer\",\"lb\",\"lc\",\"lds\",\"lease\",\"leclerc\",\"lefrak\",\"legal\",\"lego\",\"lexus\",\"lgbt\",\"li\",\"lidl\",\"life\",\"lifeinsurance\",\"lifestyle\",\"lighting\",\"like\",\"lilly\",\"limited\",\"limo\",\"lincoln\",\"link\",\"live\",\"living\",\"lk\",\"llc\",\"llp\",\"loan\",\"loans\",\"locker\",\"locus\",\"lol\",\"london\",\"lotte\",\"lotto\",\"love\",\"lpl\",\"lplfinancial\",\"lr\",\"ls\",\"lt\",\"ltd\",\"ltda\",\"lu\",\"lundbeck\",\"luxe\",\"luxury\",\"lv\",\"ly\",\"ma\",\"madrid\",\"maif\",\"maison\",\"makeup\",\"man\",\"management\",\"mango\",\"map\",\"market\",\"marketing\",\"markets\",\"marriott\",\"marshalls\",\"mattel\",\"mba\",\"mc\",\"mckinsey\",\"md\",\"me\",\"med\",\"media\",\"meet\",\"melbourne\",\"meme\",\"memorial\",\"men\",\"menu\",\"merckmsd\",\"mg\",\"mh\",\"miami\",\"microsoft\",\"mil\",\"mini\",\"mint\",\"mit\",\"mitsubishi\",\"mk\",\"ml\",\"mlb\",\"mls\",\"mm\",\"mma\",\"mn\",\"mo\",\"mobi\",\"mobile\",\"moda\",\"moe\",\"moi\",\"mom\",\"monash\",\"money\",\"monster\",\"mormon\",\"mortgage\",\"moscow\",\"moto\",\"motorcycles\",\"mov\",\"movie\",\"mp\",\"mq\",\"mr\",\"ms\",\"msd\",\"mt\",\"mtn\",\"mtr\",\"mu\",\"museum\",\"music\",\"mv\",\"mw\",\"mx\",\"my\",\"mz\",\"na\",\"nab\",\"nagoya\",\"name\",\"navy\",\"nba\",\"nc\",\"ne\",\"nec\",\"net\",\"netbank\",\"netflix\",\"network\",\"neustar\",\"new\",\"news\",\"next\",\"nextdirect\",\"nexus\",\"nf\",\"nfl\",\"ng\",\"ngo\",\"nhk\",\"ni\",\"nico\",\"nike\",\"nikon\",\"ninja\",\"nissan\",\"nissay\",\"nl\",\"no\",\"nokia\",\"norton\",\"now\",\"nowruz\",\"nowtv\",\"np\",\"nr\",\"nra\",\"nrw\",\"ntt\",\"nu\",\"nyc\",\"nz\",\"obi\",\"observer\",\"office\",\"okinawa\",\"olayan\",\"olayangroup\",\"ollo\",\"om\",\"omega\",\"one\",\"ong\",\"onl\",\"online\",\"ooo\",\"open\",\"oracle\",\"orange\",\"org\",\"organic\",\"origins\",\"osaka\",\"otsuka\",\"ott\",\"ovh\",\"pa\",\"page\",\"panasonic\",\"paris\",\"pars\",\"partners\",\"parts\",\"party\",\"pay\",\"pccw\",\"pe\",\"pet\",\"pf\",\"pfizer\",\"pg\",\"ph\",\"pharmacy\",\"phd\",\"philips\",\"phone\",\"photo\",\"photography\",\"photos\",\"physio\",\"pics\",\"pictet\",\"pictures\",\"pid\",\"pin\",\"ping\",\"pink\",\"pioneer\",\"pizza\",\"pk\",\"pl\",\"place\",\"play\",\"playstation\",\"plumbing\",\"plus\",\"pm\",\"pn\",\"pnc\",\"pohl\",\"poker\",\"politie\",\"porn\",\"post\",\"pr\",\"praxi\",\"press\",\"prime\",\"pro\",\"prod\",\"productions\",\"prof\",\"progressive\",\"promo\",\"properties\",\"property\",\"protection\",\"pru\",\"prudential\",\"ps\",\"pt\",\"pub\",\"pw\",\"pwc\",\"py\",\"qa\",\"qpon\",\"quebec\",\"quest\",\"racing\",\"radio\",\"re\",\"read\",\"realestate\",\"realtor\",\"realty\",\"recipes\",\"red\",\"redumbrella\",\"rehab\",\"reise\",\"reisen\",\"reit\",\"reliance\",\"ren\",\"rent\",\"rentals\",\"repair\",\"report\",\"republican\",\"rest\",\"restaurant\",\"review\",\"reviews\",\"rexroth\",\"rich\",\"richardli\",\"ricoh\",\"ril\",\"rio\",\"rip\",\"ro\",\"rocks\",\"rodeo\",\"rogers\",\"room\",\"rs\",\"rsvp\",\"ru\",\"rugby\",\"ruhr\",\"run\",\"rw\",\"rwe\",\"ryukyu\",\"sa\",\"saarland\",\"safe\",\"safety\",\"sakura\",\"sale\",\"salon\",\"samsclub\",\"samsung\",\"sandvik\",\"sandvikcoromant\",\"sanofi\",\"sap\",\"sarl\",\"sas\",\"save\",\"saxo\",\"sb\",\"sbi\",\"sbs\",\"sc\",\"scb\",\"schaeffler\",\"schmidt\",\"scholarships\",\"school\",\"schule\",\"schwarz\",\"science\",\"scot\",\"sd\",\"se\",\"search\",\"seat\",\"secure\",\"security\",\"seek\",\"select\",\"sener\",\"services\",\"seven\",\"sew\",\"sex\",\"sexy\",\"sfr\",\"sg\",\"sh\",\"shangrila\",\"sharp\",\"shell\",\"shia\",\"shiksha\",\"shoes\",\"shop\",\"shopping\",\"shouji\",\"show\",\"si\",\"silk\",\"sina\",\"singles\",\"site\",\"sj\",\"sk\",\"ski\",\"skin\",\"sky\",\"skype\",\"sl\",\"sling\",\"sm\",\"smart\",\"smile\",\"sn\",\"sncf\",\"so\",\"soccer\",\"social\",\"softbank\",\"software\",\"sohu\",\"solar\",\"solutions\",\"song\",\"sony\",\"soy\",\"spa\",\"space\",\"sport\",\"spot\",\"sr\",\"srl\",\"ss\",\"st\",\"stada\",\"staples\",\"star\",\"statebank\",\"statefarm\",\"stc\",\"stcgroup\",\"stockholm\",\"storage\",\"store\",\"stream\",\"studio\",\"study\",\"style\",\"su\",\"sucks\",\"supplies\",\"supply\",\"support\",\"surf\",\"surgery\",\"suzuki\",\"sv\",\"swatch\",\"swiss\",\"sx\",\"sy\",\"sydney\",\"systems\",\"sz\",\"tab\",\"taipei\",\"talk\",\"taobao\",\"target\",\"tatamotors\",\"tatar\",\"tattoo\",\"tax\",\"taxi\",\"tc\",\"tci\",\"td\",\"tdk\",\"team\",\"tech\",\"technology\",\"tel\",\"temasek\",\"tennis\",\"teva\",\"tf\",\"tg\",\"th\",\"thd\",\"theater\",\"theatre\",\"tiaa\",\"tickets\",\"tienda\",\"tips\",\"tires\",\"tirol\",\"tj\",\"tjmaxx\",\"tjx\",\"tk\",\"tkmaxx\",\"tl\",\"tm\",\"tmall\",\"tn\",\"to\",\"today\",\"tokyo\",\"tools\",\"top\",\"toray\",\"toshiba\",\"total\",\"tours\",\"town\",\"toyota\",\"toys\",\"tr\",\"trade\",\"trading\",\"training\",\"travel\",\"travelers\",\"travelersinsurance\",\"trust\",\"trv\",\"tt\",\"tube\",\"tui\",\"tunes\",\"tushu\",\"tv\",\"tvs\",\"tw\",\"tz\",\"ua\",\"ubank\",\"ubs\",\"ug\",\"uk\",\"unicom\",\"university\",\"uno\",\"uol\",\"ups\",\"us\",\"uy\",\"uz\",\"va\",\"vacations\",\"vana\",\"vanguard\",\"vc\",\"ve\",\"vegas\",\"ventures\",\"verisign\",\"vermögensberater\",\"vermögensberatung\",\"versicherung\",\"vet\",\"vg\",\"vi\",\"viajes\",\"video\",\"vig\",\"viking\",\"villas\",\"vin\",\"vip\",\"virgin\",\"visa\",\"vision\",\"viva\",\"vivo\",\"vlaanderen\",\"vn\",\"vodka\",\"volvo\",\"vote\",\"voting\",\"voto\",\"voyage\",\"vu\",\"wales\",\"walmart\",\"walter\",\"wang\",\"wanggou\",\"watch\",\"watches\",\"weather\",\"weatherchannel\",\"webcam\",\"weber\",\"website\",\"wed\",\"wedding\",\"weibo\",\"weir\",\"wf\",\"whoswho\",\"wien\",\"wiki\",\"williamhill\",\"win\",\"windows\",\"wine\",\"winners\",\"wme\",\"wolterskluwer\",\"woodside\",\"work\",\"works\",\"world\",\"wow\",\"ws\",\"wtc\",\"wtf\",\"xbox\",\"xerox\",\"xihuan\",\"xin\",\"xxx\",\"xyz\",\"yachts\",\"yahoo\",\"yamaxun\",\"yandex\",\"ye\",\"yodobashi\",\"yoga\",\"yokohama\",\"you\",\"youtube\",\"yt\",\"yun\",\"za\",\"zappos\",\"zara\",\"zero\",\"zip\",\"zm\",\"zone\",\"zuerich\",\"zw\",\"ελ\",\"ευ\",\"бг\",\"бел\",\"дети\",\"ею\",\"католик\",\"ком\",\"мкд\",\"мон\",\"москва\",\"онлайн\",\"орг\",\"рус\",\"рф\",\"сайт\",\"срб\",\"укр\",\"қаз\",\"հայ\",\"ישראל\",\"קום\",\"ابوظبي\",\"ارامكو\",\"الاردن\",\"البحرين\",\"الجزائر\",\"السعودية\",\"العليان\",\"المغرب\",\"امارات\",\"ایران\",\"بارت\",\"بازار\",\"بيتك\",\"بھارت\",\"تونس\",\"سودان\",\"سورية\",\"شبكة\",\"عراق\",\"عرب\",\"عمان\",\"فلسطين\",\"قطر\",\"كاثوليك\",\"كوم\",\"مصر\",\"مليسيا\",\"موريتانيا\",\"موقع\",\"همراه\",\"پاکستان\",\"ڀارت\",\"कॉम\",\"नेट\",\"भारत\",\"भारतम्\",\"भारोत\",\"संगठन\",\"বাংলা\",\"ভারত\",\"ভাৰত\",\"ਭਾਰਤ\",\"ભારત\",\"ଭାରତ\",\"இந்தியா\",\"இலங்கை\",\"சிங்கப்பூர்\",\"భారత్\",\"ಭಾರತ\",\"ഭാരതം\",\"ලංකා\",\"คอม\",\"ไทย\",\"ລາວ\",\"გე\",\"みんな\",\"アマゾン\",\"クラウド\",\"グーグル\",\"コム\",\"ストア\",\"セール\",\"ファッション\",\"ポイント\",\"世界\",\"中信\",\"中国\",\"中國\",\"中文网\",\"亚马逊\",\"企业\",\"佛山\",\"信息\",\"健康\",\"八卦\",\"公司\",\"公益\",\"台湾\",\"台灣\",\"商城\",\"商店\",\"商标\",\"嘉里\",\"嘉里大酒店\",\"在线\",\"大拿\",\"天主教\",\"娱乐\",\"家電\",\"广东\",\"微博\",\"慈善\",\"我爱你\",\"手机\",\"招聘\",\"政务\",\"政府\",\"新加坡\",\"新闻\",\"时尚\",\"書籍\",\"机构\",\"淡马锡\",\"游戏\",\"澳門\",\"点看\",\"移动\",\"组织机构\",\"网址\",\"网店\",\"网站\",\"网络\",\"联通\",\"谷歌\",\"购物\",\"通販\",\"集团\",\"電訊盈科\",\"飞利浦\",\"食品\",\"餐厅\",\"香格里拉\",\"香港\",\"닷넷\",\"닷컴\",\"삼성\",\"한국\"]");
}));
//#endregion
//#region node_modules/mailparser/dist/esm/stream-hash.js
var import_tlds = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (init_tlds(), __toCommonJS(tlds_exports).default);
})))(), 1);
/**
* A pass-through stream that records the checksum and byte size of what flows through it on the
* given object once the stream ends. Throws when the hash algorithm is not available. With `algo`
* set to `false` nothing is hashed and only the size is recorded.
*/
var StreamHash = class extends Transform {
	constructor(attachment, algo) {
		super();
		this.attachment = attachment;
		this.algo = algo === false ? false : (algo || "md5").toLowerCase();
		this.hash = this.algo === false ? null : crypto.createHash(this.algo);
		this.byteCount = 0;
	}
	_transform(chunk, encoding, done) {
		this.hash?.update(chunk);
		this.byteCount += chunk.length;
		done(null, chunk);
	}
	_flush(done) {
		if (this.hash) this.attachment.checksum = this.hash.digest("hex");
		this.attachment.size = this.byteCount;
		done();
	}
};
//#endregion
//#region node_modules/punycode.js/punycode.es6.js
/** Highest positive signed 32-bit float value */
var maxInt = 2147483647;
/** Bootstring parameters */
var base = 36;
var tMin = 1;
var tMax = 26;
var skew = 38;
var damp = 700;
var initialBias = 72;
var initialN = 128;
var delimiter = "-";
/** Regular expressions */
var regexPunycode = /^xn--/;
var regexNonASCII = /[^\0-\x7F]/;
var regexSeparators = /[\x2E\u3002\uFF0E\uFF61]/g;
/** Error messages */
var errors = {
	"overflow": "Overflow: input needs wider integers to process",
	"not-basic": "Illegal input >= 0x80 (not a basic code point)",
	"invalid-input": "Invalid input"
};
/** Convenience shortcuts */
var baseMinusTMin = 35;
var floor = Math.floor;
var stringFromCharCode = String.fromCharCode;
/**
* A generic error utility function.
* @private
* @param {String} type The error type.
* @returns {Error} Throws a `RangeError` with the applicable error message.
*/
function error(type) {
	throw new RangeError(errors[type]);
}
/**
* A generic `Array#map` utility function.
* @private
* @param {Array} array The array to iterate over.
* @param {Function} callback The function that gets called for every array
* item.
* @returns {Array} A new array of values returned by the callback function.
*/
function map(array, callback) {
	const result = [];
	let length = array.length;
	while (length--) result[length] = callback(array[length]);
	return result;
}
/**
* A simple `Array#map`-like wrapper to work with domain name strings or email
* addresses.
* @private
* @param {String} domain The domain name or email address.
* @param {Function} callback The function that gets called for every
* character.
* @returns {String} A new string of characters returned by the callback
* function.
*/
function mapDomain(domain, callback) {
	const parts = domain.split("@");
	let result = "";
	if (parts.length > 1) {
		result = parts[0] + "@";
		domain = parts[1];
	}
	domain = domain.replace(regexSeparators, ".");
	const encoded = map(domain.split("."), callback).join(".");
	return result + encoded;
}
/**
* Creates an array containing the numeric code points of each Unicode
* character in the string. While JavaScript uses UCS-2 internally,
* this function will convert a pair of surrogate halves (each of which
* UCS-2 exposes as separate characters) into a single code point,
* matching UTF-16.
* @see `punycode.ucs2.encode`
* @see <https://mathiasbynens.be/notes/javascript-encoding>
* @memberOf punycode.ucs2
* @name decode
* @param {String} string The Unicode input string (UCS-2).
* @returns {Array} The new array of code points.
*/
function ucs2decode(string) {
	const output = [];
	let counter = 0;
	const length = string.length;
	while (counter < length) {
		const value = string.charCodeAt(counter++);
		if (value >= 55296 && value <= 56319 && counter < length) {
			const extra = string.charCodeAt(counter++);
			if ((extra & 64512) == 56320) output.push(((value & 1023) << 10) + (extra & 1023) + 65536);
			else {
				output.push(value);
				counter--;
			}
		} else output.push(value);
	}
	return output;
}
/**
* Creates a string based on an array of numeric code points.
* @see `punycode.ucs2.decode`
* @memberOf punycode.ucs2
* @name encode
* @param {Array} codePoints The array of numeric code points.
* @returns {String} The new Unicode string (UCS-2).
*/
var ucs2encode = (codePoints) => String.fromCodePoint(...codePoints);
/**
* Converts a basic code point into a digit/integer.
* @see `digitToBasic()`
* @private
* @param {Number} codePoint The basic numeric code point value.
* @returns {Number} The numeric value of a basic code point (for use in
* representing integers) in the range `0` to `base - 1`, or `base` if
* the code point does not represent a value.
*/
var basicToDigit = function(codePoint) {
	if (codePoint >= 48 && codePoint < 58) return 26 + (codePoint - 48);
	if (codePoint >= 65 && codePoint < 91) return codePoint - 65;
	if (codePoint >= 97 && codePoint < 123) return codePoint - 97;
	return base;
};
/**
* Converts a digit/integer into a basic code point.
* @see `basicToDigit()`
* @private
* @param {Number} digit The numeric value of a basic code point.
* @returns {Number} The basic code point whose value (when used for
* representing integers) is `digit`, which needs to be in the range
* `0` to `base - 1`. If `flag` is non-zero, the uppercase form is
* used; else, the lowercase form is used. The behavior is undefined
* if `flag` is non-zero and `digit` has no uppercase form.
*/
var digitToBasic = function(digit, flag) {
	return digit + 22 + 75 * (digit < 26) - ((flag != 0) << 5);
};
/**
* Bias adaptation function as per section 3.4 of RFC 3492.
* https://tools.ietf.org/html/rfc3492#section-3.4
* @private
*/
var adapt = function(delta, numPoints, firstTime) {
	let k = 0;
	delta = firstTime ? floor(delta / damp) : delta >> 1;
	delta += floor(delta / numPoints);
	for (; delta > 455; k += base) delta = floor(delta / baseMinusTMin);
	return floor(k + 36 * delta / (delta + skew));
};
/**
* Converts a Punycode string of ASCII-only symbols to a string of Unicode
* symbols.
* @memberOf punycode
* @param {String} input The Punycode string of ASCII-only symbols.
* @returns {String} The resulting string of Unicode symbols.
*/
var decode = function(input) {
	const output = [];
	const inputLength = input.length;
	let i = 0;
	let n = initialN;
	let bias = initialBias;
	let basic = input.lastIndexOf(delimiter);
	if (basic < 0) basic = 0;
	for (let j = 0; j < basic; ++j) {
		if (input.charCodeAt(j) >= 128) error("not-basic");
		output.push(input.charCodeAt(j));
	}
	for (let index = basic > 0 ? basic + 1 : 0; index < inputLength;) {
		const oldi = i;
		for (let w = 1, k = base;; k += base) {
			if (index >= inputLength) error("invalid-input");
			const digit = basicToDigit(input.charCodeAt(index++));
			if (digit >= base) error("invalid-input");
			if (digit > floor((maxInt - i) / w)) error("overflow");
			i += digit * w;
			const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
			if (digit < t) break;
			const baseMinusT = base - t;
			if (w > floor(maxInt / baseMinusT)) error("overflow");
			w *= baseMinusT;
		}
		const out = output.length + 1;
		bias = adapt(i - oldi, out, oldi == 0);
		if (floor(i / out) > maxInt - n) error("overflow");
		n += floor(i / out);
		i %= out;
		output.splice(i++, 0, n);
	}
	return String.fromCodePoint(...output);
};
/**
* Converts a string of Unicode symbols (e.g. a domain name label) to a
* Punycode string of ASCII-only symbols.
* @memberOf punycode
* @param {String} input The string of Unicode symbols.
* @returns {String} The resulting Punycode string of ASCII-only symbols.
*/
var encode = function(input) {
	const output = [];
	input = ucs2decode(input);
	const inputLength = input.length;
	let n = initialN;
	let delta = 0;
	let bias = initialBias;
	for (const currentValue of input) if (currentValue < 128) output.push(stringFromCharCode(currentValue));
	const basicLength = output.length;
	let handledCPCount = basicLength;
	if (basicLength) output.push(delimiter);
	while (handledCPCount < inputLength) {
		let m = maxInt;
		for (const currentValue of input) if (currentValue >= n && currentValue < m) m = currentValue;
		const handledCPCountPlusOne = handledCPCount + 1;
		if (m - n > floor((maxInt - delta) / handledCPCountPlusOne)) error("overflow");
		delta += (m - n) * handledCPCountPlusOne;
		n = m;
		for (const currentValue of input) {
			if (currentValue < n && ++delta > maxInt) error("overflow");
			if (currentValue === n) {
				let q = delta;
				for (let k = base;; k += base) {
					const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
					if (q < t) break;
					const qMinusT = q - t;
					const baseMinusT = base - t;
					output.push(stringFromCharCode(digitToBasic(t + qMinusT % baseMinusT, 0)));
					q = floor(qMinusT / baseMinusT);
				}
				output.push(stringFromCharCode(digitToBasic(q, 0)));
				bias = adapt(delta, handledCPCountPlusOne, handledCPCount === basicLength);
				delta = 0;
				++handledCPCount;
			}
		}
		++delta;
		++n;
	}
	return output.join("");
};
/**
* Converts a Punycode string representing a domain name or an email address
* to Unicode. Only the Punycoded parts of the input will be converted, i.e.
* it doesn't matter if you call it on a string that has already been
* converted to Unicode.
* @memberOf punycode
* @param {String} input The Punycoded domain name or email address to
* convert to Unicode.
* @returns {String} The Unicode representation of the given Punycode
* string.
*/
var toUnicode = function(input) {
	return mapDomain(input, function(string) {
		return regexPunycode.test(string) ? decode(string.slice(4).toLowerCase()) : string;
	});
};
/**
* Converts a Unicode string representing a domain name or an email address to
* Punycode. Only the non-ASCII parts of the domain name will be converted,
* i.e. it doesn't matter if you call it with a domain that's already in
* ASCII.
* @memberOf punycode
* @param {String} input The domain name or email address to convert, as a
* Unicode string.
* @returns {String} The Punycode representation of the given domain name or
* email address.
*/
var toASCII = function(input) {
	return mapDomain(input, function(string) {
		return regexNonASCII.test(string) ? "xn--" + encode(string) : string;
	});
};
/** Define the public API */
var punycode = {
	/**
	* A string representing the current Punycode.js version number.
	* @memberOf punycode
	* @type String
	*/
	"version": "2.3.1",
	/**
	* An object of methods to convert from JavaScript's internal character
	* representation (UCS-2) to Unicode code points, and back.
	* @see <https://mathiasbynens.be/notes/javascript-encoding>
	* @memberOf punycode
	* @type Object
	*/
	"ucs2": {
		"decode": ucs2decode,
		"encode": ucs2encode
	},
	"decode": decode,
	"encode": encode,
	"toASCII": toASCII,
	"toUnicode": toUnicode
};
//#endregion
//#region node_modules/mailparser/dist/esm/address-header.js
var ENCODED_WORD = /[=]\?[^?]+\?[BbQq]\?[^?]*\?[=]/;
/**
* Decodes the addresses addressparser produced, in place: encoded words in display names, an
* internationalized (punycode) domain, and the members of a group.
*
* @internal
*/
function decodeAddresses(addresses, decoder = libmime, decodePunycode = true) {
	for (let address of addresses) {
		address.name = (address.name || "").toString().trim();
		if (address.name) try {
			address.name = decoder.decodeWords(address.name);
		} catch {}
		if (address.address && ENCODED_WORD.test(address.address)) try {
			let decodedAddr = decoder.decodeWords(address.address);
			if (/^[^\s@]+@[^\s@]+$/.test(decodedAddr) && !/[=]\?/.test(decodedAddr)) address.address = decodedAddr;
			else address.address = "";
		} catch {
			address.address = "";
		}
		if (decodePunycode && address.address && /@xn--/.test(address.address)) try {
			address.address = address.address.slice(0, address.address.lastIndexOf("@") + 1) + punycode.toUnicode(address.address.slice(address.address.lastIndexOf("@") + 1));
		} catch {}
		if (address.group) decodeAddresses(address.group, decoder, decodePunycode);
	}
}
/**
* Formats parsed addresses for an HTML context, every value HTML-escaped.
*
* @internal
*/
function formatAddressesHTML(value) {
	let formatSingleLevel = (addresses) => addresses.map((address) => {
		let str = "<span class=\"mp_address_group\">";
		if (address.name) str += "<span class=\"mp_address_name\">" + import_he.default.encode(address.name) + (address.group ? ": " : "") + "</span>";
		if (address.address) {
			let link = "<a href=\"mailto:" + import_he.default.encode(address.address) + "\" class=\"mp_address_email\">" + import_he.default.encode(address.address) + "</a>";
			if (address.name) str += " &lt;" + link + "&gt;";
			else str += link;
		}
		if (address.group) str += formatSingleLevel(address.group) + ";";
		return str + "</span>";
	}).join(", ");
	return formatSingleLevel([].concat(value || []));
}
/**
* Formats parsed addresses as plain text, display names quoted.
*
* @internal
*/
function formatAddressesText(value) {
	let formatSingleLevel = (addresses) => addresses.map((address) => {
		let str = "";
		if (address.name) str += `"${address.name.replace(/["\\]/g, "\\$&")}"` + (address.group ? ": " : "");
		if (address.address) {
			let link = address.address;
			if (address.name) str += " <" + link + ">";
			else str += link;
		}
		if (address.group) str += formatSingleLevel(address.group) + ";";
		return str;
	}).join(", ");
	return formatSingleLevel([].concat(value || []));
}
//#endregion
//#region node_modules/mailparser/dist/esm/otp-token.js
var MAX_FIELD_LENGTH = 8192;
var NUMBER = /-?(?:\d{1,12}\.\d{1,3}|\d{1,15})/y;
var STRING = /"((?:[\x20\x21\x23-\x5b\x5d-\x7e]|\\["\\])*)"/y;
var TOKEN = /[A-Za-z*][!#$%&'*+\-.^_`|~0-9A-Za-z:/]*/y;
var BYTE_SEQUENCE = /:[A-Za-z0-9+/=]*:/y;
var BOOLEAN = /\?[01]/y;
var DATE = /@-?\d{1,15}/y;
var DISPLAY_STRING = /%"((?:[\x20\x21\x23\x24\x26-\x7e]|%[0-9a-f]{2})*)"/y;
var KEY = /[a-z*][a-z0-9_\-.*]*/y;
var SPACES = / */y;
function match(cursor, re) {
	re.lastIndex = cursor.pos;
	const result = re.exec(cursor.input);
	if (result) cursor.pos = re.lastIndex;
	return result;
}
function parseString(cursor) {
	const result = match(cursor, STRING);
	return result && result[1].replace(/\\(["\\])/g, "$1");
}
function isDisplayString(cursor) {
	const result = match(cursor, DISPLAY_STRING);
	if (!result) return false;
	try {
		decodeURIComponent(result[1]);
		return true;
	} catch {
		return false;
	}
}
function parseBareItem(cursor) {
	const c = cursor.input.charAt(cursor.pos);
	switch (c) {
		case "\"": return parseString(cursor) ?? false;
		case ":": return !!match(cursor, BYTE_SEQUENCE);
		case "?": return !!match(cursor, BOOLEAN);
		case "@": return !!match(cursor, DATE);
		case "%": return isDisplayString(cursor);
	}
	return !!match(cursor, c === "-" || c >= "0" && c <= "9" ? NUMBER : TOKEN);
}
/**
* Parses a structured field item (RFC 9651 4.2 with field_type "item") whose bare item is a
* String. Returns the String and the String parameters, or null if the value does not parse
* or the bare item is of another type. A parameter of any other type is stored as true
* @internal
*/
function parseStringItem(value) {
	const cursor = {
		input: value,
		pos: 0
	};
	match(cursor, SPACES);
	const item = parseString(cursor);
	if (item === null) return null;
	const params = /* @__PURE__ */ new Map();
	while (cursor.input[cursor.pos] === ";") {
		cursor.pos++;
		match(cursor, SPACES);
		const key = match(cursor, KEY);
		if (!key) return null;
		let paramValue = true;
		if (cursor.input[cursor.pos] === "=") {
			cursor.pos++;
			paramValue = parseBareItem(cursor);
			if (paramValue === false) return null;
		}
		params.set(key[0], paramValue);
	}
	match(cursor, SPACES);
	return cursor.pos === cursor.input.length ? {
		value: item,
		params
	} : null;
}
/**
* Checks that the origin is the canonical ASCII serialization of a potentially trustworthy
* origin, as the draft requires: https, or http on a loopback host
* @internal
*/
function isOtpOrigin(origin) {
	let url;
	try {
		url = new URL(origin);
	} catch {
		return false;
	}
	if (url.origin !== origin || !/^([a-z0-9_-]+\.)*[a-z0-9_-]+$|^\[[0-9a-f:.]+\]$/.test(url.hostname)) return false;
	const isLoopback = /^(localhost|.+\.localhost|127(\.\d+){3}|\[::1\])$/.test(url.hostname);
	return url.protocol === "https:" || url.protocol === "http:" && isLoopback;
}
var OTP_HEADER = /^otp-token:/i;
/**
* Returns the value of a header without its line breaks and the whitespace around it, or null if
* the value is longer than the field size limit
*/
function getFieldValue(value) {
	value = value.replace(/\r?\n/g, "");
	let start = 0;
	let end = value.length;
	while (start < end && (value[start] === " " || value[start] === "	")) start++;
	while (end > start && (value[end - 1] === " " || value[end - 1] === "	")) end--;
	return end - start > MAX_FIELD_LENGTH ? null : value.slice(start, end);
}
/**
* Returns the one-time passcode from the values of the `OTP-Token` headers of a message header
* section, following the receiver steps of the draft (section 3.2), or undefined if there is no
* valid one. Pass every `OTP-Token` value of the message's own header section, not of a MIME
* part: more than one makes the message have none. The values are the raw ones, with any
* folding left in and no encoded words decoded
*/
function parseOtpToken(values) {
	const list = typeof values === "string" ? [values] : values;
	if (!Array.isArray(list) || list.length !== 1 || typeof list[0] !== "string") return;
	const value = getFieldValue(list[0]);
	const parsed = value === null ? null : parseStringItem(value);
	const origin = parsed?.params.get("origin");
	if (!parsed?.value || typeof origin !== "string" || !isOtpOrigin(origin)) return;
	return {
		code: parsed.value,
		origin
	};
}
/**
* Returns the one-time passcode from the OTP-Token header of a message, or undefined if the
* message has no valid one. Only the header of the message itself counts, the draft has an
* OTP-Token in a MIME part ignored
* @internal
*/
function getOtp(headerLines) {
	const values = headerLines.filter(({ line }) => OTP_HEADER.test(line)).map(({ line }) => line.slice(line.indexOf(":") + 1));
	return values.length ? parseOtpToken(values) : void 0;
}
//#endregion
//#region node_modules/mailparser/dist/esm/mail-parser.js
var { Splitter, ChunkedPassthrough } = import_mailsplit.default;
var MAX_LINKIFY_SEGMENT_LENGTH = 4096;
var MAX_LINKIFY_HOST_LABELS = 6;
var MAX_LINKIFY_WORK = 805306368;
var MAX_INLINED_IMAGES_SIZE = 20971520;
var UNSAFE_LIST_KEYS = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
var linkify = LinkifyIt();
linkify.tlds(import_tlds.default).tlds("onion", true).add("git:", "http:").add("ftp:", null).set({
	fuzzyIP: true,
	fuzzyLink: true,
	fuzzyEmail: true
});
function isHostChar(code) {
	return code >= 97 && code <= 122 || code >= 65 && code <= 90 || code >= 48 && code <= 57 || code === 45 || code >= 128;
}
linkify.add("@", {
	validate(text, pos, self) {
		let tail = text.slice(pos);
		if (!self.re.twitter) self.re.twitter = new RegExp("^([a-zA-Z0-9_]){1,15}(?!_)(?=$|" + self.re.src_ZPCc + ")");
		if (self.re.twitter.test(tail)) {
			if (pos >= 2 && text[pos - 2] === "@") return false;
			return tail.match(self.re.twitter)[0].length;
		}
		return 0;
	},
	normalize(match) {
		match.url = "https://twitter.com/" + match.url.replace(/^@/, "");
	}
});
var MAX_HTML_NESTING_DEPTH = 1e3;
var HTML_VOID_ELEMENTS = /* @__PURE__ */ new Set([
	"area",
	"base",
	"br",
	"col",
	"embed",
	"hr",
	"img",
	"input",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
]);
var HTML_IMPLIED_END_ELEMENTS = /* @__PURE__ */ new Set([
	"p",
	"li",
	"dt",
	"dd",
	"option",
	"optgroup",
	"tr",
	"td",
	"th",
	"thead",
	"tbody",
	"tfoot",
	"rt",
	"rp"
]);
function isTagNameChar(code) {
	return code >= 97 && code <= 122 || code >= 65 && code <= 90 || code >= 48 && code <= 57 || code === 45 || code === 58 || code === 95;
}
function exceedsHtmlNestingDepth(html, maxDepth) {
	let stack = [];
	let open = /* @__PURE__ */ new Map();
	let len = html.length;
	let i = html.indexOf("<");
	while (i >= 0) {
		let pos = i + 1;
		if (html.startsWith("!--", pos)) {
			let end = html.indexOf("-->", pos + 3);
			i = end < 0 ? -1 : html.indexOf("<", end + 3);
			continue;
		}
		let closing = html.charCodeAt(pos) === 47;
		if (closing) pos++;
		let nameStart = pos;
		while (pos < len && isTagNameChar(html.charCodeAt(pos))) pos++;
		if (pos === nameStart) {
			i = html.indexOf("<", pos);
			continue;
		}
		let name = html.slice(nameStart, pos).toLowerCase();
		let end = html.indexOf(">", pos);
		if (end < 0) break;
		if (!HTML_VOID_ELEMENTS.has(name) && !HTML_IMPLIED_END_ELEMENTS.has(name)) {
			if (!closing) {
				stack.push(name);
				open.set(name, (open.get(name) || 0) + 1);
				if (stack.length > maxDepth) return true;
			} else if (open.get(name)) {
				let popped;
				do {
					popped = stack.pop();
					open.set(popped, open.get(popped) - 1);
				} while (popped !== name);
			}
		}
		i = html.indexOf("<", end + 1);
	}
	return false;
}
var REFUSED_CHARSET = /^(?:(?:cs)?unicode11)?utf7(?:imap)?$|^base64$|^hex$/;
function isRefusedCharset(charset) {
	return REFUSED_CHARSET.test((charset || "").toLowerCase().replace(/[^a-z0-9]/g, ""));
}
var IconvDecoder = class extends Transform {
	constructor(Iconv, charset) {
		super();
		if (charset.toLowerCase() === "ks_c_5601-1987") charset = "CP949";
		this.stream = new Iconv(charset, "UTF-8//TRANSLIT//IGNORE");
		this.inputEnded = false;
		this.endCb = false;
		this.stream.on("error", (err) => this.emit("error", err));
		this.stream.on("data", (chunk) => this.push(chunk));
		this.stream.on("end", () => {
			this.inputEnded = true;
			if (typeof this.endCb === "function") this.endCb();
		});
	}
	_transform(chunk, encoding, done) {
		this.stream.write(chunk);
		done();
	}
	_flush(done) {
		this.endCb = done;
		this.stream.end();
	}
};
/**
* A lower level, streaming e-mail parser. It is a Transform stream: write the raw message in and
* read the parsed content out. It emits:
*
* - a `headers` event with the parsed headers of the message (see {@link Headers}),
* - a `headerLines` event with the raw header lines,
* - an {@link AttachmentStream} object for every attachment, whose content stream has to be read
*   and `release()` called before the parser continues,
* - one {@link MessageText} object with the text content at the end.
*
* For one-shot parsing into a single object, use `simpleParser` instead.
*/
var MailParser = class extends Transform {
	constructor(config) {
		super({
			readableObjectMode: true,
			writableObjectMode: false
		});
		this.options = config || {};
		this.chunkedPassthrough = new ChunkedPassthrough();
		this.splitter = new Splitter(config);
		this.chunkedPassthrough.pipe(this.splitter);
		this.finished = false;
		this.waitingEnd = false;
		this.headers = false;
		this.headerLines = false;
		this.endReceived = false;
		this.reading = false;
		this.hasFailed = false;
		this.tree = false;
		this.curnode = false;
		this.waitUntilAttachmentEnd = false;
		this.attachmentCallback = false;
		this.hasHtml = false;
		this.hasText = false;
		this.text = false;
		this.html = false;
		this.textAsHtml = false;
		this.linkifyWork = 0;
		this.attachmentList = [];
		this.textTypes = ["text/plain", "text/html"].concat(!this.options.keepDeliveryStatus ? "message/delivery-status" : []);
		this.decoder = this.getDecoder();
		this.chunkedPassthrough.on("error", (err) => {
			this.splitter.emit("error", err);
		});
		this.splitter.on("readable", () => {
			if (this.reading) return false;
			this.readData();
		});
		this.splitter.on("end", () => {
			this.endReceived = true;
			if (!this.reading) this.endStream();
		});
		this.splitter.on("error", (err) => {
			this.hasFailed = true;
			if (typeof this.waitingEnd === "function") return this.waitingEnd(err);
			this.emit("error", err);
		});
		this.libmime = new libmime.Libmime({ Iconv: this.options.Iconv });
	}
	/** @internal */
	getDecoder() {
		if (this.options.Iconv) {
			const Iconv = this.options.Iconv;
			return { decodeStream(charset) {
				if (isRefusedCharset(charset)) return libmime.createDecodeStream(charset);
				return new IconvDecoder(Iconv, charset);
			} };
		} else return { decodeStream(charset) {
			return libmime.createDecodeStream(charset || "ascii");
		} };
	}
	/** @internal */
	readData() {
		if (this.hasFailed) return false;
		this.reading = true;
		let data = this.splitter.read();
		if (data === null) {
			this.reading = false;
			if (this.endReceived) this.endStream();
			return;
		}
		this.processChunk(data, (err) => {
			if (err) {
				if (typeof this.waitingEnd === "function") return this.waitingEnd(err);
				return this.emit("error", err);
			}
			setImmediate(() => this.readData());
		});
	}
	/** @internal */
	endStream() {
		this.finished = true;
		if (this.curnode && this.curnode.decoder) this.curnode.decoder.end();
		if (typeof this.waitingEnd === "function") this.waitingEnd();
	}
	_transform(chunk, encoding, done) {
		if (!chunk || !chunk.length) return done();
		if (this.chunkedPassthrough.write(chunk) === false) {
			this.chunkedPassthrough.once("drain", () => {
				done();
			});
			return;
		} else return done();
	}
	_flush(done) {
		setImmediate(() => this.chunkedPassthrough.end());
		if (this.finished) return this.cleanup(done);
		this.waitingEnd = (err) => {
			this.waitingEnd = false;
			if (err) return done(err);
			this.cleanup(done);
		};
	}
	/** @internal */
	cleanup(done) {
		let finish = () => {
			try {
				let t = this.getTextContent();
				this.push(t);
			} catch (err) {
				return done(err);
			}
			done();
		};
		if (this.curnode && this.curnode.decoder && this.curnode.decoder.readable && !this.decoderEnded) {
			(this.curnode.contentStream || this.curnode.decoder).once("end", () => {
				finish();
			});
			this.curnode.decoder.end();
		} else setImmediate(() => {
			finish();
		});
	}
	/** @internal */
	processHeaders(lines) {
		let headers = /* @__PURE__ */ new Map();
		(lines || []).forEach((line) => {
			let key = line.key;
			let value = ((this.libmime.decodeHeader(line.line) || {}).value || "").toString().trim();
			value = Buffer.from(value, "binary").toString();
			switch (key) {
				case "content-type":
				case "content-disposition":
				case "dkim-signature": {
					value = this.libmime.parseHeaderValue(value, { stripComments: key !== "dkim-signature" });
					let rfc2231 = new Set(value.decodedParams);
					if (value.value) value.value = this.libmime.decodeWords(value.value);
					Object.keys(value && value.params || {}).forEach((key) => {
						if (rfc2231.has(key)) return;
						try {
							value.params[key] = this.libmime.decodeWords(value.params[key]);
						} catch {}
					});
					break;
				}
				case "date": {
					let dateValue = new Date(value);
					if (isNaN(dateValue.getTime())) dateValue = /* @__PURE__ */ new Date();
					value = dateValue;
					break;
				}
				case "subject":
					try {
						value = this.libmime.decodeWords(value);
					} catch {}
					break;
				case "references":
					try {
						value = this.libmime.decodeWords(value);
					} catch {}
					value = value.split(/\s+/).map(this.ensureMessageIDFormat).filter((val) => val);
					break;
				case "message-id":
				case "in-reply-to":
					try {
						value = this.libmime.decodeWords(value);
					} catch {}
					value = this.ensureMessageIDFormat(value);
					break;
				case "priority":
				case "x-priority":
				case "x-msmail-priority":
				case "importance":
					key = "priority";
					value = this.parsePriority(value);
					break;
				case "from":
				case "to":
				case "cc":
				case "bcc":
				case "sender":
				case "reply-to":
				case "delivered-to":
				case "return-path":
				case "disposition-notification-to":
					value = addressparser(value);
					this.decodeAddresses(value);
					value = {
						value,
						html: this.getAddressesHTML(value),
						text: this.getAddressesText(value)
					};
			}
			if (key.slice(0, 5) === "list-") {
				value = this.parseListHeader(key.slice(5), value);
				key = "list";
			}
			if (value) {
				if (!headers.has(key)) headers.set(key, [].concat(value || []));
				else if (Array.isArray(value)) {
					let list = headers.get(key);
					for (let entry of value) list.push(entry);
				} else headers.get(key).push(value);
			}
		});
		let singleKeys = [
			"message-id",
			"content-id",
			"from",
			"sender",
			"in-reply-to",
			"reply-to",
			"subject",
			"date",
			"content-disposition",
			"content-type",
			"content-transfer-encoding",
			"priority",
			"mime-version",
			"content-description",
			"precedence",
			"errors-to",
			"disposition-notification-to"
		];
		headers.forEach((value, key) => {
			if (Array.isArray(value)) {
				if (singleKeys.includes(key) && value.length) headers.set(key, value[0]);
				else if (value.length === 1) headers.set(key, value[0]);
			}
			if (key === "list") {
				let listValue = {};
				[].concat(value || []).forEach((val) => {
					Object.keys(val || {}).forEach((listKey) => {
						listValue[listKey] = val[listKey];
					});
				});
				headers.set(key, listValue);
			}
		});
		return headers;
	}
	/** @internal */
	parseListHeader(key, value) {
		if (UNSAFE_LIST_KEYS.has(key)) return false;
		let addresses = addressparser(value);
		let response = {};
		if (addresses.map((address) => {
			if (/^https?:/i.test(address.name)) response.url = address.name;
			else if (address.name) response.name = address.name;
			if (/^mailto:/.test(address.address || "")) response.mail = address.address.slice(7);
			else if (address.address && address.address.indexOf("@") < 0) response.id = address.address;
			else if (address.address) response.mail = address.address;
			if (Object.keys(response).length) return response;
			return false;
		}).filter((address) => address).length) return { [key]: response };
		return false;
	}
	/**
	* Turns a `Priority`, `X-Priority`, `X-MSMail-Priority` or `Importance` header value into
	* `'high'`, `'normal'` or `'low'`.
	*/
	parsePriority(value) {
		value = value.toLowerCase().trim();
		if (!isNaN(parseInt(value, 10))) {
			let level = parseInt(value, 10) || 0;
			if (level === 3) return "normal";
			else if (level > 3) return "low";
			else return "high";
		} else switch (value) {
			case "non-urgent":
			case "low": return "low";
			case "urgent":
			case "high": return "high";
		}
		return "normal";
	}
	/**
	* Wraps a Message-ID in angle brackets where they are missing. Returns `false` for an empty value.
	*/
	ensureMessageIDFormat(value) {
		if (!value.length) return false;
		if (value.charAt(0) !== "<") value = "<" + value;
		if (value.charAt(value.length - 1) !== ">") value += ">";
		return value;
	}
	/** @internal */
	decodeAddresses(addresses) {
		decodeAddresses(addresses, this.libmime);
	}
	/** @internal */
	createNode(node) {
		let contentType = node.contentType;
		let disposition = node.disposition;
		let encoding = node.encoding;
		let charset = node.charset;
		if (!contentType && node.root) contentType = "text/plain";
		let newNode = {
			node,
			headerLines: node.headers.lines,
			headers: this.processHeaders(node.headers.getList()),
			contentType,
			children: []
		};
		if (!/^multipart\//i.test(contentType)) {
			if (disposition && !["attachment", "inline"].includes(disposition)) disposition = "attachment";
			if (!disposition && !this.textTypes.includes(contentType)) newNode.disposition = "attachment";
			else newNode.disposition = disposition || "inline";
			newNode.isAttachment = !this.textTypes.includes(contentType) || newNode.disposition !== "inline";
			newNode.encoding = ["quoted-printable", "base64"].includes(encoding) ? encoding : "binary";
			if (charset) newNode.charset = charset;
			let decoder = node.getDecoder();
			decoder.on("end", () => {
				this.decoderEnded = true;
			});
			newNode.decoder = decoder;
		}
		if (node.root) {
			this.headers = newNode.headers;
			this.headerLines = newNode.headerLines;
		}
		if (!this.tree || !this.curnode) {
			newNode.root = true;
			this.curnode = this.tree = newNode;
			return newNode;
		}
		if (!this.curnode.parent) {
			newNode.parent = this.curnode;
			this.curnode.children.push(newNode);
			this.curnode = newNode;
			return newNode;
		}
		if (this.curnode.parent.node === node.parentNode) {
			newNode.parent = this.curnode.parent;
			this.curnode.parent.children.push(newNode);
			this.curnode = newNode;
			return newNode;
		}
		if (this.curnode.node === node.parentNode) {
			newNode.parent = this.curnode;
			this.curnode.children.push(newNode);
			this.curnode = newNode;
			return newNode;
		}
		let parentNode = this.curnode;
		while (parentNode = parentNode.parent) if (parentNode.node === node.parentNode) {
			newNode.parent = parentNode;
			parentNode.children.push(newNode);
			this.curnode = newNode;
			return newNode;
		}
		this.curnode = newNode;
		return newNode;
	}
	/** @internal */
	getTextContent() {
		let text = [];
		let html = [];
		let textConversionError = null;
		let processNode = (alternative, level, node) => {
			if (node.showMeta) {
				let meta = [
					"From",
					"Subject",
					"Date",
					"To",
					"Cc",
					"Bcc"
				].map((fkey) => {
					let key = fkey.toLowerCase();
					if (!node.headers.has(key)) return false;
					let value = node.headers.get(key);
					if (!value) return false;
					return {
						key: fkey,
						value: Array.isArray(value) ? value[value.length - 1] : value
					};
				}).filter((entry) => entry);
				if (this.hasHtml) html.push("<table class=\"mp_head\">" + meta.map((entry) => {
					let value = entry.value;
					switch (entry.key) {
						case "From":
						case "To":
						case "Cc":
						case "Bcc":
							value = value.html;
							break;
						case "Date":
							value = this.options.formatDateString ? this.options.formatDateString(value) : value.toUTCString();
							break;
						case "Subject":
							value = "<strong>" + import_he.default.encode(value) + "</strong>";
							break;
						default: value = import_he.default.encode(value);
					}
					return "<tr><td class=\"mp_head_key\">" + import_he.default.encode(entry.key) + ":</td><td class=\"mp_head_value\">" + value + "<td></tr>";
				}).join("\n") + "<table>");
				if (this.hasText) text.push("\n" + meta.map((entry) => {
					let value = entry.value;
					switch (entry.key) {
						case "From":
						case "To":
						case "Cc":
						case "Bcc":
							value = value.text;
							break;
						case "Date": value = this.options.formatDateString ? this.options.formatDateString(value) : value.toUTCString();
					}
					return entry.key + ": " + value;
				}).join("\n") + "\n");
			}
			if (node.textContent) {
				if (node.contentType === "text/plain") {
					text.push(node.textContent);
					if (!alternative && this.hasHtml) html.push(this.textToHtml(node.textContent));
				} else if (node.contentType === "message/delivery-status" && !this.options.keepDeliveryStatus) {
					text.push(node.textContent);
					if (!alternative && this.hasHtml) html.push(this.textToHtml(node.textContent));
				} else if (node.contentType === "text/html") {
					if (!alternative && this.hasText || node.root && !this.hasText) {
						if (this.options.skipHtmlToText) text.push("");
						else {
							let err = null;
							if (node.textContent.length > this.options.maxHtmlLengthToParse) err = /* @__PURE__ */ new Error(`HTML too long for parsing ${node.textContent.length} bytes`);
							else if (exceedsHtmlNestingDepth(node.textContent, MAX_HTML_NESTING_DEPTH)) err = /* @__PURE__ */ new Error(`HTML nested deeper than ${MAX_HTML_NESTING_DEPTH} levels`);
							else try {
								text.push(convert(node.textContent, { limits: { maxDepth: MAX_HTML_NESTING_DEPTH } }));
							} catch (cause) {
								err = new Error("Failed to parse HTML", { cause });
							}
							if (err) {
								text.push("");
								textConversionError = textConversionError || err;
							}
						}
					}
					html.push(node.textContent);
				}
			}
			alternative = alternative || node.contentType === "multipart/alternative";
			if (node.children) node.children.forEach((subNode) => {
				processNode(alternative, level + 1, subNode);
			});
		};
		processNode(false, 0, this.tree);
		let response = { type: "text" };
		if (html.length) this.html = response.html = html.join("<br/>\n");
		if (text.length) {
			this.text = response.text = text.join("\n");
			this.textAsHtml = response.textAsHtml = text.map((part) => this.textToHtml(part)).join("<br/>\n");
		}
		if (textConversionError) response.textConversionError = textConversionError;
		return response;
	}
	/** @internal */
	processChunk(data, done) {
		let partId = null;
		if (data._parentBoundary) partId = (data.partNr || []).filter((nr) => typeof nr === "number").join(".") || null;
		switch (data.type) {
			case "node": {
				let node = this.createNode(data);
				if (node === this.tree) {
					[
						"subject",
						"references",
						"date",
						"to",
						"from",
						"to",
						"cc",
						"bcc",
						"message-id",
						"in-reply-to",
						"reply-to"
					].forEach((key) => {
						if (node.headers.has(key)) this[key.replace(/-([a-z])/g, (m, c) => c.toUpperCase())] = node.headers.get(key);
					});
					let otp = getOtp(node.headerLines);
					if (otp) this.otp = otp;
					this.emit("headers", node.headers);
					if (node.headerLines) this.emit("headerLines", node.headerLines);
				}
				if (data.contentType === "message/rfc822" && data.messageNode) break;
				if (data.parentNode && data.parentNode.contentType === "message/rfc822") node.showMeta = true;
				if (node.isAttachment) {
					let decoder = node.decoder;
					let contentType = node.contentType;
					if (node.contentType === "application/octet-stream" && data.filename) contentType = this.libmime.detectMimeType(data.filename) || "application/octet-stream";
					let released = false;
					let waitingDrain = false;
					let pump;
					let attachment = {
						type: "attachment",
						content: null,
						contentType,
						partId,
						release: () => {
							attachment.release = null;
							released = true;
							if (waitingDrain) {
								waitingDrain = false;
								pump();
							}
							if (this.waitUntilAttachmentEnd && typeof this.attachmentCallback === "function") setImmediate(this.attachmentCallback);
							this.attachmentCallback = false;
							this.waitUntilAttachmentEnd = false;
						}
					};
					let algo = this.options.checksumAlgo === false ? false : this.options.checksumAlgo || "md5";
					let hasher;
					try {
						hasher = new StreamHash(attachment, algo);
					} catch (err) {
						err.message = `Checksum algorithm "${algo}" is not available: ${err.message}`;
						return done(err);
					}
					decoder.on("error", (err) => {
						hasher.emit("error", err);
					});
					pump = () => {
						let chunk;
						while ((chunk = decoder.read()) !== null) if (hasher.write(chunk) === false && !released) {
							waitingDrain = true;
							hasher.once("drain", () => {
								waitingDrain = false;
								pump();
							});
							return;
						}
					};
					decoder.on("readable", () => {
						if (!waitingDrain) pump();
					});
					decoder.once("end", () => {
						hasher.end();
					});
					attachment.content = hasher;
					this.waitUntilAttachmentEnd = true;
					if (data.disposition) attachment.contentDisposition = data.disposition;
					if (data.filename) attachment.filename = data.filename;
					if (node.headers.has("content-id")) {
						attachment.contentId = [].concat(node.headers.get("content-id") || []).shift();
						attachment.cid = attachment.contentId.trim().replace(/^<|>$/g, "").trim();
						let parentNode = node;
						while (parentNode = parentNode.parent) if (parentNode.contentType === "multipart/related") attachment.related = true;
					}
					attachment.headers = node.headers;
					this.push(attachment);
					this.attachmentList.push(attachment);
				} else if (node.disposition === "inline") {
					let chunks = [];
					let chunklen = 0;
					node.contentStream = node.decoder;
					if (node.contentType === "text/plain") this.hasText = true;
					else if (node.contentType === "text/html") this.hasHtml = true;
					else if (node.contentType === "message/delivery-status" && !this.options.keepDeliveryStatus) this.hasText = true;
					if (node.node.flowed) {
						let contentStream = node.contentStream;
						let flowDecoder = new import_flowed_decoder.default({ delSp: node.node.delSp });
						contentStream.on("error", (err) => {
							flowDecoder.emit("error", err);
						});
						contentStream.pipe(flowDecoder);
						node.contentStream = flowDecoder;
					}
					let charset = node.charset || "utf-8";
					if (![
						"ascii",
						"usascii",
						"utf8"
					].includes(charset.toLowerCase().replace(/[^a-z0-9]+/g, ""))) try {
						let contentStream = node.contentStream;
						let decodeStream = this.decoder.decodeStream(charset);
						contentStream.on("error", (err) => {
							decodeStream.emit("error", err);
						});
						contentStream.pipe(decodeStream);
						node.contentStream = decodeStream;
					} catch {}
					let contentStream = node.contentStream;
					contentStream.on("readable", () => {
						let chunk;
						while ((chunk = contentStream.read()) !== null) {
							if (typeof chunk === "string") chunk = Buffer.from(chunk);
							chunks.push(chunk);
							chunklen += chunk.length;
						}
					});
					contentStream.once("end", () => {
						node.textContent = Buffer.concat(chunks, chunklen).toString().replace(/\r?\n/g, "\n");
					});
					contentStream.once("error", (err) => {
						this.emit("error", err);
					});
				}
				break;
			}
			case "data":
				if (this.curnode && this.curnode.decoder) this.curnode.decoder.end();
				if (this.waitUntilAttachmentEnd) {
					this.attachmentCallback = done;
					return;
				}
				break;
			case "body": if (this.curnode && this.curnode.decoder && this.curnode.decoder.writable) {
				if (this.curnode.decoder.write(data.value) === false) {
					this.curnode.decoder.once("drain", done);
					return;
				}
			}
		}
		setImmediate(done);
	}
	/**
	* Formats parsed addresses for an HTML context, every value HTML-escaped.
	*/
	getAddressesHTML(value) {
		return formatAddressesHTML(value);
	}
	/**
	* Formats parsed addresses as plain text, display names quoted.
	*/
	getAddressesText(value) {
		return formatAddressesText(value);
	}
	/**
	* Replaces `cid:` links to image attachments in the HTML content. Call it once the parser has
	* ended. `replaceCallback` is called once for every referenced image attachment and answers with
	* the URL to use instead; `done` gets the updated HTML, or `false` when the message has no HTML.
	* The total length of the URLs written is bounded by `maxInlinedImagesSize`.
	*/
	updateImageLinks(replaceCallback, done) {
		if (!this.html) {
			setImmediate(() => done(null, false));
			return;
		}
		let cids = /* @__PURE__ */ new Map();
		let html = (this.html || "").toString();
		if (this.options.skipImageLinks) return done(null, html);
		html.replace(/\bcid:([^'"\s]{1,256})/g, (match, cid) => {
			for (let i = 0, len = this.attachmentList.length; i < len; i++) if (this.attachmentList[i].cid === cid && /^image\/[\w]+$/i.test(this.attachmentList[i].contentType)) {
				cids.set(cid, { attachment: this.attachmentList[i] });
				break;
			}
			return match;
		});
		let cidList = [];
		cids.forEach((entry) => {
			cidList.push(entry);
		});
		let pos = 0;
		let processNext = () => {
			if (pos >= cidList.length) {
				let maxSize = this.options.maxInlinedImagesSize;
				if (typeof maxSize !== "number" || !(maxSize >= 0)) maxSize = MAX_INLINED_IMAGES_SIZE;
				let inlinedSize = 0;
				try {
					html = html.replace(/\bcid:([^'"\s]{1,256})/g, (match, cid) => {
						let url = cids.has(cid) && cids.get(cid).url;
						if (!url) return match;
						url = String(url);
						if (inlinedSize + url.length > maxSize) return match;
						inlinedSize += url.length;
						return url;
					});
				} catch (err) {
					return done(err);
				}
				return done(null, html);
			}
			let entry = cidList[pos++];
			replaceCallback(entry.attachment, (err, url) => {
				if (err) {
					setImmediate(() => done(err));
					return;
				}
				entry.url = url;
				setImmediate(processNext);
			});
		};
		setImmediate(processNext);
	}
	/** @internal */
	canScanSegment(segment) {
		if (segment.length > MAX_LINKIFY_SEGMENT_LENGTH || !/[.:@/]/.test(segment)) return false;
		let labels = 0;
		for (let i = 0, len = segment.length; i < len; i++) {
			let code = segment.charCodeAt(i);
			if (code === 46) {
				if (++labels > MAX_LINKIFY_HOST_LABELS) return false;
			} else if (!isHostChar(code)) labels = 0;
		}
		return true;
	}
	/** @internal */
	findLinks(str) {
		let links = [];
		if (this.linkifyWork >= MAX_LINKIFY_WORK || !linkify.pretest(str)) return links;
		let segmentRegex = /[\S\uFEFF]+/g;
		let segmentMatch;
		while ((segmentMatch = segmentRegex.exec(str)) !== null) {
			let segment = segmentMatch[0];
			if (!this.canScanSegment(segment)) continue;
			let matches = linkify.match(segment);
			for (let i = 0; matches && i < matches.length; i++) {
				matches[i].index += segmentMatch.index;
				matches[i].lastIndex += segmentMatch.index;
				links.push(matches[i]);
			}
			this.linkifyWork += segment.length * (segment.length + 1024);
			if (this.linkifyWork >= MAX_LINKIFY_WORK) break;
		}
		return links;
	}
	/**
	* Converts plain text to HTML the way `textAsHtml` is built: HTML-escaped, paragraphs and line
	* breaks kept, and links turned into anchors unless `skipTextLinks` is set. Returns an empty
	* string when `skipTextToHtml` is set.
	*/
	textToHtml(str) {
		if (this.options.skipTextToHtml) return "";
		str = (str || "").toString();
		let encoded;
		if (!this.options.skipTextLinks) try {
			let links = this.findLinks(str);
			if (links.length) {
				let result = [];
				let last = 0;
				links.forEach((link) => {
					if (last < link.index) {
						let textPart = import_he.default.encode(str.slice(last, link.index), { useNamedReferences: true });
						result.push(textPart);
					}
					let safeUrl = link.url.replace(/"/g, "&quot;");
					let safeText = import_he.default.encode(link.text, { useNamedReferences: true });
					result.push(`<a href="${safeUrl}">${safeText}</a>`);
					last = link.lastIndex;
				});
				let textPart = import_he.default.encode(str.slice(last), { useNamedReferences: true });
				result.push(textPart);
				encoded = result.join("");
			}
		} catch {}
		if (!encoded) encoded = import_he.default.encode(str, { useNamedReferences: true });
		return "<p>" + encoded.replace(/\r?\n/g, "\n").trim().replace(/(^|[^ \t])[ \t]+(?=[\n\r\u2028\u2029]|$)/g, "$1").trim().replace(/\n\n+/g, "</p><p>").trim().replace(/\n/g, "<br/>") + "</p>";
	}
};
//#endregion
//#region node_modules/mailparser/dist/esm/simple-parser.js
function simpleParser(input, options, callback) {
	if (input === null || input === void 0) throw new TypeError("Input cannot be null or undefined.");
	if (!callback && typeof options === "function") {
		callback = options;
		options = false;
	}
	let promise;
	let done;
	if (!callback) promise = new Promise((resolve, reject) => {
		done = (err, mail) => {
			if (err) reject(err);
			else resolve(mail);
		};
	});
	else done = callback;
	let settled = false;
	let settle = (...args) => {
		if (settled) return;
		settled = true;
		done(...args);
	};
	let parserOptions = options || {};
	let keepCidLinks = !!parserOptions.keepCidLinks;
	let mail = { attachments: [] };
	let parser = new MailParser(parserOptions);
	parser.on("error", (err) => {
		settle(err);
	});
	parser.on("headers", (headers) => {
		mail.headers = headers;
		mail.headerLines = parser.headerLines;
		if (parser.otp) mail.otp = parser.otp;
	});
	let reading = false;
	let reader = () => {
		reading = true;
		let data = parser.read();
		if (data === null) {
			reading = false;
			return;
		}
		if (data.type === "text") Object.keys(data).forEach((key) => {
			if ([
				"text",
				"html",
				"textAsHtml",
				"textConversionError"
			].includes(key)) mail[key] = data[key];
		});
		if (data.type === "attachment") {
			let attachment = data;
			mail.attachments.push(attachment);
			let chunks = [];
			let chunklen = 0;
			attachment.content.on("readable", () => {
				let chunk;
				while ((chunk = attachment.content.read()) !== null) {
					chunks.push(chunk);
					chunklen += chunk.length;
				}
			});
			attachment.content.on("end", () => {
				attachment.content = Buffer.concat(chunks, chunklen);
				attachment.release();
				reader();
			});
		} else reader();
	};
	parser.on("readable", () => {
		if (!reading) reader();
	});
	parser.on("end", () => {
		[
			"subject",
			"references",
			"date",
			"to",
			"from",
			"to",
			"cc",
			"bcc",
			"message-id",
			"in-reply-to",
			"reply-to"
		].forEach((key) => {
			if (mail.headers && mail.headers.has(key)) mail[key.replace(/-([a-z])/g, (m, c) => c.toUpperCase())] = mail.headers.get(key);
		});
		if (keepCidLinks) return settle(null, mail);
		parser.updateImageLinks((attachment, done) => done(false, "data:" + attachment.contentType + ";base64," + attachment.content.toString("base64")), (err, html) => {
			if (err) return settle(err);
			mail.html = html;
			settle(null, mail);
		});
	});
	if (typeof input === "string") parser.end(Buffer.from(input));
	else if (Buffer.isBuffer(input)) parser.end(input);
	else input.once("error", (err) => {
		input.destroy();
		parser.destroy();
		settle(err);
	}).pipe(parser);
	return promise;
}
//#endregion
export { simpleParser as t };
