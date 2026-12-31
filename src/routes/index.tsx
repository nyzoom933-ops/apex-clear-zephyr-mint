import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeftRight, Eye, Landmark, Layers, Percent, PhoneOff, Scale, Shield, Wallet, type LucideIcon } from "lucide-react";
import { InquiryForm, Kicker, PublicFrame, useFirm } from "@/components/public-site";
import { RatesGuide } from "@/components/rates-guide";
import { getPromo } from "@/lib/admin.functions";
import { EMPTY_PROMO } from "@/lib/promo";
import { listPublicAdvisors, type PublicAdvisor } from "@/lib/public-site.functions";

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      const [offer, advisors] = await Promise.all([getPromo(), listPublicAdvisors()]);
      return { offer, advisors };
    } catch {
      return { offer: EMPTY_PROMO, advisors: [] as PublicAdvisor[] };
    }
  },
  head: () => ({
    meta: [
      { title: "A measured approach to fixed income" },
      { name: "description", content: "Brokered certificates of deposit, considered within a broader fixed-income relationship. Rates, context, and a private conversation." },
    ],
  }),
  component: HomePage,
});

const PRINCIPLES: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Eye, title: "Clarity", body: "We show the rate, the term, the issuer, and the ways the holding can disappoint. A higher number is not, by itself, a reason to proceed." },
  { icon: Scale, title: "Suitability", body: "A callable certificate, a long maturity, or a sale before maturity can be the wrong shape for the need. We say so when that is the case." },
  { icon: Layers, title: "Context", body: "Cash, Treasuries, and certificates are looked at together. The choice is about the role of the money, not about filling an order." },
];

const LIMITS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Wallet, title: "If you may need the money", body: "Selling before maturity is a market sale. The price can be below what you paid. Insurance does not cover that difference." },
  { icon: PhoneOff, title: "If the bank can call it", body: "A callable certificate can be repaid early, often after rates have fallen. The extra yield is the price of that possibility." },
  { icon: Landmark, title: "If you already bank there", body: "FDIC coverage is per depositor, per bank, per ownership category. Other deposits at the same bank count toward the limit." },
  { icon: Percent, title: "If the comparison is only the headline", body: "A Treasury of the same length is free of state income tax. Cash can be used without a sale. Either may fit better." },
];

const NOTES: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: ArrowLeftRight, title: "Selling before maturity is a price, not a penalty", body: "A bank certificate usually charges a set number of days of interest if you leave early. A brokered certificate is sold at that day’s price. If the money has a date, the maturity should respect it." },
  { icon: Shield, title: "The brokerage name is not the insurance", body: "Coverage comes from the issuing bank, generally up to $250,000 per depositor, per bank, per ownership category. Two certificates from the same bank are added together." },
  { icon: Scale, title: "A higher yield can be the price of a call", body: "Banks tend to repay a callable certificate when they can refinance more cheaply. The non-callable alternative is often a lower yield. The gap is the cost of knowing the term." },
];

function initials(name: string) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() || "").join("");
}

function HomePage() {
  const { company, phone, tel } = useFirm();
  const { offer, advisors } = Route.useLoaderData();
  return (
    <PublicFrame>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <Kicker>{company}</Kicker>
            <h1 className="mt-4 max-w-xl font-serif text-4xl leading-tight font-medium text-navy sm:text-6xl">A measured approach to fixed income</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-quiet">Brokered certificates of deposit can serve a role in certain portfolios. We focus on clarity, suitability, and how a holding sits with the rest of a client’s financial picture.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex min-h-11 items-center bg-navy px-5 text-sm text-card">Begin a conversation</a>
              <a href="#rates" className="inline-flex min-h-11 items-center border border-line px-5 text-sm text-navy">View current rates</a>
            </div>
          </div>
          <aside className="border-t border-brass pt-6">
            <p className="text-sm leading-6 text-quiet">A certificate is not a plan. It is a dated promise from a bank, held through a brokerage, with a known rate and a known end. Whether it belongs depends on what else is already there, and on what the money is for.</p>
          </aside>
        </div>
      </section>

      <section id="approach" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-3">
          {PRINCIPLES.map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <h2 className="flex items-center gap-3 font-serif text-2xl text-navy"><Icon className="size-5 shrink-0 stroke-[1.5] text-brass" aria-hidden="true" />{title}</h2>
              <p className="mt-3 text-sm leading-6 text-quiet">{body}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 lg:grid-cols-2">
          <div className="bg-navy p-8 text-card">
            <h2 className="font-serif text-3xl font-medium text-card">Fixed income, held quietly</h2>
            <p className="mt-4 text-sm leading-7 text-stone">For clients who would rather understand a holding than be hurried into one. The work is a conversation about time, income, and what should stay liquid.</p>
          </div>
          <div className="border border-line bg-card p-8">
            <h2 className="font-serif text-3xl font-medium text-navy">A conversation, not a funnel</h2>
            <ol className="mt-5 grid gap-4 text-sm leading-6 text-quiet">
              <li><span className="text-navy">1. You tell us what the money is for.</span> Timing, tax situation, and other deposits at the same banks matter.</li>
              <li><span className="text-navy">2. We set the certificate beside the alternatives.</span> Treasuries and cash balances are part of that comparison.</li>
              <li><span className="text-navy">3. You decide, including the decision to wait.</span> Nothing on this page places an order.</li>
            </ol>
          </div>
        </div>
      </section>

      <section id="fixed-income" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Kicker>Fixed income</Kicker>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-medium text-navy">Brokered certificates, in context</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-quiet">A stated rate, held in a brokerage account, with an end date. Principal is returned at maturity unless you place a new order. These certificates do not renew on their own.</p>
          <div className="mt-8 grid gap-px bg-line sm:grid-cols-2">
            {LIMITS.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-card p-6">
                <h3 className="flex items-center gap-3 font-serif text-xl text-navy"><Icon className="size-5 shrink-0 stroke-[1.5] text-brass" aria-hidden="true" />{title}</h3>
                <p className="mt-2 text-sm leading-6 text-quiet">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RatesGuide offer={offer} />

      <section id="advisors" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Kicker>People</Kicker>
          <h2 className="mt-4 font-serif text-4xl font-medium text-navy">Advisors who provide context</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-quiet">The team helps clients evaluate fixed income in light of their objectives, the time they can commit the money, and the rest of the portfolio.</p>
          {advisors.length ? (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {advisors.map((advisor) => (
                <li key={advisor.id} className="border border-line bg-card p-6">
                  <div className="flex items-center gap-4">
                    <span className="flex size-14 items-center justify-center border border-line font-serif text-lg text-navy" aria-hidden="true">{initials(advisor.name)}</span>
                    <div>
                      <h3 className="font-serif text-2xl text-navy">{advisor.name}</h3>
                      <p className="text-sm text-quiet">{advisor.role}</p>
                    </div>
                  </div>
                  <a href="#contact" className="mt-4 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4">Arrange a discussion</a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-2xl text-sm leading-6 text-quiet">We introduce advisors personally, rather than with placeholder portraits. When you write, we match the question with someone whose work fits it. You can decline the introduction.</p>
          )}
        </div>
      </section>

      <section id="insights" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <Kicker>Insights</Kicker>
          <h2 className="mt-4 font-serif text-4xl font-medium text-navy">A few things worth reading slowly</h2>
          <div className="mt-8 grid gap-8">
            {NOTES.map(({ icon: Icon, title, body }) => (
              <article key={title} className="border-t border-line pt-6">
                <h3 className="flex items-start gap-3 font-serif text-2xl text-navy"><Icon className="mt-1 size-5 shrink-0 stroke-[1.5] text-brass" aria-hidden="true" />{title}</h3>
                <p className="mt-3 text-sm leading-7 text-quiet">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Kicker>Contact</Kicker>
            <h2 className="mt-4 font-serif text-4xl font-medium text-navy">How would you like to proceed?</h2>
            <p className="mt-4 text-sm leading-7 text-quiet">A phone call, a written reply, or a time to talk. Choosing a day does not reserve it. We confirm by reply. Please do not include account numbers.</p>
            {phone ? (
              <p className="mt-6 text-sm text-navy">
                <a className="underline decoration-brass underline-offset-4" href={`tel:${tel}`}>{phone}</a>
                <span className="mt-2 block text-quiet">Weekdays. If we are with a client, we return the call.</span>
              </p>
            ) : null}
          </div>
          <InquiryForm intent="inquiry" advisors={advisors} />
        </div>
      </section>
    </PublicFrame>
  );
}
