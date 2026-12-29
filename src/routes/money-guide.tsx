import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useBrand } from "@/components/site-header";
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
      { title: "Brokered CD rates by firm" },
      { name: "description", content: "Compare brokered CD rates, add the new-client bonus, and see the final rate." },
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
const SLIDES = [
  { src: "/money-guide/couple.jpg", alt: "A retired couple smiling on a yacht" },
  { src: "/money-guide/advisor.jpg", alt: "A family playing in the backyard with two kids" },
  { src: "/money-guide/family.jpg", alt: "A family smiling outside a bank" },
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
const BENEFITS = [
  ["FDIC insured", "Eligible deposits are protected, subject to coverage limits and ownership rules."],
  ["A fixed rate", "The rate stays put for the term you choose."],
  ["A term that fits", "Compare short and long certificates side by side."],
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
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % SLIDES.length), 5000);
    return () => window.clearInterval(timer);
  }, []);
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
    <main className="min-h-screen bg-white text-[#1c2430]">
      <header className="border-b border-[#e6ebf1]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <Link to="/money-guide" className="flex min-w-0 items-center">
            {brand.logo ? <img src={brand.logo} alt={company} className="h-8 w-auto max-w-[160px] object-contain sm:h-9 sm:max-w-[200px]" /> : <span className="font-semibold text-[#16324f]">{company}</span>}
          </Link>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#2b6cb0]">
            <a href="#rates">Rates</a>
            <a href="#final">Final rate</a>
            <a href="#costs">Costs</a>
            <Link to="/brokered-cds">Our banks</Link>
          </nav>
        </div>
      </header>
      <section className="relative bg-[#12315c]" aria-roledescription="carousel" aria-label="Brokered CD scenes">
        <div className="relative h-[280px] overflow-hidden sm:h-[420px]">
          {SLIDES.map((item, index) => (
            <img key={item.src} src={item.src} alt={item.alt} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === slide ? "opacity-100" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#12315c] via-[#12315c]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-5xl items-end justify-between gap-3 px-4 pb-5 sm:px-5">
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-[0.14em] text-white uppercase" style={{ color: "#ffffff" }}>Brokered certificates</p>
              <h1 className="mt-2 text-3xl leading-tight font-semibold text-white sm:text-4xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif', color: "#ffffff", textShadow: "0 2px 16px rgba(0,0,0,0.55)" }}>A fixed rate, held at a bank</h1>
            </div>
            <div className="flex gap-2">
              <button type="button" className="min-h-11 min-w-11 bg-white/90 text-sm font-bold text-[#12315c]" aria-label="Previous picture" onClick={() => setSlide((current) => (current + SLIDES.length - 1) % SLIDES.length)}>‹</button>
              <button type="button" className="min-h-11 min-w-11 bg-white/90 text-sm font-bold text-[#12315c]" aria-label="Next picture" onClick={() => setSlide((current) => (current + 1) % SLIDES.length)}>›</button>
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-px bg-[#d6e4ef] sm:grid-cols-3">
          {BENEFITS.map(([title, body]) => (
            <div key={title} className="bg-[#f7fbfe] px-4 py-4">
              <p className="text-sm font-bold text-[#006fcf]">{title}</p>
              <p className="mt-1 text-sm leading-5 text-[#333]">{body}</p>
            </div>
          ))}
        </div>
        <div className="overflow-hidden border-t border-[#e6ebf1] bg-white py-4" aria-label="Banks compared on this page">
          <style>{`@keyframes bank-logos { from { transform: translateX(0); } to { transform: translateX(-50%); } } .bank-logo-track { animation: bank-logos 42s linear infinite; } .bank-logo-track:hover { animation-play-state: paused; }`}</style>
          <div className="bank-logo-track flex w-max items-center">
            {[...BANK_LOGOS, ...BANK_LOGOS].map((logo, index) => (
              <div key={`${logo.name}-${index}`} className="mx-10 flex h-14 shrink-0 items-center">
                <img src={logo.src} alt={logo.name} className="h-8 w-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <article className="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:gap-10 sm:px-5 sm:py-10">
        <p className="max-w-3xl text-[17px] leading-8">Updated December 26, 2026. Pick a firm and a term in the table. The calculator adds the new-client bonus from this desk, when one applies, and shows the final rate in dollars.</p>
        <section id="rates">
          <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>Brokered CD rates by term and firm</h2>
          <p className="mt-3 text-sm leading-6 text-[#475569]">Edward Jones, Schwab, and the shorter terms start off. Those rates pay less, or the list had no entry. Turn a firm or a term on to add it back. Click a rate to use it in the calculator.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {FIRMS.map((firm) => (
              <button key={firm} type="button" onClick={() => toggle(firms, firm, FIRMS, setFirms)} className={`min-h-9 rounded-full border px-3 text-sm font-semibold ${firms.includes(firm) ? "border-[#2b6cb0] bg-[#2b6cb0] text-white" : "border-[#d5dee8] text-[#64748b]"}`}>{firm}</button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {RATES.map((row) => (
              <button key={row[0]} type="button" onClick={() => toggle(terms, row[0], RATES.map((item) => item[0]), setTerms)} className={`min-h-9 rounded-full border px-3 text-sm font-semibold ${terms.includes(row[0]) ? "border-[#16324f] bg-[#16324f] text-white" : "border-[#d5dee8] text-[#64748b]"}`}>{row[0]}</button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:hidden">
            {visibleRates.map((row) => (
              <div key={row[0]} className="overflow-hidden rounded-lg border border-[#e6ebf1]">
                <p className="border-b border-[#e6ebf1] bg-[#f7fafc] px-3 py-2 text-sm font-semibold">{row[0]}</p>
                {firmIndexes.map((index) => {
                  const cell = row[index + 1];
                  const selected = active.firm === FIRMS[index] && active.term === row[0];
                  const empty = cell === "no entry";
                  return (
                    <button key={FIRMS[index]} type="button" disabled={empty} onClick={() => chooseRate(FIRMS[index], row[0], cell)} className={`flex min-h-11 w-full items-center justify-between gap-3 border-t border-[#eef2f6] px-3 text-left text-sm ${selected ? "bg-[#2b6cb0] font-semibold text-white" : empty ? "text-[#94a3b8]" : "font-semibold text-[#16324f]"}`}>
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
                <tr className="border-b border-[#d5dee8] text-[#64748b]">
                  <th className="py-2 pr-3 font-semibold">Term</th>
                  {firmIndexes.map((index) => <th key={FIRMS[index]} className="px-2 py-2 font-semibold">{FIRMS[index]}</th>)}
                </tr>
              </thead>
              <tbody>
                {visibleRates.map((row) => (
                  <tr key={row[0]} className="border-b border-[#eef2f6]">
                    <td className="py-2 pr-3 font-semibold">{row[0]}</td>
                    {firmIndexes.map((index) => {
                      const cell = row[index + 1];
                      const selected = active.firm === FIRMS[index] && active.term === row[0];
                      const empty = cell === "no entry";
                      return (
                        <td key={`${row[0]}-${FIRMS[index]}`} className="px-1 py-1">
                          <button type="button" disabled={empty} onClick={() => chooseRate(FIRMS[index], row[0], cell)} className={`min-h-9 w-full px-2 text-left ${selected ? "bg-[#2b6cb0] font-semibold text-white" : empty ? "text-[#94a3b8]" : "font-semibold text-[#16324f] hover:bg-[#f7fafc]"}`}>{cell}</button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#64748b]">Lists of December 23, 2026 (Edward Jones), December 25, 2026 (Vanguard), December 24, 2026 (Fidelity and Schwab), and December 22, 2026 (Morgan Stanley). “No entry” means that public list had no rate for the term.</p>
        </section>
        <section id="final" className="grid gap-6 border border-[#d6e2ee] bg-[#f7fafc] p-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#2b6cb0] uppercase">New clients only</p>
            <h2 className="mt-2 text-2xl font-semibold" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>Additional rate</h2>
            <p className="mt-2 text-sm leading-6 text-[#334155]">{offer.intro?.trim() || "A bonus for new clients, added to the published rate for the full term. It is not part of the brokerage lists above."}</p>
            {offer.tiers.length ? (
              <div className="mt-4 grid gap-2 md:hidden">
                {offer.tiers.map((tier) => (
                  <div key={tier.id} className={`border border-[#e6ebf1] bg-white px-3 py-2 text-sm ${selectedTier?.id === tier.id && newClient ? "bg-[#e8f2fb]" : ""}`}>
                    <p className="font-semibold">{amountRange(tier)}</p>
                    <p className="text-[#64748b]">{tier.months.map((month) => `${month} mo`).join(", ")}</p>
                    <p className="font-semibold text-[#16324f]">{formatBonus(tier.bonusPercent)}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {offer.tiers.length ? (
              <div className="mt-4 hidden overflow-x-auto bg-white md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#d5dee8] text-[#64748b]">
                      {["Amount", "Terms", "Additional rate"].map((heading) => <th key={heading} className="px-3 py-2 font-semibold">{heading}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {offer.tiers.map((tier) => (
                      <tr key={tier.id} className={`border-b border-[#eef2f6] ${selectedTier?.id === tier.id && newClient ? "bg-[#e8f2fb]" : ""}`}>
                        <td className="px-3 py-2">{amountRange(tier)}</td>
                        <td className="px-3 py-2">{tier.months.map((month) => `${month} mo`).join(", ")}</td>
                        <td className="px-3 py-2 font-semibold text-[#16324f]">{formatBonus(tier.bonusPercent)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="mt-3 text-sm text-[#64748b]">No new-client bonus is saved in the desk yet. The calculator still shows the published rate.</p>}
            <p className="mt-4 text-sm font-semibold">Amount</p>
            {offer.tiers.length ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {offer.tiers.map((tier) => {
                  const on = newClient && selectedTier?.id === tier.id;
                  return (
                    <button key={tier.id} type="button" onClick={() => { setTierId(tier.id); setNewClient(true); }} className={`min-h-10 rounded-full border px-3 text-sm font-semibold ${on ? "border-[#16324f] bg-[#16324f] text-white" : "border-[#d5dee8] bg-white text-[#16324f]"}`}>
                      {amountRange(tier)} · {formatBonus(tier.bonusPercent)}
                    </button>
                  );
                })}
                <button type="button" onClick={() => setNewClient(false)} className={`min-h-10 rounded-full border px-3 text-sm font-semibold ${newClient ? "border-[#d5dee8] bg-white text-[#64748b]" : "border-[#16324f] bg-[#16324f] text-white"}`}>Published rate only</button>
              </div>
            ) : <p className="mt-2 text-sm text-[#64748b]">No amount bands are saved yet. The calculator uses $100,000.</p>}
          </div>
          <div className="bg-[#16324f] p-5 text-white">
              <p className="text-xs font-bold tracking-[0.14em] text-[#90cdf4] uppercase">{active.firm} · {active.term}</p>
              <p className="mt-3 text-4xl font-semibold sm:text-5xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>{percent(finalRate)}</p>
              <p className="mt-1 text-sm text-white/80">Final rate{bonus ? ` · published ${percent(base)} ${formatBonus(bonus)}` : " · published rate only"}</p>
              <div className="mt-5 grid gap-2">
                <div>
                  <div className="mb-1 flex justify-between text-xs"><span>Published</span><span>{percent(base)}</span></div>
                  <div className="h-3 bg-white/15"><div className="h-3 bg-[#90cdf4]" style={{ width: `${Math.min(100, (base / 8) * 100)}%` }} /></div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs"><span>Final, with new-client rate</span><span>{percent(finalRate)}</span></div>
                  <div className="flex h-3 bg-white/15">
                    <div className="h-3 bg-[#90cdf4]" style={{ width: `${Math.min(100, (base / 8) * 100)}%` }} />
                    <div className="h-3 bg-white" style={{ width: `${Math.min(100 - (base / 8) * 100, (bonus / 8) * 100)}%` }} />
                  </div>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-1 gap-3 text-sm min-[420px]:grid-cols-2">
                <div><dt className="text-white/70">Interest at the published rate</dt><dd className="text-lg font-semibold">{money(baseInterest)}</dd></div>
                <div><dt className="text-white/70">Interest at the final rate</dt><dd className="text-lg font-semibold">{money(finalInterest)}</dd></div>
                <div><dt className="text-white/70">Extra from the new-client rate</dt><dd className="text-lg font-semibold">{money(finalInterest - baseInterest)}</dd></div>
                <div><dt className="text-white/70">Over the full term</dt><dd className="text-lg font-semibold">{years === 1 ? "1 year" : `${years} years`}</dd></div>
              </dl>
              <p className="mt-4 text-xs leading-5 text-white/70">Simple interest on the amount you enter, held to the end of the term. This is not a quote.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/brokered-cds" className="inline-flex min-h-10 items-center bg-white px-4 text-sm font-bold text-[#16324f]">See the banks we place</Link>
                {phone ? <a className="inline-flex min-h-10 items-center border border-white/40 px-4 text-sm font-bold" href={`tel:${tel}`}>{phone}</a> : null}
              </div>
            </div>
        </section>
        <section id="costs">
          <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>What each firm charges to buy and to sell</h2>
          <p className="mt-3 text-sm leading-6 text-[#475569]">The rows follow the firms you selected above. Edward Jones figures are maximums.</p>
          <div className="mt-4 grid gap-3 md:hidden">
            {FEES.filter((row) => firms.includes(row[0])).map((row) => (
              <div key={row[0]} className={`rounded-lg border border-[#e6ebf1] p-3 text-sm ${active.firm === row[0] ? "bg-[#e8f2fb]" : ""}`}>
                <p className="font-semibold">{row[0]}</p>
                <p className="mt-2"><span className="text-[#64748b]">New CD · </span>{row[1]}</p>
                <p className="mt-1"><span className="text-[#64748b]">Older CD · </span>{row[2]}</p>
                <p className="mt-1"><span className="text-[#64748b]">Sell early · </span>{row[3]}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#d5dee8] text-[#64748b]">
                  {["Firm", "Buy a new CD", "Buy an older CD", "Sell early"].map((heading) => <th key={heading} className="py-2 pr-3 font-semibold">{heading}</th>)}
                </tr>
              </thead>
              <tbody>
                {FEES.filter((row) => firms.includes(row[0])).map((row) => (
                  <tr key={row[0]} className={`border-b border-[#eef2f6] ${active.firm === row[0] ? "bg-[#e8f2fb]" : ""}`}>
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
                <div key={row[0]} className="rounded-lg border border-[#e6ebf1] p-3 text-sm">
                  <p className="font-semibold">{row[0]}</p>
                  <p className="mt-2"><span className="text-[#64748b]">Highest · </span>{row[1]}</p>
                  <p className="mt-1"><span className="text-[#64748b]">Cannot be called · </span>{row[2]}</p>
                  <p className="mt-1"><span className="text-[#64748b]">Gap on $100,000 · </span>{row[3]}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#d5dee8] text-[#64748b]">
                    {["Term", "Highest yield", "Cannot be called", "Gap on $100,000 a year"].map((heading) => <th key={heading} className="py-2 pr-3 font-semibold">{heading}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {CALLABLE.filter((row) => terms.includes(row[0])).map((row) => (
                    <tr key={row[0]} className="border-b border-[#eef2f6]">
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
              <div key={row[1]} className="rounded-lg border border-[#e6ebf1] p-3 text-sm">
                <p className="font-semibold">{row[1]}</p>
                <p className="mt-1">{row[2]} · {row[3]} a year</p>
              </div>
            ))}
          </div>
          <div className="mt-3 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#d5dee8] text-[#64748b]">
                  {["Firm and cash option", "Rate", "On $100,000 a year"].map((heading) => <th key={heading} className="py-2 pr-3 font-semibold">{heading}</th>)}
                </tr>
              </thead>
              <tbody>
                {CASH.filter((row) => firms.includes(row[0])).map((row) => (
                  <tr key={row[1]} className="border-b border-[#eef2f6]">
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
              <div key={title} className="border-b border-[#e6ebf1] pb-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#334155]">{body}</p>
              </div>
            ))}
          </div>
        </section>
        <footer className="bg-[#f7fbfe] px-4 py-5 text-[11px] leading-4 text-[#5a6a7a] sm:px-5">
          <p className="text-[11px] font-bold tracking-[0.4px] text-[#12315c] uppercase">Account terms and disclosures</p>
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
    </main>
  );
}
