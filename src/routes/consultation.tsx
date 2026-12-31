import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm, PageIntro, PublicFrame, useFirm } from "@/components/public-site";
import { listPublicAdvisors } from "@/lib/public-site.functions";

export const Route = createFileRoute("/consultation")({
  validateSearch: (search: Record<string, unknown>) => {
    const advisor = typeof search.advisor === "string" ? search.advisor.slice(0, 80) : "";
    return advisor ? { advisor } : {};
  },
  loader: () => listPublicAdvisors(),
  head: () => ({
    meta: [
      { title: "Private consultation" },
      { name: "description", content: "Request a private discussion about whether a brokered certificate fits your situation." },
    ],
  }),
  component: ConsultationPage,
});

function ConsultationPage() {
  const advisors = Route.useLoaderData();
  const { advisor = "" } = Route.useSearch();
  const { phone, tel } = useFirm();
  const known = advisors.some((item) => item.id === advisor) ? advisor : "";
  return (
    <PublicFrame>
      <PageIntro
        kicker="Consultation"
        title="Arrange a private discussion"
        lede="Tell us a convenient day and what you would like to cover. We reply to confirm a time. The request itself is not an appointment."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-serif text-2xl text-navy">What the conversation covers</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-quiet">
            <li>The purpose and timing of the money.</li>
            <li>Other deposits that share an issuing bank.</li>
            <li>Whether a Treasury, cash, or a certificate is the closer fit.</li>
            <li>What happens if you need to sell, or if the bank calls the certificate.</li>
          </ul>
          {phone ? <p className="mt-6 text-sm text-navy">Prefer to speak now? <a className="underline decoration-brass underline-offset-4" href={`tel:${tel}`}>{phone}</a></p> : null}
          <p className="mt-4 text-sm leading-6 text-quiet">Weekdays. If we are with a client, we return the call.</p>
        </div>
        <ConsultationForm advisors={advisors} advisorId={known} />
      </section>
    </PublicFrame>
  );
}

function ConsultationForm({ advisors, advisorId }: { advisors: Array<{ id: string; name: string; role: string }>; advisorId: string }) {
  const ordered = advisorId ? [...advisors.filter((item) => item.id === advisorId), ...advisors.filter((item) => item.id !== advisorId)] : advisors;
  return <InquiryForm intent="consultation" advisors={ordered} advisorId={advisorId} />;
}
