import { parseDollarAmount } from "@/lib/promo";

export const CDARS_TERMS = [1, 3, 6, 12] as const;
export const CDARS_MINIMUM = 500_000;
export const CDARS_MAXIMUM = 50_000_000;

export type CdarsRate = { months: number; apy: string };

export function cdarsAmountError(raw: string) {
  const amount = parseDollarAmount(raw);
  if (amount == null) return "Enter the amount in dollars, such as 500,000. A comma must separate thousands, so 500,00 is not accepted.";
  if (amount < CDARS_MINIMUM) return "A CDARS placement starts at $500,000.";
  if (amount > CDARS_MAXIMUM) return "A CDARS placement cannot exceed $50,000,000.";
  return "";
}

export function normalizeCdarsRates(input: { months: number; apy: string }[] | null | undefined): CdarsRate[] {
  const byMonth = new Map((input || []).map((item) => [Number(item.months), (item.apy || "").trim()]));
  return CDARS_TERMS.map((months) => {
    const raw = (byMonth.get(months) || "").replace(/\s*APY/i, "").trim();
    const apy = raw ? (raw.endsWith("%") ? raw : `${raw}%`) : "";
    return { months, apy };
  });
}

export const CDARS_INTRO_NOTE = "Rates are effective as of December 15, 2026, and are subject to change without notice. Minimum deposit and applicable account requirements apply. Please contact our office to confirm current availability and discuss available terms.";
const PREVIOUS_CDARS_INTRO_NOTE = "Illustrative market benchmarks only — not rates offered or guaranteed. Actual rates, terms, minimums and availability must be confirmed.";

export function cdarsIntroNote(value: string | null | undefined) {
  const note = String(value || "").trim();
  if (!note || note === PREVIOUS_CDARS_INTRO_NOTE) return CDARS_INTRO_NOTE;
  return note;
}

export const DEFAULT_CDARS_INTRO_RATES: CdarsRate[] = [
  { months: 6, apy: "5.60%" },
  { months: 9, apy: "5.60%" },
  { months: 12, apy: "6.00%" },
  { months: 18, apy: "5.90%" },
  { months: 24, apy: "6.00%" },
];

export function normalizeCdarsIntroRates(input: { months: number; apy: string }[] | null | undefined): CdarsRate[] {
  const rows = Array.isArray(input) ? input : [];
  const seen = new Set<number>();
  const next: CdarsRate[] = [];
  for (const item of rows) {
    const months = Math.round(Number(item?.months));
    if (!Number.isFinite(months) || months < 1 || months > 120 || seen.has(months)) continue;
    const raw = String(item?.apy || "").replace(/\s*APY/i, "").trim();
    if (!raw) continue;
    seen.add(months);
    next.push({ months, apy: raw.endsWith("%") ? raw : `${raw}%` });
    if (next.length === 8) break;
  }
  return next.sort((a, b) => a.months - b.months);
}

export function cdarsRatesReady(rates: CdarsRate[]) {
  return CDARS_TERMS.every((months) => /^\d+(\.\d{1,3})?%$/.test(rates.find((rate) => rate.months === months)?.apy || ""));
}
