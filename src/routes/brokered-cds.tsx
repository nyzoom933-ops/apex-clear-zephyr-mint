import { createFileRoute } from "@tanstack/react-router";
import { useBrand } from "@/components/site-header";
import { getInsperexBestRates } from "@/lib/insperex-cds.functions";

export const Route = createFileRoute("/brokered-cds")({
  validateSearch: (search: Record<string, unknown>) => ({
    invite: typeof search.invite === "string" ? search.invite.slice(0, 80) : "",
  }),
  loader: () => getInsperexBestRates(),
  head: () => ({
    meta: [
      { title: "Brokered certificates of deposit" },
      { name: "description", content: "New-issue brokered CDs from FDIC-insured banks. Compare the best InspereX rate by maturity and ask the desk to place an order." },
    ],
  }),
  component: BrokeredCdsPage,
});

const STEPS = [
  ["Choose a maturity", "Start with the rate table. Each row is the highest new-issue yield currently shown for that term."],
  ["Name the account", "The CD is held in a brokerage account, not as a deposit booked directly at the issuing bank."],
  ["Pick the issuing bank", "Open the details for maturity date, first interest payment, settlement date, and how often interest is paid."],
  ["Enter the amount", "New-issue CDs are usually bought in $1,000 increments. A $50,000 order is entered as 50."],
  ["Place the order", "Review the bank, coupon, and maturity, then send the order. Unfilled new-issue orders are canceled rather than left working."],
];

const BENEFITS = [
  ["Predictable income", "A stated interest rate for a set term, often higher than a savings balance."],
  ["Many issuers", "Terms from about a month to many years, from banks across the country."],
  ["FDIC coverage", "Up to $250,000 per depositor, per issuing bank, per ownership category, when conditions are met."],
];

const RISKS = [
  ["Price if you sell early", "There is no early-withdrawal penalty. Selling before maturity can return less, or more, than you paid."],
  ["Call risk", "A callable CD can be paid off early by the bank, often when rates have fallen."],
  ["Same-bank limit", "CDs are added to any other deposits you already have at that bank in the same ownership category."],
];

const QUESTIONS = [
  ["What is a brokered CD?", "A bank deposit sold through a brokerage. It pays a stated rate for a set time and returns principal on a stated date. You hold it in the brokerage account."],
  ["Does the interest compound?", "New-issue brokered CDs pay simple interest. At par, the interest rate and the annual percentage yield are the same figure. Interest is paid into the account, not added back to the CD."],
  ["How is this different from a bank CD?", "A bank CD is opened at one bank and usually charges a penalty if you take the money early. A brokered CD can be sold to another buyer. The sale price moves with rates, so you can gain or lose."],
  ["Who provides the FDIC insurance?", "The issuing bank, not the brokerage. Insurance covers bank failure, up to the standard limit. It does not cover a loss from selling before maturity."],
  ["Will it renew?", "No. Principal comes back at maturity unless you place a new order. Ask the desk if you want another term lined up."],
];

function BrokeredCdsPage() {
  const brand = useBrand();
  const { invite } = Route.useSearch();
  const board = Route.useLoaderData();
  const company = brand.companyName || "Wealth";
  const phone = brand.companyPhone?.trim() || "";
  const tel = phone.replace(/[^\d+]/g, "");
  const apply = invite ? `/onboarding?invite=${encodeURIComponent(invite)}` : tel ? `tel:${tel}` : "#contact";
  return (
    <main className="min-h-screen bg-white text-[#1a1a1a]">
      <header className="border-b border-[#e6e6e6]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <a href="/brokered-cds" className="flex min-w-0 items-center">
            {brand.logo ? <img src={brand.logo} alt={company} className="h-9 w-auto max-w-[200px] object-contain" /> : <p className="text-lg font-bold tracking-wide text-[#00a0df]">{company.toUpperCase()}</p>}
          </a>
          <nav className="flex items-center gap-4 text-sm font-semibold">
            <a className="text-[#5b6770]" href="/money-guide">Money guide</a>
            {phone ? <a className="text-[#00a0df]" href={`tel:${tel}`}>{phone}</a> : null}
          </nav>
        </div>
      </header>
      <article className="mx-auto grid max-w-5xl gap-12 px-5 py-10">
        <section>
          <p className="text-sm font-semibold text-[#5b6770]">Fixed income</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#1a1a1a]">Certificates of deposit</h1>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-[#3d3d3d]">Brokered CDs are issued by banks for customers of a brokerage. Banks usually issue them in large amounts. The brokerage divides them into smaller pieces, most often $1,000, so you can buy one or several.</p>
          <p className="mt-3 max-w-3xl text-sm font-semibold text-[#121212]">FDIC-insured when held to the issuing bank. Backed by the full faith and credit of the U.S. government, up to the standard limit.</p>
        </section>
        <section className="grid gap-4 border border-[#d9e2e8] bg-[#f7fafc] p-5 sm:grid-cols-[1.4fr_0.8fr] sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-[#121212]">Selected bank rates</h2>
            <p className="mt-2 text-sm leading-6 text-[#3d3d3d]">New-issue brokered CDs from TD Bank, Truist, JPMorgan, Bank of America, and American Express{board.asOf ? `. Offerings dated ${board.asOf}` : ""}. Sold at par. A bank with nothing listed has no new-issue CD on the InspereX board right now.</p>
          </div>
          <a className="inline-flex min-h-11 items-center justify-center bg-[#00a0df] px-4 py-2 text-center text-sm font-bold text-white" href={apply}>Ask the desk to place an order</a>
        </section>
        <section className="overflow-x-auto">
          {board.rates.length ? (
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="mb-3 text-left text-xs font-semibold tracking-wide text-[#5b6770] uppercase">TD, Truist, JPMorgan, Bank of America, American Express{board.asOf ? ` · ${board.asOf}` : ""}</caption>
              <thead>
                <tr className="border-b border-[#c5ced6] text-[#5b6770]">
                  <th className="py-3 pr-4 font-semibold">Term</th>
                  <th className="px-3 py-3 font-semibold">APY</th>
                  <th className="px-3 py-3 font-semibold">Issuing bank</th>
                  <th className="px-3 py-3 font-semibold">Interest paid</th>
                  <th className="px-3 py-3 font-semibold">Call</th>
                </tr>
              </thead>
              <tbody>
                {board.rates.map((rate) => (
                  <tr key={`${rate.bank}-${rate.term}`} className="border-b border-[#e6e6e6]">
                    <th className="py-3 pr-4 font-semibold text-[#121212]">{rate.term}</th>
                    <td className="px-3 py-3 text-lg font-semibold text-[#00a0df]">{rate.apy}</td>
                    <td className="px-3 py-3">{rate.bank}{rate.limitedStates ? " *" : ""}</td>
                    <td className="px-3 py-3">{rate.paid}</td>
                    <td className="px-3 py-3">{rate.callProtected ? "No call" : "Callable"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : board.unavailable.length ? null : (
            <p className="border border-[#e6e6e6] p-4 text-sm text-[#3d3d3d]">The InspereX rate list is not available right now. Call the desk for the current new-issue board.</p>
          )}
          {board.unavailable.length ? <p className="mt-3 text-sm text-[#3d3d3d]">No new-issue CD today: {board.unavailable.join(", ")}.</p> : null}
          <p className="mt-3 text-xs leading-5 text-[#5b6770]">Only these five banks. A star means that offering is not available in every state. Minimums are typically $1,000. This is not an offer. Confirm the bank, the call terms, and the yield before an order is placed.</p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Buying a CD in 5 steps</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {STEPS.map(([title, body], index) => (
              <li key={title} className="border border-[#e6e6e6] p-4">
                <p className="text-xs font-bold tracking-widest text-[#00a0df]">0{index + 1}</p>
                <h3 className="mt-1 font-semibold text-[#121212]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#3d3d3d]">{body}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">What a certificate of deposit is</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#3d3d3d]">A CD is a bank deposit that pays a stated amount of interest for a specified period and returns your money on a specific date. Banks and savings institutions issue them. They are federally insured and are often used for the cash and fixed-income part of a portfolio.</p>
          <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#3d3d3d]">Buying from more than one issuing bank can extend FDIC coverage past $250,000 in a single ownership type, such as an individual account. A new-issue CD can also be sold later. You do not have to hold it to maturity, but the price you receive is a market price.</p>
        </section>
        <section className="grid gap-4 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">Benefits</h2>
            <ul className="mt-3 grid gap-3">
              {BENEFITS.map(([title, body]) => (
                <li key={title} className="border-t border-[#e6e6e6] pt-3">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#3d3d3d]">{body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Risks</h2>
            <ul className="mt-3 grid gap-3">
              {RISKS.map(([title, body]) => (
                <li key={title} className="border-t border-[#e6e6e6] pt-3">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#3d3d3d]">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="bg-[#f4f6f8] p-5">
          <h2 className="text-xl font-semibold">A CD ladder</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#3d3d3d]">Split a deposit across several maturities. As each CD comes due, you can spend the money or buy a new long term. That keeps some cash returning on a schedule instead of locking the full amount to one date.</p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Common questions</h2>
          <div className="mt-4 grid gap-4">
            {QUESTIONS.map(([title, body]) => (
              <div key={title} className="border-b border-[#e6e6e6] pb-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#3d3d3d]">{body}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className="border border-[#d9e2e8] p-5">
          <h2 className="text-xl font-semibold">Talk with {company}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#3d3d3d]">A specialist can walk through the issuing bank, whether the CD can be called, and how the interest will be paid. This page is not an offer or a commitment to sell a particular CD.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="inline-flex min-h-11 items-center bg-[#00a0df] px-4 py-2 text-sm font-bold text-white" href={apply}>{phone && !invite ? `Call ${phone}` : "Start an application"}</a>
          </div>
        </section>
      </article>
      <footer className="bg-[#f4f6f8]">
        <div className="mx-auto grid max-w-5xl gap-3 px-5 py-6 text-[11px] leading-5 text-[#3d3d3d]">
          <p>The rate table lists new-issue CDs from TD Bank, Truist, JPMorgan, Bank of America, and American Express on the InspereX board when this page loaded. Other issuers are left off. An offering can change or close before an order is accepted.</p>
          <p>Brokered CDs offered through {company} are deposits of the issuing bank when FDIC conditions are met. {company} is not the FDIC insurer. Insurance covers the failure of an insured bank, generally up to $250,000 per depositor, per insured bank, for each ownership category. CDs from one bank are added to other deposits you hold at that bank in the same category.</p>
          <p>If you sell before maturity, you may receive more or less than you paid. There is no assurance of a secondary-market bid. Callable CDs may be redeemed early by the issuer. Rates are subject to change and may not be available when an order is placed. Interest on a new-issue CD bought at par is simple interest.</p>
          <p>Investment products other than bank deposits are not FDIC insured, are not deposits or obligations of a bank, and may lose value. This page is for information. It is not a recommendation of any CD, bank, or maturity.</p>
        </div>
      </footer>
    </main>
  );
}
