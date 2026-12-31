import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, Proceed, PublicFrame } from "@/components/public-site";

export const Route = createFileRoute("/fixed-income")({
  head: () => ({
    meta: [
      { title: "Fixed income and brokered certificates" },
      { name: "description", content: "How a brokered certificate of deposit works, when it may fit, and when it may not." },
    ],
  }),
  component: FixedIncomePage,
});

const POINTS = [
  ["A stated rate", "The coupon is set for the term. New-issue brokered certificates generally pay simple interest into the account. The rate and the annual percentage yield are the same figure when the certificate is bought at par."],
  ["Held at a brokerage", "You do not open the deposit at the bank’s branch. The brokerage is the custodian. The issuing bank is the one that provides FDIC insurance."],
  ["An end date", "Principal is returned at maturity unless you place a new order. These certificates do not renew on their own."],
];

const LIMITS = [
  ["If you may need the money", "There is no early-withdrawal penalty of the bank-CD kind. Selling before maturity is a market sale. The price can be below, or above, what you paid."],
  ["If the bank can call it", "A callable certificate can be paid off early, often after rates have fallen. The extra yield, when there is one, is compensation for that possibility. It is not free."],
  ["If you already bank there", "FDIC coverage is per depositor, per bank, per ownership category. Other deposits at the same bank in the same category count toward the limit."],
  ["If the comparison is only the headline rate", "A Treasury of the same length is free of state income tax. A money market balance can be used without a sale. Either can be the more suitable place for the cash."],
];

function FixedIncomePage() {
  return (
    <PublicFrame>
      <PageIntro
        kicker="Fixed income"
        title="Brokered certificates, in context"
        lede="A fixed-income option that can be considered within a broader portfolio. The pages that follow show current rates, costs, and the characteristics that matter before a decision."
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-8 lg:grid-cols-3">
        {POINTS.map(([title, body]) => (
          <article key={title} className="border border-line bg-card p-6">
            <h2 className="font-serif text-2xl text-navy">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-quiet">{body}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-3xl px-5 py-8">
        <h2 className="font-serif text-3xl text-navy">When it may not be suitable</h2>
        <p className="mt-4 text-sm leading-7 text-quiet">We would rather decline a certificate than place one that solves the wrong problem. The situations below are common reasons to look elsewhere.</p>
        <div className="mt-6 grid gap-5">
          {LIMITS.map(([title, body]) => (
            <div key={title} className="border-t border-line pt-4">
              <h3 className="text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-quiet">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm leading-6 text-quiet">These instruments carry specific characteristics, including interest-rate risk if sold prior to maturity and potential call features.</p>
        <Link to="/consultation" className="mt-4 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4">Review the considerations with an advisor</Link>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="grid gap-6 border border-line bg-card p-6 sm:grid-cols-[1.2fr_0.8fr] sm:items-center">
          <div>
            <h2 className="font-serif text-2xl text-navy">Current rates are a starting point</h2>
            <p className="mt-3 text-sm leading-6 text-quiet">The rates page compares published brokered CD lists, costs to buy and sell, callable yields, Treasuries, and cash balances. The calculator illustrates interest. It is not a quote.</p>
          </div>
          <Link to="/money-guide" className="inline-flex min-h-11 items-center justify-center bg-navy px-5 text-sm text-card">View rates and considerations</Link>
        </div>
      </section>
      <Proceed />
    </PublicFrame>
  );
}
