import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker, Proceed, PublicFrame, useFirm } from "@/components/public-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A measured approach to fixed income" },
      { name: "description", content: "Brokered certificates of deposit, considered within a broader fixed-income and wealth relationship." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { company } = useFirm();
  return (
    <PublicFrame>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
        <div>
          <Kicker>{company}</Kicker>
          <h1 className="mt-4 max-w-xl font-serif text-4xl leading-tight font-medium text-navy sm:text-6xl">A measured approach to fixed income</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-quiet">Brokered certificates of deposit can serve a role in certain portfolios. We focus on clarity, suitability, and how a holding sits with the rest of a client’s financial picture.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/consultation" className="inline-flex min-h-11 items-center bg-navy px-5 text-sm text-card">Begin a conversation</Link>
            <Link to="/money-guide" className="inline-flex min-h-11 items-center border border-line px-5 text-sm text-navy">View current rates and considerations</Link>
          </div>
        </div>
        <aside className="border-t border-brass pt-6">
          <p className="text-sm leading-6 text-quiet">A certificate is not a plan. It is a dated promise from a bank, held through a brokerage, with a known rate and a known end. Whether it belongs in a portfolio depends on what else is already there, and on what the money is for.</p>
        </aside>
      </section>
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
          {[
            ["Clarity", "We show the rate, the term, the issuer, and the ways the holding can disappoint. A higher number is not, by itself, a reason to proceed."],
            ["Suitability", "A callable certificate, a long maturity, or a sale before maturity can be the wrong shape for the need. We say so when that is the case."],
            ["Context", "Cash, Treasuries, and certificates are looked at together. The choice is about the role of the money, not about filling an order."],
          ].map(([title, body]) => (
            <div key={title}>
              <h2 className="font-serif text-2xl text-navy">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-quiet">{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-6 lg:grid-cols-2">
        <div className="bg-navy p-8 text-card">
          <h2 className="font-serif text-3xl font-medium">Fixed income, held quietly</h2>
          <p className="mt-4 text-sm leading-7 text-stone">For clients who would rather understand a holding than be hurried into one. The work is a conversation about time, income, and what should stay liquid.</p>
          <Link to="/fixed-income" className="mt-6 inline-flex min-h-11 items-center border border-stone/50 px-4 text-sm">Read about brokered certificates</Link>
        </div>
        <div className="border border-line bg-card p-8">
          <h2 className="font-serif text-3xl font-medium text-navy">A conversation, not a funnel</h2>
          <ol className="mt-5 grid gap-4 text-sm leading-6 text-quiet">
            <li><span className="text-navy">1. You tell us what the money is for.</span> Timing, tax situation, and other deposits at the same banks matter.</li>
            <li><span className="text-navy">2. We set the certificate beside the alternatives.</span> Treasuries and cash balances are part of that comparison.</li>
            <li><span className="text-navy">3. You decide, including the decision to wait.</span> Nothing on the site places an order.</li>
          </ol>
        </div>
      </section>
      <Proceed note="There is no application on this page. If a certificate is worth considering, the next step is a conversation about whether it fits." />
    </PublicFrame>
  );
}
