import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm, PageIntro, PublicFrame, useFirm } from "@/components/public-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact" },
      { name: "description", content: "Request a conversation, leave a private inquiry, or ask for a time to speak." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { company, phone, tel } = useFirm();
  return (
    <PublicFrame>
      <PageIntro
        kicker="Contact"
        title="Begin a conversation"
        lede={`${company} responds to inquiries in writing or by phone. There is no chat window and no same-day pressure to decide.`}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-6">
          <div>
            <h2 className="font-serif text-2xl text-navy">By phone</h2>
            {phone ? <a className="mt-3 inline-flex min-h-11 items-center text-lg text-navy" href={`tel:${tel}`}>{phone}</a> : <p className="mt-3 text-sm text-quiet">Use the form and we will reply with a number.</p>}
            <p className="mt-2 text-sm leading-6 text-quiet">Speak with a member of our team. Weekdays. If we are with a client, we return the call.</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-navy">In writing</h2>
            <p className="mt-3 text-sm leading-6 text-quiet">A short note is enough. Please do not include account numbers, Social Security numbers, or copies of statements.</p>
          </div>
        </div>
        <InquiryForm intent="inquiry" />
      </section>
    </PublicFrame>
  );
}
