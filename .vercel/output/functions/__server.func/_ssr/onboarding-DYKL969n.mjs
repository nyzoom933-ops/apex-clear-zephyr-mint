import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as WEALTH_OFFERS } from "./env.server-Bl_r3Cfp.mjs";
import { P as getBrokeredOffers, W as getLeadInvite, c as useBrand, n as Route$7, vn as submitWealthApplication } from "./router-DCvlaZMU.mjs";
import { r as COUNTRIES } from "./application-data-B95T-5k5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/onboarding-DYKL969n.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TITLES = [
	"",
	"Mr",
	"Mrs",
	"Ms",
	"Mx",
	"Dr",
	"Prof"
];
var EMPLOYMENT = [
	"Employed",
	"Self-employed",
	"Retired",
	"Not employed"
];
var INCOME = [
	"Under $100,000",
	"$100,000 – $250,000",
	"$250,000 – $500,000",
	"$500,000 – $1,000,000",
	"Over $1,000,000"
];
var NET_WORTH = [
	"Under $250,000",
	"$250,000 – $1,000,000",
	"$1,000,000 – $5,000,000",
	"$5,000,000 – $25,000,000",
	"Over $25,000,000"
];
var FUNDS = [
	"Employment income",
	"Business ownership / sale",
	"Investments",
	"Inheritance",
	"Retirement savings",
	"Property",
	"Other"
];
var OBJECTIVES = [
	"Capital preservation",
	"Income generation",
	"Balanced growth",
	"Long-term growth"
];
var ID_TYPES = [
	"Passport",
	"Driver's license",
	"State ID card",
	"Permanent Resident Card"
];
var fieldClass = "mt-1 w-full rounded-md border border-[#d5dee6] bg-white px-3 py-2 text-sm text-[#10233a] outline-none focus:border-[#0b6f8a]";
function Section({ index, title, note, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-t border-[#d5dee6] pt-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-base font-semibold text-[#10233a]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mr-2 text-[#6a7c8c]",
					children: index
				}), title]
			}), note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-[#6a7c8c]",
				children: note
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 grid gap-4 sm:grid-cols-2",
			children
		})]
	});
}
function Field({ label, hint, children, wide = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: wide ? "block sm:col-span-2" : "block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium text-[#243746]",
				children: label
			}),
			children,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-xs text-[#6a7c8c]",
				children: hint
			}) : null
		]
	});
}
async function readUpload(file) {
	if (!file) return {
		name: "",
		data: ""
	};
	if (file.size > 10485760) throw new Error("Each file must be 10MB or smaller.");
	if (!/^(image\/jpeg|image\/png|application\/pdf)$/.test(file.type)) throw new Error("Use a JPG, PNG, or PDF.");
	const data = await new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result || ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("The file could not be read."));
		reader.readAsDataURL(file);
	});
	return {
		name: file.name,
		data
	};
}
function WealthApplication({ invite, offer }) {
	const brand = useBrand();
	const [offers, setOffers] = (0, import_react.useState)(WEALTH_OFFERS);
	const selected = offers.find((item) => item.id === offer) || null;
	const [status, setStatus] = (0, import_react.useState)("loading");
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [joint, setJoint] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)({
		title: "",
		firstName: "",
		surname: "",
		dob: "",
		citizenship: "United States",
		taxId: "",
		jointTitle: "",
		jointFirstName: "",
		jointSurname: "",
		jointDob: "",
		jointCitizenship: "United States",
		jointTaxId: "",
		email: "",
		phone: "",
		street: "",
		city: "",
		region: "",
		postal: "",
		country: "United States",
		employment: "",
		occupation: "",
		income: "",
		netWorth: "",
		funds: "",
		objective: "",
		deposit: "",
		idType: "",
		idNumber: "",
		idFileName: "",
		idFile: "",
		addressFileName: "",
		addressFile: "",
		accuracy: false,
		identity: false,
		beneficial: false,
		privacy: false,
		pep: false
	});
	function set(key, value) {
		setForm((current) => ({
			...current,
			[key]: value
		}));
	}
	(0, import_react.useEffect)(() => {
		getBrokeredOffers().then((next) => {
			if (next.length) setOffers(next);
		}).catch(() => void 0);
		if (!invite) {
			setStatus("missing");
			return;
		}
		getLeadInvite({ data: { token: invite } }).then((row) => {
			if (row.status !== "open") {
				setStatus(row.status === "used" ? "used" : row.status === "expired" ? "expired" : "missing");
				return;
			}
			const parts = (row.name || "").trim().split(/\s+/);
			setForm((current) => ({
				...current,
				firstName: parts[0] || "",
				surname: parts.slice(1).join(" "),
				email: row.email || ""
			}));
			setStatus("open");
		}).catch(() => setStatus("missing"));
	}, [invite]);
	async function take(file, nameKey, dataKey) {
		setError("");
		try {
			const next = await readUpload(file);
			setForm((current) => ({
				...current,
				[nameKey]: next.name,
				[dataKey]: next.data
			}));
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The file could not be read.");
		}
	}
	async function submit(event) {
		event.preventDefault();
		setError("");
		setPending(true);
		try {
			await submitWealthApplication({ data: {
				invite,
				offer,
				...form
			} });
			setStatus("sent");
		} catch (caught) {
			setError(caught instanceof Error && caught.message ? caught.message : "The application could not be submitted.");
		} finally {
			setPending(false);
		}
	}
	const company = brand.companyName || "Wealth";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-[#f4f7f8] text-[#10233a]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "bg-[#071b33] text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-3xl items-center justify-between px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-bold tracking-wide",
						children: company.toUpperCase()
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.14em] text-[#9fb4c4]",
						children: "CLIENT APPLICATION"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-3xl px-5 pb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-[0.16em] text-[#2ee6c7]",
							children: "NEW CLIENT ONBOARDING"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-2 text-3xl font-semibold",
							children: [
								"Your ",
								company,
								" application"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-xl text-sm leading-6 text-[#d5e4ee]",
							children: "Please complete the details below and upload a valid form of identification. This information allows us to verify your identity and open your account in line with regulatory requirements. It should take around 10 minutes."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-3xl px-5 py-8",
				children: [
					status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-[#4d6272]",
						children: "Opening your application…"
					}) : null,
					status === "missing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-lg border border-[#d5dee6] bg-white p-5 text-sm",
						children: "This application link is not recognized. Ask your advisor to send a new one."
					}) : null,
					status === "expired" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-lg border border-[#d5dee6] bg-white p-5 text-sm",
						children: "This application link has expired. Ask your advisor to send a new one."
					}) : null,
					status === "used" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-lg border border-[#d5dee6] bg-white p-5 text-sm",
						children: "This application has already been submitted."
					}) : null,
					status === "sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-lg border border-[#d5dee6] bg-white p-5 text-sm",
						children: "Thank you. Your application has been received. Your advisor will review it and contact you about the next step."
					}) : null,
					status === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "rounded-lg border border-[#d5dee6] bg-white p-5 shadow-sm",
						onSubmit: (event) => void submit(event),
						children: [
							selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-4 rounded-md bg-[#f4f8f8] px-3 py-2 text-sm text-[#243746]",
								children: [
									"Selected: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selected.bank }),
									" · ",
									selected.term,
									" · ",
									selected.apy,
									" APY · ",
									selected.minimum
								]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
								index: "01",
								title: "Personal details",
								note: "All fields required unless noted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Title (optional)",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											className: fieldClass,
											value: form.title,
											onChange: (event) => set("title", event.target.value),
											children: TITLES.map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: title,
												children: title || "Select"
											}, title || "none"))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "First name *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.firstName,
											onChange: (event) => set("firstName", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Last name *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.surname,
											onChange: (event) => set("surname", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Date of birth *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											type: "date",
											value: form.dob,
											onChange: (event) => set("dob", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Country of citizenship *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											className: fieldClass,
											value: form.citizenship,
											onChange: (event) => set("citizenship", event.target.value),
											children: COUNTRIES.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: country }, country))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Social Security Number / Tax ID *",
										hint: "Required for identity verification and tax reporting.",
										wide: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.taxId,
											autoComplete: "off",
											onChange: (event) => set("taxId", event.target.value),
											required: true
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
								index: "02",
								title: "Joint accountholder",
								note: "Only if opening a joint account",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-2 text-sm sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										className: "mt-1",
										checked: joint,
										onChange: (event) => setJoint(event.target.checked)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "This is a joint account — add a second accountholder" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#6a7c8c]",
											children: "Leave unticked for a single-holder account."
										})
									] })]
								}), joint ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Title (optional)",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											className: fieldClass,
											value: form.jointTitle,
											onChange: (event) => set("jointTitle", event.target.value),
											children: TITLES.map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: title,
												children: title || "Select"
											}, title || "none"))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "First name *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.jointFirstName,
											onChange: (event) => set("jointFirstName", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Last name *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.jointSurname,
											onChange: (event) => set("jointSurname", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Date of birth *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											type: "date",
											value: form.jointDob,
											onChange: (event) => set("jointDob", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Country of citizenship *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											className: fieldClass,
											value: form.jointCitizenship,
											onChange: (event) => set("jointCitizenship", event.target.value),
											children: COUNTRIES.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: country }, country))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Social Security Number / Tax ID *",
										wide: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.jointTaxId,
											autoComplete: "off",
											onChange: (event) => set("jointTaxId", event.target.value),
											required: true
										})
									})
								] }) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
								index: "03",
								title: "Contact & address",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Email address *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											type: "email",
											value: form.email,
											readOnly: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Mobile number *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.phone,
											onChange: (event) => set("phone", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Residential address *",
										wide: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											placeholder: "Street address",
											value: form.street,
											onChange: (event) => set("street", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "City *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.city,
											onChange: (event) => set("city", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "State / Region *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.region,
											onChange: (event) => set("region", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "ZIP / Postal code *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.postal,
											onChange: (event) => set("postal", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Country *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											className: fieldClass,
											value: form.country,
											onChange: (event) => set("country", event.target.value),
											children: COUNTRIES.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: country }, country))
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
								index: "04",
								title: "Financial profile",
								note: "Helps us assess suitability",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Employment status *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: fieldClass,
											value: form.employment,
											onChange: (event) => set("employment", event.target.value),
											required: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Select"
											}), EMPLOYMENT.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Occupation (if applicable)",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.occupation,
											onChange: (event) => set("occupation", event.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Annual income (USD) *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: fieldClass,
											value: form.income,
											onChange: (event) => set("income", event.target.value),
											required: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Select range"
											}), INCOME.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Estimated net worth (USD) *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: fieldClass,
											value: form.netWorth,
											onChange: (event) => set("netWorth", event.target.value),
											required: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Select range"
											}), NET_WORTH.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Source of funds *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: fieldClass,
											value: form.funds,
											onChange: (event) => set("funds", event.target.value),
											required: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Select"
											}), FUNDS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Primary objective *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: fieldClass,
											value: form.objective,
											onChange: (event) => set("objective", event.target.value),
											required: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Select"
											}), OBJECTIVES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Initial deposit amount (USD) (optional)",
										wide: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											inputMode: "decimal",
											value: form.deposit,
											onChange: (event) => set("deposit", event.target.value)
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
								index: "05",
								title: "Identity verification",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "ID document type *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: fieldClass,
											value: form.idType,
											onChange: (event) => set("idType", event.target.value),
											required: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Select"
											}), ID_TYPES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "ID document number *",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											value: form.idNumber,
											onChange: (event) => set("idNumber", event.target.value),
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Upload identification *",
										hint: form.idFileName || "Passport, driver's license or state ID · JPG, PNG or PDF · max 10MB",
										wide: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											type: "file",
											accept: "application/pdf,image/png,image/jpeg",
											onChange: (event) => void take(event.target.files?.[0], "idFileName", "idFile"),
											required: !form.idFile
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Upload proof of address *",
										hint: form.addressFileName || "Utility bill or bank statement from the last 3 months · JPG, PNG or PDF · max 10MB",
										wide: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: fieldClass,
											type: "file",
											accept: "application/pdf,image/png,image/jpeg",
											onChange: (event) => void take(event.target.files?.[0], "addressFileName", "addressFile"),
											required: !form.addressFile
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "mt-5 border-t border-[#d5dee6] pt-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-base font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mr-2 text-[#6a7c8c]",
											children: "06"
										}), "Declarations & consent"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 grid gap-3 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: form.accuracy,
													onChange: (event) => set("accuracy", event.target.checked),
													required: true
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Accuracy. I confirm that the information provided in this application is true, accurate and complete to the best of my knowledge." })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: form.identity,
													onChange: (event) => set("identity", event.target.checked),
													required: true
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Identity verification. I consent to ",
													company,
													" verifying my identity and performing checks against internal and third-party sources, which may include a credit reference check, in line with the USA PATRIOT Act and applicable anti-money-laundering (AML) requirements."
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: form.beneficial,
													onChange: (event) => set("beneficial", event.target.checked),
													required: true
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Beneficial ownership. I confirm I am applying on my own behalf and the funds are not derived from, or intended for, any unlawful activity." })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: form.privacy,
													onChange: (event) => set("privacy", event.target.checked),
													required: true
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Privacy. I have read and agree to the processing of my personal data for the purposes of account opening and ongoing servicing." })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: form.pep,
													onChange: (event) => set("pep", event.target.checked)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PEP disclosure (tick if applicable). I am, or am closely associated with, a Politically Exposed Person (PEP)." })]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-4 text-xs leading-5 text-[#6a7c8c]",
										children: [company, " is required by federal law to obtain, verify and record information that identifies each person who opens an account. This application does not constitute an offer or acceptance. Account opening is subject to approval."]
									})
								]
							}),
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-red-700",
								children: error
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "min-h-12 rounded-md bg-[#071b33] px-5 py-3 text-sm font-semibold tracking-wide text-white disabled:opacity-60",
									disabled: pending,
									children: pending ? "Submitting…" : "SUBMIT APPLICATION"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#6a7c8c]",
									children: "Your information is transmitted securely."
								})]
							})
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-[#071b33] text-[#d5e4ee]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mx-auto max-w-3xl px-5 py-5 text-xs leading-5",
					children: [company, ". Eligible deposits are insured by the FDIC up to $250,000 per depositor, per insured bank, per ownership category. This form collects personal and identifying information and is reviewed before an account is opened."]
				})
			})
		]
	});
}
function OnboardingPage() {
	const { invite, offer } = Route$7.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WealthApplication, {
		invite,
		offer
	});
}
//#endregion
export { OnboardingPage as component };
