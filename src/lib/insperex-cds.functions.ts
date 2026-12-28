import { createServerFn } from "@tanstack/react-start";

const OFFERINGS_URL = "https://aria.insperex.com/api/incapnet/get-offerings-by-sales-channel-list";
const TERM_ORDER = ["1MO", "2MO", "3MO", "4MO", "6MO", "9MO", "1YR", "1.5YR", "2YR", "3YR", "4YR", "5YR", "7YR", "10YR"];
const TERM_LABEL: Record<string, string> = {
  "1MO": "1 month",
  "2MO": "2 months",
  "3MO": "3 months",
  "4MO": "4 months",
  "6MO": "6 months",
  "9MO": "9 months",
  "1YR": "1 year",
  "1.5YR": "18 months",
  "2YR": "2 years",
  "3YR": "3 years",
  "4YR": "4 years",
  "5YR": "5 years",
  "7YR": "7 years",
  "10YR": "10 years",
};
const BANKS = [
  { label: "TD Bank", test: /td bank|toronto-dominion/ },
  { label: "Truist Bank", test: /truist/ },
  { label: "JPMorgan", test: /jpmorgan|j\.?\s*p\.?\s*morgan|jp morgan|chase bank/ },
  { label: "Bank of America", test: /bank of america/ },
  { label: "American Express", test: /american express/ },
];
const FREQUENCY: Record<string, string> = {
  MAT: "At maturity",
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  "SEMI-ANNUAL": "Semiannual",
  ANNUAL: "Annual",
};

type Offering = {
  "a:IssuerName"?: string;
  "a:APY"?: number;
  "a:Structure"?: string;
  "a:PaymentFrequency"?: string;
  "a:IsCallable"?: boolean;
  "a:TradeDate"?: string;
  "a:StateRestrictions"?: string;
  "a:RegistrationType"?: string;
};

export type InsperexBestRate = {
  term: string;
  apy: string;
  bank: string;
  paid: string;
  callProtected: boolean;
  limitedStates: boolean;
};

export type InsperexBestRates = {
  asOf: string;
  rates: InsperexBestRate[];
  unavailable: string[];
};

let cache: { at: number; value: InsperexBestRates } | null = null;

function percent(value: number) {
  return `${(value * 100).toFixed(2)}%`;
}

function asOfLabel(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || "");
  if (!match) return "";
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function bankLabel(name: string) {
  const normalized = name.toLowerCase().replace(/[’']/g, "");
  return BANKS.find((bank) => bank.test.test(normalized))?.label || "";
}

function bestRates(payload: { data?: Record<string, Offering[]> }): InsperexBestRates {
  const grouped = new Map<string, Offering & { label: string }>();
  let latest = "";
  for (const rows of Object.values(payload.data || {})) {
    for (const row of rows || []) {
      if (row["a:RegistrationType"] && row["a:RegistrationType"] !== "CD") continue;
      const label = bankLabel(row["a:IssuerName"] || "");
      const term = (row["a:Structure"] || "").toUpperCase();
      const apy = Number(row["a:APY"]);
      if (!label || !term || !Number.isFinite(apy)) continue;
      const trade = row["a:TradeDate"] || "";
      if (trade > latest) latest = trade;
      const key = `${label}|${term}`;
      const current = grouped.get(key);
      const currentApy = Number(current?.["a:APY"]);
      const betterRate = !current || apy > currentApy;
      const sameRateProtected = current && apy === currentApy && row["a:IsCallable"] === false && current["a:IsCallable"] === true;
      if (betterRate || sameRateProtected) grouped.set(key, { ...row, label });
    }
  }
  const rates = [...grouped.values()]
    .sort((a, b) => {
      const bank = BANKS.findIndex((bank) => bank.label === a.label) - BANKS.findIndex((bank) => bank.label === b.label);
      if (bank) return bank;
      const left = TERM_ORDER.indexOf((a["a:Structure"] || "").toUpperCase());
      const right = TERM_ORDER.indexOf((b["a:Structure"] || "").toUpperCase());
      return (left < 0 ? 99 : left) - (right < 0 ? 99 : right);
    })
    .map((row) => ({
      term: TERM_LABEL[(row["a:Structure"] || "").toUpperCase()] || row["a:Structure"] || "",
      apy: percent(Number(row["a:APY"])),
      bank: row.label,
      paid: FREQUENCY[(row["a:PaymentFrequency"] || "").toUpperCase()] || row["a:PaymentFrequency"] || "—",
      callProtected: row["a:IsCallable"] !== true,
      limitedStates: Boolean((row["a:StateRestrictions"] || "").trim()),
    }));
  const listed = new Set(rates.map((rate) => rate.bank));
  return { asOf: asOfLabel(latest), rates, unavailable: BANKS.map((bank) => bank.label).filter((label) => !listed.has(label)) };
}

export const getInsperexBestRates = createServerFn({ method: "GET" }).handler(async (): Promise<InsperexBestRates> => {
  if (cache && Date.now() - cache.at < 10 * 60 * 1000) return cache.value;
  try {
    const response = await fetch(OFFERINGS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ExcludeByProductMapping: ["a:Agencies", "a:CorporateNotes", "a:HighYieldNotes", "a:Munis", "a:Preferreds", "a:StructuredProducts"],
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(String(response.status));
    const value = bestRates(await response.json());
    if (value.rates.length) cache = { at: Date.now(), value };
    return value;
  } catch {
    return cache?.value || { asOf: "", rates: [], unavailable: [] };
  }
});
