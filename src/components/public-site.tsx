import { Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { useBrand } from "@/components/site-header";
import { submitPrivateInquiry, type PublicAdvisor } from "@/lib/public-site.functions";

const NAV = [
  { href: "/approach", label: "Approach" },
  { href: "/fixed-income", label: "Fixed income" },
  { href: "/money-guide", label: "Rates" },
  { href: "/advisors", label: "Advisors" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;

export function useFirm() {
  const brand = useBrand();
  const company = brand.companyName?.trim() || "Our firm";
  const phone = brand.companyPhone?.trim() || "";
  const tel = phone.replace(/[^\d+]/g, "");
  return { brand, company, phone, tel, logo: brand.logo };
}

export function PublicFrame({ children }: { children: ReactNode }) {
  const { company, phone, tel, logo } = useFirm();
  const [open, setOpen] = useState(false);
  return (
    <div className="public-site min-h-screen bg-paper text-ink">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link to="/" className="flex min-w-0 items-center" onClick={() => setOpen(false)}>
            {logo ? <img src={logo} alt={company} className="h-9 w-auto max-w-[180px] object-contain" /> : <span className="font-serif text-lg text-navy">{company}</span>}
          </Link>
          <nav className="hidden items-center gap-5 text-sm text-quiet lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <Link key={item.href} to={item.href} className="hover:text-navy">{item.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {phone ? <a className="hidden text-sm text-navy sm:inline" href={`tel:${tel}`}>{phone}</a> : null}
            <Link to="/consultation" className="hidden min-h-11 items-center bg-navy px-4 text-sm text-card sm:inline-flex">Arrange a discussion</Link>
            <button type="button" className="min-h-11 min-w-11 border border-line px-3 text-sm text-navy lg:hidden" aria-expanded={open} aria-controls="public-menu" onClick={() => setOpen((value) => !value)}>{open ? "Close" : "Menu"}</button>
          </div>
        </div>
        {open ? (
          <nav id="public-menu" className="border-t border-line px-5 py-3 lg:hidden" aria-label="Primary">
            <div className="grid gap-1">
              {NAV.map((item) => (
                <Link key={item.href} to={item.href} className="flex min-h-11 items-center text-navy" onClick={() => setOpen(false)}>{item.label}</Link>
              ))}
              <Link to="/consultation" className="flex min-h-11 items-center text-navy" onClick={() => setOpen(false)}>Arrange a discussion</Link>
              {phone ? <a className="flex min-h-11 items-center text-navy" href={`tel:${tel}`}>{phone}</a> : null}
            </div>
          </nav>
        ) : null}
      </header>
      {children}
      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-serif text-xl text-navy">{company}</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-quiet">Brokered certificates of deposit are one fixed-income choice. They are considered only in the context of a client’s objectives, time horizon, and other holdings.</p>
            {phone ? <p className="mt-4 text-sm text-navy"><a href={`tel:${tel}`}>{phone}</a><span className="text-quiet"> · Weekdays. If we are with a client, we return the call.</span></p> : null}
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {NAV.map((item) => <Link key={item.href} to={item.href} className="min-h-11 text-quiet hover:text-navy">{item.label}</Link>)}
            <Link to="/consultation" className="min-h-11 text-quiet hover:text-navy">Consultation</Link>
            <Link to="/login" className="min-h-11 text-quiet hover:text-navy">Client sign in</Link>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-5 text-xs leading-5 text-quiet">
            <p>Brokered CDs are issued by banks and held in a brokerage account. FDIC insurance covers the failure of the issuing bank, generally up to $250,000 per depositor, per bank, per ownership category. It does not cover a loss if a certificate is sold before maturity. A callable certificate may be paid off early. Rates change, and nothing on this site is an offer, a recommendation, or a quote.</p>
            <p className="mt-3">{company}. © {new Date().getFullYear()}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="text-xs tracking-[0.16em] text-brass uppercase">{children}</p>;
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return (
    <header className="mx-auto max-w-3xl px-5 pt-14 pb-6 sm:pt-20">
      <Kicker>{kicker}</Kicker>
      <h1 className="mt-4 font-serif text-4xl leading-tight font-medium text-navy sm:text-5xl">{title}</h1>
      <p className="mt-5 text-lg leading-8 text-quiet">{lede}</p>
    </header>
  );
}

export function Proceed({ note }: { note?: string }) {
  const { phone, tel } = useFirm();
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="border-t border-line pt-10">
        <h2 className="font-serif text-3xl font-medium text-navy">How would you like to proceed?</h2>
        {note ? <p className="mt-3 max-w-2xl text-sm leading-6 text-quiet">{note}</p> : null}
        <div className="mt-8 grid gap-px bg-line sm:grid-cols-3">
          <a className="bg-card p-6 hover:bg-paper" href={phone ? `tel:${tel}` : "/contact"}>
            <p className="font-serif text-xl text-navy">Request a conversation</p>
            <p className="mt-3 text-sm leading-6 text-quiet">Speak with a member of our team about your current situation and objectives.{phone ? ` ${phone}.` : ""}</p>
          </a>
          <Link to="/contact" className="bg-card p-6 hover:bg-paper">
            <p className="font-serif text-xl text-navy">Submit a private inquiry</p>
            <p className="mt-3 text-sm leading-6 text-quiet">Share a few details. We will respond at a time that suits you.</p>
          </Link>
          <Link to="/consultation" className="bg-card p-6 hover:bg-paper">
            <p className="font-serif text-xl text-navy">Arrange a private discussion</p>
            <p className="mt-3 text-sm leading-6 text-quiet">Request a time with an advisor to explore suitability and context. We confirm the appointment by reply.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

const INTENTS = [
  ["inquiry", "A written reply is fine"],
  ["conversation", "I would like a phone call"],
  ["consultation", "I would like to arrange a discussion"],
] as const;

export function InquiryForm({ intent = "inquiry", advisors = [], advisorId = "" }: { intent?: "inquiry" | "conversation" | "consultation"; advisors?: PublicAdvisor[]; advisorId?: string }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [chosen, setChosen] = useState(intent);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    const day = String(form.get("day") || "");
    const windowLabel = String(form.get("window") || "");
    const when = [day, windowLabel].filter(Boolean).join(", ");
    try {
      await submitPrivateInquiry({
        data: {
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
          phone: String(form.get("phone") || ""),
          message: String(form.get("message") || ""),
          intent: String(form.get("intent") || chosen),
          when,
          advisorId: String(form.get("advisorId") || ""),
        },
      });
      setSent(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not send that. Please try again, or call us.");
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="border border-line bg-card p-6" role="status">
        <h2 className="font-serif text-2xl text-navy">We have your note.</h2>
        <p className="mt-3 text-sm leading-6 text-quiet">This is not a confirmed appointment. A member of the team will reply to arrange a time, or to answer in writing, as you asked.</p>
      </div>
    );
  }

  return (
    <form className="grid gap-4 border border-line bg-card p-6" onSubmit={(event) => void onSubmit(event)}>
      <label className="text-sm text-navy">Name
        <input name="name" required autoComplete="name" className="mt-2 min-h-11 w-full border border-line bg-paper px-3 text-ink" />
      </label>
      <label className="text-sm text-navy">Email
        <input name="email" type="email" required autoComplete="email" className="mt-2 min-h-11 w-full border border-line bg-paper px-3 text-ink" />
      </label>
      <label className="text-sm text-navy">Phone, if you would like a call
        <input name="phone" type="tel" autoComplete="tel" className="mt-2 min-h-11 w-full border border-line bg-paper px-3 text-ink" />
      </label>
      <fieldset>
        <legend className="text-sm text-navy">How should we respond?</legend>
        <div className="mt-2 grid gap-2">
          {INTENTS.map(([value, label]) => (
            <label key={value} className="flex min-h-11 items-center gap-3 text-sm text-ink">
              <input type="radio" name="intent" value={value} checked={chosen === value} onChange={() => setChosen(value)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-navy">Preferred day
          <input name="day" type="date" className="mt-2 min-h-11 w-full border border-line bg-paper px-3 text-ink" />
        </label>
        <label className="text-sm text-navy">Time of day
          <select name="window" className="mt-2 min-h-11 w-full border border-line bg-paper px-3 text-ink" defaultValue="">
            <option value="">No preference</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Late afternoon</option>
          </select>
        </label>
      </div>
      {advisors.length ? (
        <label className="text-sm text-navy">Advisor, if you have a preference
          <select name="advisorId" className="mt-2 min-h-11 w-full border border-line bg-paper px-3 text-ink" defaultValue={advisorId}>
            <option value="">No preference</option>
            {advisors.map((advisor) => <option key={advisor.id} value={advisor.id}>{advisor.name}{advisor.role ? ` · ${advisor.role}` : ""}</option>)}
          </select>
        </label>
      ) : null}
      <label className="text-sm text-navy">What would you like to discuss?
        <textarea name="message" required rows={5} className="mt-2 w-full border border-line bg-paper px-3 py-3 text-ink" placeholder="A little context is enough. There is no need to include account numbers." />
      </label>
      {error ? <p className="text-sm text-navy" role="alert">{error}</p> : null}
      <button type="submit" disabled={pending} className="min-h-11 bg-navy px-5 text-sm text-card disabled:opacity-60">{pending ? "Sending…" : "Send privately"}</button>
      <p className="text-xs leading-5 text-quiet">We use this only to reply. Choosing a day does not reserve it. We confirm by email or phone.</p>
    </form>
  );
}
