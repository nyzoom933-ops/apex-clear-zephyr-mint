import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useBrand } from "@/components/site-header";
import { Proceed, PublicFrame } from "@/components/public-site";
import { getPromo } from "@/lib/admin.functions";
import { amountRange, formatBonus, type PromoOffer } from "@/lib/promo";

export const Route = createFileRoute("/money-guide")({
  loader: async () => {
    try {
      return { offer: await getPromo() };
    } catch {
      return { offer: { intro: "", protection: "", finePrint: "", startsOn: "", endsOn: "", tiers: [] } satisfies PromoOffer };
    }
  },
  head: () => ({
    meta: [
      { title: "Rates and considerations" },
      { name: "description", content: "Brokered certificate rates by term and firm, with costs, call features, Treasuries, and an illustration of interest. Not a quote." },
    ],
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,560;8..60,650&display=swap" },
    ],
  }),
  component: MoneyGuidePage,
});

const FIRMS = ["Edward Jones", "Fidelity", "Morgan Stanley", "Schwab", "Vanguard"];
const FEATURED_FIRMS = ["Fidelity", "Morgan Stanley", "Vanguard"];
const FEATURED_TERMS = ["12 months", "2 years", "3 years", "5 years"];
const RATES = [
  ["3 months", "4.40%", "4.50%", "4.63%", "4.53%", "4.50%"],
  ["6 months", "4.65%", "4.65%", "4.81%", "4.65%", "4.60%"],
  ["9 months", "4.80%", "4.80%", "4.98%", "4.83%", "4.80%"],
  ["12 months", "4.90%", "4.90%", "5.00%", "4.90%", "4.95%"],
  ["18 months", "4.95%", "no entry", "5.00%", "5.00%", "5.05%"],
  ["2 years", "4.95%", "5.05%", "5.00%", "5.05%", "5.10%"],
  ["3 years", "5.05%", "5.15%", "5.10%", "no entry", "5.20%"],
  ["4 years", "5.15%", "no entry", "5.15%", "no entry", "5.35%"],
  ["5 years", "5.10%", "5.40%", "5.15%", "no entry", "5.40%"],
];
const TERM_MONTHS: Record<string, number> = {
  "3 months": 3,
  "6 months": 6,
  "9 months": 9,
  "12 months": 12,
  "18 months": 18,
  "2 years": 24,
  "3 years": 36,
  "4 years": 48,
  "5 years": 60,
};
const FEES = [
  ["Edward Jones", "Markup inside the price", "Up to 2%", "Up to 0.75%"],
  ["Fidelity", "$0", "$1 per $1,000, $250 at most", "$1 per $1,000, $250 at most"],
  ["Morgan Stanley", "No separate charge shown", "Markup, ask for it", "Markdown, ask for it"],
  ["Schwab", "$0", "$1 per $1,000, $10 to $250", "$1 per $1,000, $10 to $250"],
  ["Vanguard", "$0", "$1 per $1,000, $250 at most", "No commission"],
];
const CASH = [
  ["Edward Jones", "Edward Jones Money Market Fund, Investment Shares", "3.49%", "$3,490"],
  ["Fidelity", "Fidelity, SPAXX money market fund", "3.79%", "$3,790"],
  ["Morgan Stanley", "Morgan Stanley U.S. Government Money Market Trust", "3.76%", "$3,760"],
  ["Schwab", "Schwab, SWVXX money market fund", "4.02%", "$4,020"],
  ["Vanguard", "Vanguard Cash Plus Account", "3.75%", "$3,750"],
];
const CALLABLE = [
  ["12 months", "4.90%", "4.85%", "$50"],
  ["2 years", "5.05%", "5.00%", "$50"],
  ["5 years", "5.40%", "5.10%", "$300"],
];
const BANK_LOGOS = [
  { src: "/money-guide/logos/edward-jones.png", name: "Edward Jones" },
  { src: "/money-guide/logos/fidelity.png", name: "Fidelity" },
  { src: "/money-guide/logos/morgan-stanley.png", name: "Morgan Stanley" },
  { src: "/money-guide/logos/schwab.png", name: "Charles Schwab" },
  { src: "/money-guide/logos/vanguard.png", name: "Vanguard" },
  { src: "/money-guide/logos/td.png", name: "TD Bank" },
  { src: "/money-guide/logos/truist.png", name: "Truist" },
  { src: "/money-guide/logos/jpmorgan.png", name: "JPMorgan Chase" },
  { src: "/money-guide/logos/bofa.png", name: "Bank of America" },
  { src: "/money-guide/logos/amex.png", name: "American Express" },
];
const QUESTIONS = [
  ["Which terms pay the most right now?", "The longer ones. On these lists, 5-year CDs run from 5.10% to 5.40%, and 3-month CDs from 4.40% to 4.63%. A longer term can also mean a larger loss if you have to sell after rates have risen."],
  ["Are CDs from a broker insured?", "Yes, by the bank that issues the CD, generally up to $250,000 per depositor, per bank, per ownership category. The brokerage name does not provide that insurance. Other deposits you already hold at the same bank count toward the limit."],
  ["Is a brokered CD the same as a bank CD?", "No. A brokered CD can be sold to another buyer at that day’s price, which can be more or less than you paid. A bank CD usually charges a set penalty, counted in days of interest, if you leave early."],
  ["What should I ask before I buy?", "Can the bank end it early? Is this a new CD or an older one? What is the yield after every cost? What does a Treasury of the same length pay?"],
];

function percent(value: number) {
  const digits = Math.round(value * 1000) % 10 === 0 ? 2 : 3;
  return `${value.toFixed(digits)}%`;
}

function money(value: number) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function MoneyGuidePage() {
  const brand = useBrand();
  const { offer } = Route.useLoaderData();
  const company = brand.companyName || "Wealth";
  const phone = brand.companyPhone?.trim() || "";
  const tel = phone.replace(/[^\d+]/g, "");
  const [firms, setFirms] = useState(FEATURED_FIRMS);
  const [terms, setTerms] = useState(FEATURED_TERMS);
  const [picked, setPicked] = useState({ firm: "Morgan Stanley", term: "12 months", rate: "5.00%" });
  const [tierId, setTierId] = useState("");
  const [newClient, setNewClient] = useState(true);
  const visibleRates = useMemo(() => RATES.filter((row) => terms.includes(row[0])), [terms]);
  const firmIndexes = FIRMS.map((firm, index) => firms.includes(firm) ? index : -1).filter((index) => index >= 0);
  const active = useMemo(() => {
    const stillVisible = firms.includes(picked.firm) && terms.includes(picked.term) && picked.rate !== "no entry";
    if (stillVisible) return picked;
    for (const row of RATES) {
      if (!terms.includes(row[0])) continue;
      for (let index = 0; index < FIRMS.length; index += 1) {
        if (!firms.includes(FIRMS[index]) || row[index + 1] === "no entry") continue;
        return { firm: FIRMS[index], term: row[0], rate: row[index + 1] };
      }
    }
    return picked;
  }, [firms, terms, picked]);
  const selectedTier = offer.tiers.find((tier) => tier.id === tierId) || offer.tiers[0] || null;
  const amount = selectedTier?.minAmount ?? 100000;
  const months = TERM_MONTHS[active.term] || 12;
  const base = Number(active.rate.replace(/[^0-9.]/g, "")) || 0;
  const bonus = newClient && selectedTier ? selectedTier.bonusPercent : 0;
  const finalRate = base + bonus;
  const years = months / 12;
  const principal = amount;
  const baseInterest = principal * (base / 100) * years;
  const finalInterest = principal * (finalRate / 100) * years;

  function chooseRate(firm: string, term: string, rate: string) {
    setPicked({ firm, term, rate });
  }

  function toggle(list: string[], value: string, all: string[], setList: (next: string[]) => void) {
    const next = list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
    setList(next.length ? next : all);
  }

  return (
    <PublicFrame>
      <header className="mx-auto max-w-3xl px-5 pt-14 pb-2 sm:pt-20">
        <p className="text-xs tracking-[0.16em] text-brass uppercase">Rates and considerations</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight font-medium text-navy sm:text-5xl">Brokered certificates of deposit</h1>
        <p className="mt-5 text-lg leading-8 text-quiet">A fixed-income option that can be considered within a broader portfolio. Current rates are shown below with the costs, the call features, and the alternatives that sit beside them.</p>
      </header>
      <div className="overflow-hidden border-y border-line bg-card py-4" aria-label="Firms and banks referred to on this page">
        <style>{`@keyframes bank-logos { from { transform: translateX(0); } to { transform: translateX(-50%); } } .bank-logo-track { animation: bank-logos 42s linear infinite; } .bank-logo-track:hover { animation-play-state: paused; } @media (prefers-reduced-motion: reduce) { .bank-logo-track { animation: none; } }`}</style>
        <div className="bank-logo-track flex w-max items-center">
          {[...BANK_LOGOS, ...BANK_LOGOS].map((logo, index) => (
            <div key={`${logo.name}-${index}`} className="mx-10 flex h-14 shrink-0 items-center">
              <img src={logo.src} alt={logo.name} className="h-8 w-auto" />
            </div>
          ))}
        </div>
      </div>
      <article className="mx-auto grid max-w-5xl gap-8 px-4 py-8 text-ink sm:gap-10 sm:px-5 sm:py-10">
        <p className="max-w-3xl text-base leading-8 text-quiet">Updated December 26, 2026. Choose a firm and a term. The illustration below adds an additional rate only when one applies to new clients, and shows the interest in dollars. It is not a quote.</p>
        <section id="rates">
          <h2 className="font-serif text-3xl font-medium text-navy">Rates by term and firm</h2>
          <p className="mt-3 text-sm leading-6 text-quiet">Edward Jones, Schwab, and the shorter terms start off, because those rates pay less or the list had no entry. Turn a name or a term on to add it back. Select a rate to carry it into the illustration.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {FIRMS.map((firm) => (
              <button key={firm} type="button" onClick={() => toggle(firms, firm, FIRMS, setFirms)} className={`min-h-11 border px-3 text-sm font-semibold ${firms.includes(firm) ? "border-navy bg-navy text-card" : "border-line text-quiet"}`}>{firm}</button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {RATES.map((row) => (
              <button key={row[0]} type="button" onClick={() => toggle(terms, row[0], RATES.map((item) => item[0]), setTerms)} className={`min-h-11 border px-3 text-sm font-semibold ${terms.includes(row[0]) ? "border-navy bg-navy text-card" : "border-line text-quiet"}`}>{row[0]}</button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:hidden">
            {visibleRates.map((row) => (
              <div key={row[0]} className="overflow-hidden rounded-lg border border-line">
                <p className="border-b border-line bg-paper px-3 py-2 text-sm font-semibold">{row[0]}</p>
                {firmIndexes.map((index) => {
                  const cell = row[index + 1];
                  const selected = active.firm === FIRMS[index] && active.term === row[0];
                  const empty = cell === "no entry";
                  return (
                    <button key={FIRMS[index]} type="button" disabled={empty} onClick={() => chooseRate(FIRMS[index], row[0], cell)} className={`flex min-h-11 w-full items-center justify-between gap-3 border-t border-line px-3 text-left text-sm ${selected ? "bg-navy font-semibold text-card" : empty ? "text-quiet" : "font-semibold text-navy"}`}>
                      <span>{FIRMS[index]}</span>
                      <span>{cell}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-quiet">
                  <th className="py-2 pr-3 font-semibold">Term</th>
                  {firmIndexes.map((index) => <th key={FIRMS[index]} className="px-2 py-2 font-semibold">{FIRMS[index]}</th>)}
                </tr>
              </thead>
              <tbody>
                {visibleRates.map((row) => (
                  <tr key={row[0]} className="border-b border-line">
                    <td className="py-2 pr-3 font-semibold">{row[0]}</td>
                    {firmIndexes.map((index) => {
                      const cell = row[index + 1];
                      const selected = active.firm === FIRMS[index] && active.term === row[0];
                      const empty = cell === "no entry";
                      return (
                        <td key={`${row[0]}-${FIRMS[index]}`} className="px-1 py-1">
                          <button type="button" disabled={empty} onClick={() => chooseRate(FIRMS[index], row[0], cell)} className={`min-h-9 w-full px-2 text-left ${selected ? "bg-navy font-semibold text-card" : empty ? "text-quiet" : "font-semibold text-navy hover:bg-paper"}`}>{cell}</button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-quiet">Lists of December 23, 2026 (Edward Jones), December 25, 2026 (Vanguard), December 24, 2026 (Fidelity and Schwab), and December 22, 2026 (Morgan Stanley). “No entry” means that public list had no rate for the term.</p>
        </section>
        <section id="final" className="grid gap-6 border border-line bg-paper p-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs tracking-[0.16em] text-brass uppercase">When it applies</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-navy">An additional rate</h2>
            <p className="mt-2 text-sm leading-6 text-quiet">{offer.intro?.trim() || "A bonus for new clients, added to the published rate for the full term. It is not part of the brokerage lists above."}</p>
            {offer.tiers.length ? (
              <div className="mt-4 grid gap-2 md:hidden">
                {offer.tiers.map((tier) => (
                  <div key={tier.id} className={`border border-line bg-card px-3 py-2 text-sm ${selectedTier?.id === tier.id && newClient ? "bg-stone" : ""}`}>
                    <p className="font-semibold">{amountRange(tier)}</p>
                    <p className="text-quiet">{tier.months.map((month) => `${month} mo`).join(", ")}</p>
                    <p className="font-semibold text-navy">{formatBonus(tier.bonusPercent)}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {offer.tiers.length ? (
              <div className="mt-4 hidden overflow-x-auto bg-card md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-quiet">
                      {["Amount", "Terms", "Additional rate"].map((heading) => <th key={heading} className="px-3 py-2 font-semibold">{heading}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {offer.tiers.map((tier) => (
                      <tr key={tier.id} className={`border-b border-line ${selectedTier?.id === tier.id && newClient ? "bg-stone" : ""}`}>
                        <td className="px-3 py-2">{amountRange(tier)}</td>
                        <td className="px-3 py-2">{tier.months.map((month) => `${month} mo`).join(", ")}</td>
                        <td className="px-3 py-2 font-semibold text-navy">{formatBonus(tier.bonusPercent)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="mt-3 text-sm text-quiet">No new-client bonus is saved in the desk yet. The calculator still shows the published rate.</p>}
            <p className="mt-4 text-sm font-semibold">Amount</p>
            {offer.tiers.length ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {offer.tiers.map((tier) => {
                  const on = newClient && selectedTier?.id === tier.id;
                  return (
                    <button key={tier.id} type="button" onClick={() => { setTierId(tier.id); setNewClient(true); }} className={`min-h-11 border px-3 text-sm font-semibold ${on ? "border-navy bg-navy text-card" : "border-line bg-card text-navy"}`}>
                      {amountRange(tier)} · {formatBonus(tier.bonusPercent)}
                    </button>
                  );
                })}
                <button type="button" onClick={() => setNewClient(false)} className={`min-h-11 border px-3 text-sm font-semibold ${newClient ? "border-line bg-card text-quiet" : "border-navy bg-navy text-card"}`}>Published rate only</button>
              </div>
            ) : <p className="mt-2 text-sm text-quiet">No amount bands are saved yet. The calculator uses $100,000.</p>}
          </div>
          <div className="bg-navy p-5 text-card">
              <p className="text-xs font-bold tracking-[0.14em] text-stone uppercase">{active.firm} · {active.term}</p>
              <p className="mt-3 text-4xl font-semibold sm:text-5xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>{percent(finalRate)}</p>
              <p className="mt-1 text-sm text-card/80">Final rate{bonus ? ` · published ${percent(base)} ${formatBonus(bonus)}` : " · published rate only"}</p>
              <div className="mt-5 grid gap-2">
                <div>
                  <div className="mb-1 flex justify-between text-xs"><span>Published</span><span>{percent(base)}</span></div>
                  <div className="h-3 bg-card/15"><div className="h-3 bg-stone" style={{ width: `${Math.min(100, (base / 8) * 100)}%` }} /></div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs"><span>Final, with new-client rate</span><span>{percent(finalRate)}</span></div>
                  <div className="flex h-3 bg-card/15">
                    <div className="h-3 bg-stone" style={{ width: `${Math.min(100, (base / 8) * 100)}%` }} />
                    <div className="h-3 bg-card" style={{ width: `${Math.min(100 - (base / 8) * 100, (bonus / 8) * 100)}%` }} />
                  </div>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-1 gap-3 text-sm min-[420px]:grid-cols-2">
                <div><dt className="text-card/70">Interest at the published rate</dt><dd className="text-lg font-semibold">{money(baseInterest)}</dd></div>
                <div><dt className="text-card/70">Interest at the final rate</dt><dd className="text-lg font-semibold">{money(finalInterest)}</dd></div>
                <div><dt className="text-card/70">Extra from the new-client rate</dt><dd className="text-lg font-semibold">{money(finalInterest - baseInterest)}</dd></div>
                <div><dt className="text-card/70">Over the full term</dt><dd className="text-lg font-semibold">{years === 1 ? "1 year" : `${years} years`}</dd></div>
              </dl>
              <p className="mt-4 text-xs leading-5 text-card/70">Simple interest on the amount shown, held to the end of the term. This is an illustration, not a quote and not an offer.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/consultation" className="inline-flex min-h-11 items-center bg-card px-4 text-sm text-navy">Discuss how this may fit</Link>
                {phone ? <a className="inline-flex min-h-11 items-center border border-white/40 px-4 text-sm" href={`tel:${tel}`}>Speak with the team</a> : null}
              </div>
            </div>
        </section>
        <section id="costs">
          <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>What each firm charges to buy and to sell</h2>
          <p className="mt-3 text-sm leading-6 text-quiet">The rows follow the firms you selected above. Edward Jones figures are maximums.</p>
          <div className="mt-4 grid gap-3 md:hidden">
            {FEES.filter((row) => firms.includes(row[0])).map((row) => (
              <div key={row[0]} className={`rounded-lg border border-line p-3 text-sm ${active.firm === row[0] ? "bg-stone" : ""}`}>
                <p className="font-semibold">{row[0]}</p>
                <p className="mt-2"><span className="text-quiet">New CD · </span>{row[1]}</p>
                <p className="mt-1"><span className="text-quiet">Older CD · </span>{row[2]}</p>
                <p className="mt-1"><span className="text-quiet">Sell early · </span>{row[3]}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-quiet">
                  {["Firm", "Buy a new CD", "Buy an older CD", "Sell early"].map((heading) => <th key={heading} className="py-2 pr-3 font-semibold">{heading}</th>)}
                </tr>
              </thead>
              <tbody>
                {FEES.filter((row) => firms.includes(row[0])).map((row) => (
                  <tr key={row[0]} className={`border-b border-line ${active.firm === row[0] ? "bg-stone" : ""}`}>
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="py-2 pr-3 align-top">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px] leading-7">On $100,000, an older CD costs $100 to buy at Fidelity, Schwab, or Vanguard, and up to $2,000 at Edward Jones. Selling it early costs $0 at Vanguard, $100 at Fidelity or Schwab, and up to $750 at Edward Jones.</p>
        </section>
        {firms.includes("Fidelity") ? (
          <section>
            <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>Can the bank end it early?</h2>
            <p className="mt-4 text-[15px] leading-7">Of these five public lists, only Fidelity prints both figures. On December 24, 2026 its highest 5-year yield was 5.40%, and 5.10% for a CD that cannot be called. Shorter than a year, there was no gap.</p>
            <div className="mt-4 grid gap-3 md:hidden">
              {CALLABLE.filter((row) => terms.includes(row[0])).map((row) => (
                <div key={row[0]} className="rounded-lg border border-line p-3 text-sm">
                  <p className="font-semibold">{row[0]}</p>
                  <p className="mt-2"><span className="text-quiet">Highest · </span>{row[1]}</p>
                  <p className="mt-1"><span className="text-quiet">Cannot be called · </span>{row[2]}</p>
                  <p className="mt-1"><span className="text-quiet">Gap on $100,000 · </span>{row[3]}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-quiet">
                    {["Term", "Highest yield", "Cannot be called", "Gap on $100,000 a year"].map((heading) => <th key={heading} className="py-2 pr-3 font-semibold">{heading}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {CALLABLE.filter((row) => terms.includes(row[0])).map((row) => (
                    <tr key={row[0]} className="border-b border-line">
                      {row.map((cell) => <td key={cell} className="py-2 pr-3">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}
        <section>
          <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>E*TRADE sells bank CDs instead</h2>
          <p className="mt-4 text-[15px] leading-7">E*TRADE’s list is for bank CDs of Morgan Stanley Private Bank: 4.25% APY for 6 months, 4.80% for 1 year, 5.00% for 2 years, and 4.80% for 5 years, as of December 24, 2026. You cannot sell that kind of CD. The same bank pays 5.00% for 1 year through a Morgan Stanley advisor.</p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>Check the Treasury and the cash balance first</h2>
          <p className="mt-4 text-[15px] leading-7">On December 24, 2026, Treasury yields were 4.66% for 6 months, 4.77% for 1 year, and 4.86% for 5 years. That interest is free of state income tax.</p>
          <h3 className="mt-6 text-lg font-semibold">What money earns without a fixed term</h3>
          <div className="mt-3 grid gap-3 md:hidden">
            {CASH.filter((row) => firms.includes(row[0])).map((row) => (
              <div key={row[1]} className="rounded-lg border border-line p-3 text-sm">
                <p className="font-semibold">{row[1]}</p>
                <p className="mt-1">{row[2]} · {row[3]} a year</p>
              </div>
            ))}
          </div>
          <div className="mt-3 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-quiet">
                  {["Firm and cash option", "Rate", "On $100,000 a year"].map((heading) => <th key={heading} className="py-2 pr-3 font-semibold">{heading}</th>)}
                </tr>
              </thead>
              <tbody>
                {CASH.filter((row) => firms.includes(row[0])).map((row) => (
                  <tr key={row[1]} className="border-b border-line">
                    {row.slice(1).map((cell) => <td key={cell} className="py-2 pr-3 align-top">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px] leading-7">Cash that is not placed anywhere earns far less: 0.01% at Schwab, 0.01% in a Morgan Stanley brokerage account, and 0.18% at Edward Jones. On $100,000 that is $10, $10, and $180 a year.</p>
        </section>
        <section id="questions">
          <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>Common questions</h2>
          <div className="mt-4 grid gap-4">
            {QUESTIONS.map(([title, body]) => (
              <div key={title} className="border-b border-line pb-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-quiet">{body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="border border-line bg-card p-5">
          <h2 className="font-serif text-2xl font-medium text-navy">After you have looked at a rate</h2>
          <p className="mt-3 text-sm leading-6 text-quiet">These instruments carry specific characteristics, including interest-rate risk if sold prior to maturity and potential call features. A rate on this page is not a recommendation.</p>
          <Link to="/consultation" className="mt-4 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4">Review the considerations with an advisor</Link>
        </section>
        <footer className="border border-line bg-card px-4 py-5 text-xs leading-5 text-quiet sm:px-5">
          <p className="text-[11px] font-bold tracking-[0.4px] text-navy uppercase">Account terms and disclosures</p>
          <p className="mt-2"><strong className="font-semibold">Annual Percentage Yield (APY):</strong> The advertised APYs reflect the annualized yield based on the applicable interest rate and compounding method. The total promotional APY is determined by the qualifying deposit amount and applicable promotional terms.</p>
          <p className="mt-2"><strong className="font-semibold">Interest Rate:</strong> The interest rate is fixed for the selected CD term, subject to the applicable account agreement and promotional terms.</p>
          <p className="mt-2"><strong className="font-semibold">Early Withdrawal Penalty:</strong> An early withdrawal penalty applies to withdrawals made before maturity. The applicable penalty is described in the account agreement and Truth in Savings disclosures. Early withdrawal may reduce earnings.</p>
          <p className="mt-2"><strong className="font-semibold">Minimum Deposit:</strong> A minimum opening deposit of $100,000 in qualifying new funds is required for a promotional certificate.</p>
          <p className="mt-2"><strong className="font-semibold">Promotional Eligibility:</strong> The promotional offer is available to qualifying new clients during the published offer window. Applicable deposit requirements and promotional eligibility must be satisfied.</p>
          <p className="mt-2"><strong className="font-semibold">FDIC Coverage:</strong> FDIC insurance is subject to applicable coverage limits and ownership rules. Deposits held in the same ownership category at the same insured institution are generally aggregated.</p>
          <p className="mt-2">Please review the applicable account agreement and Truth in Savings disclosures for complete account terms and conditions.</p>
          <p className="mt-2">*Certain Promotional Certificate of Deposit (CD) offerings are facilitated through affiliated partner banks. The issuing and holding institution may differ from {company}.</p>
          <p className="mt-3 text-[#8a9aaa]">{company}. © {new Date().getFullYear()}</p>
        </footer>
      </article>
      <Proceed note="The figures above are published lists and an illustration. Suitability is a separate conversation." />
    </PublicFrame>
  );
}
