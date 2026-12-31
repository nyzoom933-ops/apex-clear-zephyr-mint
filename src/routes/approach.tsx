import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Proceed, PublicFrame } from "@/components/public-site";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: "Approach and process" },
      { name: "description", content: "How a fixed-income conversation is conducted: context first, then alternatives, then a decision that may be to wait." },
    ],
  }),
  component: ApproachPage,
});

const STEPS = [
  ["Listen", "We start with the purpose of the money, the date it might be needed, and the deposits you already hold. Account numbers are not required to begin."],
  ["Place it in context", "A certificate is set next to Treasuries, cash, and any other fixed income already owned. The question is the role, not the highest coupon on a list."],
  ["Name the limitations", "Call features, secondary-market price risk, costs, and FDIC aggregation are part of the discussion. If a limitation is decisive, we say so."],
  ["Leave the decision with you", "You may proceed, change the term, or do nothing. A conversation does not create an obligation to buy."],
  ["Stay available after maturity", "If a certificate is held, we can discuss what to do as it approaches its end. It does not roll forward on its own."],
];

function ApproachPage() {
  return (
    <PublicFrame>
      <PageIntro
        kicker="Approach"
        title="Advice before a product"
        lede="The relationship is the work. A brokered certificate is one instrument that sometimes belongs in it, and sometimes does not."
      />
      <section className="mx-auto max-w-3xl px-5 pb-8">
        <ol className="grid gap-8">
          {STEPS.map(([title, body], index) => (
            <li key={title} className="grid grid-cols-[auto_1fr] gap-5 border-t border-line pt-6">
              <span className="font-serif text-2xl text-brass">{index + 1}</span>
              <div>
                <h2 className="font-serif text-2xl text-navy">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-quiet">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-6">
        <h2 className="font-serif text-3xl text-navy">What we will not do</h2>
        <p className="mt-4 text-sm leading-7 text-quiet">We do not present a rate as if it were urgent. We do not treat a promotional yield as a reason to ignore the issuer, the call feature, or the rest of the balance sheet. We do not ask you to decide from a webpage.</p>
      </section>
      <Proceed note="If you would like to see how this works in practice, a short conversation is enough to start." />
    </PublicFrame>
  );
}
