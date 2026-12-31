import { createFileRoute } from "@tanstack/react-router";
import { Kicker, PublicFrame } from "@/components/public-site";

export const Route = createFileRoute("/considerations")({
  head: () => ({
    meta: [
      { title: "Costs, calls, and alternatives" },
      { name: "description", content: "What each firm charges to buy and sell a brokered certificate, whether the bank can end it early, and how Treasuries and cash compare." },
    ],
  }),
  component: ConsiderationsPage,
});

const FEES = [
  ["Edward Jones", "Markup inside the price", "Up to 2%", "Up to 0.75%"],
  ["Fidelity", "$0", "$1 per $1,000, $250 at most", "$1 per $1,000, $250 at most"],
  ["Morgan Stanley", "No separate charge shown", "Markup, ask for it", "Markdown, ask for it"],
  ["Schwab", "$0", "$1 per $1,000, $10 to $250", "$1 per $1,000, $10 to $250"],
  ["Vanguard", "$0", "$1 per $1,000, $250 at most", "No commission"],
];

const CALLABLE = [
  ["12 months", "4.90%", "4.85%", "$50"],
  ["2 years", "5.05%", "5.00%", "$50"],
  ["5 years", "5.40%", "5.10%", "$300"],
];

const CASH = [
  ["Edward Jones Money Market Fund, Investment Shares", "3.49%", "$3,490"],
  ["Fidelity, SPAXX money market fund", "3.79%", "$3,790"],
  ["Morgan Stanley U.S. Government Money Market Trust", "3.76%", "$3,760"],
  ["Schwab, SWVXX money market fund", "4.02%", "$4,020"],
  ["Vanguard Cash Plus Account", "3.75%", "$3,750"],
];

function ConsiderationsPage() {
  return (
    <PublicFrame>
      <article className="mx-auto grid max-w-5xl gap-10 px-5 py-14 text-ink sm:py-20">
        <header className="max-w-3xl">
          <Kicker>Beside the rate</Kicker>
          <h1 className="mt-4 font-serif text-4xl leading-tight font-medium text-navy sm:text-5xl">Costs, calls, and alternatives</h1>
          <p className="mt-5 text-lg leading-8 text-quiet">The published yield is not the whole decision. These are the charges, the chance the bank ends the certificate early, and the Treasury and cash rates that sit beside it.</p>
        </header>

        <section>
          <h2 className="font-serif text-3xl font-medium text-navy">What each firm charges to buy and to sell</h2>
          <p className="mt-3 text-sm leading-6 text-quiet">Edward Jones figures are maximums.</p>
          <div className="mt-4 grid gap-3 md:hidden">
            {FEES.map((row) => (
              <div key={row[0]} className="border border-line p-3 text-sm">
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
                {FEES.map((row) => (
                  <tr key={row[0]} className="border-b border-line">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="py-2 pr-3 align-top">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px] leading-7">On $100,000, an older CD costs $100 to buy at Fidelity, Schwab, or Vanguard, and up to $2,000 at Edward Jones. Selling it early costs $0 at Vanguard, $100 at Fidelity or Schwab, and up to $750 at Edward Jones.</p>
        </section>

        <section>
          <h2 className="font-serif text-3xl font-medium text-navy">Can the bank end it early?</h2>
          <p className="mt-4 text-[15px] leading-7">Of these five public lists, only Fidelity prints both figures. On December 24, 2026 its highest 5-year yield was 5.40%, and 5.10% for a CD that cannot be called. Shorter than a year, there was no gap.</p>
          <div className="mt-4 grid gap-3 md:hidden">
            {CALLABLE.map((row) => (
              <div key={row[0]} className="border border-line p-3 text-sm">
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
                {CALLABLE.map((row) => (
                  <tr key={row[0]} className="border-b border-line">
                    {row.map((cell) => <td key={cell} className="py-2 pr-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl font-medium text-navy">E*TRADE sells bank CDs instead</h2>
          <p className="mt-4 text-[15px] leading-7">E*TRADE’s list is for bank CDs of Morgan Stanley Private Bank: 4.25% APY for 6 months, 4.80% for 1 year, 5.00% for 2 years, and 4.80% for 5 years, as of December 24, 2026. You cannot sell that kind of CD. The same bank pays 5.00% for 1 year through a Morgan Stanley advisor.</p>
        </section>

        <section>
          <h2 className="font-serif text-3xl font-medium text-navy">Check the Treasury and the cash balance first</h2>
          <p className="mt-4 text-[15px] leading-7">On December 24, 2026, Treasury yields were 4.66% for 6 months, 4.77% for 1 year, and 4.86% for 5 years. That interest is free of state income tax.</p>
          <h3 className="mt-6 font-serif text-xl text-navy">What money earns without a fixed term</h3>
          <div className="mt-3 grid gap-3 md:hidden">
            {CASH.map((row) => (
              <div key={row[0]} className="border border-line p-3 text-sm">
                <p className="font-semibold">{row[0]}</p>
                <p className="mt-1">{row[1]} · {row[2]} a year</p>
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
                {CASH.map((row) => (
                  <tr key={row[0]} className="border-b border-line">
                    {row.map((cell) => <td key={cell} className="py-2 pr-3 align-top">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px] leading-7">Cash that is not placed anywhere earns far less: 0.01% at Schwab, 0.01% in a Morgan Stanley brokerage account, and 0.18% at Edward Jones. On $100,000 that is $10, $10, and $180 a year.</p>
        </section>

        <p><a href="/#rates" className="inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4">Back to current rates</a></p>
      </article>
    </PublicFrame>
  );
}
