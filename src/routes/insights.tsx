import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, Proceed, PublicFrame } from "@/components/public-site";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Insights" },
      { name: "description", content: "Short notes on selling a brokered CD early, FDIC limits, and callable certificates." },
    ],
  }),
  component: InsightsPage,
});

const NOTES = [
  {
    id: "selling-early",
    title: "Selling before maturity is a price, not a penalty",
    body: "A bank certificate usually charges a set number of days of interest if you leave early. A brokered certificate does not. It is sold to another buyer at that day’s price. When rates have risen, that price is often below par. When rates have fallen, it can be above par. The insurance that covers a bank failure does not cover this difference. If the money has a date attached to it, the maturity should respect that date.",
  },
  {
    id: "fdic",
    title: "The brokerage name is not the insurance",
    body: "FDIC coverage comes from the bank that issued the certificate, generally up to $250,000 per depositor, per bank, per ownership category. Two certificates from two different banks are not added together. Two certificates from the same bank, in the same ownership category, are. Deposits you already keep at that bank count as well. A long list of issuers is useful only if the banks are actually different from the ones you already use.",
  },
  {
    id: "calls",
    title: "A higher yield can be the price of a call",
    body: "Some certificates allow the bank to repay you early. Banks tend to do this when they can refinance more cheaply, which is when you would have preferred to keep the rate. The non-callable alternative is often a lower yield. The gap is the cost of certainty about the term. Neither choice is automatically better. It depends on whether you need the money to remain invested for the full period.",
  },
];

function InsightsPage() {
  return (
    <PublicFrame>
      <PageIntro
        kicker="Insights"
        title="A few things worth reading slowly"
        lede="These notes are explanations, not market calls. They describe how the instruments behave so a later conversation can start from a shared set of facts."
      />
      <section className="mx-auto grid max-w-3xl gap-12 px-5 pb-8">
        {NOTES.map((note) => (
          <article key={note.id} id={note.id} className="border-t border-line pt-8">
            <h2 className="font-serif text-3xl text-navy">{note.title}</h2>
            <p className="mt-4 text-sm leading-7 text-quiet">{note.body}</p>
          </article>
        ))}
        <p className="text-sm leading-6 text-quiet">Figures for current terms live on the rates page, with the date of each list. Those figures move. The characteristics above do not.</p>
        <Link to="/money-guide" className="inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4">View current rates and considerations</Link>
      </section>
      <Proceed note="If one of these questions is the one you are actually asking, say so in a note. We will start there." />
    </PublicFrame>
  );
}
