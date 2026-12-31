import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, Proceed, PublicFrame } from "@/components/public-site";
import { listPublicAdvisors } from "@/lib/public-site.functions";

export const Route = createFileRoute("/advisors")({
  loader: () => listPublicAdvisors(),
  head: () => ({
    meta: [
      { title: "Advisors" },
      { name: "description", content: "Advisors who help clients evaluate fixed income in light of broader objectives." },
    ],
  }),
  component: AdvisorsPage,
});

function initials(name: string) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() || "").join("");
}

function AdvisorsPage() {
  const advisors = Route.useLoaderData();
  return (
    <PublicFrame>
      <PageIntro
        kicker="People"
        title="Advisors who provide context"
        lede="The team helps clients evaluate fixed income in light of their objectives, the time they can commit the money, and the rest of the portfolio."
      />
      <section className="mx-auto max-w-6xl px-5 pb-10">
        {advisors.length ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {advisors.map((advisor) => (
              <li key={advisor.id} className="border border-line bg-card p-6">
                <div className="flex items-center gap-4">
                  <span className="flex size-14 items-center justify-center border border-line font-serif text-lg text-navy" aria-hidden="true">{initials(advisor.name)}</span>
                  <div>
                    <h2 className="font-serif text-2xl text-navy">{advisor.name}</h2>
                    <p className="text-sm text-quiet">{advisor.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-quiet">Conversations begin with your circumstances. A biography is a poor substitute for that, so we keep this page to the name and the role.</p>
                <Link to="/consultation" search={{ advisor: advisor.id }} className="mt-4 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4">Arrange a discussion</Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="max-w-2xl border border-line bg-card p-6">
            <h2 className="font-serif text-2xl text-navy">Introduced in person</h2>
            <p className="mt-3 text-sm leading-6 text-quiet">We do not publish placeholder portraits. When you request a conversation, we introduce the advisor whose work fits the question, and you can decline the introduction.</p>
            <Link to="/consultation" className="mt-5 inline-flex min-h-11 items-center bg-navy px-4 text-sm text-card">Request an introduction</Link>
          </div>
        )}
      </section>
      <Proceed />
    </PublicFrame>
  );
}
