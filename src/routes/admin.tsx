// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Activity, ArrowLeftRight, BadgeCheck, Building2, Check, ChevronDown, CircleDollarSign, Contact, FileText, GitBranch, Image, Inbox, Landmark, LayoutDashboard, Mail, MailOpen, Mails, Menu, Palette, Percent, Phone, Receipt, Send, Settings, SlidersHorizontal, UserRound, Users, X } from "lucide-react";
import { headerActionClass, SiteHeader, useBrand } from "@/components/site-header";
import { applicationApprovedDefaults, applicationLetter, applyEmailStyle, accountReadyLetter, cdarsIntroLetter, cdarsLetter, cdUpdateLetter, defaultApplicationCopy, defaultExclusiveCopy, defaultExtensionCopy, defaultFollowupCopy, defaultHtrCopy, defaultLeadCopy, defaultPromoReminderCopy, EMAIL_STYLES, EMAIL_FONTS, EMAIL_COLOR_FIELDS, DEFAULT_EMAIL_COLORS, DEFAULT_TRUST_BLOCKS, ADVISOR_MAIL_STEPS, exclusiveLetter, extensionLetter, followupLetter, htrLetter, leadLetter, mailStepLabel, makePromoCode, promoReminderLetter, renderStep, templateCatalog, advisorNoteLetter, yearEndLetter } from "@/lib/email-templates";
import { DeskPhone, PhoneProvider, usePhone } from "@/components/desk-phone";
import { wealthIntroLetter } from "@/lib/wealth-letter";
import {
  adminLogin,
  adminLogout,
  deleteAdvisor,
  createDeskLogin,
  getAdminSession,
  pulseDeskSync,
  getMailSetup,
  approvePayment,
  approveEmailedPayment,
  previewEmailedReceipt,
  previewReceiptFile,
  sendEmailedReceipt,
  previewTransferReceived,
  sendTransferReceived,
  listTransactions,
  downloadPaymentReceipt,
  previewPortalLetter,
  sendPortalLetter,
  previewPaymentReceipt,
  sendPaymentReceipt,
  rejectPayment,
  getPaymentFile,
  listAdvisors,
  listApplications,
  listCrmLeads,
  importPerfexLeads,
  getPerfexSetup,
  savePerfexSetup,
  importCrmLeads,
  previewCrmLeadImport,
  exportCrmLeads,
  listCallRequests,
  listIntroOpens,
  sendYearEndToOpens,
  downloadOpensReport,
  listTrashOpens,
  trashIntroOpen,
  restoreIntroOpen,
  removeIntroOpen,
  listInboxMessages,
  syncInboxNow,
  markInboxMessageRead,
  getInboxFiles,
  previewAdvisorInboxMail,
  sendAdvisorInboxMail,
  listFundings,
  listNotifications,
  syncMailStatuses,
  getLeadLetterMenu,
  setLeadLetterMenu,
  renameLeadLetter,
  saveAdvisor,
  saveCdTerms,
  saveCrmLead,
  saveInvestmentType,
  savePromo,
  setApplicationStatus,
  correctApplicationName,
  correctApplicationAddress,
  sendApplicationApproved,
  sendPortalAccess,
  deleteApplication,
  deleteCrmLead,
  deleteFunding,
  createClientFunding,
  saveExistingActiveCd,
  saveExistingClientCds,
  sendActiveCdUpdate,
  updateActiveCdReferences,
  clearDatabase,
  signInAsClient,
  listManualCdClients,
  createManualPortalLogin,
  sendManualPortalLogin,
  setSiteBrand,
  runDatabaseBackup,
  restoreDatabaseBackup,
  getCloudSetup,
  saveCloudSetup,
  testCloudSetup,
  saveMailSetup,
  saveSmtpSetup,
  saveShortLinkSetup,
  saveTelegramSetup,
  lookupTelegramChats,
  setDeskSwitch,
  sendTelegramTest,
  getEmailStyles,
  saveEmailStyles,
  saveDeskLogin,
  sendLeadIntro,
  sendLeadExtension,
  sendLeadExclusive,
  sendLeadCdars,
  sendLeadCdarsIntro,
  sendLeadWealth,
  sendLeadHtr,
  sendLeadFollowup,
  sendLeadPromoReminder,
  sendLeadYearEnd,
  sendLeadAccountReady,
  applicationAccountTerms,
  sendLeadApplication,
  sendLeadExclusiveApplication,
  resendOpenApplication,
  requestApplicationDocuments,
  confirmApplicationDocuments,
  applicationLeadContact,
  updateFunding,
  downloadInvoicePdf,
  previewAdvisorInvoice,
  sendAdvisorInvoice,
  listInvoiceMail,
  saveInvoiceBilling,
  listInvoicePresets,
  saveInvoicePreset,
  deleteInvoicePreset,
  approveInvoice,
  getCdTerms,
  getCdarsRates,
  getCdarsIntroRates,
  saveCdarsIntroRates,
  getBrokeredOffers,
  saveBrokeredOffers,
  getInvestmentTypes,
  getPromo,
  DEFAULT_THEME,
} from "@/lib/admin.functions";
import { dollarInputError, formatBonus, matchTier, parseApy, promoMonths } from "@/lib/promo";
import { applyInvoicePreset } from "@/lib/invoice-billing";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Operations · Account Holding" }] }),
  loader: async () => {
    try {
      return await getAdminSession();
    } catch {
      return { signedIn: false, needsSetup: false };
    }
  },
  component: AdminPage,
});

var controlClass = "w-full rounded-md border border-border bg-surface px-3.5 py-3 text-base text-fg outline-none focus:border-primary";
function AdminPage() {
  const initial = Route.useLoaderData();
  const [session, setSession] = useState(initial);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSession(current => current ?? { signedIn: false, needsSetup: false });
    }, 4000);
    getAdminSession().then(next => setSession(next)).catch(() => setSession({
      signedIn: false,
      needsSetup: false
    })).finally(() => window.clearTimeout(timer));
  }, []);
  if (session === null) return <main className="mx-auto max-w-md px-6 py-24 text-center text-sm text-fg">Checking the desk…</main>;
  if (!session.signedIn) return <AdminLogin needsSetup={session.needsSetup} onSuccess={result => {
    const advisor = result?.role === "advisor";
    setSession({
      signedIn: true,
      needsSetup: false,
      role: advisor ? "advisor" : "admin",
      advisorId: advisor ? result.advisorId || "" : "",
      advisorName: advisor ? result.advisorName || "" : ""
    });
    getAdminSession().then(next => {
      if (next?.signedIn) setSession(next);
    }).catch(() => undefined);
  }} />;
  return <Cabinet actor={session} onSignOut={() => setSession({
    signedIn: false,
    needsSetup: false,
    role: "",
    advisorId: "",
    advisorName: ""
  })} />;
}
function AdminLogin({
  needsSetup,
  onSuccess
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    if (needsSetup && password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setPending(true);
    try {
      const result = needsSetup ? await createDeskLogin({
        data: {
          email,
          password
        }
      }) : await adminLogin({
        data: {
          email,
          password
        }
      });
      onSuccess(result);
    } catch {
      setError(needsSetup ? "The desk login could not be created." : "Those credentials are not recognized.");
    } finally {
      setPending(false);
    }
  }
  return <div className="min-h-screen"><SiteHeader eyebrow="Operations" action={null} /><main className="mx-auto flex min-h-[calc(100vh-4.5rem)] w-full max-w-md flex-col justify-center px-4 py-10"><div className="rounded-lg border border-border bg-surface px-6 py-10 shadow-sm"><h1 className="text-4xl font-semibold tracking-tight">{needsSetup ? "Create the desk login" : "Desk sign in"}</h1><p className="mt-2 text-fg">{needsSetup ? "This server has no desk password yet. Create one before reviewing applications." : "Use the main desk login, or the email and password saved on an advisor."}</p><form className="mt-8 grid gap-5" onSubmit={onSubmit}><label className="block"><span className="mb-1.5 block text-sm font-medium">Email address</span><input required={true} type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} className={controlClass} /></label><label className="block"><span className="mb-1.5 block text-sm font-medium">Password</span><div className="relative"><input required={true} type={showPassword ? "text" : "password"} autoComplete={needsSetup ? "new-password" : "current-password"} value={password} onChange={event => setPassword(event.target.value)} className={controlClass + " pr-16"} /><button type="button" className="absolute top-1/2 right-3 -translate-y-1/2 text-sm font-semibold text-primary" onClick={() => setShowPassword(value => !value)}>{showPassword ? "Hide" : "Show"}</button></div></label>{needsSetup ? <label className="block"><span className="mb-1.5 block text-sm font-medium">Confirm password</span><input required={true} type={showPassword ? "text" : "password"} autoComplete="new-password" value={confirm} onChange={event => setConfirm(event.target.value)} className={controlClass} /></label> : null}{error ? <p className="text-sm text-danger" role="alert">{error}</p> : null}<button type="submit" disabled={pending} className="min-h-12 rounded-md bg-action py-3 font-semibold text-on-primary hover:bg-action-deep disabled:opacity-60">{pending ? "Saving…" : needsSetup ? "Create login" : "Sign in"}</button></form></div></main></div>;
}
function Cabinet({
  onSignOut,
  actor
}) {
  const advisorDesk = actor?.role === "advisor";
  const menu = advisorDesk ? ADVISOR_MENU : DESK_MENU;
  const [tab, setTab] = useState(advisorDesk ? "pipeline-leads" : "dashboard");
  const [emailFocus, setEmailFocus] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [notice, setNotice] = useState("");
  const [mailReady, setMailReady] = useState(true);
  async function refresh() {
    const next = await listApplications();
    setRows(next);
    setSelectedId(current => current && next.some(row => row.id === current) ? current : next[0]?.id ?? null);
  }
  useEffect(() => {
    if (advisorDesk) return;
    refresh().catch(() => setError("Applications could not be loaded."));
    getMailSetup().then(setup => setMailReady(Boolean(setup.hasSmtpKey && setup.mailFrom))).catch(() => setMailReady(false));
  }, []);
  useEffect(() => {
    let stopped = false;
    const run = () => {
      if (stopped || document.visibilityState === "hidden") return;
      pulseDeskSync().then(result => {
        if (!stopped && result && !result.skipped) window.dispatchEvent(new Event("desk-mail-sync"));
      }).catch(() => undefined);
    };
    const first = window.setTimeout(run, 3000);
    const timer = window.setInterval(run, 60_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") run();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      window.clearTimeout(first);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  const stats = useMemo(() => {
    const list = rows ?? [];
    return {
      total: list.length,
      pending: list.filter(row => row.status === "pending").length,
      approved: list.filter(row => row.status === "approved").length,
      hold: list.filter(row => row.status === "hold").length
    };
  }, [rows]);
  const applications = rows ?? [];
  const clients = applications.filter(row => row.status === "approved");
  const visible = applications.filter(row => filter === "all" || row.status === filter);
  const selected = visible.find(row => row.id === selectedId) ?? null;
  async function signOut() {
    await adminLogout();
    onSignOut();
  }
  async function removeApplication(id) {
    if (!window.confirm("Remove this client? The application, investments, and invoices will be deleted. No email will be sent.")) return;
    setError("");
    setNotice("");
    try {
      await deleteApplication({
        data: {
          id
        }
      });
      setNotice("Client removed. The application, investments, and invoices were deleted. No email was sent.");
      await refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The application could not be removed.");
    }
  }
  function noteApproval(email, mode, already, portal = true) {
    setNotice(already ? `Letter sent to ${email}.` : portal ? `Sign-in created for ${email}. ${mode === "advisor" ? "Sent from the advisor." : "Transactional email sent."}` : `Approved ${email}. No portal sign-in. Sent from the advisor.`);
    void refresh();
  }
  async function updateStatus(id, status, silent = false) {
    setError("");
    setNotice("");
    try {
      const result = await setApplicationStatus({
        data: {
          id,
          status,
          silent
        }
      });
      if (silent && status === "approved") setNotice(result.assisted ? "Approved. No portal sign-in. No email was sent." : `Approved. Sign-in is active for ${result.loginEmail}. No email was sent.`);
      else if (result.assisted) setNotice(status === "approved" ? "Approved. No portal sign-in. No email was sent." : "Status updated. No email was sent.");
      else if (result.loginEmail) setNotice(`Sign-in created for ${result.loginEmail}.`);
      else if (status !== "approved") setNotice("Investor sign-in removed.");
      await refresh();
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Could not update this application.");
    }
  }
  return <PhoneProvider canManage={!advisorDesk}><div className="min-h-screen"><SiteHeader eyebrow={advisorDesk ? actor.advisorName || "Advisor desk" : "Operations desk"} action={<button type="button" className={headerActionClass} onClick={() => void signOut()}>Sign out</button>} /><div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[220px_1fr]"><div className="hidden lg:block"><DeskNav tab={tab} menu={menu} onSelect={setTab} /></div><div className="min-w-0"><div className="mb-4 lg:hidden"><button type="button" className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-border bg-surface px-3" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(true)}><span className="text-sm font-semibold text-primary">{menu.flatMap(group => group.items).find(item => item.id === tab)?.label}</span><Menu className="size-5 text-primary" aria-hidden="true" /></button></div>{menuOpen ? <div className="fixed inset-0 z-40 lg:hidden"><button type="button" className="absolute inset-0 bg-primary/30" aria-label="Close menu" onClick={() => setMenuOpen(false)} /><div className="absolute inset-y-0 left-0 w-[min(100%,280px)] overflow-y-auto bg-surface p-4 shadow-xl"><div className="mb-4 flex items-center justify-between"><p className="text-sm font-semibold text-primary">Desk</p><button type="button" className="flex size-11 items-center justify-center rounded-lg border border-border" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X className="size-5" /></button></div><DeskNav tab={tab} menu={menu} onSelect={id => {
              setTab(id);
              setMenuOpen(false);
            }} /></div></div> : null}{mailReady ? null : <p className="mb-4 rounded-md border border-border bg-surface px-4 py-3 text-sm text-fg">Mail is not sending yet. Open Settings and save the SMTP2GO API key and the transactional from address.</p>}{error ? <p className="mb-4 text-sm text-danger">{error}</p> : null}{notice ? <p className="mb-4 text-sm text-fg">{notice}</p> : null}{tab === "dashboard" ? <section><h1 className="text-3xl font-semibold">Dashboard</h1><p className="mt-2 text-fg">Investor applications waiting on the compliance desk.</p><div className="mt-6 grid gap-3 sm:grid-cols-3"><Stat label="Submitted" value={stats.total} /><Stat label="Pending" value={stats.pending} /><Stat label="Approved" value={stats.approved} /></div><h2 className="mt-8 text-lg font-semibold text-primary">Latest submissions</h2><ApplicationTable rows={(rows ?? []).slice(0, 5)} selectedId={selectedId} onSelect={id => {
            setSelectedId(id);
            const row = (rows ?? []).find(item => item.id === id);
            setTab(row?.status === "approved" ? "clients" : "applications");
          }} /></section> : tab === "applications" ? <section><h1 className="text-3xl font-semibold">Submitted applications</h1><p className="mt-2 text-fg">Select a row to open the full application, including the identity and address documents.</p><div className="mt-4 flex flex-wrap gap-2">{["all", "pending", "approved", "hold"].map(key => <button key={key} type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (filter === key ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setFilter(key)}>{key === "all" ? "All" : key === "hold" ? "On hold" : key[0].toUpperCase() + key.slice(1)}</button>)}</div><ApplicationTable rows={visible} selectedId={selectedId} onSelect={setSelectedId} />{selected ? <ApplicationDetail row={selected} onSaved={() => void refresh()} onStatus={(status, silent) => updateStatus(selected.id, status, silent)} onMailed={(email, mode, already) => noteApproval(email, mode, already)} onRemove={() => void removeApplication(selected.id)} /> : null}</section> : tab === "pipeline-leads" ? <PipelineLeadsPanel lockedAdvisorId={advisorDesk ? actor.advisorId : ""} /> : tab === "pipeline-opens" ? <IntroOpensPanel onApplication={lead => {
            setEmailFocus({
              lead,
              kind: "promo"
            });
            setTab("leads");
          }} /> : tab === "pipeline-assisted" ? <IntroOpensPanel assistedOnly onOpenSection={setTab} onApplication={lead => {
            setEmailFocus({
              lead,
              kind: "promo"
            });
            setTab("leads");
          }} /> : tab === "clients" ? <ClientsPanel rows={clients} onRefresh={() => refresh()} onStatus={(id, status, silent) => updateStatus(id, status, silent)} onMailed={noteApproval} onRemove={id => void removeApplication(id)} /> : tab === "investments" ? <RatesAndPromo /> : tab === "brokered" ? <BrokeredOffersPanel /> : tab === "funding" ? <FundingDesk /> : tab === "active" ? <ActiveCdsDesk /> : tab === "invoices" ? <InvoicesDesk /> : tab === "transactions" ? <TransactionsDesk /> : tab === "advisors" ? <AdvisorsPanel /> : tab === "phone" ? <DeskPhone /> : tab === "inbox" ? <InboxPanel lockedAdvisorId={advisorDesk ? actor.advisorId : ""} /> : tab === "leads" ? <LeadsPanel focus={emailFocus} lockedAdvisorId={advisorDesk ? actor.advisorId : ""} onFocusUsed={() => setEmailFocus(null)} /> : tab === "mail-status" ? <MailStatusPanel /> : tab === "sent" ? <SentMailPanel locked={advisorDesk} /> : tab === "emails" ? <EmailsPanel /> : tab === "settings-lead-emails" ? <LeadLetterSettings /> : tab === "settings-presets" ? <InvoicePresetsSettings /> : tab === "settings-logos" ? <SettingsPanel section="logos" /> : tab === "settings-appearance" ? <SettingsPanel section="appearance" /> : tab === "settings-misc" ? <SettingsPanel section="misc" /> : <SettingsPanel section="general" />}</div></div></div></PhoneProvider>;
}
function LetterPreview({
  html,
  title,
  height = "h-[640px]",
  meta
}) {
  const frame = useRef(null);
  const head = useRef(null);
  const [status, setStatus] = useState("");
  return <div className="mt-2 overflow-hidden rounded-xl border border-border bg-[#e8e8e8] shadow-sm">
    <div className="border-b border-border bg-white px-5 py-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold tracking-widest text-[#8c8c8c] uppercase">Letter preview</p>
        <button type="button" className="min-h-9 rounded-md border border-border px-3 text-sm font-semibold text-primary" onClick={() => void copyLetterImage(frame.current, setStatus, head.current)}>Copy screenshot</button>
      </div>
      {status ? <p className="mt-2 text-sm text-fg">{status}</p> : null}
      {meta ? <div ref={head}>{meta}</div> : null}
    </div>
    <iframe ref={frame} title={title || "Letter preview"} sandbox="allow-same-origin" className={height + " w-full bg-[#f2f5f8]"} srcDoc={html} />
  </div>;
}
async function copyLetterImage(frame, setStatus, head) {
  setStatus("Copying…");
  let restore = () => {};
  try {
    const doc = frame?.contentDocument;
    const root = doc?.body;
    if (!root) throw new Error("The preview is not ready.");
    restore = await inlineLetterImages(root);
    const width = Math.max(frame.clientWidth, root.clientWidth, 320);
    const height = Math.max(root.scrollHeight, doc.documentElement.scrollHeight);
    const { default: html2canvas } = await import("html2canvas");
    const letter = await html2canvas(root, {
      foreignObjectRendering: true,
      backgroundColor: "#f2f5f8",
      scale: 2,
      width,
      height,
      windowWidth: width,
      windowHeight: height,
      x: 0,
      y: 0,
      useCORS: true,
      scrollX: 0,
      scrollY: 0
    });
    const header = head ? await html2canvas(head, {
      backgroundColor: "#ffffff",
      scale: 2,
      width,
      windowWidth: width,
      useCORS: true
    }) : null;
    const canvas = document.createElement("canvas");
    canvas.width = letter.width;
    canvas.height = letter.height + (header ? header.height : 0);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not make the image.");
    if (header) context.drawImage(header, 0, 0, letter.width, header.height);
    context.drawImage(letter, 0, header ? header.height : 0);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Could not make the image.");
    if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") throw new Error("Copy the image from an HTTPS address. This page is not a secure page.");
    await navigator.clipboard.write([new ClipboardItem({
      "image/png": blob
    })]);
    setStatus("Screenshot copied.");
  } catch (caught) {
    setStatus(caught instanceof Error && caught.message ? caught.message : "Could not copy the screenshot.");
  } finally {
    restore();
  }
}
async function inlineLetterImages(root) {
  const images = [...root.querySelectorAll("img")];
  const saved = images.map(img => [img, img.getAttribute("src")]);
  await Promise.all(images.map(async img => {
    try {
      const src = img.currentSrc || img.src;
      if (!src || src.startsWith("data:")) return;
      const local = letterImageUrl(src);
      const response = await fetch(local, { credentials: "same-origin" });
      if (!response.ok) return;
      const blob = await response.blob();
      const encoded = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => resolve("");
        reader.readAsDataURL(blob);
      });
      if (!encoded) return;
      img.setAttribute("src", encoded);
      if (img.decode) await img.decode().catch(() => undefined);
    } catch {
      return;
    }
  }));
  return () => {
    saved.forEach(([img, src]) => {
      if (src == null) img.removeAttribute("src");
      else img.setAttribute("src", src);
    });
  };
}
function letterImageUrl(src) {
  try {
    const url = new URL(src, window.location.href);
    if (url.pathname === "/email-logo") return `${window.location.origin}/email-logo${url.search}`;
  } catch {
    return src;
  }
  return src;
}
function EmailsPanel() {
  const [advisors, setAdvisors] = useState([]);
  const [signatureId, setSignatureId] = useState("");
  const [audience, setAudience] = useState("all");
  const [origin, setOrigin] = useState("");
  const brand = useBrand();
  const [emailStyles, setEmailStyles] = useState({ advisor: "classic", transactional: "classic", font: "style", buttonText: "", headerText: "", colors: { ...DEFAULT_EMAIL_COLORS }, trust: DEFAULT_TRUST_BLOCKS });
  const [styleStatus, setStyleStatus] = useState("");
  const signature = advisors.find(item => item.id === signatureId) ?? advisors[0];
  const templates = templateCatalog(brand.companyName, brand.emailLogo, brand.publicDomain || origin, signature, brand.companyPhone, emailStyles).filter(item => audience === "all" || item.audience === audience);
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);
  useEffect(() => {
    getEmailStyles().then(setEmailStyles).catch(() => undefined);
  }, []);
  function chooseStyle(key, value) {
    const next = { ...emailStyles, [key]: value };
    setEmailStyles(next);
    setStyleStatus("Saving…");
    saveEmailStyles({ data: next }).then(() => setStyleStatus("Saved.")).catch(() => setStyleStatus("Could not save the letter style."));
  }
  function chooseColor(id, value) {
    const next = { ...emailStyles, colors: { ...emailStyles.colors, [id]: value } };
    setEmailStyles(next);
    setStyleStatus("Saving…");
    saveEmailStyles({ data: next }).then(() => setStyleStatus("Saved.")).catch(() => setStyleStatus("Could not save the letter colors."));
  }
  function resetColors() {
    const next = { ...emailStyles, buttonText: "", headerText: "", colors: { ...DEFAULT_EMAIL_COLORS } };
    setEmailStyles(next);
    setStyleStatus("Saving…");
    saveEmailStyles({ data: next }).then(() => setStyleStatus("Email colors reset.")).catch(() => setStyleStatus("Could not save the letter colors."));
  }
  function chooseTrust(index, key, value) {
    const trust = (emailStyles.trust || DEFAULT_TRUST_BLOCKS).map((block, item) => item === index ? { ...block, [key]: value } : block);
    const next = { ...emailStyles, trust };
    setEmailStyles(next);
    setStyleStatus("Saving…");
    saveEmailStyles({ data: next }).then(() => setStyleStatus("Saved.")).catch(() => setStyleStatus("Could not save the trust blocks."));
  }
  function resetTrust() {
    const next = { ...emailStyles, trust: DEFAULT_TRUST_BLOCKS };
    setEmailStyles(next);
    setStyleStatus("Saving…");
    saveEmailStyles({ data: next }).then(() => setStyleStatus("Trust blocks restored.")).catch(() => setStyleStatus("Could not save the trust blocks."));
  }
  useEffect(() => {
    listAdvisors().then(people => {
      setAdvisors(people);
      setSignatureId(current => current || people[people.length - 1]?.id || "");
    }).catch(() => void 0);
  }, []);
  return <section><h1 className="text-3xl font-semibold">Email templates</h1><p className="mt-2 max-w-2xl text-fg">Client letters are email. Desk copies of those steps are sent to Telegram. Lead letters sign off with the advisor you select.</p><label className="mt-4 block max-w-md text-sm"><span className="font-semibold text-primary">Signature</span><select className={`${controlClass} mt-1`} value={signature?.id ?? ""} onChange={event => setSignatureId(event.target.value)}>{advisors.length === 0 ? <option value="">No advisors yet</option> : null}{advisors.map(item => <option key={item.id} value={item.id}>{item.name}{item.role ? ` · ${item.role}` : ""}{item.email ? ` · ${item.email}` : ""}</option>)}</select></label><div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="block text-sm"><span className="font-semibold text-primary">Advisor letters</span><select className={`${controlClass} mt-1`} value={emailStyles.advisor} onChange={event => chooseStyle("advisor", event.target.value)}>{EMAIL_STYLES.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select><span className="mt-1 block text-xs text-fg">{EMAIL_STYLES.find(item => item.id === emailStyles.advisor)?.note}</span></label><label className="block text-sm"><span className="font-semibold text-primary">Transactional notes</span><select className={`${controlClass} mt-1`} value={emailStyles.transactional} onChange={event => chooseStyle("transactional", event.target.value)}>{EMAIL_STYLES.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select><span className="mt-1 block text-xs text-fg">{EMAIL_STYLES.find(item => item.id === emailStyles.transactional)?.note}</span></label><label className="block text-sm sm:col-span-2"><span className="font-semibold text-primary">Email body font</span><select className={`${controlClass} mt-1`} value={emailStyles.font || "style"} onChange={event => chooseStyle("font", event.target.value)}>{EMAIL_FONTS.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select><span className="mt-1 block text-xs text-fg">Used for the letter text. Match the letter style keeps Arial, or Georgia on Letterhead and Counsel.</span></label></div><div className="mt-4 grid max-w-3xl gap-3 sm:grid-cols-2">{EMAIL_COLOR_FIELDS.map(field => <ColorSetting key={field.id} label={field.label} value={emailStyles.colors?.[field.id] || DEFAULT_EMAIL_COLORS[field.id]} onChange={value => chooseColor(field.id, value)} />)}<div><ColorSetting label="Header text" value={emailStyles.headerText || "#ffffff"} onChange={value => chooseStyle("headerText", value)} /><button type="button" className="mt-1 text-xs font-semibold text-primary" onClick={() => chooseStyle("headerText", "")}>Use automatic header text</button></div><div><ColorSetting label="Button text" value={emailStyles.buttonText || "#ffffff"} onChange={value => chooseStyle("buttonText", value)} /><button type="button" className="mt-1 text-xs font-semibold text-primary" onClick={() => chooseStyle("buttonText", "")}>Use automatic button text</button></div></div><button type="button" className="mt-3 text-sm font-semibold text-primary" onClick={resetColors}>Reset email colors</button><div className="mt-6 max-w-3xl"><h2 className="text-lg font-semibold text-primary">Trust blocks</h2><p className="mt-1 text-sm text-fg">These three cards sit above the help bar. Each heading stays on the top row and each paragraph on the row below.</p><div className="mt-3 grid gap-4">{(emailStyles.trust || DEFAULT_TRUST_BLOCKS).map((block, index) => <div key={index} className="grid gap-2 rounded-md border border-border p-3"><label className="block text-sm"><span className="font-semibold text-primary">Heading {index + 1}</span><input className={`${controlClass} mt-1`} value={block.title} onChange={event => chooseTrust(index, "title", event.target.value)} /></label><label className="block text-sm"><span className="font-semibold text-primary">Text {index + 1}</span><textarea className={`${controlClass} mt-1 min-h-20`} value={block.body} onChange={event => chooseTrust(index, "body", event.target.value)} /></label></div>)}</div><button type="button" className="mt-3 text-sm font-semibold text-primary" onClick={resetTrust}>Restore trust block text</button></div><p className="mt-1 max-w-2xl text-xs text-fg">A color left at its starting value follows the letter style. Header text covers the company name, Member FDIC, and the other words in the colored header. Button text and header text stay automatic until you pick a color.</p>{styleStatus ? <p className="mt-2 text-sm text-fg">{styleStatus}</p> : null}<div className="mt-4 flex flex-wrap gap-2">{["all", "client", "admin"].map(key => <button key={key} type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (audience === key ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setAudience(key)}>{key === "all" ? "All" : key === "client" ? "Client" : "Admin"}</button>)}</div><ul className="mt-4 grid gap-4">{templates.map(item => <li key={`${item.step}-${item.audience}`} className="rounded-md border border-border bg-surface px-4 py-3"><p className="text-xs font-semibold uppercase tracking-wide text-action">{item.audience === "admin" ? "Desk" : "Client"} · {item.label}</p><p className="mt-1 font-semibold text-primary">{item.subject}</p><LetterPreview html={item.html} title={item.subject} height="h-[640px]" /></li>)}</ul></section>;
}
var MAIL_STATUS_LABEL = {
  opened: "Opened",
  clicked: "Clicked",
  delivered: "Delivered",
  sent: "Sent",
  bounced: "Bounced",
  complained: "Complained",
  delivery_delayed: "Delayed"
};
function inviteExpiry(expiresAt, usedAt) {
  if (!expiresAt) return "—";
  if (usedAt) return "Used";
  const remaining = new Date(expiresAt).getTime() - Date.now();
  if (!Number.isFinite(remaining) || remaining <= 0) return "Expired";
  const hours = Math.floor(remaining / 36e5);
  const minutes = Math.floor(remaining % 36e5 / 6e4);
  if (hours >= 1) return `Expires in ${hours}h ${minutes}m`;
  return `Expires in ${Math.max(minutes, 1)}m`;
}
function MailStatusPanel() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [query, setQuery] = useState("");
  function load() {
    return listNotifications().then(setRows);
  }
  useEffect(() => {
    load().catch(() => setError("Email status could not be loaded."));
    const onSync = () => {
      load().catch(() => undefined);
    };
    window.addEventListener("desk-mail-sync", onSync);
    return () => window.removeEventListener("desk-mail-sync", onSync);
  }, []);
  async function sync() {
    setPending(true);
    setError("");
    setNotice("");
    try {
      const result = await syncMailStatuses();
      await load();
      setNotice(`Synced ${result.updated} of ${result.checked}. ${result.opened} opened or clicked.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Mail status could not be synced.");
    } finally {
      setPending(false);
    }
  }
  const needle = query.trim().toLowerCase();
  const shown = (rows ?? []).filter(row => {
    if (!needle) return true;
    const status = MAIL_STATUS_LABEL[row.mailStatus] || (row.resendId ? "Waiting" : "Not tracked");
    const delivery = row.delivery === "sent" ? "Sent" : row.delivery === "failed" ? "Failed" : "Logged";
    return [row.recipient, row.subject, row.step, row.link, status, delivery, row.createdAt].join(" ").toLowerCase().includes(needle);
  });
  return <section><div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-semibold">Email status</h1><p className="mt-2 max-w-2xl text-fg">Advisor letters are sent through SMTP2GO, which records when they are opened. Other desk mail still uses Resend. Status refreshes on its own while this desk is open. Use Sync status to check immediately.</p></div><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending} onClick={() => void sync()}>{pending ? "Syncing…" : "Sync status"}</button></div>{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}<label className="mt-4 block max-w-md text-sm"><span className="font-semibold text-primary">Search</span><input className={`${controlClass} mt-1`} value={query} placeholder="Email, subject, or status" onChange={event => setQuery(event.target.value)} /></label><div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface"><table className="w-full min-w-[980px] text-left text-sm"><thead className="border-b border-border text-xs tracking-wide text-primary uppercase"><tr><th className="px-4 py-3 font-semibold">When</th><th className="px-4 py-3 font-semibold">To</th><th className="px-4 py-3 font-semibold">Subject</th><th className="px-4 py-3 font-semibold">Sent</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Opened</th><th className="px-4 py-3 font-semibold">Link</th><th className="px-4 py-3 font-semibold">Expires</th></tr></thead><tbody>{shown.map(row => {
            const opened = row.mailStatus === "opened" || row.mailStatus === "clicked";
            const expiry = inviteExpiry(row.expiresAt, row.usedAt);
            return <tr key={row.id} className="border-b border-border last:border-0"><td className="px-4 py-3 whitespace-nowrap">{row.createdAt} UTC</td><td className="px-4 py-3"><span className="block">{row.recipient}</span><span className="text-xs text-[#8c8c8c]">{row.mailProvider === "telegram" ? "Telegram" : row.audience === "admin" ? "Desk" : "Client"}</span></td><td className="px-4 py-3">{row.subject}</td><td className="px-4 py-3">{row.delivery === "sent" ? "Sent" : row.delivery === "failed" ? "Failed" : "Logged"}</td><td className="px-4 py-3">{MAIL_STATUS_LABEL[row.mailStatus] || (row.resendId ? "Waiting" : "Not tracked")}</td><td className="px-4 py-3">{opened ? <span className="font-semibold text-[#0d6e4f]">Opened</span> : "—"}</td><td className="px-4 py-3">{row.link ? <a className="block max-w-[220px] truncate font-semibold text-action" href={row.link} title={row.link} target="_blank" rel="noreferrer">{row.link.replace(/^https?:\/\/[^/]+/, "")}</a> : "—"}</td><td className={"px-4 py-3 whitespace-nowrap " + (expiry === "Expired" ? "font-semibold text-danger" : "")}>{expiry}</td></tr>;
          })}</tbody></table>{rows && shown.length === 0 ? <p className="px-4 py-6 text-sm text-fg">{needle ? "No emails match that search." : "No emails yet."}</p> : null}</div></section>;
}
function newRowId() {
  try {
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  } catch {
    // A plain http:// address is not a secure context, so randomUUID throws.
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function alignPromoTerms(offer, terms) {
  const allowed = new Set((terms ?? []).map(term => Number(term.months)).filter(month => month > 0));
  return {
    ...offer,
    tiers: offer.tiers.map(tier => ({
      ...tier,
      months: tier.months.filter(month => allowed.has(Number(month)))
    }))
  };
}
function RatesAndPromo() {
  const [terms, setTerms] = useState(null);
  return <div className="grid gap-12"><InvestmentTypesPanel onTerms={setTerms} /><PromoPanel terms={terms} /><CdarsIntroRatesPanel /></div>;
}
function CdarsIntroRatesPanel() {
  const [sheet, setSheet] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    getCdarsIntroRates().then(setSheet).catch(() => setError("CDARS intro rates could not be loaded."));
  }, []);
  function patch(index, key, value) {
    setSheet(current => current ? { ...current, rates: current.rates.map((row, rowIndex) => rowIndex === index ? { ...row, [key]: value } : row) } : current);
  }
  async function save() {
    if (!sheet) return;
    setPending(true);
    setNotice("");
    setError("");
    try {
      setSheet(await saveCdarsIntroRates({ data: sheet }));
      setNotice("CDARS intro rates saved. The introduction email uses this table.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The rates could not be saved.");
    } finally {
      setPending(false);
    }
  }
  return <section><h2 className="text-2xl font-semibold text-primary">CDARS intro rates</h2><p className="mt-2 max-w-2xl text-fg">Shown only on the CDARS introduction email. These are separate from the 1-, 3-, 6-, and 12-month rates used on the CDARS application.</p>{!sheet ? <p className="mt-4 text-sm text-fg">Loading…</p> : <div className="mt-4 grid gap-3">{sheet.rates.map((row, index) => <div key={`${row.months}-${index}`} className="grid gap-3 rounded-md border border-border bg-surface p-3 sm:grid-cols-[140px_160px_auto] sm:items-end"><AdminField label="Months" value={String(row.months)} onChange={value => patch(index, "months", Number(value.replace(/[^\d]/g, "")) || 0)} /><AdminField label="APY" value={row.apy} onChange={value => patch(index, "apy", value)} /><button type="button" className="min-h-11 text-left text-sm font-semibold text-primary" onClick={() => setSheet(current => current ? { ...current, rates: current.rates.filter((_, rowIndex) => rowIndex !== index) } : current)}>Remove</button></div>)}<button type="button" className="text-sm font-semibold text-primary" onClick={() => setSheet(current => current ? { ...current, rates: [...current.rates, { months: 12, apy: "" }] } : current)}>Add term</button><label className="block"><span className="mb-1.5 block text-sm font-medium">Note under the table</span><textarea className={controlClass + " min-h-20"} value={sheet.note} onChange={event => setSheet(current => current ? { ...current, note: event.target.value } : current)} /></label></div>}{error ? <p className="mt-4 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-4 text-sm text-fg">{notice}</p> : null}<button type="button" disabled={pending || !sheet} className="mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary disabled:opacity-60" onClick={() => void save()}>{pending ? "Saving…" : "Save CDARS intro rates"}</button></section>;
}
function BrokeredOffersPanel() {
  const [offers, setOffers] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    getBrokeredOffers().then(setOffers).catch(() => setError("Brokered offers could not be loaded."));
  }, []);
  async function save() {
    setPending(true);
    setNotice("");
    setError("");
    try {
      setOffers(await saveBrokeredOffers({ data: { offers: offers || [] } }));
      setNotice("Brokered offers saved. The Brokered CD email uses this list.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The offers could not be saved.");
    } finally {
      setPending(false);
    }
  }
  return <section><h1 className="text-3xl font-semibold">Brokered CDs</h1><p className="mt-2 max-w-2xl text-fg">Rates from other banks shown on the Brokered CD email. Add a bank or edit one already listed.</p>{!offers ? <p className="mt-4 text-sm text-fg">Loading…</p> : <div className="mt-4"><BrokeredOfferFields offers={offers} onChange={setOffers} /></div>}{error ? <p className="mt-4 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-4 text-sm text-fg">{notice}</p> : null}<button type="button" disabled={pending || !offers} className="mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary disabled:opacity-60" onClick={() => void save()}>{pending ? "Saving…" : "Save brokered offers"}</button></section>;
}
function BrokeredOfferFields({ offers, onChange }) {
  function patch(id, key, value) {
    onChange(offers.map(item => item.id === id ? { ...item, [key]: value } : item));
  }
  return <div className="grid gap-3">{offers.map(offer => <div key={offer.id} className="grid gap-3 rounded-md border border-border bg-surface p-3 sm:grid-cols-3"><AdminField label="Bank" value={offer.bank} onChange={value => patch(offer.id, "bank", value)} /><AdminField label="Badge" value={offer.badge} onChange={value => patch(offer.id, "badge", value)} /><AdminField label="Member line" value={offer.member} onChange={value => patch(offer.id, "member", value)} /><AdminField label="Term" value={offer.term} onChange={value => patch(offer.id, "term", value)} /><AdminField label="Minimum" value={offer.minimum} onChange={value => patch(offer.id, "minimum", value)} /><AdminField label="APY" value={offer.apy} onChange={value => patch(offer.id, "apy", value)} /><button type="button" className="min-h-11 text-left text-sm font-semibold text-primary sm:col-span-3" onClick={() => onChange(offers.filter(item => item.id !== offer.id))}>Remove</button></div>)}<button type="button" className="text-sm font-semibold text-primary" onClick={() => onChange([...offers, { id: `bank-${Date.now().toString(36)}`, badge: "Brokered CD", bank: "", member: "Member FDIC", term: "12 Month CD", minimum: "$100,000 minimum", apy: "" }])}>Add bank</button></div>;
}
function InvestmentTypesPanel({
  onTerms
}) {
  const [draft, setDraft] = useState(null);
  const [terms, setTerms] = useState([]);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    Promise.all([getInvestmentTypes(), getCdTerms()]).then(([next, nextTerms]) => {
      setDraft(next[0] ?? null);
      setTerms(nextTerms);
      onTerms?.(nextTerms);
    }).catch(() => setError("Certificates could not be loaded."));
  }, []);
  function patch(key, value) {
    setDraft(current => current ? {
      ...current,
      [key]: value
    } : current);
  }
  async function save() {
    if (!draft) return;
    setPending(true);
    setNotice("");
    setError("");
    try {
      await saveInvestmentType({
        data: draft
      });
      await saveCdTerms({
        data: terms
      });
      const [next, nextTerms] = await Promise.all([getInvestmentTypes(), getCdTerms()]);
      setDraft(next[0] ?? draft);
      setTerms(nextTerms);
      onTerms?.(nextTerms);
      setNotice("Certificate saved. Promotional offers now use these terms.");
    } catch {
      setError("Could not save this certificate.");
    } finally {
      setPending(false);
    }
  }
  return <section><h1 className="text-3xl font-semibold">Certificates of deposit</h1><p className="mt-2 text-fg">Investors browse these terms when they fund a certificate.</p><div className="mt-6 rounded-lg border border-border bg-surface p-5"><h2 className="text-sm font-semibold tracking-widest text-primary uppercase">Available terms</h2><div className="mt-4 grid gap-3">{terms.map(term => <div key={term.id} className="grid gap-3 rounded-md border border-border p-3 sm:grid-cols-[1fr_120px_auto_auto] sm:items-center"><AdminField label="APY" value={term.apy} onChange={value => setTerms(current => current.map(item => item.id === term.id ? {
            ...item,
            apy: value
          } : item))} /><AdminField label="Months" value={String(term.months)} onChange={value => setTerms(current => current.map(item => item.id === term.id ? {
            ...item,
            months: Number(value) || 0
          } : item))} /><div className="flex min-h-11 items-center gap-2 text-sm font-medium"><input type="checkbox" checked={term.featured} onChange={event => {
              const featured = event.currentTarget.checked;
              setTerms(current => current.map(item => item.id === term.id ? {
                ...item,
                featured
              } : item));
            }} />Featured</div><button type="button" className="min-h-11 text-sm font-semibold text-primary" onClick={() => setTerms(current => current.filter(item => item.id !== term.id))}>Remove</button></div>)}</div><button type="button" className="mt-4 text-sm font-semibold text-primary" onClick={() => setTerms(current => [...current, {
        id: newRowId(),
        apy: "",
        months: 12,
        featured: false
      }])}>Add term</button></div>{draft ? <div className="mt-6 grid gap-4 lg:grid-cols-2"><div className="rounded-lg border border-border bg-surface p-5"><h2 className="text-sm font-semibold tracking-widest text-primary uppercase">Certificate overview</h2><div className="mt-4 grid gap-4"><AdminField label="Issuer" value={draft.issuer} onChange={value => patch("issuer", value)} /><AdminField label="Structure" value={draft.structure} onChange={value => patch("structure", value)} /></div></div><div className="rounded-lg border border-border bg-surface p-5"><h2 className="text-sm font-semibold tracking-widest text-primary uppercase">Key terms</h2><div className="mt-4 grid gap-4"><AdminField label="Minimum investment" value={draft.minimumInvestment} onChange={value => patch("minimumInvestment", value)} /></div></div><label className="block rounded-lg border border-border bg-surface p-5 lg:col-span-2"><span className="mb-1.5 block text-sm font-medium">Capital protection</span><textarea className={controlClass + " min-h-24"} value={draft.capitalProtection} onChange={event => patch("capitalProtection", event.target.value)} /></label></div> : null}{error ? <p className="mt-4 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-4 text-sm text-fg">{notice}</p> : null}<button type="button" disabled={pending || !draft} className="mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary hover:bg-action-deep disabled:opacity-60" onClick={() => void save()}>{pending ? "Saving…" : "Save"}</button></section>;
}
function PromoPanel({
  terms
}) {
  const [offer, setOffer] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [bonusDraft, setBonusDraft] = useState({});
  const termsRef = useRef(terms);
  termsRef.current = terms;
  useEffect(() => {
    getPromo().then(next => setOffer(termsRef.current ? alignPromoTerms(next, termsRef.current) : next)).catch(() => setError("The promotional offer could not be loaded."));
  }, []);
  useEffect(() => {
    if (!terms) return;
    setOffer(current => current ? alignPromoTerms(current, terms) : current);
  }, [terms]);
  function patchOffer(key, value) {
    setOffer(current => current ? {
      ...current,
      [key]: value
    } : current);
  }
  function patchTier(id, patch) {
    setOffer(current => current ? {
      ...current,
      tiers: current.tiers.map(tier => tier.id === id ? {
        ...tier,
        ...patch
      } : tier)
    } : current);
  }
  function toggleMonth(tier, month) {
    const months = tier.months.includes(month) ? tier.months.filter(item => item !== month) : [...tier.months, month].sort((a, b) => a - b);
    patchTier(tier.id, {
      months
    });
  }
  function setBonus(id, value) {
    if (!/^\d*\.?\d*$/.test(value)) return;
    setBonusDraft(current => ({
      ...current,
      [id]: value
    }));
    if (value === "" || value === ".") return;
    const parsed = Number(value);
    if (Number.isFinite(parsed)) patchTier(id, {
      bonusPercent: parsed
    });
  }
  async function save() {
    if (!offer) return;
    setPending(true);
    setNotice("");
    setError("");
    try {
      const tiers = offer.tiers.map(tier => {
        const text = bonusDraft[tier.id];
        if (text == null) return tier;
        const parsed = Number(text);
        if (text === "" || text === "." || !Number.isFinite(parsed)) throw new Error("Enter a bonus percent, such as 0.75.");
        return {
          ...tier,
          bonusPercent: parsed
        };
      });
      await savePromo({
        data: {
          ...offer,
          tiers
        }
      });
      setBonusDraft({});
      setOffer(alignPromoTerms(await getPromo(), terms ?? []));
      setNotice("Promotional offer saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the promotional offer.");
    } finally {
      setPending(false);
    }
  }
  function addBand() {
    if (!terms || terms.length === 0) {
      setNotice("");
      setError("Add a certificate term above and save it before creating a promotional offer.");
      return;
    }
    setError("");
    setOffer(current => current ? {
      ...current,
      tiers: [...current.tiers, {
        id: newRowId(),
        minAmount: 100000,
        maxAmount: 174999,
        bonusPercent: 0.75,
        months: []
      }]
    } : current);
  }
  if (!offer) return <p className="text-sm text-fg">{error || "Opening the promotional offer…"}</p>;
  return <section><h2 className="text-2xl font-semibold text-primary">Promotional offers</h2><p className="mt-2 text-fg">Set the offer copy, dates, and which certificate terms earn a bonus at each amount.</p><div className="mt-6 grid gap-4 lg:grid-cols-2"><label className="block lg:col-span-2"><span className="mb-1.5 block text-sm font-medium">Introduction</span><textarea className={controlClass + " min-h-24"} value={offer.intro} onChange={event => patchOffer("intro", event.target.value)} /></label><AdminField label="Protection line" value={offer.protection} onChange={value => patchOffer("protection", value)} /><div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className="mb-1.5 block text-sm font-medium">Starts</span><input className={controlClass} type="date" value={offer.startsOn} onChange={event => patchOffer("startsOn", event.target.value)} /></label><label className="block"><span className="mb-1.5 block text-sm font-medium">Ends</span><input className={controlClass} type="date" value={offer.endsOn} onChange={event => patchOffer("endsOn", event.target.value)} /></label></div><label className="block lg:col-span-2"><span className="mb-1.5 block text-sm font-medium">Fine print</span><textarea className={controlClass + " min-h-20"} value={offer.finePrint} onChange={event => patchOffer("finePrint", event.target.value)} /></label></div><div className="mt-6 grid gap-4">{offer.tiers.map((tier, index) => <div key={tier.id} className="rounded-lg border border-border bg-surface p-4"><div className="grid gap-3 sm:grid-cols-[1fr_1fr_140px_auto] sm:items-end"><AdminField label="Minimum" value={String(tier.minAmount)} onChange={value => patchTier(tier.id, {
            minAmount: Number(value) || 0
          })} /><AdminField label="Maximum" value={tier.maxAmount == null ? "" : String(tier.maxAmount)} onChange={value => patchTier(tier.id, {
            maxAmount: value.trim() === "" ? null : Number(value) || 0
          })} /><AdminField label="Bonus %" value={bonusDraft[tier.id] ?? String(tier.bonusPercent)} onChange={value => setBonus(tier.id, value)} /><button type="button" className="min-h-11 text-sm font-semibold text-primary" onClick={() => setOffer({
            ...offer,
            tiers: offer.tiers.filter(item => item.id !== tier.id)
          })}>Remove</button></div><p className="mt-3 text-sm font-medium">Current terms for band {index + 1}</p><div className="mt-2 flex flex-wrap gap-3">{!terms ? <p className="text-sm text-fg">Loading certificate terms…</p> : terms.length === 0 ? <p className="text-sm text-fg">No certificate terms yet. Add one above and save the certificate.</p> : terms.map(term => <label key={term.id} className="inline-flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={tier.months.map(Number).includes(Number(term.months))} onChange={() => toggleMonth(tier, Number(term.months))} />{term.months}-month</label>)}</div><p className="mt-1 text-xs text-fg">Only the terms listed above can be used. Leave maximum empty for an open-ended band, such as $500,000+.</p></div>)}</div>{offer.tiers.length === 0 ? <p className="mt-6 text-sm text-fg">No amount bands yet. Add one, then tick the current certificate terms.</p> : null}<button type="button" className="mt-4 text-sm font-semibold text-primary" onClick={addBand}>Add amount band</button>{error ? <p className="mt-4 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-4 text-sm text-fg">{notice}</p> : null}<button type="button" disabled={pending} className="mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary disabled:opacity-60" onClick={() => void save()}>{pending ? "Saving…" : "Save offer"}</button></section>;
}
function DeskLoginSettings() {
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setPending(true);
    try {
      await saveDeskLogin({
        data: {
          email,
          currentPassword,
          newPassword
        }
      });
      setCurrentPassword("");
      setNewPassword("");
      setNotice("Desk login updated.");
    } catch {
      setError("Could not update the desk login. Check the current password.");
    } finally {
      setPending(false);
    }
  }
  return <form className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4" onSubmit={event => void onSubmit(event)}><h2 className="text-lg font-semibold text-primary">Desk login</h2><p className="mt-1 text-sm text-fg">Change the email and password for this desk. Leave the new password blank to keep the current one.</p><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Desk email</span><input required={true} type="email" className={controlClass} value={email} onChange={event => setEmail(event.target.value)} /></label><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Current password</span><input required={true} type="password" autoComplete="current-password" className={controlClass} value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} /></label><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">New password</span><input type="password" autoComplete="new-password" className={controlClass} value={newPassword} onChange={event => setNewPassword(event.target.value)} /></label>{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}<button type="submit" disabled={pending} className="mt-4 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60">{pending ? "Saving…" : "Update desk login"}</button></form>;
}
function AdminField({
  label,
  value,
  onChange
}) {
  return <label className="block"><span className="mb-1.5 block text-sm font-medium">{label}</span><input className={controlClass} value={value} onChange={event => onChange(event.target.value)} /></label>;
}
function SettingsPanel({
  section
}) {
  const brand = useBrand();
  const [logo, setLogo] = useState(brand.logo);
  const [favicon, setFavicon] = useState(brand.favicon);
  const [companyName, setCompanyName] = useState(brand.companyName);
  const [companyPhone, setCompanyPhone] = useState(brand.companyPhone);
  const [companyAddress, setCompanyAddress] = useState(brand.companyAddress);
  const [cloudflareCode, setCloudflareCode] = useState(brand.cloudflareCode);
  const [cover, setCover] = useState(brand.cover);
  const [socialBanner, setSocialBanner] = useState(brand.socialBanner);
  const [emailLogo, setEmailLogo] = useState(brand.emailLogo);
  const [footerLogo, setFooterLogo] = useState(brand.footerLogo);
  const [pdfLogo, setPdfLogo] = useState(brand.pdfLogo);
  const [footerText, setFooterText] = useState(brand.footerText);
  const [backupEmail, setBackupEmail] = useState(brand.backupEmail);
  const [publicDomain, setPublicDomain] = useState(brand.publicDomain);
  const [colorAction, setColorAction] = useState(brand.colorAction);
  const [colorActionText, setColorActionText] = useState(brand.colorActionText || "#ffffff");
  const [colorHeading, setColorHeading] = useState(brand.colorHeading);
  const [colorText, setColorText] = useState(brand.colorText);
  const [colorLabel, setColorLabel] = useState(brand.colorLabel);
  const [colorBorder, setColorBorder] = useState(brand.colorBorder);
  const [colorBackground, setColorBackground] = useState(brand.colorBackground);
  const [pageBackground, setPageBackground] = useState(brand.pageBackground);
  const [wantImage, setWantImage] = useState(Boolean(brand.pageBackground?.startsWith("data:image/")));
  const [lastBackupAt, setLastBackupAt] = useState(brand.lastBackupAt);
  const [backupPending, setBackupPending] = useState(false);
  const [restorePending, setRestorePending] = useState(false);
  const [resendKey, setResendKey] = useState("");
  const [mailFrom, setMailFrom] = useState("");
  const [keyHint, setKeyHint] = useState("");
  const [hasKey, setHasKey] = useState(false);
  const [smtpKey, setSmtpKey] = useState("");
  const [smtpHint, setSmtpHint] = useState("");
  const [hasSmtpKey, setHasSmtpKey] = useState(false);
  const [smtpPending, setSmtpPending] = useState(false);
  const [shortKey, setShortKey] = useState("");
  const [shortHint, setShortHint] = useState("");
  const [hasShortKey, setHasShortKey] = useState(false);
  const [shortDomain, setShortDomain] = useState("");
  const [shortPending, setShortPending] = useState(false);
  const [telegramToken, setTelegramToken] = useState("");
  const [telegramChat, setTelegramChat] = useState("");
  const [telegramHint, setTelegramHint] = useState("");
  const [hasTelegram, setHasTelegram] = useState(false);
  const [telegramEnabled, setTelegramEnabled] = useState(true);
  const [telegramChats, setTelegramChats] = useState([]);
  const [backupSchedule, setBackupSchedule] = useState(true);
  const [statusWatch, setStatusWatch] = useState(true);
  const [cloudEnabled, setCloudEnabled] = useState(false);
  const [cloudProvider, setCloudProvider] = useState("r2");
  const [cloudRegion, setCloudRegion] = useState("");
  const [cloudBucket, setCloudBucket] = useState("");
  const [cloudEndpoint, setCloudEndpoint] = useState("");
  const [cloudAccess, setCloudAccess] = useState("");
  const [cloudSecret, setCloudSecret] = useState("");
  const [cloudAccessHint, setCloudAccessHint] = useState("");
  const [cloudSecretHint, setCloudSecretHint] = useState("");
  const [hasCloudKeys, setHasCloudKeys] = useState(false);
  const [cloudPending, setCloudPending] = useState(false);
  const [telegramPending, setTelegramPending] = useState(false);
  const [perfexUrl, setPerfexUrl] = useState("");
  const [perfexToken, setPerfexToken] = useState("");
  const [perfexHint, setPerfexHint] = useState("");
  const [hasPerfexToken, setHasPerfexToken] = useState(false);
  const [perfexPending, setPerfexPending] = useState(false);
  const [mailPending, setMailPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    setLogo(brand.logo);
    setFavicon(brand.favicon);
    setCompanyName(brand.companyName);
    setCompanyPhone(brand.companyPhone);
    setCompanyAddress(brand.companyAddress);
    setCloudflareCode(brand.cloudflareCode);
    setCover(brand.cover);
    setSocialBanner(brand.socialBanner);
    setEmailLogo(brand.emailLogo);
    setFooterLogo(brand.footerLogo);
    setPdfLogo(brand.pdfLogo);
    setFooterText(brand.footerText);
    setBackupEmail(brand.backupEmail);
    setPublicDomain(brand.publicDomain);
    setColorAction(brand.colorAction);
    setColorActionText(brand.colorActionText || "#ffffff");
    setColorHeading(brand.colorHeading);
    setColorText(brand.colorText);
    setColorLabel(brand.colorLabel);
    setColorBorder(brand.colorBorder);
    setColorBackground(brand.colorBackground);
    setPageBackground(brand.pageBackground);
    setWantImage(Boolean(brand.pageBackground?.startsWith("data:image/")));
    setLastBackupAt(brand.lastBackupAt);
  }, [brand.logo, brand.favicon, brand.companyName, brand.companyPhone, brand.companyAddress, brand.cloudflareCode, brand.cover, brand.socialBanner, brand.emailLogo, brand.footerLogo, brand.pdfLogo, brand.footerText, brand.backupEmail, brand.publicDomain, brand.lastBackupAt, brand.colorAction, brand.colorActionText, brand.colorHeading, brand.colorText, brand.colorLabel, brand.colorBorder, brand.colorBackground, brand.pageBackground]);
  useEffect(() => {
    getMailSetup().then(setup => {
      setMailFrom(setup.mailFrom);
      setKeyHint(setup.keyHint);
      setHasKey(setup.hasKey);
      setSmtpHint(setup.smtpKeyHint);
      setHasSmtpKey(setup.hasSmtpKey);
      setShortHint(setup.shortKeyHint || "");
      setHasShortKey(Boolean(setup.hasShortKey));
      setShortDomain(setup.shortDomain || "");
      setTelegramHint(setup.telegramHint);
      setTelegramChat(setup.telegramChat);
      setHasTelegram(setup.hasTelegram);
      setTelegramEnabled(setup.telegramEnabled);
      setBackupSchedule(setup.backupSchedule);
      setStatusWatch(setup.statusWatch);
    }).catch(() => void 0);
    getPerfexSetup().then(setup => {
      setPerfexUrl(setup.url);
      setPerfexHint(setup.tokenHint);
      setHasPerfexToken(setup.hasToken);
    }).catch(() => void 0);
    getCloudSetup().then(setup => {
      setCloudEnabled(setup.enabled);
      setCloudProvider(setup.provider);
      setCloudRegion(setup.region);
      setCloudBucket(setup.bucket);
      setCloudEndpoint(setup.endpoint);
      setCloudAccessHint(setup.accessHint);
      setCloudSecretHint(setup.secretHint);
      setHasCloudKeys(setup.ready);
    }).catch(() => void 0);
  }, []);
  async function onFile(file, kind) {
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }
    const share = kind === "cover" || kind === "socialBanner" || kind === "pageBackground";
    const pdf = kind === "pdfLogo";
    const svg = pdf && (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg"));
    if (!svg && (share || pdf) && file.type !== "image/png" && file.type !== "image/jpeg") {
      setError(pdf ? "Use an SVG, PNG, or JPEG for the PDF logo." : "Use a JPEG or PNG for the cover, social banner, and background.");
      return;
    }
    if (file.size > (share || pdf ? 1e6 : 4e5)) {
      setError(share || pdf ? "Use a JPEG or PNG under 1 MB." : "Use an image under 400 KB.");
      return;
    }
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Could not read that file."));
      reader.readAsDataURL(file);
    });
    if (kind === "logo") setLogo(dataUrl);else if (kind === "favicon") setFavicon(dataUrl);else if (kind === "cover") setCover(dataUrl);else if (kind === "emailLogo") setEmailLogo(dataUrl);else if (kind === "footerLogo") setFooterLogo(dataUrl);else if (kind === "pdfLogo") setPdfLogo(dataUrl);else if (kind === "pageBackground") setPageBackground(dataUrl);else setSocialBanner(dataUrl);
  }
  async function save() {
    setError("");
    setNotice("");
    setPending(true);
    try {
      await setSiteBrand({
        data: {
          logo,
          favicon,
          companyName,
          companyPhone,
          companyAddress,
          cloudflareCode,
          cover,
          socialBanner,
          emailLogo,
          footerLogo,
          pdfLogo,
          footerText,
          backupEmail,
          lastBackupAt,
          publicDomain,
          colorAction,
          colorActionText,
          colorHeading,
          colorText,
          colorLabel,
          colorBorder,
          colorBackground,
          pageBackground
        }
      });
      await brand.refresh();
      setNotice("Settings updated.");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Could not save settings.");
    } finally {
      setPending(false);
    }
  }
  return <section><h1 className="text-3xl font-semibold">{section === "logos" ? "Logos" : section === "appearance" ? "Appearance" : section === "misc" ? "Misc" : "General"}</h1>{section === "general" ? <Fragment><p className="mt-2 text-fg">The company name is used in the header, page titles, emails, and certificates.</p><label className="mt-6 block max-w-md"><span className="mb-1.5 block text-sm font-medium">Company name</span><input className={controlClass} value={companyName} onChange={event => setCompanyName(event.target.value)} /></label><label className="mt-6 block max-w-md"><span className="mb-1.5 block text-sm font-medium">Company phone</span><input className={controlClass} value={companyPhone} placeholder="1-800-000-0000" onChange={event => setCompanyPhone(event.target.value)} /><span className="mt-1 block text-sm text-fg">Shown in the “We’re here to help” bar on client and lead emails.</span></label><label className="mt-6 block max-w-xl"><span className="mb-1.5 block text-sm font-medium">Company address</span><textarea className={controlClass + " min-h-24"} value={companyAddress} placeholder={"123 Market Street\nNew York, NY 10001"} onChange={event => setCompanyAddress(event.target.value)} /><span className="mt-1 block text-sm text-fg">Printed on invoices, receipts, and certificate PDFs.</span></label><label className="mt-6 block max-w-md"><span className="mb-1.5 block text-sm font-medium">Public domain</span><input className={controlClass} value={publicDomain} placeholder="https://www.example.com" onChange={event => setPublicDomain(event.target.value)} /><span className="mt-1 block text-sm text-fg">Client emails use this for the Open the investor portal button. Use the public site, not the Vercel address.</span></label><DeskLoginSettings /><div className="mt-6 max-w-xl rounded-lg border border-danger/40 bg-surface p-4"><h2 className="text-lg font-semibold text-primary">Clear database</h2><p className="mt-1 text-sm text-fg">Deletes applications, clients, leads, investments, invoices, active CDs, and notifications. Settings, rates, advisors, and the desk login stay.</p><button type="button" className="mt-3 min-h-11 rounded-md border border-danger px-4 py-2 text-sm font-semibold text-danger" onClick={() => {
          if (!window.confirm("Clear the database? Applications, clients, investments, invoices, active CDs, and notifications will be deleted. This cannot be undone.")) return;
          setError("");
          setNotice("");
          setPending(true);
          clearDatabase().then(() => setNotice("Database cleared. Settings and the desk login were kept.")).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "The database could not be cleared.")).finally(() => setPending(false));
        }}>{pending ? "Clearing…" : "Clear database"}</button></div></Fragment> : null}{section === "misc" ? <Fragment><p className="mt-2 text-fg">Mail delivery, the daily database backup, Perfex lead sync, and site analytics.</p><details className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4" open><summary className="cursor-pointer text-lg font-semibold text-primary">Database backup</summary><p className="mt-2 text-sm text-fg">The zip goes to the Telegram chat{cloudEnabled ? " and to cloud storage" : ""}{backupSchedule ? " every day at 12:00 UTC on the published server" : ""}. It is one file and it is not emailed.{lastBackupAt ? ` Last backup: ${lastBackupAt.replace("T", " ").slice(0, 16)} UTC.` : " No backup has been sent yet."}</p><label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-medium"><input type="checkbox" checked={backupSchedule} onChange={event => {
            const enabled = event.target.checked;
            setBackupSchedule(enabled);
            setDeskSwitch({
              data: {
                key: "backup",
                enabled
              }
            }).catch(() => {
              setBackupSchedule(!enabled);
              setError("Could not save the backup switch.");
            });
          }} />Send a backup every day</label><button type="button" disabled={backupPending} className="mt-3 min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
          setError("");
          setNotice("");
          setBackupPending(true);
          runDatabaseBackup().then(async result => {
            setLastBackupAt(result.at);
            await brand.refresh();
            setNotice(result.cloud === "sent" && result.telegram === "sent" ? "Backup sent to Telegram and cloud storage." : result.cloud === "sent" ? "Backup uploaded to cloud storage." : result.telegram === "sent" ? "Backup sent to Telegram as one file." : result.cloud === "failed" ? result.cloudError || "Cloud storage did not accept the backup." : result.telegram === "failed" ? "Telegram did not accept the backup." : "Save the Telegram bot token and chat id, or turn on cloud storage.");
          }).catch(() => setError("The backup could not be sent.")).finally(() => setBackupPending(false));
        }}>{backupPending ? "Preparing backup…" : "Send backup now"}</button><label className="mt-4 block text-sm"><span className="font-semibold text-primary">Restore a backup</span><input type="file" accept=".zip,.sql,application/zip,text/plain" className={`${controlClass} mt-1`} disabled={restorePending} onChange={event => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            if (!window.confirm("Restore this backup? Current applications, leads, investments, and other saved rows are replaced. The desk login, API keys, and mailbox passwords already on this server stay.")) return;
            setError("");
            setNotice("");
            setRestorePending(true);
            const reader = new FileReader();
            reader.onload = () => {
              const encoded = String(reader.result || "").split(",")[1] || "";
              restoreDatabaseBackup({
                data: {
                  file: encoded
                }
              }).then(result => setNotice(`Backup restored. ${result.statements} rows were loaded.`)).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "The backup could not be restored.")).finally(() => setRestorePending(false));
            };
            reader.onerror = () => {
              setRestorePending(false);
              setError("The backup file could not be read.");
            };
            reader.readAsDataURL(file);
          }} /></label>{restorePending ? <p className="mt-2 text-sm text-fg">Restoring the backup…</p> : null}</details><details className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4" open><summary className="cursor-pointer text-lg font-semibold text-primary">Cloud storage</summary><p className="mt-1 text-sm text-fg">The same daily zip is uploaded to a private backups folder. Pick the service, paste the bucket and keys, save, then test. Nothing else is installed.</p><label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-medium"><input type="checkbox" checked={cloudEnabled} onChange={event => {
            const enabled = event.target.checked;
            setCloudEnabled(enabled);
            setDeskSwitch({
              data: {
                key: "cloud",
                enabled
              }
            }).catch(() => {
              setCloudEnabled(!enabled);
              setError("Could not save the cloud backup switch.");
            });
          }} />Upload each backup to cloud storage</label><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Service</span><select className={controlClass} value={cloudProvider} onChange={event => setCloudProvider(event.target.value)}><option value="r2">Cloudflare R2</option><option value="spaces">DigitalOcean Spaces</option><option value="s3">Amazon S3</option><option value="b2">Backblaze B2</option><option value="wasabi">Wasabi</option><option value="github">Private GitHub repo</option><option value="custom">Other S3-compatible</option></select></label><p className="mt-2 text-sm text-fg">{cloudProvider === "github" ? "Create a private repository. GitHub → Settings → Developer settings → Fine-grained tokens. Give that token Contents: Read and write on this repo only, then paste owner/name and the token." : cloudProvider === "r2" ? "R2 → Manage API tokens → Object Read & Write. Paste the Access Key ID, Secret, Account ID, and bucket name." : cloudProvider === "spaces" ? "Spaces → Create a Space, then API → Spaces keys. The region is the one in the Space URL, such as nyc3." : cloudProvider === "s3" ? "Create an IAM user that can put objects in the bucket, then paste the access key and secret." : cloudProvider === "b2" ? "Buckets → App keys. The region is the one in the endpoint, such as us-west-004." : cloudProvider === "wasabi" ? "Wasabi → Access keys. Use the region shown on the bucket, such as us-east-1." : "Use any store that accepts S3 uploads. The endpoint is the host only, like https://s3.example.com."}</p><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">{cloudProvider === "github" ? "Branch" : cloudProvider === "r2" ? "Account ID" : "Region"}</span><input className={controlClass} value={cloudRegion} placeholder={cloudProvider === "github" ? "main" : cloudProvider === "r2" ? "account id" : cloudProvider === "spaces" ? "nyc3" : cloudProvider === "b2" ? "us-west-004" : "us-east-1"} onChange={event => setCloudRegion(event.target.value)} /></label>{cloudProvider === "custom" ? <label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Endpoint</span><input className={controlClass} value={cloudEndpoint} placeholder="https://s3.example.com" onChange={event => setCloudEndpoint(event.target.value)} /></label> : null}<label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">{cloudProvider === "github" ? "Repository" : "Bucket"}</span><input className={controlClass} value={cloudBucket} placeholder={cloudProvider === "github" ? "owner/private-backups" : "account-holding-backups"} onChange={event => setCloudBucket(event.target.value)} /></label>{cloudProvider === "github" ? null : <label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Access key</span><input type="password" autoComplete="off" className={controlClass} value={cloudAccess} placeholder={cloudAccessHint ? `Saved ${cloudAccessHint}` : "Access key"} onChange={event => setCloudAccess(event.target.value)} /></label>}<label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">{cloudProvider === "github" ? "Personal access token" : "Secret key"}</span><input type="password" autoComplete="off" className={controlClass} value={cloudSecret} placeholder={cloudSecretHint ? `Saved ${cloudSecretHint}` : cloudProvider === "github" ? "github_pat_…" : "Secret key"} onChange={event => setCloudSecret(event.target.value)} /></label><div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={cloudPending} className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setCloudPending(true);
            saveCloudSetup({
              data: {
                provider: cloudProvider,
                region: cloudRegion,
                bucket: cloudBucket,
                endpoint: cloudEndpoint,
                accessKey: cloudAccess,
                secretKey: cloudSecret
              }
            }).then(setup => {
              setCloudProvider(setup.provider);
              setCloudRegion(setup.region);
              setCloudBucket(setup.bucket);
              setCloudEndpoint(setup.endpoint);
              setCloudAccess("");
              setCloudSecret("");
              setCloudAccessHint(setup.accessHint);
              setCloudSecretHint(setup.secretHint);
              setHasCloudKeys(setup.ready);
              setNotice(setup.ready ? "Cloud storage saved. Test the connection before the next backup." : "Cloud storage saved. Finish the fields for this service.");
            }).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "Could not save cloud storage.")).finally(() => setCloudPending(false));
          }}>{cloudPending ? "Saving…" : "Save connection"}</button><button type="button" disabled={cloudPending || !hasCloudKeys} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setCloudPending(true);
            testCloudSetup().then(() => setNotice("Connected. A test file was written to backups/connection-test.txt.")).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "The connection failed.")).finally(() => setCloudPending(false));
          }}>Test connection</button>{hasCloudKeys ? <button type="button" disabled={cloudPending} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setCloudPending(true);
            saveCloudSetup({
              data: {
                provider: cloudProvider,
                region: cloudRegion,
                bucket: cloudBucket,
                endpoint: cloudEndpoint,
                clear: true
              }
            }).then(setup => {
              setCloudBucket(setup.bucket);
              setCloudRegion(setup.region);
              setCloudEndpoint(setup.endpoint);
              setCloudAccess("");
              setCloudSecret("");
              setCloudAccessHint(setup.accessHint);
              setCloudSecretHint(setup.secretHint);
              setHasCloudKeys(false);
              setNotice("Cloud keys removed.");
            }).catch(() => setError("Could not remove the cloud keys.")).finally(() => setCloudPending(false));
          }}>Remove keys</button> : null}</div></details><details className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4" open><summary className="cursor-pointer text-lg font-semibold text-primary">Resend</summary><p className="mt-1 text-sm text-fg">Not used for sending. Client mail goes through SMTP2GO. Desk notices and database backups go to Telegram.</p><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">API key</span><input type="password" autoComplete="off" className={controlClass} value={resendKey} placeholder={hasKey ? `Saved ${keyHint}` : "re_..."} onChange={event => setResendKey(event.target.value)} /></label><div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={mailPending} className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setMailPending(true);
            saveMailSetup({
              data: {
                apiKey: resendKey,
                mailFrom,
                clearKey: false
              }
            }).then(setup => {
              setResendKey("");
              setMailFrom(setup.mailFrom);
              setKeyHint(setup.keyHint);
              setHasKey(setup.hasKey);
              setNotice(setup.hasKey ? "Resend settings saved." : "Resend key cleared. Add an API key only if you still want a backup sender.");
            }).catch(() => setError("Could not save Resend settings. Check the key and from address.")).finally(() => setMailPending(false));
          }}>{mailPending ? "Saving…" : "Save Resend"}</button>{hasKey ? <button type="button" disabled={mailPending} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setMailPending(true);
            saveMailSetup({
              data: {
                apiKey: "",
                mailFrom,
                clearKey: true
              }
            }).then(setup => {
              setResendKey("");
              setKeyHint(setup.keyHint);
              setHasKey(setup.hasKey);
              setNotice("Resend API key removed.");
            }).catch(() => setError("Could not remove the Resend key.")).finally(() => setMailPending(false));
          }}>Remove key</button> : null}</div></details><details className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4" open><summary className="cursor-pointer text-lg font-semibold text-primary">SMTP2GO</summary><p className="mt-1 text-sm text-fg">Sends advisor letters from each advisor’s verified mailbox, and transactional mail from the company address below. That address must be a verified sender in SMTP2GO. Open tracking uses the same API key.</p><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">API key</span><input type="password" autoComplete="off" className={controlClass} value={smtpKey} placeholder={hasSmtpKey ? `Saved ${smtpHint}` : "api-..."} onChange={event => setSmtpKey(event.target.value)} /></label><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Transactional from address</span><input className={controlClass} value={mailFrom} placeholder="Account Holding <notifications@yourdomain.com>" onChange={event => setMailFrom(event.target.value)} /></label><p className="mt-2 text-sm text-fg">Used for application updates, invoices, payment receipts, desk copies, and the daily backup.</p><label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-medium"><input type="checkbox" checked={statusWatch} onChange={event => {
            const enabled = event.target.checked;
            setStatusWatch(enabled);
            setDeskSwitch({
              data: {
                key: "status",
                enabled
              }
            }).catch(() => {
              setStatusWatch(!enabled);
              setError("Could not save the status check switch.");
            });
          }} />Check statuses every few minutes</label><p className="text-sm text-fg">SMTP2GO is checked every 5 minutes. A Telegram notice is sent only when a status changes.</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={smtpPending} className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setSmtpPending(true);
            saveSmtpSetup({
              data: {
                apiKey: smtpKey,
                mailFrom,
                clearKey: false
              }
            }).then(setup => {
              setSmtpKey("");
              setMailFrom(setup.mailFrom);
              setSmtpHint(setup.smtpKeyHint);
              setHasSmtpKey(setup.hasSmtpKey);
              setNotice(setup.hasSmtpKey ? "SMTP2GO settings saved." : "From address saved. Add the API key to send mail.");
            }).catch(() => setError("Could not save the SMTP2GO API key.")).finally(() => setSmtpPending(false));
          }}>{smtpPending ? "Saving…" : "Save SMTP2GO"}</button>{hasSmtpKey ? <button type="button" disabled={smtpPending} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setSmtpPending(true);
            saveSmtpSetup({
              data: {
                apiKey: "",
                mailFrom,
                clearKey: true
              }
            }).then(setup => {
              setSmtpKey("");
              setSmtpHint(setup.smtpKeyHint);
              setHasSmtpKey(setup.hasSmtpKey);
              setNotice("SMTP2GO API key removed.");
            }).catch(() => setError("Could not remove the SMTP2GO key.")).finally(() => setSmtpPending(false));
          }}>Remove key</button> : null}</div></details><details className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4" open><summary className="cursor-pointer text-lg font-semibold text-primary">Email links</summary><p className="mt-1 text-sm text-fg">Application, invoice, portal, and call links in sent mail are shortened with Short.io on your own domain. A branded link is safer for delivery than bit.ly or tinyurl. Add the domain in Short.io first, then paste the secret key and that domain here. Logos and images stay as they are. If this is left blank, the full link is sent.</p><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Short.io secret key</span><input type="password" autoComplete="off" className={controlClass} value={shortKey} placeholder={hasShortKey ? `Saved ${shortHint}` : "Secret key"} onChange={event => setShortKey(event.target.value)} /></label><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Branded domain</span><input className={controlClass} value={shortDomain} placeholder="links.yourbank.com" onChange={event => setShortDomain(event.target.value)} /></label><div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={shortPending} className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setShortPending(true);
            saveShortLinkSetup({ data: { apiKey: shortKey, domain: shortDomain, clearKey: false } }).then(setup => {
              setShortKey("");
              setShortHint(setup.shortKeyHint || "");
              setHasShortKey(Boolean(setup.hasShortKey));
              setShortDomain(setup.shortDomain || "");
              setNotice(setup.hasShortKey && setup.shortDomain ? "Short.io saved. New emails will use the branded links." : "Short link settings saved.");
            }).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "Could not save Short.io.")).finally(() => setShortPending(false));
          }}>{shortPending ? "Saving…" : "Save email links"}</button>{hasShortKey ? <button type="button" disabled={shortPending} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setShortPending(true);
            saveShortLinkSetup({ data: { apiKey: "", domain: shortDomain, clearKey: true } }).then(setup => {
              setShortKey("");
              setShortHint(setup.shortKeyHint || "");
              setHasShortKey(Boolean(setup.hasShortKey));
              setNotice("Short.io key removed. Emails will use the full links.");
            }).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "Could not remove the Short.io key.")).finally(() => setShortPending(false));
          }}>Remove key</button> : null}</div></details><details className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4" open><summary className="cursor-pointer text-lg font-semibold text-primary">Telegram</summary><p className="mt-1 text-sm text-fg">Desk notices go here instead of email, including a message when an advisor mailbox receives a new email. Database backups are sent here and are not emailed. Create a bot with BotFather, then send the bot a message in the chat that should receive them. The chat id is the number Telegram shows for that chat. Files from an application, a receipt, or a backup are sent with the message.</p><label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-medium"><input type="checkbox" checked={telegramEnabled} onChange={event => {
            const enabled = event.target.checked;
            setTelegramEnabled(enabled);
            setDeskSwitch({
              data: {
                key: "telegram",
                enabled
              }
            }).catch(() => {
              setTelegramEnabled(!enabled);
              setError("Could not save the Telegram switch.");
            });
          }} />Send desk notices</label><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Bot token</span><input type="password" autoComplete="off" className={controlClass} value={telegramToken} placeholder={hasTelegram ? `Saved ${telegramHint}` : "123456:ABC…"} onChange={event => setTelegramToken(event.target.value)} /></label><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Chat id</span><input className={controlClass} value={telegramChat} placeholder="-1001234567890" onChange={event => setTelegramChat(event.target.value)} />{telegramChats.length ? <span className="mt-2 flex flex-wrap gap-2">{telegramChats.map(chat => <button key={chat.id} type="button" className="min-h-9 rounded-full border border-border px-3 text-sm font-semibold text-primary" onClick={() => setTelegramChat(chat.id)}>{chat.label} · {chat.id}</button>)}</span> : null}</label><div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={telegramPending} className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setTelegramPending(true);
            saveTelegramSetup({
              data: {
                token: telegramToken,
                chatId: telegramChat,
                clear: false
              }
            }).then(setup => {
              setTelegramToken("");
              setTelegramHint(setup.telegramHint);
              setTelegramChat(setup.telegramChat);
              setHasTelegram(setup.hasTelegram);
              setNotice(setup.hasTelegram ? "Telegram settings saved." : "Chat id saved. Add the bot token to send notices.");
            }).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "Could not save Telegram.")).finally(() => setTelegramPending(false));
          }}>{telegramPending ? "Saving…" : "Save Telegram"}</button><button type="button" disabled={telegramPending} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setTelegramPending(true);
            lookupTelegramChats({
              data: {
                token: telegramToken
              }
            }).then(result => {
              setTelegramChats(result.chats);
              if (result.chats.length === 1) setTelegramChat(result.chats[0].id);
              setNotice(result.chats.length === 1 ? `Chat id ${result.chats[0].id} is filled in. Press Save Telegram.` : "Press the chat you want, then Save Telegram.");
            }).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "The chat id could not be found.")).finally(() => setTelegramPending(false));
          }}>Find chat id</button><button type="button" disabled={telegramPending} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setTelegramPending(true);
            sendTelegramTest().then(() => setNotice("Test message sent to Telegram.")).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "The test message could not be sent.")).finally(() => setTelegramPending(false));
          }}>Send test</button>{hasTelegram ? <button type="button" disabled={telegramPending} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setTelegramPending(true);
            saveTelegramSetup({
              data: {
                token: "",
                chatId: telegramChat,
                clear: true
              }
            }).then(setup => {
              setTelegramToken("");
              setTelegramHint(setup.telegramHint);
              setHasTelegram(setup.hasTelegram);
              setNotice("Telegram bot token removed.");
            }).catch(() => setError("Could not remove the Telegram token.")).finally(() => setTelegramPending(false));
          }}>Remove token</button> : null}</div></details><details className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4" open><summary className="cursor-pointer text-lg font-semibold text-primary">Perfex API</summary><p className="mt-1 text-sm text-fg">Used by Sync from Perfex on the Leads tab. In Perfex, open Setup → Settings → API and create a token that can read leads.</p><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Site address</span><input className={controlClass} value={perfexUrl} placeholder="https://crm.example.com" onChange={event => setPerfexUrl(event.target.value)} /></label><label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">API token</span><input type="password" autoComplete="off" className={controlClass} value={perfexToken} placeholder={hasPerfexToken ? `Saved ${perfexHint}` : "Paste the Perfex API token"} onChange={event => setPerfexToken(event.target.value)} /></label><div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={perfexPending} className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setPerfexPending(true);
            savePerfexSetup({
              data: {
                url: perfexUrl,
                token: perfexToken,
                clearToken: false
              }
            }).then(setup => {
              setPerfexUrl(setup.url);
              setPerfexToken("");
              setPerfexHint(setup.tokenHint);
              setHasPerfexToken(setup.hasToken);
              setNotice("Perfex API settings saved.");
            }).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "Could not save the Perfex API settings.")).finally(() => setPerfexPending(false));
          }}>{perfexPending ? "Saving…" : "Save Perfex"}</button>{hasPerfexToken ? <button type="button" disabled={perfexPending} className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" onClick={() => {
            setError("");
            setNotice("");
            setPerfexPending(true);
            savePerfexSetup({
              data: {
                url: perfexUrl,
                token: "",
                clearToken: true
              }
            }).then(setup => {
              setPerfexUrl(setup.url);
              setPerfexToken("");
              setPerfexHint(setup.tokenHint);
              setHasPerfexToken(setup.hasToken);
              setNotice("Perfex API token removed.");
            }).catch(() => setError("Could not remove the Perfex API token.")).finally(() => setPerfexPending(false));
          }}>Remove token</button> : null}</div></details><label className="mt-6 block max-w-xl"><span className="mb-1.5 block text-sm font-medium">Cloudflare code</span><textarea className={controlClass + " min-h-28 font-mono text-sm"} value={cloudflareCode} placeholder="Paste the Cloudflare Web Analytics snippet or token" onChange={event => setCloudflareCode(event.target.value)} /></label></Fragment> : null}{section === "appearance" ? <Fragment><p className="mt-2 max-w-2xl text-fg">These colors are used for buttons, the words on buttons, headings, text, labels, borders, and the page behind the background picture.</p><div className="mt-6 grid max-w-3xl gap-4 sm:grid-cols-2"><ColorSetting label="Button" value={colorAction} onChange={setColorAction} /><ColorSetting label="Button text" value={colorActionText} onChange={setColorActionText} /><ColorSetting label="Headings" value={colorHeading} onChange={setColorHeading} /><ColorSetting label="Text" value={colorText} onChange={setColorText} /><ColorSetting label="Labels" value={colorLabel} onChange={setColorLabel} /><ColorSetting label="Borders" value={colorBorder} onChange={setColorBorder} /><ColorSetting label="Page background" value={colorBackground} onChange={setColorBackground} /></div><div className="mt-6 max-w-xl rounded-lg border border-border bg-surface p-4"><p className="text-sm font-semibold text-primary">Background picture</p><div className="mt-3 flex flex-wrap gap-2">{[["pattern", "Built-in pattern"], ["none", "No background"], ["image", "Custom picture"]].map(([id, label]) => {
            const mode = pageBackground === "none" ? "none" : pageBackground?.startsWith("data:image/") || wantImage ? "image" : "pattern";
            return <button key={id} type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (mode === id ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => {
              if (id === "none") {
                setWantImage(false);
                setPageBackground("none");
              } else if (id === "pattern") {
                setWantImage(false);
                setPageBackground(null);
              } else {
                setWantImage(true);
                if (pageBackground === "none") setPageBackground(null);
              }
            }}>{label}</button>;
          })}</div>{pageBackground === "none" ? <p className="mt-3 text-sm text-fg">Pages use only the page background color. No picture and no light overlay.</p> : pageBackground?.startsWith("data:image/") || wantImage ? <div className="mt-4"><ImageSetting label="Custom picture" hint="Repeats behind every page, with a light overlay so text stays readable." value={pageBackground?.startsWith("data:image/") ? pageBackground : null} wide={true} accept="image/png,image/jpeg" onFile={file => void onFile(file, "pageBackground")} onClear={() => {
            setWantImage(false);
            setPageBackground(null);
          }} /></div> : <p className="mt-3 text-sm text-fg">The built-in grey pattern repeats behind every page.</p>}</div><button type="button" className="mt-4 text-sm font-semibold text-primary" onClick={() => {
        setColorAction(DEFAULT_THEME.colorAction);
        setColorActionText(DEFAULT_THEME.colorActionText);
        setColorHeading(DEFAULT_THEME.colorHeading);
        setColorText(DEFAULT_THEME.colorText);
        setColorLabel(DEFAULT_THEME.colorLabel);
        setColorBorder(DEFAULT_THEME.colorBorder);
        setColorBackground(DEFAULT_THEME.colorBackground);
        setPageBackground(null);
        setWantImage(false);
      }}>Reset appearance</button></Fragment> : null}{section === "logos" ? <Fragment><p className="mt-2 text-fg">These images replace the wordmark, browser icon, email header, footer, PDF letterhead, application cover, and shared-link image.</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><ImageSetting label="Website logo" value={logo} onFile={file => void onFile(file, "logo")} onClear={() => setLogo(null)} /><ImageSetting label="PDF logo" hint="Printed on invoices, receipts, and certificate PDFs. Use an SVG so the background stays transparent." value={pdfLogo} accept="image/svg+xml,image/png,image/jpeg" onFile={file => void onFile(file, "pdfLogo")} onClear={() => setPdfLogo(null)} /><ImageSetting label="Email header logo" hint="Shown in the email header from your public domain. Use a PNG or JPEG, and set the public domain in General." value={emailLogo} onFile={file => void onFile(file, "emailLogo")} onClear={() => setEmailLogo(null)} /><ImageSetting label="Footer logo" hint="Shown in the portal footer. The company name is used if this is empty." value={footerLogo} onFile={file => void onFile(file, "footerLogo")} onClear={() => setFooterLogo(null)} /><ImageSetting label="Favicon" value={favicon} onFile={file => void onFile(file, "favicon")} onClear={() => setFavicon(null)} /><ImageSetting label="App cover" hint="Shown on the application. Also used for the shared link if no banner is set." value={cover} wide={true} accept="image/png,image/jpeg" onFile={file => void onFile(file, "cover")} onClear={() => setCover(null)} /><ImageSetting label="Social link banner" hint="Image shown when the site link is shared." value={socialBanner} wide={true} accept="image/png,image/jpeg" onFile={file => void onFile(file, "socialBanner")} onClear={() => setSocialBanner(null)} /></div><label className="mt-6 block max-w-xl"><span className="mb-1.5 block text-sm font-medium">Footer text</span><textarea className={controlClass + " min-h-28"} value={footerText} placeholder="FDIC insurance covers the first $250,000 per individual or $500,000 per joint account. Rates and calculator results are illustrations. Early withdrawal penalties may apply." onChange={event => setFooterText(event.target.value)} /><span className="mt-1 block text-sm text-fg">Shown under the footer logo. Leave blank to use the standard note.</span></label></Fragment> : null}{error ? <p className="mt-4 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-4 text-sm text-fg">{notice}</p> : null}<button type="button" disabled={pending} className="mt-6 min-h-11 rounded-md bg-action px-5 py-2 font-semibold text-on-primary hover:bg-action-deep disabled:opacity-60" onClick={() => void save()}>{pending ? "Saving…" : "Save"}</button></section>;
}
function ColorSetting({
  label,
  value,
  onChange
}) {
  return <label className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3"><span className="text-sm font-semibold text-primary">{label}</span><span className="flex items-center gap-2"><input type="color" className="size-9 cursor-pointer rounded border border-border bg-white" value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#006fcf"} onChange={event => onChange(event.target.value)} /><input className={controlClass + " w-28 font-mono"} value={value} onChange={event => onChange(event.target.value)} /></span></label>;
}
function ImageSetting({
  label,
  hint,
  value,
  onFile,
  onClear,
  wide = false,
  accept = "image/png,image/jpeg,image/svg+xml,image/webp,image/x-icon"
}) {
  return <div className="rounded-lg border border-border bg-surface p-4"><p className="text-sm font-semibold text-primary">{label}</p>{hint ? <p className="mt-1 text-sm text-fg">{hint}</p> : null}<div className={"mt-3 flex items-center justify-center overflow-hidden rounded-md border border-border bg-bg " + (wide ? "h-36" : "h-16")}>{value ? <img src={value} alt="" className={"max-w-full " + (wide ? "h-full w-full object-cover" : "max-h-12 object-contain")} /> : <span className="text-sm text-fg">No image</span>}</div><input type="file" accept={accept} className="mt-3 block w-full text-sm" onChange={event => onFile(event.target.files?.[0])} /><button type="button" className="mt-3 text-sm font-semibold text-primary" onClick={onClear}>Remove</button></div>;
}
function TransactionsDesk() {
  const [rows, setRows] = useState(null);
  const [openId, setOpenId] = useState("");
  const [fileId, setFileId] = useState("");
  const [letter, setLetter] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState("");
  function load() {
    return listTransactions().then(setRows).catch(() => setError("Transactions could not be loaded."));
  }
  useEffect(() => {
    void load();
  }, []);
  async function preview(id) {
    setError("");
    setNotice("");
    setPending("preview");
    setOpenId(id);
    setLetter(null);
    try {
      setLetter({ ...(await previewPaymentReceipt({ data: { id } })), kind: "receipt" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The receipt could not be prepared.");
    } finally {
      setPending("");
    }
  }
  async function previewPortal(id) {
    setError("");
    setNotice("");
    setPending("portal");
    setOpenId(id);
    setLetter(null);
    try {
      setLetter({ ...(await previewPortalLetter({ data: { id } })), kind: "portal" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The portal email could not be prepared.");
    } finally {
      setPending("");
    }
  }
  async function send(id) {
    setError("");
    setNotice("");
    setPending("send");
    try {
      await (letter?.kind === "portal" ? sendPortalLetter({ data: { id } }) : sendPaymentReceipt({ data: { id } }));
      setNotice(letter?.kind === "portal" ? "The portal sign-in was sent." : "The receipt was sent.");
      setLetter(null);
      setOpenId("");
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The receipt could not be sent.");
    } finally {
      setPending("");
    }
  }
  async function openFile(id) {
    setError("");
    setNotice("");
    setPending("file");
    setFileId(id);
    try {
      const { pdf } = await downloadPaymentReceipt({ data: { id } });
      const bytes = Uint8Array.from(atob(pdf), char => char.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      window.open(url, "_blank", "noopener");
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The receipt file could not be opened.");
    } finally {
      setPending("");
      setFileId("");
    }
  }
  const open = rows?.find(row => row.id === openId) || null;
  return <section><h1 className="text-3xl font-semibold">Transactions</h1><p className="mt-2 max-w-2xl text-fg">Paid certificates. Preview the receipt from the advisor, then send it.</p>{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}{!rows ? <p className="mt-4 text-sm text-fg">Loading…</p> : rows.length === 0 ? <p className="mt-4 text-sm text-fg">No paid certificates yet.</p> : <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface"><table className="w-full min-w-[720px] text-left text-sm"><thead className="border-b border-border text-xs tracking-wide text-primary uppercase"><tr><th className="px-4 py-3 font-semibold">Name</th><th className="px-4 py-3 font-semibold">Deposit code</th><th className="px-4 py-3 font-semibold">Amount</th><th className="px-4 py-3 font-semibold">Receipt</th></tr></thead><tbody>{rows.map(row => <tr key={row.id} className="border-b border-border last:border-0"><td className="px-4 py-3"><span className="block font-semibold text-primary">{row.name}</span><span className="text-fg">{row.email}</span></td><td className="px-4 py-3">{row.depositCode || "—"}</td><td className="px-4 py-3">{row.amount}</td><td className="px-4 py-3"><div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void openFile(row.id)}>{pending === "file" && fileId === row.id ? "Opening…" : "Preview receipt file"}</button><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void preview(row.id)}>{pending === "preview" && openId === row.id ? "Preparing…" : "Preview receipt"}</button><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void previewPortal(row.id)}>{pending === "portal" && openId === row.id ? "Preparing…" : "Preview portal email"}</button></div>{row.receiptSent ? <p className="mt-1 text-xs text-fg">Already sent</p> : null}</td></tr>)}</tbody></table></div>}{open && letter ? <div className="mt-4"><LetterPreview html={letter.html} title={letter.subject} height="h-[720px]" meta={<div><p className="mt-3"><span className="inline-block w-16 text-[#8c8c8c]">From</span>{letter.fromName}{letter.fromEmail ? ` <${letter.fromEmail}>` : ""}</p><p className="mt-1"><span className="inline-block w-16 text-[#8c8c8c]">To</span>{letter.to}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-16 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p><p className="mt-1 text-fg">{letter.attachment ? `Attachment: ${letter.attachment}` : "No attachment"}</p></div>} /><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void send(open.id)}>{pending === "send" ? "Sending…" : letter.kind === "portal" ? "Send portal email" : "Send receipt"}</button><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => { setLetter(null); setOpenId(""); }}>Close</button></div></div> : null}</section>;
}
function InvoicesDesk() {
  const [view, setView] = useState("open");
  const [rows, setRows] = useState(null);
  const [sent, setSent] = useState(null);
  const [presets, setPresets] = useState([]);
  const [openId, setOpenId] = useState("");
  const [error, setError] = useState("");
  function load() {
    return listFundings().then(next => setRows(next.filter(row => row.signed && (row.status === "approved_phone" || row.status === "instructions_sent")))).catch(() => setError("Invoices could not be loaded."));
  }
  function loadSent() {
    return listInvoiceMail().then(next => setSent(next)).catch(() => setError("Sent invoice emails could not be loaded."));
  }
  function loadPresets() {
    return listInvoicePresets().then(setPresets).catch(() => setPresets([]));
  }
  useEffect(() => {
    load();
    loadSent();
    loadPresets();
  }, []);
  async function removeInvoice(id) {
    if (!window.confirm("Remove this invoice and its investment? No email will be sent.")) return;
    setError("");
    try {
      await deleteFunding({
        data: {
          id
        }
      });
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The invoice could not be removed.");
    }
  }
  return <section><div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-semibold">Invoices</h1><p className="mt-2 max-w-2xl text-fg">Approve an invoice to generate it and send the transactional email. Preview the advisor letter before it is sent from the advisor mailbox.</p></div><div className="flex gap-2"><button type="button" className={"min-h-11 rounded-md border px-4 py-2 text-sm font-semibold " + (view === "open" ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setView("open")}>To send</button><button type="button" className={"min-h-11 rounded-md border px-4 py-2 text-sm font-semibold " + (view === "sent" ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => { setView("sent"); void loadSent(); }}>Sent{sent ? ` (${sent.length})` : ""}</button></div></div>{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}{view === "sent" ? !sent ? <p className="mt-4 text-sm text-fg">Loading…</p> : sent.length === 0 ? <p className="mt-4 text-sm text-fg">No invoice emails have been sent yet.</p> : <ul className="mt-4 grid gap-3">{sent.map(item => <li key={item.id} className="rounded-lg border border-border bg-surface p-4"><button type="button" className="flex w-full flex-wrap items-baseline justify-between gap-2 text-left" onClick={() => setOpenId(current => current === item.id ? "" : item.id)}><span><span className="block font-semibold text-primary">{item.subject || "Invoice email"}</span><span className="text-sm text-fg">{item.recipient} · {item.createdAt} UTC</span></span><span className="text-xs font-semibold tracking-wide text-primary uppercase">{item.step === "invoice_advisor" ? "Advisor letter" : "Transactional"} · {item.delivery === "sent" ? item.mailStatus || "Sent" : item.delivery || "Logged"}</span></button>{openId === item.id && item.html ? <iframe title={item.subject || "Sent letter"} sandbox="allow-same-origin" className="mt-4 h-[720px] w-full rounded-md border border-border bg-[#f2f5f8]" srcDoc={item.html} /> : null}</li>)}</ul> : !rows ? <p className="mt-4 text-sm text-fg">Loading…</p> : rows.length === 0 ? <p className="mt-4 text-sm text-fg">No certificates are waiting for an invoice.</p> : <ul className="mt-4 grid gap-4">{rows.map(row => <InvoiceCard key={row.id} row={row} presets={presets} onApproved={() => { void load(); void loadSent(); }} onRemove={() => void removeInvoice(row.id)} onPresetSaved={setPresets} />)}</ul>}</section>;
}
function InvoicePresetsSettings() {
  const [presets, setPresets] = useState([]);
  useEffect(() => {
    listInvoicePresets().then(setPresets).catch(() => setPresets([]));
  }, []);
  return <section>
    <h1 className="text-3xl font-semibold">Invoice accounts</h1>
    <p className="mt-2 max-w-2xl text-fg">Bank accounts used on payment invoices. On an invoice, choose one of these to fill the bank and account fields.</p>
    <InvoiceAccountPresets presets={presets} onChange={setPresets} />
  </section>;
}
function blankPreset() {
  return { id: "", name: "", brand: "", bankName: "", accountName: "", beneficiaryAddress: "", accountNumber: "", routingNumber: "" };
}
function InvoiceAccountPresets({ presets, onChange }) {
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  function edit(preset) {
    setError("");
    setDraft({ ...preset });
  }
  async function save(event) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const next = await saveInvoicePreset({ data: draft });
      onChange(next);
      setDraft(null);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The preset could not be saved.");
    } finally {
      setPending(false);
    }
  }
  async function remove(id) {
    setError("");
    setPending(true);
    try {
      const next = await deleteInvoicePreset({ data: { id } });
      onChange(next);
      if (draft?.id === id) setDraft(null);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The preset could not be removed.");
    } finally {
      setPending(false);
    }
  }
  return <div className="mt-4 rounded-lg border border-border bg-surface p-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-primary">Saved accounts</h2>
      </div>
      <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => edit(blankPreset())}>{draft ? "New preset" : "Add account"}</button>
    </div>
    {presets.length ? <ul className="mt-3 grid gap-2">{presets.map(preset => <li key={preset.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2">
      <span><span className="block font-semibold text-primary">{preset.name}</span><span className="text-sm text-fg">{preset.bankName} · {preset.accountNumber}</span></span>
      <span className="flex gap-2"><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => edit(preset)}>Edit</button><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-danger" disabled={pending} onClick={() => void remove(preset.id)}>Delete</button></span>
    </li>)}</ul> : <p className="mt-3 text-sm text-fg">No saved accounts yet.</p>}
    {draft ? <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={event => void save(event)}>
      <label className="block text-sm sm:col-span-2"><span className="font-semibold text-primary">Preset name</span><input className={`${controlClass} mt-1`} value={draft.name} placeholder="American Express" onChange={event => setDraft(current => ({ ...current, name: event.target.value }))} /></label>
      {BILLING_FIELDS.filter(field => ["brand", "bankName", "accountName", "beneficiaryAddress", "accountNumber", "routingNumber"].includes(field.key)).map(field => <label key={field.key} className={field.wide ? "block text-sm sm:col-span-2" : "block text-sm"}><span className="font-semibold text-primary">{field.label}</span><input className={`${controlClass} mt-1`} value={draft[field.key]} onChange={event => setDraft(current => ({ ...current, [field.key]: event.target.value }))} /></label>)}
      {error ? <p className="text-sm text-danger sm:col-span-2">{error}</p> : null}
      <div className="flex gap-2 sm:col-span-2">
        <button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending}>{pending ? "Saving…" : draft.id ? "Update preset" : "Save preset"}</button>
        <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => setDraft(null)}>Cancel</button>
      </div>
    </form> : error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
  </div>;
}
var BILLING_FIELDS = [{
  key: "brand",
  label: "Header name"
}, {
  key: "bankName",
  label: "Bank name"
}, {
  key: "accountName",
  label: "Account name"
}, {
  key: "beneficiaryAddress",
  label: "Beneficiary address",
  wide: true
}, {
  key: "accountNumber",
  label: "Account number"
}, {
  key: "routingNumber",
  label: "Routing number"
}, {
  key: "crn",
  label: "CRN"
}, {
  key: "purpose",
  label: "Purpose of wire"
}, {
  key: "contactName",
  label: "Contact name"
}, {
  key: "phone",
  label: "Phone"
}, {
  key: "fdic",
  label: "FDIC certificate"
}, {
  key: "contactAddress",
  label: "Contact address",
  wide: true
}];
function InvoiceCard({
  row,
  presets,
  onApproved,
  onRemove,
  onPresetSaved
}) {
  const [billing, setBilling] = useState(row.billing);
  const [letter, setLetter] = useState(null);
  const [pending, setPending] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [skipEmail, setSkipEmail] = useState(false);
  const [presetName, setPresetName] = useState("");
  function setField(key, value) {
    setBilling(current => ({
      ...current,
      [key]: value
    }));
  }
  async function save() {
    setError("");
    setNotice("");
    setPending("save");
    try {
      const result = await saveInvoiceBilling({
        data: {
          id: row.id,
          billing
        }
      });
      setBilling(result.billing);
      setNotice("Billing saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Billing could not be saved.");
    } finally {
      setPending("");
    }
  }
  async function approve() {
    setError("");
    setNotice("");
    setPending("approve");
    try {
      await approveInvoice({
        data: {
          id: row.id,
          billing,
          skipEmail
        }
      });
      setNotice(row.status === "instructions_sent" ? "Billing saved." : skipEmail || row.origin === "desk" ? "Invoice generated. No payment invoice email was sent." : "Invoice generated. The client was emailed.");
      onApproved();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The invoice could not be approved.");
    } finally {
      setPending("");
    }
  }
  const generated = row.status === "instructions_sent";
  async function download() {
    setError("");
    setNotice("");
    setPending("pdf");
    try {
      await saveInvoiceBilling({
        data: {
          id: row.id,
          billing
        }
      });
      const {
        pdf
      } = await downloadInvoicePdf({
        data: {
          id: row.id
        }
      });
      const bytes = Uint8Array.from(atob(pdf), char => char.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], {
        type: "application/pdf"
      }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `payment-invoice-${row.email}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setNotice("Preview uses the billing details above. The client does not see it until you approve the invoice.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The invoice could not be created.");
    } finally {
      setPending("");
    }
  }
  async function emailAdvisor() {
    setError("");
    setNotice("");
    setPending("preview");
    try {
      const next = await previewAdvisorInvoice({
        data: {
          id: row.id,
          billing
        }
      });
      setLetter(next);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The letter could not be prepared.");
    } finally {
      setPending("");
    }
  }
  async function sendAdvisorLetter() {
    setError("");
    setNotice("");
    setPending("advisor");
    try {
      await sendAdvisorInvoice({
        data: {
          id: row.id,
          billing
        }
      });
      setLetter(null);
      setNotice("The advisor letter was sent with a link to the invoice PDF.");
      onApproved();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The advisor letter could not be sent.");
    } finally {
      setPending("");
    }
  }
  return <li className="rounded-lg border border-border bg-surface p-4"><div className="flex flex-wrap items-baseline justify-between gap-2"><p className="font-semibold text-primary">{row.signerName || row.email}</p><p className="text-sm text-fg">{row.termLabel || "Certificate"} · {row.amount}</p></div><p className="text-sm text-fg">{row.email}</p><p className="text-sm text-fg">{generated ? "Invoice generated" : "Waiting for approval"}</p><label className="mt-4 block max-w-xl text-sm"><span className="font-semibold text-primary">Account preset</span><select className={`${controlClass} mt-1`} value="" onChange={event => { const preset = presets.find(item => item.id === event.target.value); if (preset) setBilling(current => applyInvoicePreset(current, preset)); }}><option value="">Choose an account</option>{presets.map(preset => <option key={preset.id} value={preset.id}>{preset.name} · {preset.bankName} · {preset.accountNumber}</option>)}</select></label><div className="mt-4 grid gap-3 sm:grid-cols-2">{BILLING_FIELDS.map(field => <label key={field.key} className={field.wide ? "block sm:col-span-2" : "block"}><span className="mb-1.5 block text-sm font-medium">{field.label}</span>{field.key === "contactAddress" ? <textarea className={controlClass} rows={2} value={billing[field.key]} onChange={event => setField(field.key, event.target.value)} /> : <input className={controlClass} value={billing[field.key]} onChange={event => setField(field.key, event.target.value)} />}</label>)}</div><div className="mt-3 flex flex-wrap items-end gap-2"><label className="block min-w-56 text-sm"><span className="font-semibold text-primary">Save these details as a preset</span><input className={`${controlClass} mt-1`} value={presetName} placeholder="Preset name" onChange={event => setPresetName(event.target.value)} /></label><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending !== "" || !presetName.trim()} onClick={() => { setError(""); setPending("preset"); saveInvoicePreset({ data: { name: presetName, ...billing } }).then(next => { onPresetSaved(next); setPresetName(""); setNotice(`Saved the ${presetName.trim()} account.`); }).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "The preset could not be saved.")).finally(() => setPending("")); }}>Save preset</button></div>{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}<div className="mt-4 flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void save()}>{pending === "save" ? "Saving…" : "Save billing"}</button>{!generated && row.origin !== "desk" ? <label className="flex items-center gap-2 text-sm text-fg"><input type="checkbox" checked={skipEmail} onChange={event => setSkipEmail(event.target.checked)} />Do not send transactional email</label> : null}<button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void approve()}>{pending === "approve" ? "Saving…" : generated ? "Update invoice" : "Approve invoice"}</button><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void download()}>{pending === "pdf" ? "Creating…" : "Preview PDF"}</button>{generated ? <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void emailAdvisor()}>{pending === "preview" ? "Preparing…" : "Preview advisor email"}</button> : null}<button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-danger disabled:opacity-60" disabled={pending !== ""} onClick={onRemove}>Remove</button></div>{letter ? <div className="mt-4"><LetterPreview html={letter.html} title={letter.subject} height="h-[720px]" meta={<div><p className="mt-3"><span className="inline-block w-16 text-[#8c8c8c]">From</span>{letter.fromName}{letter.fromEmail ? ` <${letter.fromEmail}>` : ""}</p><p className="mt-1"><span className="inline-block w-16 text-[#8c8c8c]">To</span>{letter.to}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-16 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p></div>} /><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void sendAdvisorLetter()}>{pending === "advisor" ? "Sending…" : "Send"}</button><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => setLetter(null)}>Close</button></div></div> : null}{row.paymentFileName ? <PaymentReview id={row.id} name={row.paymentFileName} canReview={generated} onChanged={onApproved} /> : generated ? <EmailPaymentApproval id={row.id} onChanged={onApproved} /> : null}</li>;
}
function ActiveCdsDesk() {
  const [rows, setRows] = useState(null);
  const [offer, setOffer] = useState(null);
  const [advisors, setAdvisors] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  function load() {
    return Promise.all([listFundings(), getPromo()]).then(([next, promo]) => {
      setRows(next.filter(row => row.status === "payment_approved"));
      setOffer(promo);
    });
  }
  useEffect(() => {
    load().catch(() => setError("Active CDs could not be loaded."));
    listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
  }, []);
  return <section>
    <h1 className="text-3xl font-semibold">Active CDs{rows ? ` (${rows.length})` : ""}</h1>
    <p className="mt-2 text-fg">Certificates whose payment the advisor confirmed. Add a client who already holds an active CD. An active CD is removed only when the client is deleted.</p>
    <AddExistingCd rows={rows || []} onSaved={message => { setNotice(message); setError(""); return load(); }} />
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}
    {!rows ? <p className="mt-4 text-sm text-fg">Loading…</p> : rows.length === 0 ? <p className="mt-4 text-sm text-fg">No active certificates yet.</p> : <ul className="mt-4 grid gap-3">{rows.map(row => <ActiveCdDeskRow key={row.id} row={row} offer={offer} rows={rows} advisors={advisors} onSent={message => setNotice(message)} onChanged={() => load()} />)}</ul>}
  </section>;
}
function AddExistingCd({ rows, onSaved }) {
  const brand = useBrand();
  const [advisors, setAdvisors] = useState([]);
  const [leadQuery, setLeadQuery] = useState("");
  const [leads, setLeads] = useState([]);
  const [leadId, setLeadId] = useState("");
  const [picked, setPicked] = useState(null);
  const [advisorId, setAdvisorId] = useState(rememberedAdvisor());
  const [openedOn, setOpenedOn] = useState("");
  const [asOf, setAsOf] = useState(() => localDateInput());
  const [amount, setAmount] = useState("");
  const [apy, setApy] = useState("");
  const [months, setMonths] = useState("");
  const [depositCode, setDepositCode] = useState("");
  const [depositNumber, setDepositNumber] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [savedId, setSavedId] = useState("");
  const [styles, setStyles] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState("");
  useEffect(() => {
    listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
    getEmailStyles().then(setStyles).catch(() => setStyles(null));
  }, []);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);
  useEffect(() => {
    const query = leadQuery.trim();
    const handle = window.setTimeout(() => {
      listCrmLeads({ data: { query, withEmail: true, page: 1 } }).then(page => setLeads(page.rows || [])).catch(() => setLeads([]));
    }, 250);
    return () => window.clearTimeout(handle);
  }, [leadQuery]);
  const lead = picked && picked.id === leadId ? picked : leads.find(item => item.id === leadId) || null;
  const advisor = advisors.find(item => item.id === advisorId) || null;
  const principal = Number(String(amount).replace(/[^0-9.]/g, ""));
  const ready = lead && advisor && openedOn && asOf && Number.isFinite(principal) && principal > 0 && apy.trim() && Number(months) > 0;
  const holdings = ready ? portfolioHoldings(rows, lead.email, savedId, { months: Number(months), openedOn, apy, principal }) : [];
  const letter = ready ? cdUpdateLetter({
    leadName: lead.name,
    company: brand.companyName,
    asOf,
    holdings,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone
  }) : null;
  const previewHtml = letter ? applyEmailStyle(letter.html, styles?.advisor || "classic", styles?.colors || null) : "";
  function chooseLead(id) {
    const next = leads.find(item => item.id === id) || null;
    setLeadId(id);
    setPicked(next);
    setSavedId("");
    if (!next) return;
    setAdvisorId(current => current || next.advisorId || rememberedAdvisor());
    setAmount(current => current || next.amount || "");
    const term = String(next.term || "").match(/\d+/)?.[0] || "";
    setMonths(current => current || term);
  }
  async function save(send) {
    setError("");
    setPending(send ? "send" : "save");
    try {
      const result = await saveExistingActiveCd({
        data: {
          id: savedId,
          leadId,
          advisorId,
          openedOn,
          asOf,
          amount,
          apy,
          months: Number(months),
          depositCode,
          depositNumber,
          accountNumber,
          referenceNumber,
          send
        }
      });
      setSavedId(result.id);
      await onSaved(send ? `Portfolio update sent to ${result.email}.` : `Active CD added for ${result.email}. No email was sent.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The certificate could not be saved.");
    } finally {
      setPending("");
    }
  }
  return <form className="mt-4 rounded-lg border border-border bg-surface p-4" onSubmit={event => { event.preventDefault(); void save(false); }}>
    <h2 className="text-lg font-semibold text-primary">Add an existing client</h2>
    <p className="mt-1 text-sm text-fg">Use this for someone who is already a client and already holds an active CD. The update lists every active CD for that client. Current value compounds daily from the open date through the as-of date.</p>
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      <label className="block text-sm sm:col-span-2"><span className="font-semibold text-primary">Find a lead</span><input className={`${controlClass} mt-1`} value={leadQuery} placeholder="Name or email" onChange={event => setLeadQuery(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Lead</span><select className={`${controlClass} mt-1`} value={leadId} onChange={event => chooseLead(event.target.value)}><option value="">Choose a lead</option>{lead && !leads.some(item => item.id === lead.id) ? <option value={lead.id}>{lead.name} · {lead.email}</option> : null}{leads.map(item => <option key={item.id} value={item.id}>{item.name} · {item.email}</option>)}</select></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisorId} onChange={event => setAdvisorId(event.target.value)}><option value="">Choose an advisor</option>{advisors.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Date CD opened</span><input type="date" className={`${controlClass} mt-1`} value={openedOn} onChange={event => setOpenedOn(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">As of</span><input type="date" className={`${controlClass} mt-1`} value={asOf} onChange={event => setAsOf(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Principal</span><input className={`${controlClass} mt-1`} inputMode="decimal" placeholder="575,470.95" value={amount} onChange={event => setAmount(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Rate</span><input className={`${controlClass} mt-1`} placeholder="5.125%" value={apy} onChange={event => setApy(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Term, months</span><input className={`${controlClass} mt-1`} inputMode="numeric" placeholder="60" value={months} onChange={event => setMonths(event.target.value.replace(/[^\d]/g, "").slice(0, 3))} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Deposit code</span><input className={`${controlClass} mt-1`} value={depositCode} onChange={event => setDepositCode(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Deposit number</span><input className={`${controlClass} mt-1`} value={depositNumber} onChange={event => setDepositNumber(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Account number</span><input className={`${controlClass} mt-1`} value={accountNumber} onChange={event => setAccountNumber(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Reference number</span><input className={`${controlClass} mt-1`} value={referenceNumber} onChange={event => setReferenceNumber(event.target.value)} /></label>
    </div>
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {letter ? <LetterPreview html={previewHtml} title={letter.subject} height="h-[640px]" meta={<div><p className="mt-3"><span className="inline-block w-14 text-[#8c8c8c]">From</span>{advisor?.mailbox ? `${advisor.name} <${advisor.mailbox}>` : advisor?.name || "Advisor"}</p><p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">To</span>{`${lead.name} <${lead.email}>`}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-14 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p></div>} /> : <p className="mt-3 text-sm text-fg">Choose the lead, advisor, open date, principal, rate, and term to preview the update.</p>}
    <div className="mt-3 flex flex-wrap gap-2">
      <button type="submit" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={Boolean(pending)}>{pending === "save" ? "Saving…" : savedId ? "Update active CD" : "Add active CD"}</button>
      <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={Boolean(pending) || !letter} onClick={() => void save(true)}>{pending === "send" ? "Sending…" : "Send current update"}</button>
    </div>
  </form>;
}
function localDateInput() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function portfolioHoldings(rows, email, savedId, current) {
  const address = String(email || "").trim().toLowerCase();
  const others = (rows || []).flatMap(row => {
    if (String(row.email || "").trim().toLowerCase() !== address || row.id === savedId) return [];
    const term = Number(String(row.termLabel || "").match(/(\d+)-month/)?.[1] || 0);
    const principal = Number(String(row.amount || "").replace(/[^0-9.]/g, ""));
    const rate = row.finalApy || String(row.termLabel || "").match(/([\d.]+)%/)?.[1] || "";
    if (!term || !Number.isFinite(principal) || principal <= 0) return [];
    return [{ months: term, openedOn: row.createdAt, apy: rate, principal }];
  });
  return [...others, ...(current ? [current] : [])].sort((a, b) => String(a.openedOn).localeCompare(String(b.openedOn)));
}
function ActiveCdDeskRow({
  row,
  offer,
  rows,
  advisors,
  onSent,
  onChanged
}) {
  const brand = useBrand();
  const [open, setOpen] = useState(false);
  const [review, setReview] = useState(false);
  const [asOf, setAsOf] = useState(localDateInput);
  const [advisorId, setAdvisorId] = useState(row.advisorId || rememberedAdvisor());
  const [depositCode, setDepositCode] = useState(row.depositCode || "");
  const [depositNumber, setDepositNumber] = useState(row.depositNumber || "");
  const [accountNumber, setAccountNumber] = useState(row.accountNumber || "");
  const [referenceNumber, setReferenceNumber] = useState(row.referenceNumber || "");
  const [codesError, setCodesError] = useState("");
  const [codesPending, setCodesPending] = useState(false);
  const [styles, setStyles] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (review) getEmailStyles().then(setStyles).catch(() => setStyles(null));
  }, [review]);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);
  const months = Number(row.termLabel.match(/(\d+)-month/)?.[1] ?? 0);
  const base = parseApy(row.termLabel);
  const amount = Number(row.amount.replace(/[^0-9.]/g, ""));
  const bonus = !row.finalApy && offer ? matchTier(offer, months, amount) : null;
  const finalRate = row.finalApy ? parseApy(row.finalApy) : base + (bonus ? bonus.bonusPercent / 100 : 0);
  const finalPercent = finalRate * 100;
  const finalApy = row.finalApy || (base ? `${finalPercent.toFixed(Math.round(finalPercent * 1e3) % 10 === 0 ? 2 : 3)}%` : "—");
  const promo = row.promoApy || (bonus ? formatBonus(bonus.bonusPercent) : "—");
  const payout = Number.isFinite(amount) && months ? amount * Math.pow(1 + finalRate, months / 12) : 0;
  const matures = addMonths(row.createdAt, months);
  const facts = [["Client", row.signerName || row.email], ["Email", row.email], ["Issuer", row.issuer], ["Structure", row.structure], ["Amount", row.amount], ["Term", months ? `${months} months` : row.termLabel], ["Base APY", row.termLabel.match(/([\d.]+%)/)?.[1] ?? "—"], ["Promo APY", promo], ["Final APY", finalApy], ["Expected payout", payout ? payout.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }) : "—"], ["Issue date", row.createdAt], ["Matures", matures], ["Confirmation date", row.confirmedOn], ["Deposit code", row.depositCode], ["Deposit number", row.depositNumber], ["Account number", row.accountNumber], ["Reference number", row.referenceNumber], ["Interest rate", "Fixed"], ["Compounding", "Daily"], ["Callable feature", "Non-callable"], ["Minimum", row.minimumInvestment], ["Capital protection", row.capitalProtection], ["Advisor", row.advisorName ? `${row.advisorName}${row.advisorPhone ? ` · ${row.advisorPhone}` : ""}` : "—"], ["Signed", row.signerName ? `${row.signerName}${row.signedOn ? ` · ${row.signedOn}` : ""}` : "Not signed"], ["Contact", row.contactBy === "email" ? "Email only" : row.contactPhone || "—"], ["Wire confirmation", row.paymentFileName || "—"]];
  const advisor = advisors.find(item => item.id === (advisorId || row.advisorId)) || null;
  const holdings = review ? portfolioHoldings(rows, row.email, "", null) : [];
  const letter = review && advisor && holdings.length ? cdUpdateLetter({
    leadName: row.signerName || row.email,
    company: brand.companyName,
    asOf,
    holdings,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone
  }) : null;
  const previewHtml = letter ? applyEmailStyle(letter.html, styles?.advisor || "classic", styles?.colors || null) : "";
  async function sendUpdate() {
    setError("");
    setPending(true);
    try {
      const result = await sendActiveCdUpdate({ data: { id: row.id, asOf, advisorId: advisor?.id || row.advisorId || "" } });
      setReview(false);
      onSent(`Portfolio update sent to ${result.email}.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The update could not be sent.");
    } finally {
      setPending(false);
    }
  }
  return <li className="rounded-lg border border-border bg-surface">
    <div className="flex w-full items-center gap-3 px-4 py-3">
      <button type="button" className="flex min-w-0 flex-1 items-center gap-3 text-left" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <span className="min-w-0 flex-1"><span className="block font-semibold text-primary">{row.signerName || row.email}</span><span className="mt-0.5 block text-sm text-fg">{row.termLabel || row.name} · {row.amount} · opened {row.createdAt}</span></span>
        <span className="hidden text-sm text-fg sm:block">{row.advisorName || "No advisor"}</span>
        <ChevronDown className={"size-4 shrink-0 text-primary transition-transform " + (open ? "rotate-180" : "")} aria-hidden="true" />
      </button>
      <button type="button" className="min-h-11 shrink-0 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => { setReview(value => !value); setError(""); }}>{review ? "Hide update" : "Send update"}</button>
    </div>
    {review ? <div className="border-t border-border px-4 py-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm"><span className="font-semibold text-primary">As of</span><input type="date" className={`${controlClass} mt-1`} value={asOf} onChange={event => setAsOf(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisorId || row.advisorId || ""} onChange={event => setAdvisorId(event.target.value)}><option value="">Choose an advisor</option>{advisors.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      </div>
      {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
      {letter ? <LetterPreview html={previewHtml} title={letter.subject} height="h-[640px]" meta={<div><p className="mt-3"><span className="inline-block w-14 text-[#8c8c8c]">From</span>{advisor.mailbox ? `${advisor.name} <${advisor.mailbox}>` : advisor.name}</p><p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">To</span>{`${row.signerName || row.email} <${row.email}>`}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-14 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p></div>} /> : <p className="mt-3 text-sm text-fg">Choose an advisor to preview the portfolio update.</p>}
      <button type="button" className="mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending || !letter} onClick={() => void sendUpdate()}>{pending ? "Sending…" : "Send current update"}</button>
    </div> : null}
    {open ? <div className="border-t border-border px-4 py-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm"><span className="font-semibold text-primary">Deposit code</span><input className={`${controlClass} mt-1`} value={depositCode} onChange={event => setDepositCode(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Deposit number</span><input className={`${controlClass} mt-1`} value={depositNumber} onChange={event => setDepositNumber(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Account number</span><input className={`${controlClass} mt-1`} value={accountNumber} onChange={event => setAccountNumber(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Reference number</span><input className={`${controlClass} mt-1`} value={referenceNumber} onChange={event => setReferenceNumber(event.target.value)} /></label>
      </div>
      {codesError ? <p className="mt-3 text-sm text-danger">{codesError}</p> : null}
      <button type="button" className="mt-3 min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={codesPending} onClick={() => {
        setCodesError("");
        setCodesPending(true);
        updateActiveCdReferences({ data: { id: row.id, depositCode, depositNumber, accountNumber, referenceNumber } }).then(() => onChanged()).catch(caught => setCodesError(caught instanceof Error && caught.message ? caught.message : "The reference numbers could not be saved.")).finally(() => setCodesPending(false));
      }}>{codesPending ? "Saving…" : "Save reference numbers"}</button>
      <dl className="mt-4 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">{facts.map(([label, value]) => <div key={label} className="border-b border-border px-4 py-3"><dt className="text-[11px] font-semibold tracking-wide text-heading uppercase">{label}</dt><dd className="mt-1 text-sm text-fg">{value || "—"}</dd></div>)}</dl>
    </div> : null}
  </li>;
}
function addMonths(iso, months) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day || !months) return "—";
  return new Date(Date.UTC(year, month - 1 + months, day)).toISOString().slice(0, 10);
}
function CreateClientInvestment({ advisors, onCreated }) {
  const [clients, setClients] = useState([]);
  const [terms, setTerms] = useState([]);
  const [offer, setOffer] = useState(null);
  const [email, setEmail] = useState("");
  const [termId, setTermId] = useState("");
  const [amount, setAmount] = useState("");
  const [advisorId, setAdvisorId] = useState(rememberedAdvisor());
  const [skipEmail, setSkipEmail] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    Promise.all([listApplications(), getCdTerms(), getPromo()]).then(([applications, nextTerms, promo]) => {
      const choices = [];
      const seen = new Set();
      for (const row of applications) {
        if (row.status !== "approved" && row.status !== "pending" && row.status !== "hold") continue;
        const address = (row.email || "").trim().toLowerCase();
        if (!address || seen.has(address)) continue;
        seen.add(address);
        choices.push(row);
      }
      choices.sort((a, b) => (a.applicantName || "").localeCompare(b.applicantName || ""));
      setClients(choices);
      setTerms(nextTerms);
      setOffer(promo);
    }).catch(() => setError("Clients and terms could not be loaded."));
  }, []);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);
  const promoSet = new Set(promoMonths(offer || { tiers: [] }));
  const selected = terms.find(term => term.id === termId);
  async function create() {
    setError("");
    if (!email) {
      setError("Choose a client.");
      return;
    }
    if (!selected) {
      setError("Choose a certificate term.");
      return;
    }
    const message = dollarInputError(amount, promoSet.has(selected.months));
    if (message) {
      setError(message);
      return;
    }
    setPending(true);
    try {
      const result = await createClientFunding({ data: { email, termId, amount, advisorId, skipEmail } });
      setAmount("");
      onCreated(`${result.term} · ${result.amount} opened for ${result.email}. Ready for an invoice. ${result.emailed ? "The client was emailed." : "No email was sent."}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The investment could not be created.");
    }
    setPending(false);
  }
  return <form className="mt-4 rounded-lg border border-border bg-surface p-4" onSubmit={event => { event.preventDefault(); void create(); }}><h2 className="text-lg font-semibold text-primary">Create an investment</h2><p className="mt-1 text-sm text-fg">Opens a certificate and marks it ready for an invoice. A submitted application can be invoiced before it is approved. A signature on the application is used when one exists, and is not required. The client is emailed from the advisor, not the transactional mailbox.</p><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="block text-sm"><span className="font-semibold text-primary">Client</span><select className={`${controlClass} mt-1`} value={email} onChange={event => setEmail(event.target.value)}><option value="">Choose a client</option>{clients.map(client => <option key={client.id} value={client.email}>{client.applicantName} · {client.email}{client.status === "approved" ? "" : " · Submitted"}</option>)}</select></label><label className="block text-sm"><span className="font-semibold text-primary">Term</span><select className={`${controlClass} mt-1`} value={termId} onChange={event => setTermId(event.target.value)}><option value="">Choose a term</option>{terms.map(term => <option key={term.id} value={term.id}>{term.months}-month · {term.apy}{promoSet.has(term.months) ? " · promotional" : ""}</option>)}</select></label><label className="block text-sm"><span className="font-semibold text-primary">Amount</span><input className={`${controlClass} mt-1`} inputMode="decimal" placeholder="100,000" value={amount} onChange={event => setAmount(event.target.value)} />{selected && promoSet.has(selected.months) ? <span className="mt-1 block text-xs text-fg">Promotional certificates start at $100,000. Enter 100000 or 100,000.</span> : <span className="mt-1 block text-xs text-fg">Enter 100000 or 100,000. A comma must separate thousands.</span>}</label><label className="block text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisorId} onChange={event => setAdvisorId(event.target.value)}><option value="">Unassigned</option>{advisors.map(advisor => <option key={advisor.id} value={advisor.id}>{advisor.name}</option>)}</select></label></div><label className="mt-3 flex items-start gap-2 text-sm text-fg"><input type="checkbox" className="mt-1" checked={skipEmail} onChange={event => setSkipEmail(event.target.checked)} /><span>Do not send the advisor email</span></label>{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}<button type="submit" className="mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending}>{pending ? "Creating…" : "Create investment"}</button></form>;
}
function FundingDesk() {
  const [rows, setRows] = useState(null);
  const [advisors, setAdvisors] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  function load() {
    return Promise.all([listFundings(), listAdvisors()]).then(([nextRows, nextAdvisors]) => {
      setRows(nextRows);
      setAdvisors(nextAdvisors);
    });
  }
  useEffect(() => {
    load().catch(caught => setError(caught instanceof Error ? caught.message : "Investments could not be loaded."));
  }, []);
  async function save(row, status, advisorId, codes) {
    setError("");
    setNotice("");
    try {
      await updateFunding({
        data: {
          id: row.id,
          status,
          advisorId,
          ...codes
        }
      });
      await load();
      setNotice("Investment updated.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update this investment.");
    }
  }
  async function remove(id) {
    if (!window.confirm("Remove this investment and its invoice? No email will be sent.")) return;
    setError("");
    setNotice("");
    try {
      await deleteFunding({
        data: {
          id
        }
      });
      await load();
      setNotice("Investment removed. No email was sent.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The investment could not be removed.");
    }
  }
  async function reload() {
    setError("");
    try {
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Investments could not be loaded.");
    }
  }
  return <section><h1 className="text-3xl font-semibold">Client investments</h1><p className="mt-2 text-fg">Create a signed certificate for an approved client, or update one already in progress.</p><CreateClientInvestment advisors={advisors} onCreated={message => { setNotice(message); void load(); }} />{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}{!rows ? <p className="mt-4 text-sm text-fg">Loading…</p> : rows.filter(row => row.status !== "payment_approved" && row.status !== "cancelled" && (row.signed || row.origin === "desk")).length === 0 ? <p className="mt-4 text-sm text-fg">No investments in progress.</p> : <ul className="mt-4 grid gap-3">{rows.filter(row => row.status !== "payment_approved" && row.status !== "cancelled" && (row.signed || row.origin === "desk")).map(row => <FundingRow key={row.id} row={row} advisors={advisors} onSave={save} onReload={() => void reload()} onRemove={() => void remove(row.id)} />)}</ul>}</section>;
}
function FundingRow({
  row,
  advisors,
  onSave,
  onReload,
  onRemove
}) {
  const [status, setStatus] = useState(row.status);
  const [advisorId, setAdvisorId] = useState(row.advisorId);
  const [depositCode, setDepositCode] = useState(row.depositCode);
  const [depositNumber, setDepositNumber] = useState(row.depositNumber);
  const [accountNumber, setAccountNumber] = useState(row.accountNumber);
  const [referenceNumber, setReferenceNumber] = useState(row.referenceNumber);
  const [amount, setAmount] = useState(row.amount);
  const [openedOn, setOpenedOn] = useState(row.createdAt);
  useEffect(() => {
    setStatus(row.status);
    setAdvisorId(row.advisorId);
    setDepositCode(row.depositCode);
    setDepositNumber(row.depositNumber);
    setAccountNumber(row.accountNumber);
    setReferenceNumber(row.referenceNumber);
    setAmount(row.amount);
    setOpenedOn(row.createdAt);
  }, [row]);
  return <li className="rounded-md border border-border bg-surface p-4"><p className="font-semibold text-primary">{row.signerName || row.email}</p><p className="text-sm text-fg">{row.signerName ? row.email : ""}{row.signerName ? " · " : ""}{row.termLabel || row.name}</p><p className="mt-1 text-sm text-fg">{row.amount} · {row.createdAt}{row.origin === "desk" ? " · Opened from the desk" : ""}{!row.signed ? " · Terms not signed" : row.status === "pending" ? " · Pending call/email" : " · Terms signed"}{row.contactBy === "email" ? " · Do not call. Use email." : ""}</p>{row.contactBy === "email" ? <p className="mt-1 text-sm font-semibold text-primary">Do not call. Use email.</p> : <p className="mt-1 text-sm text-fg">Call {row.contactPhone || "the number on the application"}</p>}<div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="block text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisorId} onChange={event => setAdvisorId(event.target.value)}><option value="">Unassigned</option>{advisors.map(advisor => <option key={advisor.id} value={advisor.id}>{advisor.name}{advisor.phone ? ` · ${advisor.phone}` : ""}</option>)}</select></label><label className="block text-sm"><span className="font-semibold text-primary">Status</span><select className={`${controlClass} mt-1`} value={status} onChange={event => setStatus(event.target.value)}>{row.status === "instructions_sent" ? <option value="instructions_sent">Invoice created</option> : null}{row.status === "pending" || row.status === "approved_phone" ? <option value="pending">Pending call/email</option> : null}{row.status === "pending" || row.status === "approved_phone" ? <option value="approved_phone">Approved by phone</option> : null}<option value="cancelled">Cancelled</option></select></label></div><div className="mt-3 grid gap-3 sm:grid-cols-2"><AdminField label="Amount" value={amount} onChange={setAmount} /><label className="block"><span className="mb-1.5 block text-sm font-medium">Date</span><input className={controlClass} type="date" value={openedOn} onChange={event => setOpenedOn(event.target.value)} /></label><AdminField label="Deposit code" value={depositCode} onChange={setDepositCode} /><AdminField label="Deposit number" value={depositNumber} onChange={setDepositNumber} /><AdminField label="Account number" value={accountNumber} onChange={setAccountNumber} /><AdminField label="Reference number" value={referenceNumber} onChange={setReferenceNumber} /></div><p className="mt-2 text-xs text-fg">Deposit code is CD- plus 4 letters and 4 digits. Deposit number is DN, the date, and 4 letters. Account number is 12 digits. Reference is W plus 4 letters and 3 digits.</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary" onClick={() => onSave(row, status, advisorId, {
        depositCode,
        depositNumber,
        accountNumber,
        referenceNumber,
        amount,
        openedOn
      })}>Save</button><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-danger" onClick={onRemove}>Remove</button></div>{row.paymentFileName ? <PaymentReview id={row.id} name={row.paymentFileName} canReview={row.status === "instructions_sent"} onChanged={onReload} /> : row.status === "instructions_sent" ? <EmailPaymentApproval id={row.id} onChanged={onReload} /> : null}</li>;
}
function TransferReceivedMail({ id }) {
  const [letter, setLetter] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState("");
  async function preview() {
    setPending("preview");
    setError("");
    try {
      setLetter(await previewTransferReceived({ data: { id } }));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The letter could not be prepared.");
    } finally {
      setPending("");
    }
  }
  async function send() {
    setPending("send");
    setError("");
    try {
      await sendTransferReceived({ data: { id } });
      setLetter(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The transfer-received email could not be sent.");
    } finally {
      setPending("");
    }
  }
  return <Fragment>
    <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void preview()}>{pending === "preview" ? "Preparing…" : "Preview transfer email"}</button>
    {error ? <p className="mt-2 basis-full text-danger">{error}</p> : null}
    {letter ? <div className="basis-full">
      <LetterPreview html={letter.html} title={letter.subject} height="h-[720px]" meta={<div><p className="mt-3"><span className="inline-block w-16 text-[#8c8c8c]">From</span>{letter.fromName}{letter.fromEmail ? ` <${letter.fromEmail}>` : ""}</p><p className="mt-1"><span className="inline-block w-16 text-[#8c8c8c]">To</span>{letter.to}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-16 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p></div>} />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void send()}>{pending === "send" ? "Sending…" : "Send"}</button>
        <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary" onClick={() => setLetter(null)}>Close</button>
      </div>
    </div> : null}
  </Fragment>;
}
function EmailPaymentApproval({
  id,
  onChanged
}) {
  const [letter, setLetter] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState("");
  async function preview() {
    setPending("preview");
    setError("");
    try {
      setLetter({ ...(await previewEmailedReceipt({ data: { id } })), kind: "receipt", attachment: "payment-receipt.pdf" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The receipt could not be prepared.");
    } finally {
      setPending("");
    }
  }
  async function previewFile() {
    setPending("file");
    setError("");
    try {
      const { pdf } = await previewReceiptFile({ data: { id } });
      const bytes = Uint8Array.from(atob(pdf), char => char.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      window.open(url, "_blank", "noopener");
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The receipt file could not be opened.");
    } finally {
      setPending("");
    }
  }
  async function previewPortal() {
    setPending("portal");
    setError("");
    setLetter(null);
    try {
      setLetter({ ...(await previewPortalLetter({ data: { id } })), kind: "portal" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The portal email could not be prepared.");
    } finally {
      setPending("");
    }
  }
  async function send() {
    setPending("send");
    setError("");
    try {
      if (letter?.kind === "portal") await sendPortalLetter({ data: { id } });
      else await sendEmailedReceipt({ data: { id } });
      setLetter(null);
      if (letter?.kind !== "portal") onChanged();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The email could not be sent.");
    } finally {
      setPending("");
    }
  }
  return <div className="mt-3 border-t border-border pt-3 text-sm"><p className="text-fg">No portal upload yet. Preview the receipt, then send it from the advisor. The certificate becomes active when the receipt is sent.</p><div className="mt-2 flex flex-wrap gap-2"><TransferReceivedMail id={id} /><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void previewFile()}>{pending === "file" ? "Opening…" : "Preview receipt file"}</button><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void preview()}>{pending === "preview" ? "Preparing…" : "Preview receipt"}</button><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void previewPortal()}>{pending === "portal" ? "Preparing…" : "Preview portal email"}</button>{error ? <p className="mt-2 basis-full text-danger">{error}</p> : null}{letter ? <div className="basis-full"><LetterPreview html={letter.html} title={letter.subject} height="h-[720px]" meta={<div><p className="mt-3"><span className="inline-block w-16 text-[#8c8c8c]">From</span>{letter.fromName}{letter.fromEmail ? ` <${letter.fromEmail}>` : ""}</p><p className="mt-1"><span className="inline-block w-16 text-[#8c8c8c]">To</span>{letter.to}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-16 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p><p className="mt-1 text-fg">{letter.attachment ? `Attachment: ${letter.attachment}` : "No attachment. Sending this does not mark the certificate paid."}</p></div>} /><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void send()}>{pending === "send" ? "Sending…" : letter.kind === "portal" ? "Send portal email" : "Send receipt"}</button><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary" onClick={() => setLetter(null)}>Close</button></div></div> : null}</div></div>;
}
function openDataFile(file, name) {
  const [meta, data] = file.split(",");
  const mime = meta.match(/data:(.*);base64/)?.[1] ?? "application/octet-stream";
  const bytes = Uint8Array.from(atob(data), char => char.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], {
    type: mime
  }));
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function PaymentReview({
  id,
  name,
  canReview,
  onChanged
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState("");
  async function open() {
    setError("");
    try {
      const file = await getPaymentFile({
        data: {
          id
        }
      });
      openDataFile(file.file, file.fileName);
    } catch {
      setError("The confirmation could not be opened.");
    }
  }
  async function approve() {
    setPending("approve");
    setError("");
    try {
      await approvePayment({
        data: {
          id
        }
      });
      onChanged();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The payment could not be approved.");
      setPending("");
    }
  }
  async function reject() {
    if (!window.confirm("Reject this wire confirmation? The client is asked to upload another file.")) return;
    setPending("reject");
    setError("");
    try {
      await rejectPayment({
        data: {
          id
        }
      });
      onChanged();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The confirmation could not be rejected.");
      setPending("");
    }
  }
  return <div className="mt-3 border-t border-border pt-3 text-sm"><p className="text-fg">Wire confirmation: {name}</p><div className="mt-2 flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-primary" onClick={() => void open()}>View confirmation</button>{canReview ? <Fragment><TransferReceivedMail id={id} /><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => void approve()}>{pending === "approve" ? "Approving…" : "Approve payment"}</button><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 font-semibold text-danger disabled:opacity-60" disabled={pending !== ""} onClick={() => void reject()}>{pending === "reject" ? "Rejecting…" : "Reject file"}</button></Fragment> : null}</div>{error ? <p className="mt-2 text-danger">{error}</p> : null}</div>;
}
function PromoRateChecks({ terms, selected, onToggle }) {
  if (!terms.length) return <p className="text-sm text-fg">No promotional terms are set.</p>;
  return <fieldset className="grid gap-2"><legend className="text-sm font-semibold text-primary">Promotional terms in this email</legend><div className="flex flex-wrap gap-x-4 gap-y-1">{terms.map((term) => <label key={term.months} className="flex min-h-11 items-center gap-2 text-sm text-fg"><input type="checkbox" checked={selected.includes(term.months)} onChange={() => onToggle(term.months)} />{term.months}-month · {term.apy}</label>)}</div></fieldset>;
}

function rememberedAdvisor() {
  try {
    return sessionStorage.getItem("desk-last-advisor") || "";
  } catch {
    return "";
  }
}
function rememberAdvisor(id) {
  const value = String(id || "").trim();
  if (!value) return;
  try {
    sessionStorage.setItem("desk-last-advisor", value);
  } catch {
    // The desk still works if the browser blocks storage.
  }
}

const LEAD_LETTERS = [
  ["rates", "Rates introduction"],
  ["exclusive", "Promo rates 250+"],
  ["exclusive-fdic", "Promo rates"],
  ["reminder", "Promo reminder"],
  ["year-end", "End of year"],
  ["extension", "Rate extension"],
  ["htr", "HTR"],
  ["htr-call", "HTR with form"],
  ["followup", "Promo follow-up"],
  ["custom", "Custom term"],
  ["private", "Exclusive application"],
  ["wealth", "Brokered CD"],
  ["cdars-intro", "CDARS intro"],
  ["cdars", "CDARS application"],
  ["promo", "Promo term"],
];

function leadLetterName(id, fallback, menu) {
  const custom = menu?.names?.[id];
  return typeof custom === "string" && custom.trim() ? custom.trim() : fallback;
}

function LeadsPanel({
  focus,
  onFocusUsed,
  lockedAdvisorId = ""
}) {
  const brand = useBrand();
  const [advisors, setAdvisors] = useState([]);
  const [terms, setTerms] = useState([]);
  const [offer, setOffer] = useState(null);
  const [advisorId, setAdvisorId] = useState(lockedAdvisorId || rememberedAdvisor());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cc, setCc] = useState("");
  const [leadQuery, setLeadQuery] = useState("");
  const [leadOptions, setLeadOptions] = useState([]);
  const [pickedLeads, setPickedLeads] = useState([]);
  const [previewIndex, setPreviewIndex] = useState(0);
  const previewFrame = useRef(null);
  const mailHead = useRef(null);
  const [shotStatus, setShotStatus] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [editing, setEditing] = useState(false);
  const [copy, setCopy] = useState(null);
  const [ratePick, setRatePick] = useState(null);
  const [kind, setKind] = useState("rates");
  const [letterMenu, setLetterMenu] = useState({});
  const [dealProcess, setDealProcess] = useState("assisted");
  useEffect(() => {
    getLeadLetterMenu().then((menu) => {
      setLetterMenu(menu || {});
      setKind((current) => (menu?.[current] && menu[current] !== "shown" ? LEAD_LETTERS.find(([id]) => (menu[id] || "shown") === "shown")?.[0] || current : current));
    }).catch(() => undefined);
  }, []);
  const [termMonths, setTermMonths] = useState("");
  const [exclusiveMonths, setExclusiveMonths] = useState("");
  const [exclusiveRate, setExclusiveRate] = useState("");
  const [cdarsRates, setCdarsRates] = useState([
    { months: 1, apy: "" },
    { months: 3, apy: "" },
    { months: 6, apy: "" },
    { months: 12, apy: "" }
  ]);
  const [cdarsIntro, setCdarsIntro] = useState({ note: "", rates: [] });
  const [brokeredOffers, setBrokeredOffers] = useState([]);
  const [appCopy, setAppCopy] = useState(null);
  const [extCopy, setExtCopy] = useState(null);
  const [exclusiveCopy, setExclusiveCopy] = useState(null);
  const [htrCopy, setHtrCopy] = useState(null);
  const [followCopy, setFollowCopy] = useState(null);
  const [reminderCopy, setReminderCopy] = useState(null);
  const [promoCode] = useState(makePromoCode);
  const [origin, setOrigin] = useState("");
  const [emailStyles, setEmailStyles] = useState({ advisor: "classic", transactional: "classic", colors: { ...DEFAULT_EMAIL_COLORS } });
  useEffect(() => {
    if (!focus) return;
    setKind(focus.kind || "promo");
    setName(focus.lead.name || "");
    setEmail(focus.lead.email || "");
    const months = String(focus.lead.term || "").match(/\d+/)?.[0] || "";
    if (months) setTermMonths(months);
    if (focus.lead.advisorId) setAdvisorId(focus.lead.advisorId);
    setDealProcess(focus.lead.process === "portal" ? "portal" : "assisted");
    setAppCopy(null);
    setEditing(false);
    onFocusUsed?.();
  }, [focus]);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);
  useEffect(() => {
    setOrigin(window.location.origin);
    getEmailStyles().then(setEmailStyles).catch(() => undefined);
    Promise.all([listAdvisors(), getCdTerms(), getPromo()]).then(([people, nextTerms, promo]) => {
      setAdvisors(people);
      setTerms(nextTerms);
      setOffer(promo);
      if (lockedAdvisorId) setAdvisorId(lockedAdvisorId);
    }).catch(() => setError("Lead email could not be prepared."));
  }, []);
  useEffect(() => {
    void getCdarsRates().then(rates => {
      if (rates?.length) setCdarsRates(rates);
    }).catch(() => undefined);
    void getCdarsIntroRates().then(sheet => {
      if (sheet) setCdarsIntro(sheet);
    }).catch(() => undefined);
    void getBrokeredOffers().then(offers => {
      if (offers?.length) setBrokeredOffers(offers);
    }).catch(() => undefined);
  }, []);
  useEffect(() => {
    const query = leadQuery.trim();
    if (query.length < 2) {
      setLeadOptions([]);
      return;
    }
    const timer = window.setTimeout(() => {
      void listCrmLeads({
        data: {
          query,
          page: 1,
          withEmail: true
        }
      }).then(page => setLeadOptions((page.rows || []).filter(leadHasEmail))).catch(() => setLeadOptions([]));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [leadQuery]);
  useEffect(() => {
    const addresses = email.split(/[,;]+/).map((item) => item.trim().toLowerCase()).filter((item) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item));
    if (!addresses.length) return;
    const owns = (value) => addresses.some((address) => String(value || "").split(/[,;]+/).some((part) => part.trim().toLowerCase() === address));
    const known = leadOptions.find((item) => owns(item.email));
    if (known) {
      setDealProcess(known.process === "portal" ? "portal" : "assisted");
      return;
    }
    const timer = window.setTimeout(() => {
      void listCrmLeads({ data: { query: addresses[addresses.length - 1], page: 1, withEmail: true } }).then(page => {
        const found = (page.rows || []).find((item) => owns(item.email));
        setDealProcess(found?.process === "portal" ? "portal" : "assisted");
      }).catch(() => undefined);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [email]);
  const bulk = kind === "rates" || kind === "extension" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "htr" || kind === "htr-call" || kind === "followup" || kind === "reminder" || kind === "year-end" || kind === "cdars" || kind === "cdars-intro" || kind === "wealth";
  const previewAt = pickedLeads.length ? Math.min(previewIndex, pickedLeads.length - 1) : 0;
  const previewLead = pickedLeads[previewAt] || null;
  const activeName = bulk ? previewLead?.name || "" : name;
  const activeEmail = bulk ? previewLead?.email || "" : email;
  const advisor = advisors.find(item => item.id === advisorId);
  const protection = offer?.protection.trim() || "";
  const standard = defaultLeadCopy({
    leadName: activeName.trim() || "Client",
    company: brand.companyName,
    advisorName: advisor?.name,
    offerIntro: offer?.intro,
    protection
  });
  const letterCopy = copy ?? standard;
  const promoSet = new Set(promoMonths(offer ?? {
    intro: "",
    protection: "",
    finePrint: "",
    startsOn: "",
    endsOn: "",
    tiers: []
  }));
  const termChoices = terms.filter(term => kind === "promo" ? promoSet.has(term.months) : kind === "custom" ? !promoSet.has(term.months) : false);
  const promoTermList = terms.filter(term => promoSet.has(term.months)).sort((a, b) => a.months - b.months);
  const selectedRates = (ratePick ?? promoTermList.map(term => term.months)).filter(month => promoSet.has(month));
  function toggleRate(month) {
    setRatePick(current => {
      const base = current ?? promoTermList.map(term => term.months);
      return base.includes(month) ? base.filter(item => item !== month) : [...base, month].sort((a, b) => a - b);
    });
  }
  const selectedTerm = termChoices.find(term => String(term.months) === termMonths) ?? termChoices[0];
  const variant = kind === "private" ? "exclusive" : kind === "promo" ? "promo" : "custom";
  const privateMonths = Math.round(Number(exclusiveMonths));
  const appStandard = {
    ...defaultApplicationCopy({
      leadName: name.trim() || "Client",
      company: brand.companyName,
      months: kind === "private" ? privateMonths || 0 : kind === "promo" ? 0 : selectedTerm?.months ?? 0,
      advisorName: advisor?.name,
      variant
    }),
    promoCode: kind === "promo" ? promoCode : "",
    ...(kind === "promo"
      ? dealProcess === "portal"
        ? { instruction: "Please use the button below to access your application and create a password. Once submitted, you can continue in the investor portal." }
        : {}
      : dealProcess === "assisted"
        ? {
            instruction: "Use the button below before the link expires. Your advisor completes the certificate.",
            followUp: "Please finish within 48 hours. Your advisor handles the certificate after you submit. If the link expires, ask for a new one."
          }
        : {}),
  };
  const applicationCopy = appCopy ?? appStandard;
  const previewOrigin = /^https?:\/\//i.test(brand.publicDomain.trim()) ? brand.publicDomain.trim().replace(/\/$/, "") : origin;
  const previewLink = previewOrigin ? `${previewOrigin}/application?invite=preview` : "";
  const ratesLetter = offer ? leadLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    terms,
    offer,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    copy: letterCopy,
    months: selectedRates
  }) : null;
  const formLetter = kind === "private" || (offer && (kind === "promo" || selectedTerm)) ? applicationLetter({
    leadName: name.trim() || "there",
    company: brand.companyName,
    months: kind === "private" ? privateMonths || 0 : kind === "promo" ? 0 : selectedTerm.months,
    apy: kind === "private" ? exclusiveRate : kind === "promo" ? "" : selectedTerm.apy,
    terms: kind === "promo" ? termChoices.filter(term => selectedRates.includes(term.months)) : undefined,
    offer: offer || {
      intro: "",
      protection: "",
      finePrint: "",
      startsOn: "",
      endsOn: "",
      tiers: []
    },
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    link: previewLink,
    companyPhone: brand.companyPhone,
    variant,
    copy: applicationCopy
  }) : null;
  const extensionStandard = defaultExtensionCopy();
  const extensionCopy = extCopy ?? extensionStandard;
  const extensionMail = extensionLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    copy: extensionCopy,
    link: previewLink || "#",
    promoCode
  });
  const exclusiveStandard = defaultExclusiveCopy(kind === "exclusive-fdic" ? "Promo rates" : "Promo rates 250+");
  const exclusiveText = exclusiveCopy ?? exclusiveStandard;
  const exclusiveMail = exclusiveLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    terms,
    offer: offer ?? { intro: "", protection: "", finePrint: "", startsOn: "", endsOn: "", tiers: [] },
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    minimum: "$100,000",
    copy: exclusiveText,
    months: selectedRates,
    trustCopy: emailStyles.trust
  });
  const exclusiveFdicMail = exclusiveLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    terms,
    offer: offer ?? { intro: "", protection: "", finePrint: "", startsOn: "", endsOn: "", tiers: [] },
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    minimum: "$100,000",
    copy: exclusiveText,
    months: selectedRates,
    fdicStyle: "standard",
    trustCopy: emailStyles.trust
  });
  const htrStandard = defaultHtrCopy();
  const htrText = htrCopy ?? htrStandard;
  const htrMail = htrLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    copy: htrText
  });
  const htrCallMail = htrLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    copy: htrText,
    schedule: true,
    link: `${previewOrigin || "https://preview.local"}/call?token=preview`
  });
  const followStandard = { ...defaultFollowupCopy(), promoCode };
  const followText = followCopy ?? followStandard;
  const followMail = followupLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    copy: followText,
    promoCode: followText.promoCode || promoCode,
    link: previewLink || "#"
  });
  const reminderStandard = { ...defaultPromoReminderCopy(), promoCode };
  const reminderText = reminderCopy ?? reminderStandard;
  const reminderMail = promoReminderLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    copy: reminderText,
    promoCode: reminderText.promoCode || promoCode,
    link: previewLink || "#",
    trustCopy: emailStyles.trust
  });
  const cdarsMail = cdarsLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    terms: cdarsRates,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    link: previewLink || "#"
  });
  const cdarsIntroMail = cdarsIntroLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    terms: cdarsIntro.rates,
    rateNote: cdarsIntro.note,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone
  });
  const wealthMail = wealthIntroLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    advisor,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    logo: brand.emailLogo,
    link: previewOrigin ? `${previewOrigin}/onboarding?invite=preview` : "",
    callLink: previewOrigin ? `${previewOrigin}/call?token=preview` : "https://preview.local/call?token=preview",
    offers: brokeredOffers,
    terms,
    promo: offer
  });
  const yearEndMail = yearEndLetter({
    leadName: activeName.trim() || "there",
    company: brand.companyName,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone,
    promoCode,
    link: previewLink || "#"
  });
  const letter = kind === "year-end" ? yearEndMail : kind === "wealth" ? wealthMail : kind === "cdars-intro" ? cdarsIntroMail : kind === "cdars" ? cdarsMail : kind === "reminder" ? reminderMail : kind === "followup" ? followMail : kind === "exclusive-fdic" ? exclusiveFdicMail : kind === "exclusive" ? exclusiveMail : kind === "htr-call" ? htrCallMail : kind === "htr" ? htrMail : kind === "extension" ? extensionMail : kind === "rates" ? ratesLetter : formLetter;
  const preview = letter ? renderStep(kind === "promo" ? "lead_promo" : kind === "custom" || kind === "private" ? "lead_application" : kind === "extension" ? "lead_extension" : kind === "htr-call" ? "lead_htr_call" : kind === "htr" ? "lead_htr" : kind === "followup" ? "lead_followup" : kind === "reminder" ? "lead_promo_reminder" : kind === "year-end" ? "lead_year_end" : kind === "cdars" ? "lead_cdars" : kind === "cdars-intro" ? "lead_cdars_intro" : kind === "wealth" ? "lead_wealth" : kind === "exclusive-fdic" ? "lead_exclusive_fdic" : kind === "exclusive" ? "lead_exclusive" : "lead_intro", "client", {
    name: activeName.trim() || "there",
    email: activeEmail.trim() || "lead@example.com",
    detail: letter.text,
    companyName: brand.companyName,
    emailLogo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    extraHtml: letter.html,
    advisorStyle: emailStyles.advisor,
    emailColors: emailStyles.colors
  }) : null;
  const subject = kind === "rates" ? letterCopy.subject : kind === "extension" ? extensionCopy.subject : kind === "exclusive-fdic" ? exclusiveFdicMail.subject : kind === "exclusive" ? exclusiveMail.subject : kind === "htr" || kind === "htr-call" ? htrText.subject : kind === "followup" ? followText.subject : kind === "reminder" ? reminderMail.subject : kind === "year-end" ? yearEndMail.subject : kind === "cdars" ? cdarsMail.subject : kind === "cdars-intro" ? cdarsIntroMail.subject : kind === "wealth" ? wealthMail.subject : applicationCopy.subject;
  async function send(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setPending(true);
    try {
      if ((kind === "rates" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "promo") && !selectedRates.length) throw new Error("Select at least one promotional term.");
      if (kind === "extension" || kind === "rates" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "htr" || kind === "htr-call" || kind === "followup" || kind === "reminder" || kind === "year-end" || kind === "cdars" || kind === "cdars-intro" || kind === "wealth") {
        if (!pickedLeads.length) throw new Error("Choose at least one lead.");
        let sent = 0;
        const failed = [];
        for (const lead of pickedLeads) {
          try {
            if (kind === "wealth") await sendLeadWealth({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc
              }
            });else if (kind === "cdars-intro") await sendLeadCdarsIntro({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc
              }
            });else if (kind === "cdars") await sendLeadCdars({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc,
                rates: cdarsRates
              }
            });else if (kind === "year-end") await sendLeadYearEnd({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc
              }
            });else if (kind === "reminder") await sendLeadPromoReminder({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc,
                copy: reminderCopy
              }
            });else if (kind === "followup") await sendLeadFollowup({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc,
                copy: followText
              }
            });else if (kind === "htr" || kind === "htr-call") await sendLeadHtr({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc,
                copy: htrCopy,
                schedule: kind === "htr-call"
              }
            });else if (kind === "exclusive" || kind === "exclusive-fdic") await sendLeadExclusive({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc,
                copy: exclusiveCopy,
                rateMonths: selectedRates,
                fdicStyle: kind === "exclusive-fdic" ? "standard" : "added"
              }
            });else if (kind === "extension") await sendLeadExtension({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc,
                copy: extCopy
              }
            });else await sendLeadIntro({
              data: {
                advisorId,
                name: lead.name,
                email: lead.email,
                cc,
                copy,
                rateMonths: selectedRates
              }
            });
            sent += 1;
          } catch (caught) {
            failed.push(`${lead.name}: ${caught instanceof Error && caught.message ? caught.message : "could not be sent"}`);
          }
        }
        if (failed.length) throw new Error(sent ? `Sent ${sent}. ${failed.join(" ")}` : failed.join(" "));
        setNotice(sent === 1 ? `Sent to ${pickedLeads[0]?.email || "the lead"}.` : `Sent to ${sent} leads.`);
        setPickedLeads([]);
        setPreviewIndex(0);
        if (kind === "reminder") setReminderCopy(null);else if (kind === "followup") setFollowCopy(null);else if (kind === "exclusive" || kind === "exclusive-fdic") setExclusiveCopy(null);else if (kind === "htr" || kind === "htr-call") setHtrCopy(null);else if (kind === "extension") setExtCopy(null);else setCopy(null);
      } else if (kind === "private") {
        await sendLeadExclusiveApplication({
          data: {
            advisorId,
            name,
            email,
            cc,
            months: Number(exclusiveMonths),
            apy: exclusiveRate,
            process: dealProcess
          }
        });
        setNotice(`Exclusive application sent to ${email.trim()}. Only this client can use the term and rate. The link expires in 48 hours.`);
        setExclusiveMonths("");
        setExclusiveRate("");
      } else if (kind !== "rates") {
        if (kind === "custom" && !selectedTerm) throw new Error("Choose a term that is not on promotion.");
        if (kind === "promo" && !selectedRates.length) throw new Error("Select at least one promotional term.");
        await sendLeadApplication({
          data: {
            advisorId,
            name,
            email,
            cc,
            months: kind === "promo" ? 0 : selectedTerm.months,
            kind,
            process: dealProcess,
            copy: applicationCopy,
            rateMonths: kind === "promo" ? selectedRates : []
          }
        });
        setNotice(`${kind === "promo" ? "Promotional" : "Custom term"} email sent to ${email.trim()}. The link expires in 48 hours.`);
        setAppCopy(null);
      } else {
        await sendLeadIntro({
          data: {
            advisorId,
            name,
            email,
            cc,
            copy: letterCopy,
            rateMonths: selectedRates
          }
        });
        setNotice(`Intro sent to ${email.trim()}.`);
        setCopy(null);
      }
      setName("");
      setEmail("");
      setEditing(false);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The email could not be sent.");
    } finally {
      setPending(false);
    }
  }
  return <section><h1 className="text-3xl font-semibold">Lead emails</h1><p className="mt-2 max-w-2xl text-fg">Send the rates introduction, Promo rates, Promo rates 250+, a promo application reminder, the end-of-year promotion, the November 6 rate extension, an HTR follow-up, a 10 and 22 month application follow-up, a custom-term application, an exclusive application for one client, a brokered CD introduction, a CDARS introduction, a CDARS application, or a promotional application. Application links expire after 48 hours. A reminder goes out about two hours before then.</p><div className="mt-4 flex flex-wrap gap-2">{LEAD_LETTERS.filter(([id]) => (letterMenu[id] || "shown") === "shown").map(([id, label]) => <button key={id} type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (kind === id ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => {
        setKind(id);
        setEditing(false);
        setAppCopy(null);
        setExtCopy(null);
        setExclusiveCopy(null);
        setHtrCopy(null);
        setFollowCopy(null);
        setReminderCopy(null);
        setTermMonths("");
      }}>{leadLetterName(id, label, letterMenu)}</button>)}</div>{LEAD_LETTERS.every(([id]) => letterMenu[id] && letterMenu[id] !== "shown") ? <p className="mt-3 text-sm text-fg">Every lead email is hidden, in trash, or deleted. Restore one under Settings, Manage lead emails.</p> : null}{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}<form className="mt-6 grid max-w-3xl gap-3" onSubmit={event => void send(event)}><label className="block text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisorId} disabled={Boolean(lockedAdvisorId)} onChange={event => {
          setAdvisorId(event.target.value);
          setCopy(null);
        }}><option value="">Select an advisor</option>{advisors.map(item => <option key={item.id} value={item.id}>{item.name}{item.email ? ` · ${item.email}` : ""}</option>)}</select></label><label className="block text-sm"><span className="font-semibold text-primary">CC</span><input className={`${controlClass} mt-1`} value={cc} placeholder="Optional. Separate addresses with commas" onChange={event => setCc(event.target.value)} /></label>{kind === "year-end" ? <p className="text-sm text-fg">Each lead gets a promotional application link and a new promotional code. The link expires in 48 hours. Funding during the first week of the new year can still use the terms on the application.</p> : null}{kind === "followup" || kind === "reminder" ? <p className="text-sm text-fg">One application covers every promotional term. Each lead gets a single link and chooses 10-month or 22-month on the form. The link expires in 48 hours. The path, advisor-assisted or portal, comes from the lead.</p> : null}{kind === "custom" || kind === "promo" || kind === "private" ? <p className="text-sm text-fg">{dealProcess === "assisted" ? "This lead is advisor-assisted. Set that on the lead in Leads. The application will not ask for a password." : "This lead uses the portal. Set that on the lead in Leads. The application will ask for a password."}</p> : null}{bulk ? <label className="block text-sm"><span className="font-semibold text-primary">Leads</span><input className={`${controlClass} mt-1`} value={leadQuery} placeholder="Search name or email" onChange={event => setLeadQuery(event.target.value)} /><select className={`${controlClass} mt-2`} value="" onChange={event => {
          const next = leadOptions.find(item => item.id === event.target.value);
          if (!next || pickedLeads.some(item => item.id === next.id)) return;
          setPickedLeads(current => [...current, next]);
          setPreviewIndex(pickedLeads.length);
        }}><option value="">{leadQuery.trim().length < 2 ? "Type at least 2 letters, then add a lead" : leadOptions.length ? "Add a lead" : "No matching leads"}</option>{leadOptions.map(item => <option key={item.id} value={item.id} disabled={pickedLeads.some(picked => picked.id === item.id)}>{pickedLeads.some(picked => picked.id === item.id) ? "Added · " : ""}{item.name} · {item.email}{item.term ? ` · ${item.term}` : ""}</option>)}</select>{pickedLeads.length ? <ul className="mt-2 flex flex-wrap gap-2">{pickedLeads.map((lead, index) => <li key={lead.id}><button type="button" className={"inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-sm " + (index === previewAt ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setPreviewIndex(index)}>{lead.name}<span className="font-semibold" onClick={event => {
                event.stopPropagation();
                setPickedLeads(current => current.filter(item => item.id !== lead.id));
                setPreviewIndex(0);
              }}>×</span></button></li>)}</ul> : <span className="mt-1 block text-fg">Search the pipeline and add every lead who should get this letter.</span>}</label> : <><label className="block text-sm"><span className="font-semibold text-primary">Search lead</span><input className={`${controlClass} mt-1`} value={leadQuery} placeholder="Search name or email" onChange={event => setLeadQuery(event.target.value)} /><select className={`${controlClass} mt-2`} value="" onChange={event => {
          const next = leadOptions.find(item => item.id === event.target.value);
          if (!next) return;
          setName(next.name || "");
          setEmail(next.email || "");
          if (next.advisorId) setAdvisorId(next.advisorId);
          setDealProcess(next.process === "portal" ? "portal" : "assisted");
          const months = String(next.term || "").match(/\d+/)?.[0] || "";
          if (months) setTermMonths(months);
          setAppCopy(null);
          setLeadQuery("");
          setLeadOptions([]);
        }}><option value="">{leadQuery.trim().length < 2 ? "Type at least 2 letters" : leadOptions.length ? "Choose a lead" : "No matching leads"}</option>{leadOptions.map(item => <option key={item.id} value={item.id}>{item.name} · {item.email}</option>)}</select></label><label className="block text-sm"><span className="font-semibold text-primary">Lead name</span><input className={`${controlClass} mt-1`} value={name} onChange={event => setName(event.target.value)} /></label><label className="block text-sm"><span className="font-semibold text-primary">Lead email</span><input className={`${controlClass} mt-1`} value={email} placeholder="name@email.com, second@email.com" onChange={event => setEmail(event.target.value)} /></label></>}{kind === "promo" ? <p className="text-sm text-fg">One application includes the promotional terms you check. The client chooses one of those terms on the form.</p> : null}{(kind === "rates" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "promo") ? <PromoRateChecks terms={promoTermList} selected={selectedRates} onToggle={toggleRate} /> : null}{kind === "custom" ? <label className="block text-sm"><span className="font-semibold text-primary">Custom term</span><select className={`${controlClass} mt-1`} value={selectedTerm ? String(selectedTerm.months) : ""} onChange={event => {
          setTermMonths(event.target.value);
          setAppCopy(null);
        }}>{termChoices.length === 0 ? <option value="">No terms in this group</option> : null}{termChoices.map(term => <option key={term.id} value={term.months}>{term.months}-month · {term.apy}</option>)}</select></label> : null}{kind === "private" ? <div className="grid gap-3 sm:grid-cols-2"><label className="block text-sm"><span className="font-semibold text-primary">Exclusive term, months</span><input className={`${controlClass} mt-1`} inputMode="numeric" value={exclusiveMonths} placeholder="18" onChange={event => setExclusiveMonths(event.target.value.replace(/[^\d]/g, "").slice(0, 3))} /></label><label className="block text-sm"><span className="font-semibold text-primary">Exclusive rate</span><input className={`${controlClass} mt-1`} value={exclusiveRate} placeholder="5.25%" onChange={event => setExclusiveRate(event.target.value)} /></label><p className="text-sm text-fg sm:col-span-2">This term and rate appear only on this client's application. They are not added to the public certificate list.</p></div> : null}{kind === "wealth" ? <p className="text-sm text-fg">Brokered CD rates from other banks, plus the promotional bonus table. Edit the bank cards under Pricing, Brokered CDs. Each Apply now button opens this lead's application. The link expires in 48 hours.</p> : null}{kind === "cdars" || kind === "cdars-intro" ? <div className="grid gap-3 sm:grid-cols-4"><p className="text-sm text-fg sm:col-span-4">{kind === "cdars-intro" ? "This introduction explains CDARS and does not include an application link. Filled rates appear in the letter. Blank rates are left out." : "CDARS places $500,000 to $50 million across FDIC-insured banks. Set the rate for each term. The client chooses 1, 3, 6, or 12 months on the application. The link expires in 48 hours."}</p>{cdarsRates.map(rate => <label key={rate.months} className="block text-sm"><span className="font-semibold text-primary">{rate.months}-month APY</span><input className={`${controlClass} mt-1`} value={rate.apy} placeholder="4.25%" onChange={event => setCdarsRates(current => current.map(item => item.months === rate.months ? { ...item, apy: event.target.value } : item))} /></label>)}</div> : null}{preview ? <div className="mt-2 overflow-hidden rounded-xl border border-border bg-[#e8e8e8] shadow-sm"><div className="border-b border-border bg-white px-5 py-4 text-sm"><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-semibold tracking-widest text-[#8c8c8c] uppercase">Letter preview</p><div className="flex items-center gap-2">{bulk && pickedLeads.length > 1 ? <><button type="button" aria-label="Previous letter" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-lg font-semibold text-primary" onClick={() => setPreviewIndex(index => (index - 1 + pickedLeads.length) % pickedLeads.length)}>‹</button><span className="min-w-16 text-center text-sm text-primary">{previewAt + 1} of {pickedLeads.length}</span><button type="button" aria-label="Next letter" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-lg font-semibold text-primary" onClick={() => setPreviewIndex(index => (index + 1) % pickedLeads.length)}>›</button></> : null}<button type="button" className="min-h-9 rounded-md border border-border px-3 text-sm font-semibold text-primary" onClick={() => void copyLetterImage(previewFrame.current, setShotStatus, mailHead.current)}>Copy screenshot</button>{shotStatus ? <span className="text-sm text-fg">{shotStatus}</span> : null}<button type="button" className={"min-h-9 rounded-md border border-border px-3 text-sm font-semibold text-primary" + (kind === "cdars" || kind === "cdars-intro" || kind === "wealth" || kind === "year-end" ? " hidden" : "")} onClick={() => {
              if (kind === "cdars" || kind === "cdars-intro" || kind === "wealth" || kind === "year-end") return;
              if (kind === "reminder") setReminderCopy(current => current ?? reminderStandard);else if (kind === "followup") setFollowCopy(current => current ?? followStandard);else if (kind === "exclusive" || kind === "exclusive-fdic") setExclusiveCopy(current => current ?? exclusiveStandard);else if (kind === "htr" || kind === "htr-call") setHtrCopy(current => current ?? htrStandard);else if (kind === "extension") setExtCopy(current => current ?? extensionStandard);else if (kind !== "rates") setAppCopy(current => current ?? appStandard);else setCopy(current => current ?? standard);
              setEditing(open => !open);
            }}>{editing ? "Hide editor" : "Edit text"}</button></div></div><div ref={mailHead}><p className="mt-3"><span className="inline-block w-14 text-[#8c8c8c]">From</span>{advisor?.name || brand.companyName}{advisor?.email ? ` <${advisor.email}>` : ""}</p><p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">To</span>{activeName.trim() || "Lead"}{activeEmail.trim() ? ` <${activeEmail.trim()}>` : ""}</p>{cc.trim() ? <p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">CC</span>{cc.trim()}</p> : null}<p className="mt-1 font-semibold text-primary"><span className="inline-block w-14 font-normal text-[#8c8c8c]">Subject</span>{subject}</p></div></div>{editing && kind === "rates" ? <div className="grid gap-3 border-b border-border bg-white px-5 py-4"><LetterField label="Subject" value={letterCopy.subject} onChange={next => setCopy({
            ...letterCopy,
            subject: next
          })} /><LetterField label="Headline" value={letterCopy.headline} onChange={headline => setCopy({
            ...letterCopy,
            headline
          })} /><LetterField label="Welcome" value={letterCopy.welcome} onChange={welcome => setCopy({
            ...letterCopy,
            welcome
          })} rows={4} /><LetterField label="Certificate" value={letterCopy.certificate} onChange={certificate => setCopy({
            ...letterCopy,
            certificate
          })} rows={3} /><LetterField label="Promotional offer" value={letterCopy.offer} onChange={next => setCopy({
            ...letterCopy,
            offer: next
          })} rows={3} /><LetterField label="FDIC coverage" value={letterCopy.protection} onChange={next => setCopy({
            ...letterCopy,
            protection: next
          })} rows={3} /><LetterField label="Ready to get started" value={letterCopy.ready} onChange={ready => setCopy({
            ...letterCopy,
            ready
          })} rows={3} /><LetterField label="Thank you" value={letterCopy.thanks} onChange={thanks => setCopy({
            ...letterCopy,
            thanks
          })} rows={3} /><button type="button" className="w-fit text-sm font-semibold text-action" onClick={() => setCopy(null)}>Restore the standard text</button></div> : null}{editing && kind === "extension" ? <div className="grid gap-3 border-b border-border bg-white px-5 py-4"><LetterField label="Subject" value={extensionCopy.subject} onChange={next => setExtCopy({
            ...extensionCopy,
            subject: next
          })} /><LetterField label="Opening" value={extensionCopy.announce} onChange={announce => setExtCopy({
            ...extensionCopy,
            announce
          })} rows={4} /><LetterField label="Extension" value={extensionCopy.base} onChange={base => setExtCopy({
            ...extensionCopy,
            base
          })} rows={4} /><LetterField label="Funding time" value={extensionCopy.flexibility} onChange={flexibility => setExtCopy({
            ...extensionCopy,
            flexibility
          })} rows={4} /><LetterField label="Application note" value={extensionCopy.opportunity} onChange={opportunity => setExtCopy({
            ...extensionCopy,
            opportunity
          })} rows={3} /><LetterField label="Promo code note" value={extensionCopy.contact} onChange={contact => setExtCopy({
            ...extensionCopy,
            contact
          })} rows={3} /><LetterField label="After you apply" value={extensionCopy.urgency} onChange={urgency => setExtCopy({
            ...extensionCopy,
            urgency
          })} rows={4} /><LetterField label="Closing" value={extensionCopy.closing} onChange={closing => setExtCopy({
            ...extensionCopy,
            closing
          })} rows={2} /><p className="text-xs text-fg">Wrap words in **double asterisks** to make them bold.</p><button type="button" className="w-fit text-sm font-semibold text-action" onClick={() => setExtCopy(null)}>Restore the standard text</button></div> : null}{editing && (kind === "exclusive" || kind === "exclusive-fdic") ? <div className="grid gap-3 border-b border-border bg-white px-5 py-4"><LetterField label="Subject" value={exclusiveText.subject} onChange={subject => setExclusiveCopy({ ...exclusiveText, subject })} /><LetterField label="Title" value={exclusiveText.title} onChange={title => setExclusiveCopy({ ...exclusiveText, title })} /><LetterField label="Yield line" value={exclusiveText.yieldLine} onChange={yieldLine => setExclusiveCopy({ ...exclusiveText, yieldLine })} /><LetterField label="Opening" value={exclusiveText.intro} onChange={intro => setExclusiveCopy({ ...exclusiveText, intro })} rows={4} /><LetterField label="Terms" value={exclusiveText.both} onChange={both => setExclusiveCopy({ ...exclusiveText, both })} rows={3} /><LetterField label="Rate enhancements" value={exclusiveText.enhance} onChange={enhance => setExclusiveCopy({ ...exclusiveText, enhance })} rows={3} /><LetterField label="Offer window" value={exclusiveText.windowNote} onChange={windowNote => setExclusiveCopy({ ...exclusiveText, windowNote })} rows={3} /><LetterField label="FDIC" value={exclusiveText.fdic} onChange={fdic => setExclusiveCopy({ ...exclusiveText, fdic })} rows={3} /><LetterField label="Ready heading" value={exclusiveText.readyTitle} onChange={readyTitle => setExclusiveCopy({ ...exclusiveText, readyTitle })} /><LetterField label="Ready" value={exclusiveText.ready} onChange={ready => setExclusiveCopy({ ...exclusiveText, ready })} rows={3} /><LetterField label="How to start" value={exclusiveText.start} onChange={start => setExclusiveCopy({ ...exclusiveText, start })} rows={4} /><LetterField label="Availability" value={exclusiveText.urge} onChange={urge => setExclusiveCopy({ ...exclusiveText, urge })} rows={3} /><LetterField label="Closing" value={exclusiveText.closing} onChange={closing => setExclusiveCopy({ ...exclusiveText, closing })} rows={2} /><LetterField label="Disclosures" value={exclusiveText.disclosures} onChange={disclosures => setExclusiveCopy({ ...exclusiveText, disclosures })} rows={8} /><p className="text-xs text-fg">{"Wrap words in **double asterisks** to make them bold. {{company}}, {{apy}}, {{terms}}, {{termChoice}}, {{window}}, and {{minimum}} fill in from the account."}</p><button type="button" className="w-fit text-sm font-semibold text-action" onClick={() => setExclusiveCopy(null)}>Restore the standard text</button></div> : null}{editing && (kind === "htr" || kind === "htr-call") ? <div className="grid gap-3 border-b border-border bg-white px-5 py-4"><LetterField label="Subject" value={htrText.subject} onChange={next => setHtrCopy({
            ...htrText,
            subject: next
          })} /><LetterField label="Opening" value={htrText.opening} onChange={opening => setHtrCopy({
            ...htrText,
            opening
          })} rows={4} /><LetterField label="Still interested" value={htrText.offer} onChange={offer => setHtrCopy({
            ...htrText,
            offer
          })} rows={4} /><LetterField label="No longer interested" value={htrText.decline} onChange={decline => setHtrCopy({
            ...htrText,
            decline
          })} rows={4} /><LetterField label="Closing" value={htrText.closing} onChange={closing => setHtrCopy({
            ...htrText,
            closing
          })} rows={3} /><button type="button" className="w-fit text-sm font-semibold text-action" onClick={() => setHtrCopy(null)}>Restore the standard text</button></div> : null}{editing && kind === "reminder" ? <FollowLetterEditor text={reminderText} onChange={setReminderCopy} onRestore={() => setReminderCopy(null)} /> : null}{editing && kind === "followup" ? <div className="grid gap-3 border-b border-border bg-white px-5 py-4"><LetterField label="Subject" value={followText.subject} onChange={next => setFollowCopy({ ...followText, subject: next })} /><LetterField label="Opening" value={followText.opening} onChange={opening => setFollowCopy({ ...followText, opening })} rows={3} /><LetterField label="Move forward" value={followText.proceed} onChange={proceed => setFollowCopy({ ...followText, proceed })} rows={4} /><LetterField label="Application heading" value={followText.formTitle} onChange={formTitle => setFollowCopy({ ...followText, formTitle })} /><LetterField label="Promotional code" value={followText.promoCode} onChange={promoCode => setFollowCopy({ ...followText, promoCode })} /><LetterField label="Code note" value={followText.codeNote} onChange={codeNote => setFollowCopy({ ...followText, codeNote })} rows={2} /><LetterField label="Expiration heading" value={followText.expireTitle} onChange={expireTitle => setFollowCopy({ ...followText, expireTitle })} /><LetterField label="Expiration" value={followText.expire} onChange={expire => setFollowCopy({ ...followText, expire })} rows={3} /><LetterField label="More time" value={followText.time} onChange={time => setFollowCopy({ ...followText, time })} rows={3} /><LetterField label="Assistance" value={followText.assist} onChange={assist => setFollowCopy({ ...followText, assist })} rows={3} /><LetterField label="Complete soon" value={followText.urge} onChange={urge => setFollowCopy({ ...followText, urge })} rows={3} /><LetterField label="Different term heading" value={followText.changeTitle} onChange={changeTitle => setFollowCopy({ ...followText, changeTitle })} /><LetterField label="Different term" value={followText.change} onChange={change => setFollowCopy({ ...followText, change })} rows={4} /><LetterField label="Not proceeding" value={followText.other} onChange={other => setFollowCopy({ ...followText, other })} rows={4} /><LetterField label="Thank you" value={followText.thanks} onChange={thanks => setFollowCopy({ ...followText, thanks })} rows={3} /><p className="text-xs text-fg">Wrap words in **double asterisks** to make them bold.</p><button type="button" className="w-fit text-sm font-semibold text-action" onClick={() => setFollowCopy(null)}>Restore the standard text</button></div> : null}{editing && kind !== "rates" && kind !== "extension" && kind !== "exclusive" && kind !== "htr" && kind !== "followup" && kind !== "reminder" && kind !== "cdars" && kind !== "cdars-intro" ? <div className="grid gap-3 border-b border-border bg-white px-5 py-4"><LetterField label="Subject" value={applicationCopy.subject} onChange={next => setAppCopy({
            ...applicationCopy,
            subject: next
          })} /><LetterField label="Headline" value={applicationCopy.headline} onChange={headline => setAppCopy({
            ...applicationCopy,
            headline
          })} /><LetterField label="Opening" value={applicationCopy.hope} onChange={hope => setAppCopy({
            ...applicationCopy,
            hope
          })} /><LetterField label="Application is ready" value={applicationCopy.ready} onChange={ready => setAppCopy({
            ...applicationCopy,
            ready
          })} rows={3} /><LetterField label="Button instruction" value={applicationCopy.instruction} onChange={instruction => setAppCopy({
            ...applicationCopy,
            instruction
          })} rows={2} />{kind === "promo" ? <LetterField label="Promotional code" value={applicationCopy.promoCode} onChange={next => setAppCopy({
            ...applicationCopy,
            promoCode: next
          })} /> : null}<LetterField label="Code note" value={applicationCopy.codeNote} onChange={codeNote => setAppCopy({
            ...applicationCopy,
            codeNote
          })} rows={2} /><LetterField label="Follow up" value={applicationCopy.followUp} onChange={followUp => setAppCopy({
            ...applicationCopy,
            followUp
          })} rows={3} /><LetterField label="Thank you" value={applicationCopy.thanks} onChange={thanks => setAppCopy({
            ...applicationCopy,
            thanks
          })} rows={2} /><button type="button" className="w-fit text-sm font-semibold text-action" onClick={() => setAppCopy(null)}>Restore the standard text</button></div> : null}<iframe ref={previewFrame} title="Letter preview" sandbox="allow-same-origin" className="h-[1100px] w-full bg-[#f2f5f8]" srcDoc={preview.html} /></div> : null}<button type="submit" className="min-h-11 w-fit rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending}>{pending ? "Sending…" : kind === "promo" ? "Send promo email" : kind === "custom" ? "Send custom term email" : kind === "private" ? "Send exclusive application" : kind === "wealth" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} brokered CD emails` : "Send brokered CD email" : kind === "cdars" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} CDARS emails` : "Send CDARS email" : kind === "cdars-intro" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} introductions` : "Send CDARS introduction" : kind === "extension" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} extensions` : "Send extension" : kind === "exclusive" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} Promo rates 250+` : "Send Promo rates 250+" : kind === "exclusive-fdic" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} Promo rates` : "Send Promo rates" : kind === "htr" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} HTR emails` : "Send HTR email" : kind === "htr-call" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} HTR with form emails` : "Send HTR with form" : kind === "reminder" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} reminders` : "Send reminder" : kind === "followup" ? pickedLeads.length > 1 ? `Send ${pickedLeads.length} follow-ups` : "Send follow-up" : pickedLeads.length > 1 ? `Send ${pickedLeads.length} intros` : "Send intro"}</button></form></section>;
}
function LetterField({
  label,
  value,
  onChange,
  rows = 1
}) {
  return <label className="block text-sm"><span className="font-semibold text-primary">{label}</span>{rows > 1 ? <textarea className={`${controlClass} mt-1 min-h-20`} rows={rows} value={value} onChange={event => onChange(event.target.value)} /> : <input className={`${controlClass} mt-1`} value={value} onChange={event => onChange(event.target.value)} />}</label>;
}
function FollowLetterEditor({
  text,
  onChange,
  onRestore
}) {
  const set = key => value => onChange({ ...text, [key]: value });
  return <div className="grid gap-3 border-b border-border bg-white px-5 py-4">
    <LetterField label="Subject" value={text.subject} onChange={set("subject")} />
    <LetterField label="Opening" value={text.opening} onChange={set("opening")} rows={3} />
    <LetterField label="Move forward" value={text.proceed} onChange={set("proceed")} rows={4} />
    <LetterField label="Application heading" value={text.formTitle} onChange={set("formTitle")} />
    <LetterField label="Promotional code" value={text.promoCode} onChange={set("promoCode")} />
    <LetterField label="Code note" value={text.codeNote} onChange={set("codeNote")} rows={2} />
    <LetterField label="Expiration heading" value={text.expireTitle} onChange={set("expireTitle")} />
    <LetterField label="Expiration" value={text.expire} onChange={set("expire")} rows={3} />
    <LetterField label="More time" value={text.time} onChange={set("time")} rows={3} />
    <LetterField label="Assistance" value={text.assist} onChange={set("assist")} rows={3} />
    <LetterField label="Encouragement" value={text.urge} onChange={set("urge")} rows={3} />
    <LetterField label="Different term heading" value={text.changeTitle} onChange={set("changeTitle")} />
    <LetterField label="Different term" value={text.change} onChange={set("change")} rows={4} />
    <LetterField label="Not proceeding" value={text.other} onChange={set("other")} rows={4} />
    <LetterField label="Thanks" value={text.thanks} onChange={set("thanks")} rows={2} />
    <p className="text-xs text-fg">Wrap words in **double asterisks** to make them bold. Leave the promotional code blank to create a different code for each lead.</p>
    <button type="button" className="w-fit text-sm font-semibold text-action" onClick={onRestore}>Restore the standard text</button>
  </div>;
}
function AdvisorsPanel() {
  const [rows, setRows] = useState(null);
  const [draft, setDraft] = useState({
    id: "",
    name: "",
    phone: "",
    email: "",
    mailbox: "",
    role: "",
    personalPhone: "",
    imapHost: "",
    imapPort: 993,
    imapUser: "",
    imapPassword: "",
    imapSecure: true,
    deskEmail: "",
    deskPassword: ""
  });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  function load() {
    return listAdvisors().then(setRows);
  }
  useEffect(() => {
    load().catch(() => setError("Advisors could not be loaded."));
  }, []);
  async function save(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      await saveAdvisor({
        data: draft
      });
      setDraft({
        id: "",
        name: "",
        phone: "",
        email: "",
        mailbox: "",
        role: "",
        personalPhone: "",
        imapHost: "",
        imapPort: 993,
        imapUser: "",
        imapPassword: "",
        imapSecure: true,
        deskEmail: "",
        deskPassword: ""
      });
      await load();
      setNotice("Advisor saved.");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Could not save this advisor.");
    }
  }
  async function remove(id) {
    setError("");
    try {
      await deleteAdvisor({
        data: {
          id
        }
      });
      await load();
    } catch {
      setError("Could not remove this advisor.");
    }
  }
  return <section><h1 className="text-3xl font-semibold">Advisors</h1><p className="mt-2 text-fg">Assign one of these advisors when a client investment needs a call. The role, such as Senior Advisor, is the last line of that advisor’s email signature. The verified mailbox is the SMTP2GO address the letters are sent from.</p>{error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}<ul className="mt-4 grid gap-3">{(rows ?? []).map(advisor => <li key={advisor.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 py-3"><div><p className="font-semibold text-primary">{advisor.name}</p><p className="text-sm text-fg">{advisor.role || "No role"} · {advisor.phone || "No phone"}{advisor.email ? ` · ${advisor.email}` : ""}{advisor.mailbox ? ` · ${advisor.mailbox}` : " · No verified mailbox"}{advisor.imapHost ? ` · IMAP ${advisor.imapHost}` : ""}{advisor.deskEmail ? ` · Desk ${advisor.deskEmail}` : " · No desk login"}</p></div><div className="flex gap-2"><button type="button" className="min-h-11 px-3 text-sm font-semibold text-primary" onClick={() => setDraft(advisor)}>Edit</button><button type="button" className="min-h-11 px-3 text-sm font-semibold text-primary" onClick={() => void remove(advisor.id)}>Remove</button></div></li>)}</ul><form className="mt-6 grid gap-3 rounded-md border border-border bg-surface p-4 sm:grid-cols-2" onSubmit={event => void save(event)}><h2 className="text-lg font-semibold text-primary sm:col-span-2">{draft.id ? "Edit advisor" : "Add advisor"}</h2><AdminField label="Name" value={draft.name} onChange={name => setDraft({
        ...draft,
        name
      })} /><AdminField label="Role" value={draft.role} onChange={role => setDraft({
        ...draft,
        role
      })} /><AdminField label="Phone" value={draft.phone} onChange={phone => setDraft({
        ...draft,
        phone
      })} /><AdminField label="Email" value={draft.email} onChange={email => setDraft({
        ...draft,
        email
      })} /><label className="block sm:col-span-2"><span className="mb-1.5 block text-sm font-medium">Verified mailbox</span><input className={controlClass} value={draft.mailbox} placeholder="advisor@yourdomain.com" onChange={event => setDraft({
          ...draft,
          mailbox: event.target.value
        })} /><span className="mt-1 block text-sm text-fg">SMTP2GO address this advisor’s letters are sent from. It must already be verified there.</span></label><label className="block"><span className="mb-1.5 block text-sm font-medium">IMAP host</span><input className={controlClass} value={draft.imapHost || ""} placeholder="mail.yourdomain.com" onChange={event => setDraft({
          ...draft,
          imapHost: event.target.value
        })} /></label><label className="block"><span className="mb-1.5 block text-sm font-medium">IMAP port</span><input className={controlClass} inputMode="numeric" value={draft.imapPort || 993} onChange={event => setDraft({
          ...draft,
          imapPort: Number(event.target.value) || 993
        })} /></label><label className="block"><span className="mb-1.5 block text-sm font-medium">IMAP username</span><input className={controlClass} value={draft.imapUser || ""} placeholder="advisor@yourdomain.com" onChange={event => setDraft({
          ...draft,
          imapUser: event.target.value
        })} /></label><label className="block"><span className="mb-1.5 block text-sm font-medium">IMAP password</span><input type="password" autoComplete="new-password" className={controlClass} value={draft.imapPassword || ""} placeholder={draft.hasImapPassword ? "Saved. Enter a new password to replace it." : "Mailbox password"} onChange={event => setDraft({
          ...draft,
          imapPassword: event.target.value
        })} /></label><label className="flex min-h-11 items-center gap-2 text-sm font-medium sm:col-span-2"><input type="checkbox" checked={draft.imapSecure !== false} onChange={event => setDraft({
          ...draft,
          imapSecure: event.target.checked
        })} />Use a secure IMAP connection (port 993)</label><label className="block"><span className="mb-1.5 block text-sm font-medium">Desk login email</span><input type="email" autoComplete="off" className={controlClass} value={draft.deskEmail || ""} placeholder="advisor@yourdomain.com" onChange={event => setDraft({
          ...draft,
          deskEmail: event.target.value
        })} /></label><label className="block"><span className="mb-1.5 block text-sm font-medium">Desk password</span><input type="password" autoComplete="new-password" className={controlClass} value={draft.deskPassword || ""} placeholder={draft.hasDeskPassword ? "Saved. Enter a new password to replace it." : "At least 8 characters"} onChange={event => setDraft({
          ...draft,
          deskPassword: event.target.value
        })} /><span className="mt-1 block text-sm text-fg">This advisor signs in with this email and password and sees assigned leads, the phone, lead emails, their inbox, and their sent mail.</span></label><div className="flex items-end"><button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary">Save advisor</button></div></form></section>;
}
function emptyLead() {
  const now = new Date();
  now.setSeconds(0, 0);
  return {
    id: "",
    name: "",
    email: "",
    phone: "",
    amount: "",
    term: "",
    objective: "",
    liquidity: "",
    source: "",
    status: "",
    advisorId: "",
    process: "assisted",
    leadNumber: "",
    receivedAt: now.toISOString()
  };
}
function leadTimeInput(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = part => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function leadHasEmail(lead) {
  return String(lead.email || "").split(/[,;]+/).some((item) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.trim()));
}

const LEAD_IMPORT_HEADERS = {
  name: ["name", "full name", "fullname", "client", "client name", "lead", "lead name", "contact", "contact name"],
  first: ["first name", "firstname", "first", "given name"],
  last: ["last name", "lastname", "last", "surname"],
  email: ["email", "e-mail", "email address", "mail"],
  phone: ["phone", "telephone", "mobile", "cell", "phone number"],
  leadNumber: ["lead #", "#", "number", "lead number", "lead no"],
  amount: ["amount", "deposit", "preferred amount", "preferred deposit", "investment", "deposit amount"],
  term: ["term", "cd term", "months", "term months"],
  objective: ["objective", "goal"],
  liquidity: ["liquidity"],
  source: ["source", "lead source"],
  advisor: ["advisor", "advisor name", "advisor email"],
  process: ["process", "deal", "path"],
  status: ["status"],
  receivedAt: ["received", "received at", "date", "date received", "received on"],
};

function leadImportKey(label) {
  const clean = String(label || "").trim().toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ");
  const match = Object.entries(LEAD_IMPORT_HEADERS).find(([, names]) => names.includes(clean));
  return match?.[0] || "";
}

async function readLeadWorkbook(file) {
  if (file.size > 2_000_000) throw new Error("Use a file smaller than 2 MB.");
  const XLSX = await import("xlsx");
  const book = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
  const sheet = book.Sheets[book.SheetNames[0]];
  if (!sheet) throw new Error("The workbook has no sheet.");
  const grid = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "", raw: false });
  const headerIndex = grid.findIndex((row) => row.some((cell) => leadImportKey(cell)));
  if (headerIndex < 0) throw new Error("Put column names in the first row. Name and Email are the ones that matter.");
  const keys = grid[headerIndex].map(leadImportKey);
  if (!keys.includes("name") && !(keys.includes("first") && keys.includes("last")) && !keys.includes("first")) throw new Error("Add a Name column, or First name and Last name.");
  const leads = [];
  for (const row of grid.slice(headerIndex + 1)) {
    const record = {};
    keys.forEach((key, index) => {
      if (!key || key === "name") return;
      const value = String(row[index] ?? "").trim();
      if (value) record[key] = value;
    });
    const named = keys.includes("name") ? String(row[keys.indexOf("name")] ?? "").trim() : "";
    const name = (named || [record.first, record.last].filter(Boolean).join(" ")).replace(/\s+/g, " ").trim();
    if (!name && !record.email) continue;
    leads.push({ ...record, name });
  }
  if (!leads.length) throw new Error("No leads were found under the column names.");
  if (leads.length > 500) throw new Error("Import up to 500 leads at a time. Split the file and import the rest next.");
  return leads;
}

async function downloadLeadTemplate() {
  const XLSX = await import("xlsx");
  const sheet = XLSX.utils.aoa_to_sheet([
    ["#", "Name", "Email", "Phone", "Amount", "Term", "Objective", "Liquidity", "Source", "Advisor", "Process"],
    ["1042", "Jane Hale", "jane@example.com", "555-0100", "250,000", "10 months", "Income", "At maturity", "Website", "Advisor name", "assisted"],
  ]);
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, "Leads");
  XLSX.writeFile(book, "lead-import.xlsx");
}

const QUICK_MAIL = [
  ["rates", "Rates introduction", "lead_intro"],
  ["exclusive", "Promo rates 250+", "lead_exclusive"],
  ["exclusive-fdic", "Promo rates", "lead_exclusive_fdic"],
  ["promo", "Promo application", "lead_promo"],
  ["reminder", "Promo reminder", "lead_promo_reminder"],
  ["year-end", "End of year", "lead_year_end"],
  ["followup", "Promo follow-up", "lead_followup"],
  ["extension", "Rate extension", "lead_extension"],
  ["htr", "HTR", "lead_htr"],
  ["htr-call", "HTR with form", "lead_htr_call"],
  ["cdars-intro", "CDARS intro", "lead_cdars_intro"],
  ["cdars", "CDARS application", "lead_cdars"],
  ["wealth", "Brokered CD", "lead_wealth"],
];

function LeadQuickMail({ leads, advisors, onClose, onSent, lockedAdvisorId = "" }) {
  const brand = useBrand();
  const sharedAdvisor = lockedAdvisorId || (leads.every((lead) => lead.advisorId && lead.advisorId === leads[0].advisorId) ? leads[0].advisorId : "") || rememberedAdvisor();
  const [kind, setKind] = useState("rates");
  const [letterMenu, setLetterMenu] = useState({});
  useEffect(() => {
    getLeadLetterMenu().then((menu) => {
      setLetterMenu(menu || {});
      setKind((current) => (menu?.[current] && menu[current] !== "shown" ? QUICK_MAIL.find(([id]) => (menu[id] || "shown") === "shown")?.[0] || current : current));
    }).catch(() => undefined);
  }, []);
  const [promoCode] = useState(makePromoCode);
  const [advisorId, setAdvisorId] = useState(sharedAdvisor);
  const [cc, setCc] = useState("");
  const [previewAt, setPreviewAt] = useState(0);
  const [terms, setTerms] = useState([]);
  const [offer, setOffer] = useState(null);
  const [cdarsRates, setCdarsRates] = useState([]);
  const [cdarsIntro, setCdarsIntro] = useState({ note: "", rates: [] });
  const [brokeredOffers, setBrokeredOffers] = useState([]);
  const [emailStyles, setEmailStyles] = useState({ advisor: "classic", colors: { ...DEFAULT_EMAIL_COLORS } });
  const [origin, setOrigin] = useState("");
  const [ratePick, setRatePick] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const advisor = advisors.find((item) => item.id === advisorId);
  const lead = leads[Math.min(previewAt, leads.length - 1)];
  const blankOffer = { intro: "", protection: "", finePrint: "", startsOn: "", endsOn: "", tiers: [] };
  const promoSet = new Set(promoMonths(offer ?? blankOffer));
  const promoTerms = terms.filter((term) => promoSet.has(Number(term.months)));
  const promoTermList = [...promoTerms].sort((a, b) => a.months - b.months);
  const selectedRates = (ratePick ?? promoTermList.map((term) => term.months)).filter((month) => promoSet.has(month));
  function toggleRate(month) {
    setRatePick((current) => {
      const base = current ?? promoTermList.map((term) => term.months);
      return base.includes(month) ? base.filter((item) => item !== month) : [...base, month].sort((a, b) => a - b);
    });
  }
  const previewOrigin = /^https?:\/\//i.test(brand.publicDomain.trim()) ? brand.publicDomain.trim().replace(/\/$/, "") : origin;
  const previewLink = previewOrigin ? `${previewOrigin}/application?invite=preview` : "";

  useEffect(() => {
    setOrigin(window.location.origin);
    getEmailStyles().then(setEmailStyles).catch(() => undefined);
    Promise.all([getCdTerms(), getPromo(), getCdarsRates(), getCdarsIntroRates(), getBrokeredOffers()]).then(([nextTerms, promo, rates, intro, banks]) => {
      setTerms(nextTerms);
      setOffer(promo);
      if (rates?.length) setCdarsRates(rates);
      if (intro) setCdarsIntro(intro);
      if (banks?.length) setBrokeredOffers(banks);
    }).catch(() => setError("This email could not be prepared."));
  }, []);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);

  const letter = useMemo(() => {
    if (!lead) return null;
    const name = lead.name.trim() || "there";
    const common = { leadName: name, company: brand.companyName, advisor, logo: brand.emailLogo, portalUrl: brand.publicDomain, companyPhone: brand.companyPhone };
    if (kind === "rates") return offer ? leadLetter({ ...common, terms, offer, months: selectedRates }) : null;
    if (kind === "exclusive") return exclusiveLetter({ ...common, terms, offer: offer ?? blankOffer, minimum: "$100,000", months: selectedRates, trustCopy: emailStyles.trust });
    if (kind === "exclusive-fdic") return exclusiveLetter({ ...common, terms, offer: offer ?? blankOffer, minimum: "$100,000", months: selectedRates, fdicStyle: "standard", trustCopy: emailStyles.trust });
    if (kind === "extension") return extensionLetter({ ...common, link: previewLink || "#", promoCode });
    if (kind === "htr") return htrLetter(common);
    if (kind === "htr-call") return htrLetter({ ...common, schedule: true, link: `${previewOrigin || "https://preview.local"}/call?token=preview` });
    if (kind === "followup") return followupLetter({ ...common, link: previewLink || "#", promoCode: "" });
    if (kind === "reminder") return promoReminderLetter({ ...common, link: previewLink || "#", promoCode, trustCopy: emailStyles.trust });
    if (kind === "year-end") return yearEndLetter({ ...common, link: previewLink || "#", promoCode });
    if (kind === "cdars") return cdarsLetter({ ...common, terms: cdarsRates, link: previewLink || "#" });
    if (kind === "cdars-intro") return cdarsIntroLetter({ ...common, terms: cdarsIntro.rates, rateNote: cdarsIntro.note });
    if (kind === "wealth") return wealthIntroLetter({ leadName: name, company: brand.companyName, advisor, logo: brand.emailLogo, portalUrl: brand.publicDomain, companyPhone: brand.companyPhone, link: previewOrigin ? `${previewOrigin}/onboarding?invite=preview` : "", callLink: previewOrigin ? `${previewOrigin}/call?token=preview` : "https://preview.local/call?token=preview", offers: brokeredOffers, terms, promo: offer });
    const copy = defaultApplicationCopy({ leadName: name, company: brand.companyName, months: 0, advisorName: advisor?.name, variant: "promo" });
    if (lead.process === "portal") copy.instruction = "Please use the button below to access your application and create a password. Once submitted, you can continue in the investor portal.";
    return applicationLetter({ ...common, months: 0, apy: "", terms: promoTerms.filter((term) => selectedRates.includes(term.months)), offer: offer ?? blankOffer, link: previewLink, variant: "promo", copy });
  }, [lead, kind, advisor, brand, terms, offer, cdarsRates, cdarsIntro, brokeredOffers, previewLink, previewOrigin, promoTerms, selectedRates, emailStyles, promoCode]);

  const step = QUICK_MAIL.find((item) => item[0] === kind)?.[2] || "lead_intro";
  const preview = letter ? renderStep(step, "client", {
    name: lead?.name?.trim() || "there",
    email: lead?.email?.trim() || "lead@example.com",
    detail: letter.text,
    companyName: brand.companyName,
    emailLogo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    extraHtml: letter.html,
    advisorStyle: emailStyles.advisor,
    emailColors: emailStyles.colors,
  }) : null;

  async function send(event) {
    event.preventDefault();
    setError("");
    if (!advisorId) {
      setError("Select an advisor.");
      return;
    }
    if ((kind === "rates" || kind === "exclusive" || kind === "exclusive-fdic" || kind === "promo") && !selectedRates.length) {
      setError("Select at least one promotional term.");
      return;
    }
    setPending(true);
    let sent = 0;
    const failed = [];
    for (const item of leads) {
      const data = { advisorId, name: item.name, email: item.email, cc };
      try {
        if (kind === "wealth") await sendLeadWealth({ data });
        else if (kind === "cdars-intro") await sendLeadCdarsIntro({ data });
        else if (kind === "cdars") await sendLeadCdars({ data });
        else if (kind === "year-end") await sendLeadYearEnd({ data });
        else if (kind === "reminder") await sendLeadPromoReminder({ data });
        else if (kind === "followup") await sendLeadFollowup({ data });
        else if (kind === "htr" || kind === "htr-call") await sendLeadHtr({ data: { ...data, schedule: kind === "htr-call" } });
        else if (kind === "exclusive" || kind === "exclusive-fdic") await sendLeadExclusive({ data: { ...data, rateMonths: selectedRates, fdicStyle: kind === "exclusive-fdic" ? "standard" : "added" } });
        else if (kind === "extension") await sendLeadExtension({ data });
        else if (kind === "promo") {
          const copy = defaultApplicationCopy({ leadName: item.name, company: brand.companyName, months: 0, advisorName: advisor?.name, variant: "promo" });
          if (item.process === "portal") copy.instruction = "Please use the button below to access your application and create a password. Once submitted, you can continue in the investor portal.";
          await sendLeadApplication({ data: { ...data, months: 0, kind: "promo", process: item.process === "portal" ? "portal" : "assisted", copy, rateMonths: selectedRates } });
        } else await sendLeadIntro({ data: kind === "rates" ? { ...data, rateMonths: selectedRates } : data });
        sent += 1;
      } catch (caught) {
        failed.push(`${item.name}: ${caught instanceof Error && caught.message ? caught.message : "could not be sent"}`);
      }
    }
    setPending(false);
    if (failed.length) {
      setError(sent ? `Sent ${sent}. ${failed.join(" ")}` : failed.join(" "));
      return;
    }
    onSent(sent === 1 ? `Sent to ${leads[0]?.email || "the lead"}.` : `Sent to ${sent} leads.`, leads.map((item) => item.id));
  }

  return <form className="mt-4 rounded-lg border border-border bg-surface p-4" onSubmit={(event) => void send(event)}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-primary">{leads.length === 1 ? `Email ${leads[0].name}` : `Email ${leads.length} leads`}</h2>
        <p className="mt-1 text-sm text-fg">Each person receives their own letter. Application links are created when you send.</p>
      </div>
      <button type="button" className="min-h-11 px-3 text-sm font-semibold text-primary" onClick={onClose}>Close</button>
    </div>
    <div className="mt-3 grid gap-3 lg:grid-cols-3">
      <label className="block text-sm">
        <span className="font-semibold text-primary">Email</span>
        <select className={`${controlClass} mt-1`} value={kind} onChange={(event) => setKind(event.target.value)}>
          {QUICK_MAIL.filter(([id]) => (letterMenu[id] || "shown") === "shown").map(([id, label]) => <option key={id} value={id}>{leadLetterName(id, label, letterMenu)}</option>)}
        </select>
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-primary">From</span>
        <select className={`${controlClass} mt-1`} value={advisorId} disabled={Boolean(lockedAdvisorId)} onChange={(event) => setAdvisorId(event.target.value)}>
          <option value="">Select an advisor</option>
          {advisors.map((item) => <option key={item.id} value={item.id}>{item.name}{item.mailbox ? ` · ${item.mailbox}` : ""}</option>)}
        </select>
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-primary">CC</span>
        <input className={`${controlClass} mt-1`} value={cc} placeholder="Optional. Separate addresses with commas" onChange={(event) => setCc(event.target.value)} />
      </label>
    </div>
    {(kind === "rates" || kind === "exclusive" || kind === "promo") ? <div className="mt-3"><PromoRateChecks terms={promoTermList} selected={selectedRates} onToggle={toggleRate} /></div> : null}
    {leads.length > 1 ? <div className="mt-3 flex flex-wrap gap-2">{leads.map((item, index) => <button key={item.id} type="button" className={"min-h-9 rounded-full border px-3 text-sm " + (index === Math.min(previewAt, leads.length - 1) ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setPreviewAt(index)}>{item.name}</button>)}</div> : null}
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {preview ? <LetterPreview html={preview.html} title={letter.subject} height="h-[640px]" meta={<div><p className="mt-3"><span className="inline-block w-14 text-[#8c8c8c]">From</span>{advisor?.mailbox ? `${advisor.name} <${advisor.mailbox}>` : advisor?.name || "Advisor"}</p><p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">To</span>{`${lead.name} <${lead.email}>`}</p>{cc.trim() ? <p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">CC</span>{cc.trim()}</p> : null}<p className="mt-1 font-semibold text-primary"><span className="inline-block w-14 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p></div>} /> : <p className="mt-3 text-sm text-fg">Loading the letter…</p>}
    <button type="submit" className="mt-4 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending || !preview}>{pending ? "Sending…" : leads.length > 1 ? `Send ${leads.length} emails` : "Send email"}</button>
  </form>;
}

function PipelineLeadsPanel({ lockedAdvisorId = "" }) {
  const [page, setPage] = useState(null);
  const [draft, setDraft] = useState(emptyLead);
  const [advisors, setAdvisors] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("");
  const [status, setStatus] = useState("");
  const [advisorId, setAdvisorId] = useState(lockedAdvisorId || "");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [withEmail, setWithEmail] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [syncing, setSyncing] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [importing, setImporting] = useState(false);
  const [sheetLeads, setSheetLeads] = useState([]);
  const [sheetName, setSheetName] = useState("");
  const [importReport, setImportReport] = useState(null);
  const [importAdvisorId, setImportAdvisorId] = useState("");
  const [importProcess, setImportProcess] = useState("assisted");
  const [exporting, setExporting] = useState(false);
  const [openId, setOpenId] = useState("");
  const [picked, setPicked] = useState([]);
  const [mailLeads, setMailLeads] = useState(null);
  const [sort, setSort] = useState("");
  const [direction, setDirection] = useState("asc");
  const [calls, setCalls] = useState([]);
  const phone = usePhone();

  function load(nextPage = pageNumber) {
    return listCrmLeads({ data: { page: nextPage, query, source, status, advisorId, from, to, withEmail, sort, direction } }).then((result) => {
      setPage(result);
      setPageNumber(result.page);
      void listCallRequests().then(setCalls).catch(() => setCalls([]));
      return result;
    });
  }

  useEffect(() => {
    void listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load(1).catch(() => setError("Leads could not be loaded."));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query, source, status, advisorId, from, to, withEmail, sort, direction]);

  function chooseSort(next) {
    if (sort === next) setDirection((current) => current === "asc" ? "desc" : "asc");
    else {
      setSort(next);
      setDirection("asc");
    }
  }

  async function save(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      await saveCrmLead({ data: draft });
      setDraft(emptyLead());
      await load();
      setNotice("Lead saved.");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Could not save this lead.");
    }
  }

  async function setAdvisor(lead, nextAdvisorId) {
    setError("");
    setNotice("");
    try {
      await saveCrmLead({ data: { ...lead, advisorId: nextAdvisorId } });
      if (draft.id === lead.id) setDraft({ ...draft, advisorId: nextAdvisorId });
      await load();
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Could not update this lead.");
    }
  }

  async function remove(id) {
    setError("");
    try {
      await deleteCrmLead({ data: { id } });
      if (draft.id === id) setDraft(emptyLead());
      await load();
    } catch {
      setError("Could not remove this lead.");
    }
  }

  async function syncLeads() {
    setSyncing(true);
    setError("");
    setNotice("");
    try {
      const result = await importPerfexLeads();
      await load(1);
      setNotice(`Sync finished. ${result.created} new, ${result.updated} updated, ${result.skipped} already here with the same email.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Leads could not be synced.");
    } finally {
      setSyncing(false);
    }
  }

  const rows = page?.rows ?? [];
  const selectable = rows.filter(leadHasEmail);
  const allPicked = selectable.length > 0 && selectable.every((lead) => picked.some((item) => item.id === lead.id));

  function toggleLead(lead) {
    setPicked((current) => current.some((item) => item.id === lead.id) ? current.filter((item) => item.id !== lead.id) : [...current, lead]);
  }

  function togglePage(checked) {
    setPicked((current) => {
      const ids = new Set(selectable.map((lead) => lead.id));
      const rest = current.filter((item) => !ids.has(item.id));
      return checked ? [...rest, ...selectable] : rest;
    });
  }

  function openMail(list) {
    const ready = [];
    let skipped = 0;
    for (const lead of list) {
      const fresh = rows.find((item) => item.id === lead.id) || lead;
      if (leadHasEmail(fresh)) ready.push(fresh);
      else skipped += 1;
    }
    if (!ready.length) {
      setError("Choose a lead that has an email address.");
      setMailLeads(null);
      return;
    }
    setError("");
    if (skipped) setNotice(`Skipped ${skipped} ${skipped === 1 ? "lead" : "leads"} without an email.`);
    setMailLeads(ready);
  }

  async function reviewSheet(leads, advisor = importAdvisorId, process = importProcess) {
    if (!leads.length) {
      setImportReport(null);
      return;
    }
    const report = await previewCrmLeadImport({ data: { leads, advisorId: advisor, process } });
    setImportReport(report);
  }

  async function chooseSheet(file) {
    setError("");
    setNotice("");
    if (!file) return;
    try {
      const leads = await readLeadWorkbook(file);
      setSheetLeads(leads);
      setSheetName(file.name);
      setImportReport(null);
      setImportOpen(true);
      await reviewSheet(leads);
    } catch (caught) {
      setSheetLeads([]);
      setSheetName("");
      setImportReport(null);
      setError(caught instanceof Error && caught.message ? caught.message : "The spreadsheet could not be read.");
    }
  }

  async function importSheet() {
    if (!sheetLeads.length) return;
    setImporting(true);
    setError("");
    setNotice("");
    try {
      const result = await importCrmLeads({ data: { leads: sheetLeads, advisorId: importAdvisorId, process: importProcess } });
      await load(1);
      const skipped = result.skipped ? ` ${result.skipped} already had the same email and were left as they are.` : "";
      const updated = result.updated ? ` Updated the # on ${result.updated} existing ${result.updated === 1 ? "lead" : "leads"}.` : "";
      const problems = result.problems?.length ? ` ${result.problems.join(" ")}` : "";
      setNotice(`Added ${result.created} ${result.created === 1 ? "lead" : "leads"}.${updated}${skipped}${problems}`);
      setImportOpen(false);
      setSheetLeads([]);
      setSheetName("");
      setImportReport(null);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The leads could not be imported.");
    } finally {
      setImporting(false);
    }
  }

  async function exportSheet() {
    setExporting(true);
    setError("");
    setNotice("");
    try {
      const result = await exportCrmLeads({ data: { query, source, status, advisorId, from, to, withEmail, sort, direction } });
      if (!result.rows.length) throw new Error("No leads match these filters.");
      const XLSX = await import("xlsx");
      const sheet = XLSX.utils.json_to_sheet(result.rows.map((lead) => ({
        "#": lead.leadNumber,
        Name: lead.name,
        Email: lead.email,
        Phone: lead.phone,
        Amount: lead.amount,
        Term: lead.term,
        Objective: lead.objective,
        Liquidity: lead.liquidity,
        Source: lead.source,
        Status: lead.status,
        Advisor: lead.advisor,
        Process: lead.process,
        Received: lead.receivedAt ? new Date(lead.receivedAt).toLocaleString() : "",
      })));
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, sheet, "Leads");
      XLSX.writeFile(book, "leads.xlsx");
      setNotice(`Exported ${result.rows.length} ${result.rows.length === 1 ? "lead" : "leads"}.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The leads could not be exported.");
    } finally {
      setExporting(false);
    }
  }

  return <section>
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-3xl font-semibold">Leads</h1>
        <p className="mt-2 max-w-2xl text-fg">{lockedAdvisorId ? "These are the leads assigned to you. Use Email to open a letter, or switch to Lead emails to send one." : "Search the pipeline, then filter by source, status, advisor, or when the lead arrived. Add many leads at once from an Excel file."}</p>
      </div>
      {lockedAdvisorId ? null : <div className="flex flex-wrap gap-2">
        <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => setImportOpen((current) => !current)}>{importOpen ? "Close import" : "Import Excel"}</button>
        <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={exporting} onClick={() => void exportSheet()}>{exporting ? "Exporting…" : "Export"}</button>
        <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={syncing} onClick={() => void syncLeads()}>{syncing ? "Syncing…" : "Sync leads"}</button>
      </div>}
    </div>
    {importOpen ? <div className="mt-4 rounded-lg border border-border bg-surface p-4">
      <h2 className="text-lg font-semibold text-primary">Add leads from Excel</h2>
      <p className="mt-1 max-w-2xl text-sm text-fg">Use one row per lead. The first row must be the column names. Name is required for a new lead. #, email, phone, amount, term, objective, liquidity, source, advisor, and process are optional. If the email is already here and the row has a #, that number is saved on the existing lead.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => void downloadLeadTemplate()}>Download template</button>
        <label className="min-h-11 cursor-pointer rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary">
          Choose file
          <input type="file" accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; void chooseSheet(file); }} />
        </label>
      </div>
      {sheetName ? <p className="mt-3 text-sm text-fg">{sheetName} · {sheetLeads.length} {sheetLeads.length === 1 ? "row" : "rows"} in the file{importReport ? "" : " · checking who is already here…"}</p> : null}
      {importReport ? <div className="mt-3">
        <p className="text-sm text-fg">{importReport.created} new · {importReport.existing} already in · {importReport.updated} number {importReport.updated === 1 ? "update" : "updates"} · {importReport.duplicates} repeated in the file · {importReport.problems} {importReport.problems === 1 ? "problem" : "problems"}</p>
        <div className="mt-2 max-h-96 overflow-auto rounded-md border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="sticky top-0 bg-[#f7f7f7] text-xs uppercase tracking-wide text-heading">
              <tr>
                <th className="px-3 py-2">Row</th>
                <th className="px-3 py-2">Result</th>
                <th className="px-3 py-2">In the file</th>
                <th className="px-3 py-2">Already here</th>
                <th className="px-3 py-2">Note</th>
              </tr>
            </thead>
            <tbody>
              {importReport.rows.map((row) => <tr key={`${row.line}-${row.email}`} className="border-t border-border">
                <td className="px-3 py-2 whitespace-nowrap">{row.line}</td>
                <td className="px-3 py-2 whitespace-nowrap font-semibold text-primary">{row.action === "new" ? "New" : row.action === "update" ? "Update #" : row.action === "exists" ? "Already in" : row.action === "duplicate" ? "Repeated" : "Problem"}</td>
                <td className="px-3 py-2">{row.name || "No name"}{row.email ? ` · ${row.email}` : ""}{row.leadNumber ? ` · #${row.leadNumber}` : ""}</td>
                <td className="px-3 py-2">{row.existingName ? `${row.existingName}${row.existingNumber ? ` · #${row.existingNumber}` : ""}${row.existingStatus ? ` · ${row.existingStatus}` : ""}${row.existingAdvisor ? ` · ${row.existingAdvisor}` : ""}` : "—"}</td>
                <td className="px-3 py-2 text-fg">{row.note}</td>
              </tr>)}
            </tbody>
          </table>
        </div>
      </div> : null}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="font-semibold text-primary">Advisor when the file does not name one</span>
          <select className={`${controlClass} mt-1`} value={importAdvisorId} onChange={(event) => { const value = event.target.value; setImportAdvisorId(value); if (sheetLeads.length) void reviewSheet(sheetLeads, value, importProcess).catch(() => setError("The import report could not be refreshed.")); }}>
            <option value="">Unassigned</option>
            {advisors.map((advisor) => <option key={advisor.id} value={advisor.id}>{advisor.name}</option>)}
          </select>
        </label>
        <label className="block text-sm">
          <span className="font-semibold text-primary">Who completes the certificate</span>
          <select className={`${controlClass} mt-1`} value={importProcess} onChange={(event) => { const value = event.target.value; setImportProcess(value); if (sheetLeads.length) void reviewSheet(sheetLeads, importAdvisorId, value).catch(() => setError("The import report could not be refreshed.")); }}>
            <option value="assisted">Advisor processes the deal</option>
            <option value="portal">Client uses the portal</option>
          </select>
        </label>
      </div>
      <button type="button" className="mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={importing || !importReport || (!importReport.created && !importReport.updated)} onClick={() => void importSheet()}>{importing ? "Importing…" : !importReport ? "Checking the file…" : importReport.created || importReport.updated ? `Import ${importReport.created} new${importReport.updated ? `, update ${importReport.updated} #` : ""}` : "Nothing new to import"}</button>
    </div> : null}
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}
    <div className="mt-4 grid gap-3 lg:grid-cols-4">
      <label className="block text-sm lg:col-span-2">
        <span className="font-semibold text-primary">Search</span>
        <input className={`${controlClass} mt-1`} value={query} placeholder="Name, email, or phone" onChange={(event) => setQuery(event.target.value)} />
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-primary">Source</span>
        <select className={`${controlClass} mt-1`} value={source} onChange={(event) => setSource(event.target.value)}>
          <option value="">All sources</option>
          {(page?.sources ?? []).map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-primary">Status</span>
        <select className={`${controlClass} mt-1`} value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">All statuses</option>
          {(page?.statuses ?? []).map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-primary">Advisor</span>
        <select className={`${controlClass} mt-1`} value={lockedAdvisorId || advisorId} disabled={Boolean(lockedAdvisorId)} onChange={(event) => setAdvisorId(event.target.value)}>
          {lockedAdvisorId ? null : <option value="">All advisors</option>}
          {advisors.map((advisor) => <option key={advisor.id} value={advisor.id}>{advisor.name}</option>)}
        </select>
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-primary">Received from</span>
        <input type="date" className={`${controlClass} mt-1`} value={from} onChange={(event) => setFrom(event.target.value)} />
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-primary">Received to</span>
        <input type="date" className={`${controlClass} mt-1`} value={to} onChange={(event) => setTo(event.target.value)} />
      </label>
      <label className="flex min-h-11 items-center gap-2 self-end text-sm font-semibold text-primary">
        <input type="checkbox" checked={withEmail} onChange={(event) => setWithEmail(event.target.checked)} />
        Has an email
      </label>
    </div>
    {picked.length ? <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
      <p className="font-semibold text-primary">{picked.length} selected</p>
      <button type="button" className="min-h-11 px-3 font-semibold text-primary" onClick={() => openMail(picked)}>Email selected</button>
      <button type="button" className="min-h-11 px-3 font-semibold text-primary" onClick={() => setPicked([])}>Clear</button>
    </div> : null}
    {mailLeads ? <LeadQuickMail key={mailLeads.map((lead) => lead.id).join(",")} leads={mailLeads} advisors={advisors} lockedAdvisorId={lockedAdvisorId} onClose={() => setMailLeads(null)} onSent={(message, sentIds) => { setNotice(message); setMailLeads(null); setPicked((current) => current.filter((item) => !sentIds.includes(item.id))); void load().catch(() => undefined); }} /> : null}
    {calls.length ? <div className="mt-4 rounded-lg border border-border bg-surface p-4">
      <h2 className="text-lg font-semibold text-primary">Call requests</h2>
      <ul className="mt-2 grid gap-2 text-sm">{calls.map((call) => <li key={`${call.email}-${call.submittedAt}`} className="text-fg"><span className="font-semibold text-primary">{call.name}</span> · {callDay(call.callOn)} · {call.callTime}{call.timeZone ? ` ${call.timeZone}` : ""} · <button type="button" className="inline-flex min-h-11 items-center font-semibold text-primary" onClick={() => phone?.callNumber(call.phone, call.name)}>{call.phone}</button>{call.note ? ` · ${call.note}` : ""}{call.advisorName ? ` · ${call.advisorName}` : ""}</li>)}</ul>
    </div> : null}
    <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface">
      <table className="w-full min-w-[860px] text-left text-sm">
        <thead className="border-b border-border text-xs tracking-wide text-primary uppercase">
          <tr>
            <th className="w-10 px-3 py-3"><input type="checkbox" checked={allPicked} disabled={!selectable.length} aria-label="Select leads on this page" onClick={(event) => event.stopPropagation()} onChange={(event) => togglePage(event.target.checked)} /></th>
            <LeadSortHeader label="#" column="number" sort={sort} direction={direction} onSort={chooseSort} />
            <LeadSortHeader label="Lead" column="name" sort={sort} direction={direction} onSort={chooseSort} />
            <LeadSortHeader label="Status" column="status" sort={sort} direction={direction} onSort={chooseSort} />
            <LeadSortHeader label="Advisor" column="advisor" sort={sort} direction={direction} onSort={chooseSort} />
          </tr>
        </thead>
        <tbody>
          {rows.map((lead) => <Fragment key={lead.id}>
            <tr className={"cursor-pointer border-b border-border last:border-0 " + (openId === lead.id ? "bg-step-idle" : "")} onClick={() => setOpenId((current) => current === lead.id ? "" : lead.id)}>
              <td className="px-3 py-3" onClick={(event) => event.stopPropagation()}>
                <input type="checkbox" checked={picked.some((item) => item.id === lead.id)} disabled={!leadHasEmail(lead)} aria-label={`Select ${lead.name}`} onChange={() => toggleLead(lead)} />
              </td>
              <td className="px-4 py-3 font-semibold text-primary">{lead.leadNumber || "—"}</td>
              <td className="px-4 py-3">
                <span className="block font-semibold text-primary">{lead.name}</span>
                <span className="flex flex-wrap items-center gap-x-1 text-fg">{lead.email ? <span>{lead.email}</span> : null}{lead.email && lead.phone ? <span>·</span> : null}{lead.phone ? <button type="button" className="inline-flex min-h-11 items-center font-semibold text-primary" onClick={(event) => { event.stopPropagation(); phone?.callNumber(lead.phone, lead.name); }}>{lead.phone}</button> : null}{!lead.email && !lead.phone ? <span>No contact</span> : null}</span>
                {calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()) ? <span className="mt-1 block text-sm font-semibold text-primary">Call {callDay(calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()).callOn)} · {calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()).callTime}{calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()).timeZone ? ` ${calls.find((call) => call.email.toLowerCase() === (lead.email || "").toLowerCase()).timeZone}` : ""}</span> : null}
                <div className="mt-1 flex gap-1" onClick={(event) => event.stopPropagation()}>
                  <button type="button" className="min-h-11 px-3 text-sm font-semibold text-primary" onClick={() => openMail([lead])}>Email</button>
                  {lockedAdvisorId ? null : <button type="button" className="min-h-11 px-3 text-sm font-semibold text-primary" onClick={() => { setDraft(lead); document.getElementById("lead-editor")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>Edit</button>}
                  {lockedAdvisorId ? null : <button type="button" className="min-h-11 px-3 text-sm font-semibold text-primary" onClick={() => void remove(lead.id)}>Remove</button>}
                </div>
              </td>
              <td className="px-4 py-3">{lead.status || "—"}</td>
              <td className="px-4 py-3" onClick={(event) => event.stopPropagation()}>
                <select className={controlClass} aria-label={`Advisor for ${lead.name}`} value={lead.advisorId || ""} disabled={Boolean(lockedAdvisorId)} onChange={(event) => void setAdvisor(lead, event.target.value)}>
                  <option value="">Unassigned</option>
                  {advisors.map((advisor) => <option key={advisor.id} value={advisor.id}>{advisor.name}</option>)}
                </select>
              </td>
            </tr>
            {openId === lead.id ? <tr className="border-b border-border bg-bg">
              <td className="px-4 py-4" colSpan={5}>
                <dl className="grid gap-3 sm:grid-cols-3">
                  {[["#", lead.leadNumber], ["Amount", lead.amount], ["Term", lead.term], ["Objective", [lead.objective, lead.liquidity].filter(Boolean).join(" · ")], ["Source", lead.source], ["Received", lead.receivedAt ? new Date(lead.receivedAt).toLocaleString() : ""]].map(([label, value]) => <div key={label}><dt className="text-xs font-semibold tracking-wide text-primary uppercase">{label}</dt><dd className="mt-1 text-sm text-fg">{value || "—"}</dd></div>)}
                </dl>
              </td>
            </tr> : null}
          </Fragment>)}
        </tbody>
      </table>
      {page && rows.length === 0 ? <p className="px-4 py-6 text-sm text-fg">No leads match these filters.</p> : null}
    </div>
    {page && page.total > 0 ? <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
      <p className="text-fg">{page.total.toLocaleString()} leads · {(page.page - 1) * page.pageSize + 1}–{Math.min(page.page * page.pageSize, page.total).toLocaleString()}</p>
      <div className="flex gap-2">
        <button type="button" className="min-h-10 rounded-md border border-border px-3 font-semibold text-primary disabled:opacity-40" disabled={page.page <= 1} onClick={() => void load(page.page - 1).catch(() => setError("Leads could not be loaded."))}>Previous</button>
        <button type="button" className="min-h-10 rounded-md border border-border px-3 font-semibold text-primary disabled:opacity-40" disabled={page.page * page.pageSize >= page.total} onClick={() => void load(page.page + 1).catch(() => setError("Leads could not be loaded."))}>Next</button>
      </div>
    </div> : null}
    {lockedAdvisorId ? null : <form id="lead-editor" className="mt-6 grid gap-3 rounded-md border border-border bg-surface p-4 sm:grid-cols-2" onSubmit={(event) => void save(event)}>
      <h2 className="text-lg font-semibold text-primary sm:col-span-2">{draft.id ? "Edit lead" : "Add lead"}</h2>
      <p className="text-sm text-fg sm:col-span-2"><span className="font-medium text-primary">#</span> {draft.leadNumber || "—"} · set only by Perfex sync or Excel import</p>
      <AdminField label="Name" value={draft.name} onChange={(name) => setDraft({ ...draft, name })} />
      <label className="block"><span className="mb-1.5 block text-sm font-medium">Email</span><input className={controlClass} value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} /><span className="mt-1 block text-sm text-fg">One address, or several separated by commas. Every address receives this lead’s email.</span></label>
      <AdminField label="Phone" value={draft.phone} onChange={(phone) => setDraft({ ...draft, phone })} />
      <AdminField label="Preferred deposit amount" value={draft.amount} onChange={(amount) => setDraft({ ...draft, amount })} />
      <AdminField label="Term" value={draft.term} onChange={(term) => setDraft({ ...draft, term })} />
      <AdminField label="Objective" value={draft.objective} onChange={(objective) => setDraft({ ...draft, objective })} />
      <AdminField label="Liquidity" value={draft.liquidity} onChange={(liquidity) => setDraft({ ...draft, liquidity })} />
      <AdminField label="Lead source" value={draft.source} onChange={(source) => setDraft({ ...draft, source })} />
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Advisor</span>
        <select className={controlClass} value={draft.advisorId || ""} onChange={(event) => setDraft({ ...draft, advisorId: event.target.value })}>
          <option value="">Unassigned</option>
          {advisors.map((advisor) => <option key={advisor.id} value={advisor.id}>{advisor.name}</option>)}
        </select>
      </label>
      <div className="sm:col-span-2">
        <p className="mb-1.5 text-sm font-medium">Who completes the certificate</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + ((draft.process || "assisted") === "assisted" ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setDraft({ ...draft, process: "assisted" })}>Advisor processes the deal</button>
          <button type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (draft.process === "portal" ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setDraft({ ...draft, process: "portal" })}>Client uses the portal</button>
        </div>
        <p className="mt-2 text-sm text-fg">{draft.process === "portal" ? "The application asks for a password and the client continues in the portal." : "Default. The application does not ask for a password. You complete the certificate."}</p>
      </div>
      {draft.status ? <p className="text-sm text-fg sm:col-span-2">Status: {draft.status}</p> : null}
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Lead receive time</span>
        <input type="datetime-local" className={controlClass} value={leadTimeInput(draft.receivedAt)} onChange={(event) => setDraft({ ...draft, receivedAt: event.target.value ? new Date(event.target.value).toISOString() : "" })} />
      </label>
      <div className="flex items-end gap-2">
        <button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 font-semibold text-on-primary">Save lead</button>
        {draft.id ? <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => setDraft(emptyLead())}>Cancel</button> : null}
      </div>
    </form>}
  </section>;
}

function callDay(value) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function LeadSortHeader({ label, column, sort, direction, onSort }) {
  const active = sort === column;
  return <th className="px-4 py-3 font-semibold" aria-sort={active ? direction === "asc" ? "ascending" : "descending" : "none"}>
    <button type="button" className="inline-flex min-h-11 items-center gap-1 uppercase" onClick={() => onSort(column)}>
      {label}
      <ChevronDown className={"size-3.5 " + (active ? "" : "opacity-30 ") + (active && direction === "asc" ? "rotate-180" : "")} />
    </button>
  </th>;
}

function ClientPortfolioUpdates() {
  const brand = useBrand();
  const [groups, setGroups] = useState(null);
  const [logins, setLogins] = useState([]);
  const [advisors, setAdvisors] = useState([]);
  const [styles, setStyles] = useState(null);
  const [openEmail, setOpenEmail] = useState("");
  const [asOf, setAsOf] = useState(localDateInput);
  const [advisorId, setAdvisorId] = useState(rememberedAdvisor());
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [formAdvisor, setFormAdvisor] = useState(rememberedAdvisor());
  const [drafts, setDrafts] = useState([{ openedOn: "", amount: "", apy: "", months: "" }]);
  const [savingClient, setSavingClient] = useState(false);
  useEffect(() => {
    listFundings().then(rows => {
      const grouped = new Map();
      for (const row of rows) {
        if (row.status !== "payment_approved") continue;
        const email = String(row.email || "").trim().toLowerCase();
        if (!email) continue;
        const current = grouped.get(email) || { email, name: "", advisorId: "", rows: [] };
        const name = String(row.signerName || "").trim();
        if (name) current.name = name;
        if (!current.advisorId && row.advisorId) current.advisorId = row.advisorId;
        current.rows.push(row);
        current.rows.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
        grouped.set(email, current);
      }
      setGroups([...grouped.values()].sort((a, b) => (a.name || a.email).localeCompare(b.name || b.email)));
    }).catch(() => setError("Active CDs could not be loaded."));
    listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
    listManualCdClients().then(setLogins).catch(() => setLogins([]));
    getEmailStyles().then(setStyles).catch(() => setStyles(null));
  }, [reloadKey]);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);
  const open = (groups || []).find(group => group.email === openEmail) || null;
  const advisor = advisors.find(item => item.id === advisorId) || null;
  const holdings = open ? portfolioHoldings(open.rows, open.email, "", null) : [];
  const letter = open && advisor && holdings.length ? cdUpdateLetter({
    leadName: open.name || open.email,
    company: brand.companyName,
    asOf,
    holdings,
    advisor,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone
  }) : null;
  const previewHtml = letter ? applyEmailStyle(letter.html, styles?.advisor || "classic", styles?.colors || null) : "";
  async function sendUpdate() {
    if (!open) return;
    setError("");
    setNotice("");
    setPending(true);
    try {
      const result = await sendActiveCdUpdate({ data: { id: open.rows[0].id, asOf, advisorId: advisor?.id || open.advisorId || "" } });
      setOpenEmail("");
      setNotice(`Portfolio update sent to ${result.email}. It includes every active CD.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The update could not be sent.");
    } finally {
      setPending(false);
    }
  }
  function patchDraft(index, field, value) {
    setDrafts(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item));
  }
  async function saveClient(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSavingClient(true);
    try {
      const result = await saveExistingClientCds({ data: { name: clientName, email: clientEmail, advisorId: formAdvisor, cds: drafts } });
      setClientName("");
      setClientEmail("");
      setDrafts([{ openedOn: "", amount: "", apy: "", months: "" }]);
      setReloadKey(value => value + 1);
      setNotice(result.password ? `${result.count} active ${result.count === 1 ? "CD" : "CDs"} added for ${result.email}. Portal login ${result.email} · temporary password ${result.password}` : `${result.count} active ${result.count === 1 ? "CD" : "CDs"} added for ${result.email}. The existing portal login was kept.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The client could not be saved.");
    } finally {
      setSavingClient(false);
    }
  }
  return <div className="mt-6">
    <h2 className="text-lg font-semibold text-primary">CD portfolio updates</h2>
    <p className="mt-1 text-sm text-fg">Clients with more than one active CD are listed once. Add a client who already held certificates before this desk, then send one report for every CD.</p>
    <form className="mt-4 rounded-lg border border-border bg-surface p-4" onSubmit={event => void saveClient(event)}>
      <h3 className="text-base font-semibold text-primary">Add a client with active CDs</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm"><span className="font-semibold text-primary">Name</span><input className={`${controlClass} mt-1`} value={clientName} onChange={event => setClientName(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Email</span><input type="email" className={`${controlClass} mt-1`} value={clientEmail} onChange={event => setClientEmail(event.target.value)} /></label>
        <label className="block text-sm sm:col-span-2"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={formAdvisor} onChange={event => setFormAdvisor(event.target.value)}><option value="">Choose an advisor</option>{advisors.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      </div>
      <div className="mt-4 grid gap-3">
        {drafts.map((cd, index) => <div key={index} className="grid gap-3 rounded-md border border-border p-3 sm:grid-cols-4">
          <p className="text-sm font-semibold text-primary sm:col-span-4">CD {index + 1}</p>
          <label className="block text-sm"><span className="font-semibold text-primary">Opened</span><input type="date" className={`${controlClass} mt-1`} value={cd.openedOn} onChange={event => patchDraft(index, "openedOn", event.target.value)} /></label>
          <label className="block text-sm"><span className="font-semibold text-primary">Principal</span><input className={`${controlClass} mt-1`} inputMode="decimal" placeholder="250,000" value={cd.amount} onChange={event => patchDraft(index, "amount", event.target.value)} /></label>
          <label className="block text-sm"><span className="font-semibold text-primary">Rate</span><input className={`${controlClass} mt-1`} placeholder="5.125%" value={cd.apy} onChange={event => patchDraft(index, "apy", event.target.value)} /></label>
          <label className="block text-sm"><span className="font-semibold text-primary">Term, months</span><input className={`${controlClass} mt-1`} inputMode="numeric" placeholder="22" value={cd.months} onChange={event => patchDraft(index, "months", event.target.value.replace(/[^\d]/g, "").slice(0, 3))} /></label>
          {drafts.length > 1 ? <div className="sm:col-span-4"><button type="button" className="text-sm font-semibold text-primary" onClick={() => setDrafts(current => current.filter((_, itemIndex) => itemIndex !== index))}>Remove this CD</button></div> : null}
        </div>)}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" disabled={drafts.length >= 12} onClick={() => setDrafts(current => [...current, { openedOn: "", amount: "", apy: "", months: "" }])}>Add another CD</button>
        <button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={savingClient}>{savingClient ? "Saving…" : "Save client"}</button>
      </div>
    </form>
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}
    {!groups ? <p className="mt-3 text-sm text-fg">Loading…</p> : groups.length === 0 ? <p className="mt-3 text-sm text-fg">No clients with an active CD yet.</p> : <ul className="mt-3 grid gap-3">{groups.map(group => <li key={group.email} className="rounded-lg border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div>
          <p className="font-semibold text-primary">{group.name || group.email}</p>
          <p className="text-sm text-fg">{group.email} · {group.rows.length} active {group.rows.length === 1 ? "CD" : "CDs"}</p>
          <ul className="mt-2 grid gap-1">
            {group.rows.map(row => {
              const months = Number(String(row.termLabel || "").match(/(\d+)-month/)?.[1] || 0);
              return <li key={row.id} className="text-sm text-fg">{row.termLabel || "Certificate"} · {row.amount} · opened {row.createdAt}{months ? ` · matures ${addMonths(row.createdAt, months)}` : ""}</li>;
            })}
          </ul>
          {(() => {
            const login = logins.find(item => item.email === group.email);
            if (!login) return null;
            return <p className="mt-2 text-sm text-fg">{login.pendingPassword ? `Portal login ${login.email} · temporary password ${login.pendingPassword}` : login.hasLogin ? "Portal login exists. Set a new temporary password under Active CDs added on the desk to see it." : "No portal login yet. Create one under Active CDs added on the desk."}</p>;
          })()}
        </div>
        <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => {
          setError("");
          setOpenEmail(current => {
            const next = current === group.email ? "" : group.email;
            if (next) setAdvisorId(group.advisorId || rememberedAdvisor());
            return next;
          });
        }}>{openEmail === group.email ? "Hide update" : "Send update"}</button>
      </div>
      {openEmail === group.email ? <div className="border-t border-border px-4 py-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm"><span className="font-semibold text-primary">As of</span><input type="date" className={`${controlClass} mt-1`} value={asOf} onChange={event => setAsOf(event.target.value)} /></label>
          <label className="block text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisorId} onChange={event => setAdvisorId(event.target.value)}><option value="">Choose an advisor</option>{advisors.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        </div>
        {letter ? <LetterPreview html={previewHtml} title={letter.subject} height="h-[640px]" meta={<div><p className="mt-3"><span className="inline-block w-14 text-[#8c8c8c]">From</span>{advisor.mailbox ? `${advisor.name} <${advisor.mailbox}>` : advisor.name}</p><p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">To</span>{`${group.name || group.email} <${group.email}>`}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-14 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p></div>} /> : <p className="mt-3 text-sm text-fg">Choose an advisor to preview every active CD for this client.</p>}
        <button type="button" className="mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending || !letter} onClick={() => void sendUpdate()}>{pending ? "Sending…" : "Send current update"}</button>
      </div> : null}
    </li>)}</ul>}
  </div>;
}
function ClientsPanel({
  rows,
  onRefresh,
  onStatus,
  onMailed,
  onRemove
}) {
  const [pendingId, setPendingId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState("");
  const listed = rows.filter(row => row.payload?.source !== "desk-cd");
  const selected = listed.find(row => row.id === selectedId) ?? null;
  async function openAs(id) {
    setError("");
    setPendingId(id);
    try {
      await signInAsClient({
        data: {
          id
        }
      });
      window.location.assign("/portal");
    } catch {
      setError("Could not sign in as this client.");
      setPendingId(null);
    }
  }
  return <section>
    <h1 className="text-3xl font-semibold">Clients</h1>
    <p className="mt-2 text-fg">Approved investors, including clients whose active CD was added on the desk. Sign in as a client to open their portal.</p>
    <ClientPortfolioUpdates />
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    <ManualCdClients onRefresh={onRefresh} onOpen={openAs} pendingId={pendingId} />
    {listed.length === 0 ? <p className="mt-4 rounded-lg border border-border bg-surface px-4 py-6 text-sm text-fg">No approved application clients yet.</p> : <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface"><table className="w-full min-w-[640px] text-left text-sm"><thead className="border-b border-border text-xs tracking-wide text-primary uppercase"><tr><th className="px-4 py-3 font-semibold">Client</th><th className="px-4 py-3 font-semibold">Account</th><th className="px-4 py-3 font-semibold">Approved</th><th className="px-4 py-3 font-semibold" /></tr></thead><tbody>{listed.map(row => <tr key={row.id} className={"cursor-pointer border-b border-border last:border-0 " + (row.id === selectedId ? "bg-step-idle" : "")} onClick={() => setSelectedId(row.id)}><td className="px-4 py-3"><span className="block font-semibold text-primary">{row.applicantName}</span><span className="text-fg">{row.email}</span></td><td className="px-4 py-3">{row.accountType}</td><td className="px-4 py-3">{row.submittedAt} UTC</td><td className="px-4 py-3 text-right"><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pendingId === row.id} onClick={event => {
                event.stopPropagation();
                openAs(row.id);
              }}>{pendingId === row.id ? "Signing in…" : "Sign in as user"}</button></td></tr>)}</tbody></table></div>}
    {selected ? <ApplicationDetail row={selected} onSaved={onRefresh} onStatus={(status, silent) => onStatus(selected.id, status, silent)} onMailed={onMailed} onRemove={() => onRemove(selected.id)} /> : null}
  </section>;
}
function ManualCdClients({ onRefresh, onOpen, pendingId }) {
  const brand = useBrand();
  const [rows, setRows] = useState(null);
  const [selectedEmail, setSelectedEmail] = useState("");
  const [styles, setStyles] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState("");
  function load() {
    return listManualCdClients().then(setRows);
  }
  useEffect(() => {
    load().catch(() => setError("Desk clients could not be loaded."));
    getEmailStyles().then(setStyles).catch(() => setStyles(null));
  }, []);
  const selected = (rows || []).find(row => row.email === selectedEmail) || null;
  const letter = selected?.pendingPassword ? renderStep("portal_login", "client", {
    name: selected.name,
    email: selected.email,
    detail: `Sign-in email: ${selected.email}\nTemporary password: ${selected.pendingPassword}`,
    companyName: brand.companyName,
    companyPhone: brand.companyPhone,
    emailLogo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    transactionalStyle: styles?.transactional,
    emailColors: styles?.colors
  }) : null;
  async function createLogin(email) {
    setError("");
    setNotice("");
    setPending(email);
    try {
      const result = await createManualPortalLogin({ data: { email } });
      await load();
      await onRefresh();
      setSelectedEmail(result.email);
      setNotice(`Portal login created for ${result.email}. Sign in as this client before you send the email.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The portal login could not be created.");
    } finally {
      setPending("");
    }
  }
  async function send(email) {
    setError("");
    setNotice("");
    setPending(email);
    try {
      await sendManualPortalLogin({ data: { email } });
      await load();
      setNotice(`Portal sign-in email sent to ${email}.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The email could not be sent.");
    } finally {
      setPending("");
    }
  }
  return <div className="mt-6">
    <h2 className="text-lg font-semibold text-primary">Active CDs added on the desk</h2>
    <p className="mt-1 text-sm text-fg">Create the portal login first, open the portal as the client, then send the transactional email.</p>
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}
    {!rows ? <p className="mt-3 text-sm text-fg">Loading…</p> : rows.length === 0 ? <p className="mt-3 text-sm text-fg">No manually added active CDs yet.</p> : <ul className="mt-3 grid gap-3">{rows.map(row => <li key={row.email} className="rounded-lg border border-border bg-surface px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-primary">{row.name}</p>
          <p className="text-sm text-fg">{row.email} · CD opened {row.openedOn}</p>
          <p className="mt-1 text-sm text-fg">{row.pendingPassword ? `Portal login ${row.email} · temporary password ${row.pendingPassword}` : row.hasLogin ? "Portal login exists. Create a new temporary password to see it again." : "No portal login yet."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending === row.email} onClick={() => void createLogin(row.email)}>{pending === row.email && !row.pendingPassword ? "Creating…" : row.hasLogin ? "New temporary password" : "Create portal login"}</button>
          {row.applicationId ? <button type="button" className="min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pendingId === row.applicationId} onClick={() => onOpen(row.applicationId)}>{pendingId === row.applicationId ? "Signing in…" : "Sign in as client"}</button> : null}
          <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => setSelectedEmail(current => current === row.email ? "" : row.email)}>{selectedEmail === row.email ? "Hide email" : "Preview email"}</button>
        </div>
      </div>
      {selectedEmail === row.email ? <div className="mt-3 border-t border-border pt-3">
        {letter ? <LetterPreview html={letter.html} title={letter.subject} height="h-[640px]" meta={<div><p className="mt-3"><span className="inline-block w-16 text-[#8c8c8c]">From</span>Transactional mailbox</p><p className="mt-1"><span className="inline-block w-16 text-[#8c8c8c]">To</span>{`${row.name} <${row.email}>`}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-16 font-normal text-[#8c8c8c]">Subject</span>{letter.subject}</p></div>} /> : <p className="text-sm text-fg">Create the portal login to preview the email. The temporary password is included.</p>}
        <button type="button" className="mt-3 min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={!row.pendingPassword || pending === row.email} onClick={() => void send(row.email)}>{pending === row.email && row.pendingPassword ? "Sending…" : "Send portal email"}</button>
      </div> : null}
    </li>)}</ul>}
  </div>;
}
const PIPELINE_STEPS = ["Promo", "Application", "Investment", "Invoice", "Payment receipt", "Confirmation package", "CD active"];

function mailBadge(status) {
  if (!status) return null;
  const tone = status === "opened" || status === "clicked" ? "good" : status === "bounced" || status === "complained" || status === "failed" ? "warn" : "info";
  return {
    text: MAIL_STATUS_LABEL[status] || "Sent",
    tone
  };
}

function linkLeft(expiresAt) {
  const remaining = new Date(expiresAt).getTime() - Date.now();
  if (!Number.isFinite(remaining) || remaining <= 0) return "Expired";
  const hours = Math.floor(remaining / 36e5);
  const minutes = Math.floor(remaining % 36e5 / 6e4);
  if (hours >= 1) return `${hours}h ${minutes}m left`;
  return `${Math.max(minutes, 1)}m left`;
}

function pipelineView(row) {
  const applied = Boolean(row.applicationStatus);
  const created = Boolean(row.fundingStatus);
  const signed = Boolean(row.investmentSigned);
  const invoiceApproved = row.fundingStatus === "instructions_sent" || row.fundingStatus === "payment_approved";
  const paymentIn = Boolean(row.paymentUploaded) || row.certificateActive;
  const packageSent = Boolean(row.confirmationMailStatus) || row.certificateActive;
  const investmentDone = applied && (signed || invoiceApproved || row.certificateActive);
  const promoSent = Boolean(row.mailStatus);
  const done = [promoSent || row.applicationSent || applied, applied, investmentDone, investmentDone && invoiceApproved, investmentDone && invoiceApproved && paymentIn, investmentDone && invoiceApproved && paymentIn && packageSent, row.certificateActive];
  const current = done.findIndex(flag => !flag);
  const promo = promoSent ? [mailBadge(row.mailStatus) || {
    text: "Sent",
    tone: "info"
  }] : [];
  const application = [];
  if (applied) application.push({
    text: "Applied",
    tone: "good"
  });else if (row.applicationSent) {
    application.push(mailBadge(row.applicationMailStatus) || {
      text: "Sent",
      tone: "info"
    });
    if (row.inviteStatus === "open" && row.inviteExpiresAt) application.push({
      text: linkLeft(row.inviteExpiresAt),
      tone: linkLeft(row.inviteExpiresAt) === "Expired" ? "warn" : "info"
    });else application.push({
      text: "Expired",
      tone: "warn"
    });
  }
  const investment = [];
  if (applied && (created || invoiceApproved)) {
    investment.push({
      text: "Created",
      tone: "info"
    });
    if (signed) investment.push({
      text: "Signed",
      tone: "good"
    });
  }
  const invoice = [];
  if (applied) {
    const sent = mailBadge(row.invoiceMailStatus);
    if (sent) invoice.push(sent);else if (invoiceApproved) invoice.push({
      text: "Sent",
      tone: "info"
    });
    if (invoiceApproved) invoice.push({
      text: "Approved",
      tone: "good"
    });
  }
  const payment = [];
  if (invoiceApproved) {
    const sent = mailBadge(row.paymentMailStatus);
    if (sent) payment.push(sent);
    if (row.paymentUploaded || row.certificateActive) payment.push({
      text: "Uploaded",
      tone: "good"
    });else payment.push({
      text: "Waiting",
      tone: "info"
    });
  }
  const confirmation = [];
  if (paymentIn) {
    const sent = mailBadge(row.confirmationMailStatus);
    if (sent) confirmation.push(sent);else if (packageSent) confirmation.push({
      text: "Sent",
      tone: "info"
    });
  }
  const active = row.certificateActive ? [{
    text: "Active",
    tone: "good"
  }] : [];
  return {
    done,
    current,
    badges: [promo, application, investment, invoice, payment, confirmation, active]
  };
}

function statusBadgeClass(tone) {
  if (tone === "good") return "bg-[#e7f6ee] text-[#0d6e4f]";
  if (tone === "warn") return "bg-[#fde8e6] text-[#b42318]";
  return "bg-[#e8f4ff] text-action";
}

function PipelineSteps({
  row
}) {
  const view = pipelineView(row);
  const stage = view.current === -1 ? PIPELINE_STEPS.length - 1 : view.current;
  const percent = (Math.max(stage, 0) / (PIPELINE_STEPS.length - 1)) * 100;
  return <div>
    <div className="mb-2 flex items-baseline justify-between gap-2">
      <p className="text-xs font-semibold text-step">Step {Math.min(stage + 1, PIPELINE_STEPS.length)} of {PIPELINE_STEPS.length}</p>
      <p className="text-xs font-semibold text-primary">{PIPELINE_STEPS[stage]}</p>
    </div>
    <div className="relative h-2 overflow-hidden rounded-full bg-step-track" aria-hidden="true">
      <div className="h-full rounded-full bg-step-fill" style={{
        width: view.current === -1 ? "100%" : `${percent}%`
      }} />
    </div>
    <ol className="mt-3 flex items-start">
      {PIPELINE_STEPS.map((name, index) => {
        const done = view.done[index];
        const active = view.current === index;
        const expired = index === 1 && !done && row.applicationSent && row.inviteStatus !== "open";
        const badges = view.current === -1 || index <= view.current ? view.badges[index] : [];
        return <li key={name} className={index < PIPELINE_STEPS.length - 1 ? "flex flex-1 items-start" : "w-24 shrink-0"}>
          <div className="flex w-20 shrink-0 flex-col items-center">
            <span className={"flex size-8 items-center justify-center rounded-full text-xs font-semibold " + (expired ? "bg-[#b42318] text-white" : active ? "bg-step text-on-primary" : done ? "bg-step-done text-on-primary" : "bg-step-idle text-step")} aria-current={active ? "step" : undefined}>
              {done ? <Check className="size-3.5" aria-hidden="true" /> : index + 1}
            </span>
            <span className={"mt-1.5 text-center text-xs leading-tight " + (active || expired ? "font-semibold text-primary" : "text-fg")}>{name}</span>
            <span className="mt-1 flex flex-col items-center gap-1">
              {badges.map(badge => <span key={badge.text} className={"rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-tight " + statusBadgeClass(badge.tone)}>{badge.text}</span>)}
            </span>
          </div>
          {index < PIPELINE_STEPS.length - 1 ? <span className={"mt-4 h-0.5 flex-1 rounded-full " + (done ? "bg-step-done" : "bg-step-idle")} aria-hidden="true" /> : null}
        </li>;
      })}
    </ol>
  </div>;
}

function assistedStepActions(index) {
  if (index === 0) return [{ id: "promo", label: "Resend rates intro" }, { id: "exclusive", label: "Promo rates" }];
  if (index === 1) return [{ id: "application", label: "Send application" }, { id: "link", label: "Send new link" }, { id: "reminder", label: "Promo reminder" }, { id: "cdars", label: "CDARS" }, { id: "received", label: "App and ID received" }];
  if (index === 2) return [{ id: "funding", label: "Open investments" }];
  if (index === 3) return [{ id: "invoices", label: "Open invoices" }];
  if (index === 4 || index === 5) return [{ id: "transactions", label: "Open transactions" }];
  return [{ id: "active", label: "Open active CDs" }];
}

function AssistedDealTree({ rows, pending, onApplication, onResend, onReceived, onPromo, onExclusive, onReminder, onCdars, onOpenSection }) {
  const groups = [];
  for (const row of rows) {
    const key = String(row.name || row.email || "").trim().toLowerCase();
    let group = groups.find(item => item.key === key);
    if (!group) {
      group = { key, name: row.name || row.email, rows: [] };
      groups.push(group);
    }
    group.rows.push(row);
  }
  function choose(row, action) {
    if (action === "promo") onPromo(row);
    else if (action === "exclusive") onExclusive(row);
    else if (action === "reminder") onReminder(row);
    else if (action === "cdars") onCdars(row);
    else if (action === "application") onApplication(row);
    else if (action === "link") onResend(row);
    else if (action === "received") onReceived(row);
    else if (action) onOpenSection(action);
  }
  if (groups.length === 0) return <p className="mt-4 text-sm text-fg">No assisted deals yet.</p>;
  return <ul className="mt-4 grid gap-4">
    {groups.map(group => <li key={group.key} className="rounded-lg border border-border bg-surface px-4 py-3">
      <p className="font-semibold text-primary">{group.name}</p>
      <div className="mt-3 grid gap-4">
        {group.rows.map(row => {
          const view = pipelineView(row);
          return <div key={row.email}>
            <p className="text-sm text-fg">{row.email}{row.advisorName ? ` · ${row.advisorName}` : ""}</p>
            <ol className="mt-2">
              {PIPELINE_STEPS.map((name, index) => {
                const done = view.done[index];
                const active = view.current === index;
                const last = index === PIPELINE_STEPS.length - 1;
                const actions = active ? assistedStepActions(index) : [];
                return <li key={name} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
                  <div className="flex flex-col items-center">
                    <span className={"flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold " + (done ? "bg-step-done text-on-primary" : active ? "bg-step text-on-primary" : "bg-step-idle text-step")}>{done ? <Check className="size-3.5" aria-hidden="true" /> : index + 1}</span>
                    {last ? null : <span className={"mt-1 w-px flex-1 " + (done ? "bg-step-done" : "bg-step-idle")} />}
                  </div>
                  <div className={last ? "" : "pb-4"}>
                    <p className={active ? "text-sm font-semibold text-primary" : "text-sm text-fg"}>{name}</p>
                    {view.badges[index]?.length ? <p className="mt-1 flex flex-wrap gap-1">{view.badges[index].map(badge => <span key={badge.text} className={"rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-tight " + statusBadgeClass(badge.tone)}>{badge.text}</span>)}</p> : null}
                    {actions.length ? <select className={`${controlClass} mt-2 max-w-xs`} aria-label={`${name} next step`} value="" disabled={pending} onChange={event => { const action = event.target.value; event.target.value = ""; if (action) choose(row, action); }}>
                      <option value="">Next step</option>
                      {actions.map(action => <option key={action.id} value={action.id}>{action.label}</option>)}
                    </select> : null}
                  </div>
                </li>;
              })}
            </ol>
          </div>;
        })}
      </div>
    </li>)}
  </ul>;
}

function IntroOpensPanel({
  onApplication,
  onOpenSection = () => {},
  assistedOnly = false
}) {
  const brand = useBrand();
  const [rows, setRows] = useState(null);
  const [advisors, setAdvisors] = useState([]);
  const [query, setQuery] = useState("");
  const [advisorId, setAdvisorId] = useState("");
  const [reportFrom, setReportFrom] = useState(() => {
    const date = new Date();
    date.setUTCDate(date.getUTCDate() - 30);
    return date.toISOString().slice(0, 10);
  });
  const [reportTo, setReportTo] = useState(() => new Date().toISOString().slice(0, 10));
  const [reportApplications, setReportApplications] = useState(false);
  const [view, setView] = useState("open");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [review, setReview] = useState(null);
  function load(next = view) {
    return (next === "trash" ? listTrashOpens() : listIntroOpens()).then(setRows);
  }
  useEffect(() => {
    void listAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
  }, []);
  useEffect(() => {
    load(view).catch(() => setError(view === "trash" ? "Trash could not be loaded." : "Opened introductions could not be loaded."));
    const onSync = () => {
      load(view).catch(() => undefined);
    };
    window.addEventListener("desk-mail-sync", onSync);
    return () => window.removeEventListener("desk-mail-sync", onSync);
  }, [view]);
  async function sync() {
    setPending(true);
    setError("");
    setNotice("");
    try {
      const result = await syncMailStatuses();
      await load();
      setNotice(`Synced ${result.updated} of ${result.checked}. ${result.opened} opened or clicked.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Mail status could not be synced.");
    } finally {
      setPending(false);
    }
  }
  async function sendYearEndAll() {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(reportFrom) || !/^\d{4}-\d{2}-\d{2}$/.test(reportTo) || reportFrom > reportTo) {
      setError("Choose a start and end date.");
      return;
    }
    if (advisorId === "none") {
      setError("Opens without an advisor cannot be emailed.");
      return;
    }
    const who = advisorId ? advisors.find(item => item.id === advisorId)?.name || "this advisor" : "every advisor";
    if (!window.confirm(`Send the end-of-year letter to opens from ${reportFrom} to ${reportTo} for ${who}? Each lead gets a new application link and promotional code.`)) return;
    setPending(true);
    setError("");
    setNotice("");
    try {
      const result = await sendYearEndToOpens({ data: { advisorId, from: reportFrom, to: reportTo } });
      await load();
      const failed = result.failed?.length ? ` ${result.failed.join(" ")}` : "";
      const skipped = result.skipped ? ` ${result.skipped} skipped because they have no advisor.` : "";
      setNotice(result.sent ? `End-of-year letter sent to ${result.sent}.${skipped}${failed}` : `No letters were sent.${skipped}${failed}`);
      if (!result.sent) setError(result.failed?.[0] || "No letters were sent.");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The end-of-year letters could not be sent.");
    } finally {
      setPending(false);
    }
  }
  async function trash(email) {
    setError("");
    setNotice("");
    try {
      await trashIntroOpen({ data: { email } });
      await load();
      setNotice("Moved to trash.");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Could not move this open to trash.");
    }
  }
  async function restore(email) {
    setError("");
    setNotice("");
    try {
      await restoreIntroOpen({ data: { email } });
      await load();
      setNotice("Restored to Opens.");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Could not restore this open.");
    }
  }
  async function resendPromo(row) {
    setError("");
    setNotice("");
    if (!row.advisorId) {
      setError("This open has no advisor, so the rates introduction cannot be sent.");
      return;
    }
    setPending(true);
    try {
      await sendLeadIntro({
        data: {
          advisorId: row.advisorId,
          name: row.name,
          email: row.email
        }
      });
      await load();
      setNotice(`Rates introduction sent again to ${row.email}.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The rates introduction could not be sent.");
    } finally {
      setPending(false);
    }
  }
  async function sendExclusive(row) {
    setError("");
    setNotice("");
    if (!row.advisorId) {
      setError("This open has no advisor, so Promo rates cannot be sent.");
      return;
    }
    setPending(true);
    try {
      await sendLeadExclusive({
        data: {
          advisorId: row.advisorId,
          name: row.name,
          email: row.email,
          fdicStyle: "standard"
        }
      });
      await load();
      setNotice(`Promo rates sent to ${row.email}.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Promo rates could not be sent.");
    } finally {
      setPending(false);
    }
  }
  async function resendApplication(row) {
    setError("");
    setNotice("");
    setPending(true);
    try {
      await resendOpenApplication({ data: { email: row.email } });
      await load();
      setNotice(`A new 48-hour application link was sent to ${row.email}. Older links for that email no longer open.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The application email could not be sent.");
    } finally {
      setPending(false);
    }
  }
  async function sendReminder(row) {
    setError("");
    setNotice("");
    if (!row.advisorId) {
      setError("This open has no advisor, so the reminder cannot be sent.");
      return;
    }
    setPending(true);
    try {
      await sendLeadPromoReminder({
        data: {
          advisorId: row.advisorId,
          name: row.name,
          email: row.email
        }
      });
      await load();
      setNotice(`Promo application reminder sent to ${row.email}.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The reminder could not be sent.");
    } finally {
      setPending(false);
    }
  }
  async function sendCdars(row) {
    setError("");
    setNotice("");
    if (!row.advisorId) {
      setError("This open has no advisor, so the CDARS email cannot be sent.");
      return;
    }
    setPending(true);
    try {
      await sendLeadCdars({
        data: {
          advisorId: row.advisorId,
          name: row.name,
          email: row.email
        }
      });
      await load();
      setNotice(`CDARS application sent to ${row.email}.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The CDARS email could not be sent.");
    } finally {
      setPending(false);
    }
  }
  async function openAccountReview(row) {
    setError("");
    setNotice("");
    setPending(true);
    const fallbackMonths = Number(String(row.term || "").match(/\d+/)?.[0] || 10);
    try {
      const found = await applicationAccountTerms({ data: { email: row.email } });
      const months = found.months || (Number.isFinite(fallbackMonths) && fallbackMonths > 0 ? fallbackMonths : 10);
      setReview({
        email: row.email,
        name: row.name,
        advisorId: row.advisorId,
        amount: found.amount || row.amount || "",
        apy: found.apy || "",
        months: String(months)
      });
      if (!found.months && !found.apy) setNotice("No submitted application was found, so the term was taken from the lead.");
    } catch (caught) {
      setReview({
        email: row.email,
        name: row.name,
        advisorId: row.advisorId,
        amount: row.amount || "",
        apy: "",
        months: Number.isFinite(fallbackMonths) && fallbackMonths > 0 ? String(fallbackMonths) : "10"
      });
      setError(caught instanceof Error && caught.message ? caught.message : "The application rate could not be loaded.");
    } finally {
      setPending(false);
    }
  }
  async function sendAccountReady() {
    if (!review) return;
    setError("");
    setNotice("");
    if (!review.advisorId) {
      setError("This open has no advisor, so the email cannot be sent.");
      return;
    }
    setPending(true);
    try {
      await sendLeadAccountReady({
        data: {
          advisorId: review.advisorId,
          name: review.name,
          email: review.email,
          amount: review.amount,
          apy: review.apy,
          months: Number(review.months)
        }
      });
      setReview(null);
      setNotice(`Application received email sent to ${review.email}.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The email could not be sent.");
    } finally {
      setPending(false);
    }
  }
  async function remove(email) {
    setError("");
    setNotice("");
    try {
      await removeIntroOpen({ data: { email } });
      await load();
      setNotice("Removed.");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Could not remove this open.");
    }
  }
  const reviewAdvisor = review ? advisors.find(item => item.id === review.advisorId) : null;
  const reviewLetter = review ? accountReadyLetter({
    leadName: review.name,
    company: brand.companyName,
    amount: review.amount || "0",
    apy: review.apy || "0",
    months: Number(review.months) || 10,
    advisor: reviewAdvisor || undefined,
    logo: brand.emailLogo,
    portalUrl: brand.publicDomain,
    companyPhone: brand.companyPhone
  }) : null;
  function listed(row) {
    const needle = query.trim().toLowerCase();
    const lead = `${row.name} ${row.email} ${row.phone || ""}`.toLowerCase();
    if (needle && !lead.includes(needle)) return false;
    if (assistedOnly && row.process === "portal") return false;
    if (advisorId === "none") return !row.advisorId;
    if (advisorId) return row.advisorId === advisorId;
    return true;
  }
  const listedRows = (rows ?? []).filter(listed);
  return <section>
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-3xl font-semibold">{assistedOnly ? "Assisted deals" : view === "trash" ? "Trash" : "Opens"}</h1>
        <p className="mt-2 max-w-2xl text-fg">{assistedOnly ? "Advisor-assisted deals, grouped by lead. The steps run down the page, and only the active step has a next-step dropdown." : view === "trash" ? "Restore an open to put it back in the list, or remove it for good." : "A lead appears after a rates introduction, Promo rates, Promo rates 250+, or an application email. Status badges sit under the step. An expired application link can be sent again."}</p>
      </div>
      {view === "open" && !assistedOnly ? <div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending || !rows} onClick={() => void sendYearEndAll()}>{pending ? "Sending…" : "Send end of year"}</button><button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending} onClick={() => void sync()}>{pending ? "Syncing…" : "Sync status"}</button></div> : view === "open" ? <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending} onClick={() => void sync()}>{pending ? "Syncing…" : "Sync status"}</button> : null}
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      {(assistedOnly ? [] : [["open", "Opens"], ["trash", "Trash"]]).map(([id, label]) => <button key={id} type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (view === id ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setView(id)}>{label}</button>)}
    </div>
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}
    {review && reviewLetter ? <form className="mt-4 rounded-lg border border-border bg-surface p-4" onSubmit={event => { event.preventDefault(); void sendAccountReady(); }}>
      <h2 className="text-lg font-semibold text-primary">Review before sending</h2>
      <p className="mt-1 text-sm text-fg">This confirms the application and photo identification for {review.name} ({review.email}). Check the amount, rate, and term, then send.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className="block text-sm"><span className="font-semibold text-primary">Amount</span><input className={`${controlClass} mt-1`} value={review.amount} placeholder="500,000" onChange={event => setReview(current => ({ ...current, amount: event.target.value }))} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">APY</span><input className={`${controlClass} mt-1`} value={review.apy} placeholder="5.5%" onChange={event => setReview(current => ({ ...current, apy: event.target.value }))} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Term, months</span><input className={`${controlClass} mt-1`} inputMode="numeric" value={review.months} onChange={event => setReview(current => ({ ...current, months: event.target.value }))} /></label>
      </div>
      <LetterPreview html={reviewLetter.html} title={reviewLetter.subject} height="h-[640px]" meta={<div><p className="mt-3"><span className="inline-block w-14 text-[#8c8c8c]">From</span>{reviewAdvisor?.mailbox ? `${reviewAdvisor.name} <${reviewAdvisor.mailbox}>` : reviewAdvisor?.name || "Advisor"}</p><p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">To</span>{`${review.name} <${review.email}>`}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-14 font-normal text-[#8c8c8c]">Subject</span>{reviewLetter.subject}</p></div>} />
      <div className="mt-3 flex gap-2">
        <button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending}>{pending ? "Sending…" : "Send email"}</button>
        <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => setReview(null)}>Cancel</button>
      </div>
    </form> : null}
    <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
      <label className="block text-sm">
        <span className="font-semibold text-primary">Search lead</span>
        <input className={`${controlClass} mt-1`} value={query} placeholder="Name, email, or phone" onChange={event => setQuery(event.target.value)} />
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-primary">Advisor</span>
        <select className={`${controlClass} mt-1`} value={advisorId} onChange={event => setAdvisorId(event.target.value)}>
          <option value="">All advisors</option>
          {advisors.map(advisor => <option key={advisor.id} value={advisor.id}>{advisor.name}</option>)}
          <option value="none">No advisor</option>
        </select>
      </label>
    </div>
    {view === "open" && !assistedOnly ? <div className="mt-3 flex flex-wrap items-end gap-3">
      <label className="block text-sm"><span className="font-semibold text-primary">From</span><input type="date" className={`${controlClass} mt-1`} value={reportFrom} onChange={event => setReportFrom(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">To</span><input type="date" className={`${controlClass} mt-1`} value={reportTo} onChange={event => setReportTo(event.target.value)} /></label>
      <label className="mb-2 flex min-h-11 items-center gap-2 text-sm font-medium"><input type="checkbox" checked={reportApplications} onChange={event => setReportApplications(event.target.checked)} />Application email sent</label>
      <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending} onClick={() => {
        setError("");
        setNotice("");
        setPending(true);
        downloadOpensReport({
          data: {
            from: reportFrom,
            to: reportTo,
            advisorId,
            applicationsOnly: reportApplications
          }
        }).then(({
          pdf,
          filename
        }) => {
          const bytes = Uint8Array.from(atob(pdf), char => char.charCodeAt(0));
          const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          link.click();
          URL.revokeObjectURL(url);
          setNotice("Opens report downloaded.");
        }).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "The report could not be created.")).finally(() => setPending(false));
      }}>{pending ? "Preparing…" : "Download PDF"}</button>
    </div> : null}
    {assistedOnly && rows ? <AssistedDealTree rows={listedRows} pending={pending} onApplication={row => onApplication({
      id: row.leadId,
      name: row.name,
      email: row.email,
      phone: row.phone,
      amount: row.amount,
      term: row.term,
      objective: "",
      liquidity: "",
      source: "",
      status: "",
      advisorId: row.advisorId,
      receivedAt: new Date().toISOString(),
      process: "assisted"
    })} onResend={row => void resendApplication(row)} onReceived={row => void openAccountReview(row)} onPromo={row => void resendPromo(row)} onExclusive={row => void sendExclusive(row)} onReminder={row => void sendReminder(row)} onCdars={row => void sendCdars(row)} onOpenSection={onOpenSection} /> : null}
    {assistedOnly && !rows ? <p className="mt-4 text-sm text-fg">Loading…</p> : null}
    {assistedOnly ? null : <ul className="mt-4 grid gap-3">
      {listedRows.map(row => {
        const applied = Boolean(row.applicationStatus);
        const linkExpired = !applied && row.applicationSent && row.inviteStatus !== "open";
        return <li key={row.email} className="rounded-lg border border-border bg-surface px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-primary">{row.name}</p>
              <p className="text-sm text-fg">{row.email}</p>
            </div>
            <p className="text-sm text-fg">{row.advisorName || "No advisor"}</p>
            <p className="text-sm whitespace-nowrap text-fg">{row.sentAt} UTC</p>
            {view === "open" && linkExpired ? <button type="button" className="min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending} onClick={() => void resendApplication(row)}>Send new link</button> : view === "open" && !row.applicationSent && !applied ? <button type="button" className="min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary" onClick={() => onApplication({
              id: row.leadId,
              name: row.name,
              email: row.email,
              phone: row.phone,
              amount: row.amount,
              term: row.term,
              objective: "",
              liquidity: "",
              source: "",
              status: "",
              advisorId: row.advisorId,
              receivedAt: new Date().toISOString()
            })}>Application email</button> : null}
            {view === "open" && row.applicationSent && row.inviteStatus === "open" ? <button type="button" className="min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending} onClick={() => void resendApplication(row)}>Send new link</button> : null}
            {view === "open" ? <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending} onClick={() => void resendPromo(row)}>Resend Rates intro</button> : null}
            {view === "open" ? <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending} onClick={() => void sendExclusive(row)}>Promo rates</button> : null}
            {view === "open" ? <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending} onClick={() => void sendReminder(row)}>Promo reminder</button> : null}
            {view === "open" ? <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending} onClick={() => void sendCdars(row)}>CDARS</button> : null}
            {view === "open" && applied ? <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending} onClick={() => void openAccountReview(row)}>App & ID received</button> : null}
            {view === "trash" ? <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => void restore(row.email)}>Restore</button> : null}
            {view === "trash" ? <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => void remove(row.email)}>Remove</button> : <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => void trash(row.email)}>Delete</button>}
          </div>
          <div className="mt-3 border-t border-border pt-3">
            <PipelineSteps row={row} />
          </div>
        </li>;
      })}
    </ul>}
    {assistedOnly || !rows ? null : rows.length === 0 ? <p className="mt-4 text-sm text-fg">{view === "trash" ? "Trash is empty." : "No promo or application emails have been sent yet."}</p> : listedRows.length === 0 ? <p className="mt-4 text-sm text-fg">No opens match this search.</p> : null}
  </section>;
}

function downloadInboxFile(file) {
  const bytes = Uint8Array.from(atob(file.content), char => char.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: file.contentType || "application/octet-stream" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = file.filename || "attachment";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function InboxPanel({ lockedAdvisorId = "" }) {
  const brand = useBrand();
  const [rows, setRows] = useState(null);
  const [advisors, setAdvisors] = useState([]);
  const [advisorId, setAdvisorId] = useState(lockedAdvisorId || "");
  const [selectedId, setSelectedId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyBody, setReplyBody] = useState("");
  const [compose, setCompose] = useState({
    advisorId: lockedAdvisorId || rememberedAdvisor(),
    leadId: "",
    subject: "",
    message: ""
  });
  const [leadQuery, setLeadQuery] = useState("");
  const [leads, setLeads] = useState([]);
  const selected = (rows ?? []).find(row => row.id === selectedId) || null;
  const pickedLead = leads.find(lead => lead.id === compose.leadId);
  const [composePreview, setComposePreview] = useState(null);
  const [replyError, setReplyError] = useState("");
  const [sending, setSending] = useState(false);
  const [messageFiles, setMessageFiles] = useState([]);
  const replyAdvisor = selected ? advisors.find(item => item.id === selected.advisorId) || advisors.find(item => item.name === selected.advisorName) : null;
  const replySubject = selected ? /^re:/i.test(selected.subject) ? selected.subject : `Re: ${selected.subject}` : "";
  const replyLetter = selected && selected.direction === "in" ? advisorNoteLetter({
    company: brand.companyName,
    companyPhone: brand.companyPhone,
    logo: brand.emailLogo,
    pageUrl: brand.publicDomain,
    advisor: {
      name: replyAdvisor?.name || selected.advisorName || brand.companyName,
      phone: replyAdvisor?.phone || "",
      email: replyAdvisor?.email || "",
      mailbox: replyAdvisor?.mailbox || "",
      role: replyAdvisor?.role || "",
      personalPhone: replyAdvisor?.personalPhone || ""
    },
    greeting: selected.fromName ? `Dear ${selected.fromName},` : "Hello,",
    message: replyBody.trim() || " "
  }) : null;
  useEffect(() => {
    if (!compose.advisorId) {
      setComposePreview(null);
      return;
    }
    const timer = setTimeout(() => {
      previewAdvisorInboxMail({
        data: {
          advisorId: compose.advisorId,
          toName: pickedLead?.name || "",
          toEmail: pickedLead?.email || "",
          subject: compose.subject,
          message: compose.message
        }
      }).then(setComposePreview).catch(() => setComposePreview(null));
    }, 300);
    return () => clearTimeout(timer);
  }, [compose.advisorId, compose.subject, compose.message, pickedLead?.name, pickedLead?.email]);
  async function load(nextAdvisor = advisorId) {
    const result = await listInboxMessages({
      data: {
        advisorId: nextAdvisor
      }
    });
    setRows(result.rows);
  }
  async function sync(nextAdvisor = advisorId) {
    setPending(true);
    setError("");
    try {
      const result = await syncInboxNow();
      await load(nextAdvisor);
      const problem = result.errors?.[0];
      if (problem) setError(problem);
      const imported = result.added ? `${result.added} new message${result.added === 1 ? "" : "s"}.` : "No new mail in the latest messages on the server.";
      const headline = result.notified ? `Telegram notice sent for ${result.notified} message${result.notified === 1 ? "" : "s"}.` : result.telegram ? result.telegram : result.checked ? imported : "No advisor has IMAP settings yet.";
      setNotice([headline, result.detail].filter(Boolean).join(" "));
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Inbox could not be synced.");
    } finally {
      setPending(false);
    }
  }
  useEffect(() => {
    if (lockedAdvisorId) {
      setAdvisorId(lockedAdvisorId);
      setCompose(current => ({ ...current, advisorId: lockedAdvisorId }));
    }
    listAdvisors().then(setAdvisors).catch(() => setError("Advisors could not be loaded."));
    load(lockedAdvisorId).catch(caught => setError(caught instanceof Error && caught.message ? caught.message : "Inbox could not be loaded."));
    syncInboxNow().then(() => load(lockedAdvisorId)).catch(() => undefined);
  }, []);
  useEffect(() => {
    rememberAdvisor(compose.advisorId);
  }, [compose.advisorId]);
  useEffect(() => {
    const onSync = () => {
      load(advisorId).catch(() => undefined);
    };
    window.addEventListener("desk-mail-sync", onSync);
    return () => window.removeEventListener("desk-mail-sync", onSync);
  }, [advisorId]);
  useEffect(() => {
    const timer = setInterval(() => {
      load(advisorId).catch(() => undefined);
    }, 60000);
    return () => clearInterval(timer);
  }, [advisorId]);
  useEffect(() => {
    const timer = setTimeout(() => {
      listCrmLeads({
        data: {
          query: leadQuery,
          withEmail: true,
          page: 1
        }
      }).then(page => setLeads(page.rows)).catch(() => undefined);
    }, 250);
    return () => clearTimeout(timer);
  }, [leadQuery]);
  async function openMessage(row) {
    if (selectedId === row.id) {
      setSelectedId("");
      setReplyOpen(false);
      return;
    }
    setSelectedId(row.id);
    setReplyOpen(row.direction === "in");
    setReplyBody("");
    setMessageFiles([]);
    if (row.files?.length) {
      getInboxFiles({ data: { id: row.id } }).then(result => setMessageFiles(result.files || [])).catch(() => setMessageFiles([]));
    }
    if (!row.seen && row.direction === "in") {
      await markInboxMessageRead({
        data: {
          id: row.id
        }
      }).catch(() => undefined);
      setRows(current => (current ?? []).map(item => item.id === row.id ? {
        ...item,
        seen: true
      } : item));
    }
  }
  async function sendReply(event) {
    event.preventDefault();
    if (!selected) return;
    const advisorId = selected.advisorId || replyAdvisor?.id || "";
    if (!advisorId) {
      setReplyError("This message is not tied to an advisor.");
      return;
    }
    if (!replyAdvisor?.mailbox) {
      setReplyError("Add a verified SMTP2GO mailbox on this advisor before sending.");
      return;
    }
    if (!selected.fromEmail) {
      setReplyError("This message has no reply address.");
      return;
    }
    setSending(true);
    setError("");
    setReplyError("");
    setNotice("");
    try {
      const subject = replySubject;
      const result = await sendAdvisorInboxMail({
        data: {
          advisorId,
          toEmail: selected.fromEmail,
          toName: selected.fromName,
          subject,
          message: replyBody,
          leadId: selected.leadId
        }
      });
      setReplyOpen(false);
      setReplyBody("");
      await load();
      setNotice(result.telegram ? "Reply sent. Copied to Telegram." : "Reply sent. Telegram did not get a copy.");
    } catch (caught) {
      const message = caught instanceof Error && caught.message ? caught.message : "The reply could not be sent.";
      setError(message);
      setReplyError(message);
    } finally {
      setSending(false);
    }
  }
  async function sendNew(event) {
    event.preventDefault();
    setPending(true);
    setError("");
    setNotice("");
    try {
      if (!pickedLead?.email) throw new Error("Select a lead with an email address.");
      const result = await sendAdvisorInboxMail({
        data: {
          advisorId: compose.advisorId,
          toEmail: pickedLead.email,
          toName: pickedLead.name,
          subject: compose.subject,
          message: compose.message,
          leadId: pickedLead.id
        }
      });
      setCompose({
        advisorId: compose.advisorId,
        leadId: "",
        subject: "",
        message: ""
      });
      await load();
      setNotice(result.telegram ? `Sent to ${pickedLead.name}. Copied to Telegram.` : `Sent to ${pickedLead.name}. Telegram did not get a copy.`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The message could not be sent.");
    } finally {
      setPending(false);
    }
  }
  return <section>
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-3xl font-semibold">Inbox</h1>
        <p className="mt-2 max-w-2xl text-fg">{lockedAdvisorId ? "Mail in your mailbox. Sync pulls the latest messages. New letters and replies go only to leads assigned to you." : "Mail received by advisor mailboxes. The desk checks IMAP every few minutes. Replies and new letters use the advisor template and are sent from the verified mailbox."}</p>
      </div>
      <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending} onClick={() => void sync()}>{pending ? "Syncing…" : "Sync inbox"}</button>
    </div>
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {notice ? <p className="mt-3 text-sm text-fg">{notice}</p> : null}
    <form className="mt-4 grid gap-3 rounded-lg border border-border bg-surface p-4" onSubmit={event => void sendNew(event)}>
      <h2 className="text-lg font-semibold text-primary">New email</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={compose.advisorId} disabled={Boolean(lockedAdvisorId)} onChange={event => setCompose({
            ...compose,
            advisorId: event.target.value
          })} required={true}><option value="">Select an advisor</option>{advisors.map(advisor => <option key={advisor.id} value={advisor.id}>{advisor.name}{advisor.mailbox ? ` · ${advisor.mailbox}` : ""}</option>)}</select></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Lead</span><input className={`${controlClass} mt-1`} value={leadQuery} placeholder="Search name or email" onChange={event => setLeadQuery(event.target.value)} /><select className={`${controlClass} mt-2`} value={compose.leadId} onChange={event => setCompose({
            ...compose,
            leadId: event.target.value
          })} required={true}><option value="">Select a lead</option>{leads.map(lead => <option key={lead.id} value={lead.id}>{lead.name} · {lead.email}</option>)}</select></label>
      </div>
      <label className="block text-sm"><span className="font-semibold text-primary">Subject</span><input className={`${controlClass} mt-1`} value={compose.subject} onChange={event => setCompose({
          ...compose,
          subject: event.target.value
        })} required={true} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Message</span><textarea className={`${controlClass} mt-1 min-h-28`} value={compose.message} onChange={event => setCompose({
          ...compose,
          message: event.target.value
        })} required={true} /><span className="mt-1 block text-sm text-fg">Markdown works here. A table uses the same navy header as the rate charts.</span></label>
      {composePreview ? <LetterPreview html={composePreview.html} title={composePreview.subject} height="h-[720px]" meta={<div><p className="mt-3"><span className="inline-block w-14 text-[#8c8c8c]">From</span>{composePreview.from}</p><p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">To</span>{composePreview.to}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-14 font-normal text-[#8c8c8c]">Subject</span>{composePreview.subject}</p></div>} /> : null}
      <button type="submit" className="min-h-11 w-fit rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending}>Send email</button>
    </form>
    <label className="mt-4 block max-w-xs text-sm"><span className="font-semibold text-primary">Mailbox</span><select className={`${controlClass} mt-1`} value={lockedAdvisorId || advisorId} disabled={Boolean(lockedAdvisorId)} onChange={event => {
        setAdvisorId(event.target.value);
        setSelectedId("");
        void load(event.target.value);
      }}>{lockedAdvisorId ? null : <option value="">All advisors</option>}{advisors.map(advisor => <option key={advisor.id} value={advisor.id}>{advisor.name}</option>)}</select></label>
    <div className="mt-4 overflow-hidden rounded-lg border border-border bg-surface">
      <ul>
        {(rows ?? []).map(row => {
          const open = row.id === selectedId;
          return <li key={row.id} className="border-b border-border last:border-b-0">
            <button type="button" className={"grid w-full grid-cols-1 items-center gap-1 px-4 py-3 text-left sm:grid-cols-[minmax(180px,240px)_minmax(0,1fr)_148px] sm:gap-4 " + (open ? "bg-[#f4f8fc]" : "hover:bg-[#f7f7f7]")} onClick={() => void openMessage(row)}>
              <span className="flex min-w-0 items-center gap-2"><span className={"size-2 shrink-0 rounded-full " + (row.direction === "in" && !row.seen ? "bg-[#b42318]" : "bg-transparent")} aria-hidden="true" /><span className="truncate text-sm font-semibold text-primary">{row.direction === "out" ? `To ${row.toName || row.toEmail}` : row.fromName || row.fromEmail}</span></span>
              <span className="truncate text-sm text-fg">{row.subject || "(no subject)"}{row.files?.length ? ` · ${row.files.length} file${row.files.length === 1 ? "" : "s"}` : ""}</span>
              <span className="text-xs text-fg sm:text-right">{row.receivedAt} UTC</span>
            </button>
            {open ? <div className="border-t border-border px-4 py-4">
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">{row.direction === "out" ? "Sent" : "Received"} · {row.advisorName}{row.leadName ? ` · ${row.leadName}` : ""}</p>
              <p className="mt-3 whitespace-pre-wrap text-sm text-fg">{row.body || "This message has no text."}</p>
              {messageFiles.length ? <div className="mt-4 grid gap-3">{messageFiles.map(file => file.contentType.startsWith("image/") ? <img key={file.filename + file.content.slice(0, 24)} src={`data:${file.contentType};base64,${file.content}`} alt={file.filename} className="max-h-80 max-w-full rounded-md border border-border bg-white object-contain" /> : <button key={file.filename} type="button" className="min-h-11 w-fit rounded-md border border-border px-3 py-2 text-left text-sm font-semibold text-primary" onClick={() => downloadInboxFile(file)}>{file.filename}</button>)}</div> : row.files?.length ? <p className="mt-3 text-sm text-fg">Loading attachments…</p> : null}
              {row.direction === "in" ? <form className="mt-4 grid gap-3 border-t border-border pt-4" onSubmit={event => void sendReply(event)}>
                <label className="block text-sm"><span className="font-semibold text-primary">Reply</span><textarea className={`${controlClass} mt-1 min-h-28`} value={replyBody} onChange={event => setReplyBody(event.target.value)} placeholder={"Write the reply. The original email is not included.\n\n| Amount | APY |\n| --- | ---: |\n| $100,000 | 4.50% |"} required={true} /><span className="mt-1 block text-sm text-fg">Markdown works here. A table uses the same navy header as the rate charts.</span></label>
                {replyLetter ? <LetterPreview html={replyLetter.html} title={replySubject} height="h-[640px]" meta={<div><p className="mt-3"><span className="inline-block w-14 text-[#8c8c8c]">From</span>{replyAdvisor?.mailbox ? `${replyAdvisor.name} <${replyAdvisor.mailbox}>` : replyAdvisor?.name || selected.advisorName}</p><p className="mt-1"><span className="inline-block w-14 text-[#8c8c8c]">To</span>{selected.fromName || selected.fromEmail}</p><p className="mt-1 font-semibold text-primary"><span className="inline-block w-14 font-normal text-[#8c8c8c]">Subject</span>{replySubject}</p></div>} /> : null}
                {replyError ? <p className="text-sm text-danger">{replyError}</p> : null}
                <button type="button" className="min-h-11 w-fit rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={sending} onClick={event => void sendReply(event)}>{sending ? "Sending…" : "Send reply"}</button>
              </form> : null}
            </div> : null}
          </li>;
        })}
        {rows && rows.length === 0 ? <li className="px-4 py-6 text-sm text-fg">No messages yet.</li> : null}
      </ul>
    </div>
  </section>;
}

function SentMailPanel({ locked = false }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [kind, setKind] = useState(locked ? "all" : "transactional");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState("");
  useEffect(() => {
    listNotifications().then(setRows).catch(() => setError("Sent emails could not be loaded."));
  }, []);
  const visible = (rows ?? []).filter(row => {
    if (kind === "desk") return !locked && row.audience === "admin";
    if (row.audience !== "client") return false;
    const advisor = ADVISOR_MAIL_STEPS.has(row.step);
    if (kind === "transactional") return !advisor;
    if (kind === "advisor") return advisor;
    return true;
  }).filter(row => {
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return `${row.recipient} ${row.subject} ${mailStepLabel(row.step)}`.toLowerCase().includes(needle);
  });
  const kinds = locked ? [["all", "All"], ["advisor", "Advisor letters"], ["transactional", "Transactional"]] : [["transactional", "Transactional"], ["advisor", "Advisor letters"], ["all", "All client"], ["desk", "Desk copies"]];
  return <section>
    <h1 className="text-3xl font-semibold">Sent</h1>
    <p className="mt-2 max-w-2xl text-fg">{locked ? "Letters sent for your leads. Open a row to preview the email the client received." : "Every letter the desk has sent. Open a row to preview the email the client received."}</p>
    <div className="mt-4 flex flex-wrap gap-2">{kinds.map(([id, label]) => <button key={id} type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (kind === id ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => { setKind(id); setOpenId(""); }}>{label}</button>)}</div>
    <label className="mt-4 block max-w-md text-sm"><span className="font-semibold text-primary">Search</span><input className={`${controlClass} mt-1`} value={query} placeholder="Name, email, or subject" onChange={event => setQuery(event.target.value)} /></label>
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {!rows ? <p className="mt-4 text-sm text-fg">Loading sent emails…</p> : null}
    <ul className="mt-4 grid gap-3">
      {visible.map(row => {
        const open = openId === row.id;
        const delivered = row.delivery === "sent" ? "Sent" : row.delivery === "failed" ? "Not delivered" : "Logged";
        return <li key={row.id} className="rounded-lg border border-border bg-surface">
          <button type="button" className="flex w-full flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-left" onClick={() => setOpenId(open ? "" : row.id)}>
            <span className="min-w-0">
              <span className="block font-semibold text-primary">{row.subject || "(no subject)"}</span>
              <span className="mt-1 block text-sm text-fg">{row.recipient} · {mailStepLabel(row.step)}</span>
            </span>
            <span className="text-xs text-fg">{row.createdAt} UTC · {delivered}</span>
          </button>
          {open ? <div className="border-t border-border px-4 py-4">{row.html ? <LetterPreview html={row.html} title={row.subject} height="h-[720px]" /> : <p className="whitespace-pre-wrap text-sm text-fg">{row.body || "This email has no preview."}</p>}</div> : null}
        </li>;
      })}
    </ul>
    {rows && visible.length === 0 ? <p className="mt-4 text-sm text-fg">No emails in this view yet.</p> : null}
  </section>;
}

function LeadLetterSettings() {
  const [menu, setMenu] = useState(null);
  const [view, setView] = useState("shown");
  const [error, setError] = useState("");
  const [pending, setPending] = useState("");
  const [renameId, setRenameId] = useState("");
  const [renameValue, setRenameValue] = useState("");
  useEffect(() => {
    getLeadLetterMenu().then(setMenu).catch(() => setError("Lead emails could not be loaded."));
  }, []);
  async function setState(id, state) {
    setPending(id);
    setError("");
    try {
      setMenu(await setLeadLetterMenu({ data: { id, state } }));
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "That lead email could not be updated.");
    } finally {
      setPending("");
    }
  }
  async function saveName(id) {
    setPending(id);
    setError("");
    try {
      setMenu(await renameLeadLetter({ data: { id, name: renameValue } }));
      setRenameId("");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "That lead email could not be renamed.");
    } finally {
      setPending("");
    }
  }
  const rows = LEAD_LETTERS.filter(([id]) => (menu?.[id] || "shown") === view);
  return <section>
    <h1 className="text-3xl font-semibold">Manage lead emails</h1>
    <p className="mt-2 max-w-2xl text-fg">Hide a letter to take it off the send list. Trash keeps it out of the way. Delete removes it from the send list until you restore it. Rename changes the button name only. Leave the name blank to use the original. Letters already sent stay in Sent and Email status.</p>
    <div className="mt-4 flex flex-wrap gap-2">{[["shown", "Active"], ["hidden", "Hidden"], ["trash", "Trash"], ["deleted", "Deleted"]].map(([id, label]) => <button key={id} type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (view === id ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setView(id)}>{label}</button>)}</div>
    {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    {!menu ? <p className="mt-4 text-sm text-fg">Loading…</p> : <ul className="mt-4 grid gap-3">{rows.map(([id, label]) => {
      const name = leadLetterName(id, label, menu);
      const renaming = renameId === id;
      return <li key={id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3">
        <div className="min-w-0 flex-1">
          {renaming ? <label className="block text-sm"><span className="font-semibold text-primary">Name</span><input className={`${controlClass} mt-1`} value={renameValue} placeholder={label} onChange={event => setRenameValue(event.target.value)} /></label> : <div><p className="font-semibold text-primary">{name}</p>{name !== label ? <p className="text-xs text-fg">Original: {label}</p> : null}</div>}
        </div>
        <div className="flex flex-wrap gap-2">{renaming ? <>
          <button type="button" className="min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending === id} onClick={() => void saveName(id)}>Save</button>
          <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => setRenameId("")}>Cancel</button>
        </> : <>
          <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={Boolean(pending)} onClick={() => { setRenameId(id); setRenameValue(menu?.names?.[id] || ""); }}>Rename</button>
          {view === "shown" ? <>
            <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending === id} onClick={() => void setState(id, "hidden")}>Hide</button>
            <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending === id} onClick={() => void setState(id, "trash")}>Trash</button>
            <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending === id} onClick={() => void setState(id, "deleted")}>Delete</button>
          </> : <button type="button" className="min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending === id} onClick={() => void setState(id, "shown")}>Restore</button>}
        </>}</div>
      </li>;
    })}{rows.length === 0 ? <li className="text-sm text-fg">{view === "shown" ? "No lead emails are active." : view === "hidden" ? "Nothing is hidden." : view === "trash" ? "Trash is empty." : "Nothing is deleted."}</li> : null}</ul>}
  </section>;
}

var ADVISOR_MENU = [{
  label: "Your desk",
  items: [{
    id: "pipeline-leads",
    label: "Leads",
    icon: Users
  }, {
    id: "phone",
    label: "Phone",
    icon: Phone
  }, {
    id: "leads",
    label: "Lead emails",
    icon: Mail
  }, {
    id: "inbox",
    label: "Inbox",
    icon: Inbox
  }, {
    id: "sent",
    label: "Sent",
    icon: Send
  }]
}];
var DESK_MENU = [{
  label: "Pipeline",
  items: [{
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard
  }, {
    id: "applications",
    label: "Applications",
    icon: FileText
  }, {
    id: "pipeline-leads",
    label: "Leads",
    icon: Users
  }, {
    id: "pipeline-opens",
    label: "Opens",
    icon: MailOpen
  }, {
    id: "pipeline-assisted",
    label: "Assisted deals",
    icon: GitBranch
  }]
}, {
  label: "Certificates",
  items: [{
    id: "funding",
    label: "Investments",
    icon: Landmark
  }, {
    id: "active",
    label: "Active CDs",
    icon: BadgeCheck
  }, {
    id: "invoices",
    label: "Invoices",
    icon: Receipt
  }, {
    id: "transactions",
    label: "Transactions",
    icon: ArrowLeftRight
  }]
}, {
  label: "Desk",
  items: [{
    id: "clients",
    label: "Clients",
    icon: Contact
  }, {
    id: "advisors",
    label: "Advisors",
    icon: UserRound
  }, {
    id: "phone",
    label: "Phone",
    icon: Phone
  }, {
    id: "inbox",
    label: "Inbox",
    icon: Inbox
  }, {
    id: "leads",
    label: "Lead emails",
    icon: Mail
  }, {
    id: "mail-status",
    label: "Email status",
    icon: Activity
  }, {
    id: "sent",
    label: "Sent",
    icon: Send
  }]
}, {
  label: "Settings",
  items: [{
    id: "settings-general",
    label: "General",
    icon: Settings
  }, {
    id: "settings-logos",
    label: "Logos",
    icon: Image
  }, {
    id: "settings-appearance",
    label: "Appearance",
    icon: Palette
  }, {
    id: "settings-misc",
    label: "Misc",
    icon: SlidersHorizontal
  }, {
    id: "settings-presets",
    label: "Invoice accounts",
    icon: Building2
  }, {
    id: "emails",
    label: "Email templates",
    icon: Mails
  }, {
    id: "settings-lead-emails",
    label: "Manage lead emails",
    icon: Mail
  }]
}, {
  label: "Pricing",
  items: [{
    id: "investments",
    label: "Rates and promo",
    icon: Percent
  }, {
    id: "brokered",
    label: "Brokered CDs",
    icon: CircleDollarSign
  }]
}];
function DeskNav({
  tab,
  onSelect,
  menu = DESK_MENU
}) {
  const [closed, setClosed] = useState([]);
  function toggle(label) {
    setClosed(current => current.includes(label) ? current.filter(item => item !== label) : [...current, label]);
  }
  return <nav className="grid content-start gap-4" aria-label="Desk">{menu.map(group => {
    const rolled = closed.includes(group.label);
    return <div key={group.label}><button type="button" className="flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 text-left" aria-expanded={!rolled} onClick={() => toggle(group.label)}><span className="text-[11px] font-semibold tracking-widest text-[#8c8c8c] uppercase">{group.label}</span><ChevronDown className={"size-4 shrink-0 text-[#8c8c8c] transition " + (rolled ? "-rotate-90" : "")} aria-hidden="true" /></button>{rolled ? null : <ul className="mt-1 grid gap-0.5">{group.items.map(item => <li key={item.id}><TabButton active={tab === item.id} icon={item.icon} onClick={() => onSelect(item.id)}>{item.label}</TabButton></li>)}</ul>}</div>;
  })}</nav>;
}
function TabButton({
  active,
  onClick,
  icon: Icon,
  children
}) {
  return <button type="button" className={"flex min-h-10 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm " + (active ? "bg-[#e8f4ff] font-semibold text-action" : "font-medium text-primary hover:bg-white")} aria-current={active ? "page" : void 0} onClick={onClick}>{Icon ? <Icon className="size-4 shrink-0" aria-hidden="true" /> : null}<span>{children}</span></button>;
}
function Stat({
  label,
  value
}) {
  return <div className="rounded-lg border border-border bg-surface px-4 py-4"><p className="text-xs font-semibold tracking-widest text-primary uppercase">{label}</p><p className="mt-2 text-3xl font-semibold">{rowsafe(value)}</p></div>;
}
function rowsafe(value) {
  return Number.isFinite(value) ? value : 0;
}
function ApplicationTable({
  rows,
  selectedId,
  onSelect
}) {
  if (rows.length === 0) return <p className="mt-4 rounded-lg border border-border bg-surface px-4 py-6 text-sm text-fg">No applications in this view.</p>;
  return <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface"><table className="w-full min-w-[640px] text-left text-sm"><thead className="border-b border-border text-xs tracking-wide text-primary uppercase"><tr><th className="px-4 py-3 font-semibold">Applicant</th><th className="px-4 py-3 font-semibold">Account</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Submitted</th></tr></thead><tbody>{rows.map(row => <tr key={row.id} className={"cursor-pointer border-b border-border last:border-0 " + (row.id === selectedId ? "bg-step-idle" : "")} onClick={() => onSelect(row.id)}><td className="px-4 py-3"><span className="block font-semibold text-primary">{row.applicantName}</span><span className="text-fg">{row.email}</span></td><td className="px-4 py-3">{row.accountType}</td><td className="px-4 py-3 capitalize">{row.status === "hold" ? "On hold" : row.status}</td><td className="px-4 py-3">{row.submittedAt} UTC</td></tr>)}</tbody></table></div>;
}
function StoredDocument({
  label,
  name,
  file
}) {
  const ready = Boolean(file?.startsWith("data:"));
  return <div className="rounded-md border border-border px-4 py-3"><p className="text-xs font-semibold tracking-wide text-primary uppercase">{label}</p><p className="mt-1 text-sm text-fg">{name || "No file"}</p>{ready ? <div className="mt-3 flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary" onClick={() => openStoredFile(file, name, false)}>View</button><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => openStoredFile(file, name, true)}>Download</button></div> : name ? <p className="mt-2 text-sm text-fg">Only the file name was saved. Ask the applicant to submit the document again.</p> : null}</div>;
}
function openStoredFile(file, name, download) {
  const [meta, data] = file.split(",");
  const mime = meta.match(/data:(.*);base64/)?.[1] ?? "application/octet-stream";
  const bytes = Uint8Array.from(atob(data), char => char.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], {
    type: mime
  }));
  const link = document.createElement("a");
  link.href = url;
  if (download) link.download = name || "document";else link.target = "_blank";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
function ApprovalMail({
  row,
  onSent,
  onQuiet,
  actions
}) {
  const brand = useBrand();
  const assisted = row.payload?.process === "assisted";
  const defaults = applicationApprovedDefaults(row.applicantName, row.email, brand.companyName);
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState(defaults.subject);
  const [lead, setLead] = useState(defaults.lead);
  const [next, setNext] = useState(assisted ? "Your advisor completes the certificate and sends the invoice." : defaults.next);
  const [advisors, setAdvisors] = useState([]);
  const [advisorId, setAdvisorId] = useState("");
  const [styles, setStyles] = useState({ advisor: "classic", transactional: "classic", colors: { ...DEFAULT_EMAIL_COLORS } });
  const [previewAs, setPreviewAs] = useState(assisted ? "advisor" : "transactional");
  const [origin, setOrigin] = useState("");
  const [pending, setPending] = useState("");
  const [quietPending, setQuietPending] = useState(false);
  const [error, setError] = useState("");
  const [accountAmount, setAccountAmount] = useState(row.payload?.preferredAmount || "");
  const [accountApy, setAccountApy] = useState("");
  const [accountMonths, setAccountMonths] = useState(String(row.payload?.preferredTerm || ""));
  useEffect(() => {
    setOrigin(window.location.origin);
    listAdvisors().then(people => {
      setAdvisors(people);
      setAdvisorId(current => current || rememberedAdvisor() || [...people].reverse().find(item => item.mailbox?.trim())?.id || people[people.length - 1]?.id || "");
    }).catch(() => undefined);
    getEmailStyles().then(setStyles).catch(() => undefined);
  }, []);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);
  useEffect(() => {
    if (!open) return;
    void applicationAccountTerms({ data: { email: row.email } }).then((found) => {
      setAccountAmount(found.amount || row.payload?.preferredAmount || "");
      setAccountApy(found.apy || "");
      setAccountMonths(String(found.months || row.payload?.preferredTerm || ""));
    }).catch(() => undefined);
  }, [open, row.id]);
  const advisor = advisors.find(item => item.id === advisorId) ?? advisors[0];
  const portal = /^https?:\/\//i.test(brand.publicDomain.trim()) ? brand.publicDomain.trim().replace(/\/$/, "") : origin;
  const detail = `${row.accountType || row.payload?.accountType || "Individual"} account\nSign-in email ${row.email}`;
  const transactional = renderStep("application_approved", "client", {
    name: row.applicantName,
    email: row.email,
    detail,
    companyName: brand.companyName,
    companyPhone: brand.companyPhone,
    emailLogo: brand.emailLogo,
    portalUrl: portal,
    transactionalStyle: styles.transactional,
    emailColors: styles.colors,
    copy: { subject, lead, next }
  });
  const advisorLetter = advisor ? applyEmailStyle(accountReadyLetter({
    leadName: row.applicantName,
    company: brand.companyName,
    amount: accountAmount || "0",
    apy: accountApy || "0",
    months: Number(accountMonths) || 0,
    advisor,
    logo: brand.emailLogo,
    portalUrl: portal,
    companyPhone: brand.companyPhone
  }).html, styles.advisor, styles.colors) : "";
  const statusSubject = "Status Update: Promotional CD Application";
  const ready = previewAs === "advisor" ? Boolean(accountAmount.trim() && accountApy.trim() && Number(accountMonths) > 0) : Boolean(subject.trim() && lead.trim());
  const mailboxReady = Boolean(advisor?.mailbox?.trim());
  const previewSubject = previewAs === "advisor" ? statusSubject : transactional.subject;
  async function send(mode) {
    setError("");
    setPending(mode);
    try {
      const result = await sendApplicationApproved({
        data: {
          id: row.id,
          mode,
          advisorId: advisor?.id || "",
          subject,
          lead,
          next,
          amount: accountAmount,
          apy: accountApy,
          months: Number(accountMonths)
        }
      });
      setOpen(false);
      onSent(result.loginEmail, mode, result.portal !== false);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The approval email was not sent.");
    } finally {
      setPending("");
    }
  }
  async function approveQuiet() {
    setError("");
    setQuietPending(true);
    try {
      await onQuiet();
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The application could not be approved.");
    } finally {
      setQuietPending(false);
    }
  }
  return <>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="text-xl font-semibold text-primary">{row.applicantName}</h2>
        <p className="text-sm text-fg">{row.email}</p>
        <p className="mt-1 text-sm text-fg">{assisted ? "Advisor-assisted application. Approving does not open a portal sign-in and does not send email." : row.status === "approved" ? "Sign-in is active. The investor portal opens with this email and the application password." : "Approve without email creates the sign-in and does not send a message. A letter is optional."}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {row.status === "approved" ? null : <button type="button" className="min-h-11 rounded-md bg-action px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={quietPending || pending !== ""} onClick={() => void approveQuiet()}>{quietPending ? "Approving…" : "Approve without email"}</button>}
        {open ? <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => setOpen(false)}>Close letter</button> : <button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => setOpen(true)}>{row.status === "approved" ? "Email the client" : "Approve with letter"}</button>}
        {actions}
      </div>
    </div>
    {open ? <div className="mt-4 rounded-lg border border-border p-4">
      <p className="font-semibold text-primary">Application approved</p>
      <p className="mt-1 text-sm text-fg">{previewAs === "advisor" ? "The status update is sent from the advisor. It confirms the application and photo identification are approved, and gives the amount, rate, and term. Sending also approves the application." : assisted ? "Nothing is sent until you send the status update." : row.status === "approved" ? "The portal is already open. Edit the letter, preview it, then send another copy." : "Nothing is sent until you choose a letter. Sending approves the application and opens the portal."}</p>
      <div className="mt-4 flex flex-wrap gap-2">{(assisted ? [["advisor", "Status update"]] : [["transactional", "Transactional"], ["advisor", "Status update"]]).map(([id, label]) => <button key={id} type="button" className={"min-h-11 rounded-md border px-3 py-2 text-sm font-semibold " + (previewAs === id ? "border-action bg-action text-on-primary" : "border-border text-primary")} onClick={() => setPreviewAs(id)}>{label}</button>)}</div>
      {previewAs === "advisor" ? <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="block text-sm"><span className="font-semibold text-primary">Amount</span><input className={`${controlClass} mt-1`} value={accountAmount} placeholder="250,000" onChange={event => setAccountAmount(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">APY</span><input className={`${controlClass} mt-1`} value={accountApy} placeholder="5.525%" onChange={event => setAccountApy(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Term, months</span><input className={`${controlClass} mt-1`} inputMode="numeric" value={accountMonths} onChange={event => setAccountMonths(event.target.value)} /></label>
        <label className="block text-sm sm:col-span-3"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisor?.id ?? ""} onChange={event => setAdvisorId(event.target.value)}>{advisors.length === 0 ? <option value="">No advisors yet</option> : null}{advisors.map(item => <option key={item.id} value={item.id}>{item.name}{item.role ? ` · ${item.role}` : ""}{item.mailbox ? "" : " · no mailbox"}</option>)}</select></label>
      </div> : <div className="mt-4 grid gap-3">
        <label className="block text-sm"><span className="font-semibold text-primary">Subject</span><input className={`${controlClass} mt-1`} value={subject} onChange={event => setSubject(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">Message</span><textarea className={`${controlClass} mt-1 min-h-24`} value={lead} onChange={event => setLead(event.target.value)} /></label>
        <label className="block text-sm"><span className="font-semibold text-primary">What happens next</span><textarea className={`${controlClass} mt-1 min-h-20`} value={next} onChange={event => setNext(event.target.value)} /></label>
        <label className="block max-w-md text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisor?.id ?? ""} onChange={event => setAdvisorId(event.target.value)}>{advisors.length === 0 ? <option value="">No advisors yet</option> : null}{advisors.map(item => <option key={item.id} value={item.id}>{item.name}{item.role ? ` · ${item.role}` : ""}{item.mailbox ? "" : " · no mailbox"}</option>)}</select></label>
      </div>}
      <div className="mt-3">{previewAs === "advisor" && !advisorLetter ? <p className="text-sm text-fg">Add an advisor to preview this letter.</p> : <LetterPreview html={previewAs === "advisor" ? advisorLetter : transactional.html} title={previewSubject} height="h-[640px]" meta={<p className="mt-3 text-sm text-fg"><span className="font-semibold text-primary">Subject.</span> {previewSubject}</p>} />}</div>
      {previewAs === "advisor" && advisor && !mailboxReady ? <p className="mt-3 text-sm text-fg">{advisor.name} has no mailbox. Choose another advisor, or send the transactional letter.</p> : null}
      {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
      <div className="mt-4 flex flex-wrap gap-2">
        {previewAs === "advisor" ? <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={Boolean(pending) || !ready || !mailboxReady} onClick={() => void send("advisor")}>{pending === "advisor" ? "Sending…" : "Send status update"}</button> : <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={Boolean(pending) || !ready} onClick={() => void send("transactional")}>{pending === "transactional" ? "Sending…" : "Send transactional"}</button>}
      </div>
    </div> : null}
  </>;
}

function PortalAccess({ row }) {
  const [advisors, setAdvisors] = useState([]);
  const [advisorId, setAdvisorId] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (row.status !== "approved") return;
    listAdvisors().then(people => {
      setAdvisors(people);
      setAdvisorId(current => current || rememberedAdvisor() || people.find(item => item.mailbox?.trim())?.id || "");
    }).catch(() => undefined);
  }, [row.status]);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);
  if (row.status !== "approved") return null;
  async function send() {
    setError("");
    setNotice("");
    setPending(true);
    try {
      const result = await sendPortalAccess({ data: { id: row.id, advisorId } });
      setNotice(`Portal access sent to ${result.email}. Temporary password: ${result.password}`);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Portal access could not be sent.");
    } finally {
      setPending(false);
    }
  }
  return <div className="mt-6 rounded-md border border-border p-4"><p className="font-semibold text-primary">Portal access</p><p className="mt-1 text-sm text-fg">Use this only if the client later asks to sign in. The advisor emails a temporary password. It replaces any earlier password.</p><label className="mt-3 block max-w-md text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisorId} onChange={event => setAdvisorId(event.target.value)}><option value="">Choose an advisor</option>{advisors.map(item => <option key={item.id} value={item.id}>{item.name}{item.mailbox ? "" : " · no mailbox"}</option>)}</select></label>{error ? <p className="mt-2 text-sm text-danger">{error}</p> : null}{notice ? <p className="mt-2 text-sm text-fg">{notice}</p> : null}<button type="button" className="mt-3 min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending || !advisorId} onClick={() => void send()}>{pending ? "Sending…" : "Send temporary password"}</button></div>;
}
function NameCorrection({ row, onSaved }) {
  const form = row.payload || {};
  const split = !(form.firstName || form.surname) ? String(row.applicantName || "").trim().split(/\s+/).filter(Boolean) : [];
  const [firstName, setFirstName] = useState(form.firstName || split[0] || "");
  const [middleName, setMiddleName] = useState(form.middleName || "");
  const [surname, setSurname] = useState(form.surname || split.slice(1).join(" "));
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    const nextForm = row.payload || {};
    const nextSplit = !(nextForm.firstName || nextForm.surname) ? String(row.applicantName || "").trim().split(/\s+/).filter(Boolean) : [];
    setFirstName(nextForm.firstName || nextSplit[0] || "");
    setMiddleName(nextForm.middleName || "");
    setSurname(nextForm.surname || nextSplit.slice(1).join(" "));
    setOpen(false);
    setError("");
  }, [row.id, row.applicantName]);
  async function save(event) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      await correctApplicationName({ data: { id: row.id, firstName, middleName, surname } });
      setOpen(false);
      onSaved();
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The name could not be saved.");
    } finally {
      setPending(false);
    }
  }
  if (!open) return <button type="button" className="mt-3 text-sm font-semibold text-action" onClick={() => setOpen(true)}>Correct name</button>;
  return <form className="mt-3 grid gap-2 sm:grid-cols-3" onSubmit={event => void save(event)}>
    <label className="block text-sm"><span className="font-semibold text-primary">First name</span><input className={`${controlClass} mt-1`} value={firstName} onChange={event => setFirstName(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Middle name</span><input className={`${controlClass} mt-1`} value={middleName} onChange={event => setMiddleName(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Last name</span><input className={`${controlClass} mt-1`} value={surname} onChange={event => setSurname(event.target.value)} /></label>
    {error ? <p className="text-sm text-danger sm:col-span-3">{error}</p> : null}
    <div className="flex flex-wrap gap-2 sm:col-span-3">
      <button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending}>{pending ? "Saving…" : "Save name"}</button>
      <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => setOpen(false)}>Cancel</button>
    </div>
  </form>;
}
function AddressCorrection({ row, onSaved }) {
  const form = row.payload || {};
  const [open, setOpen] = useState(false);
  const [street, setStreet] = useState(form.street || "");
  const [apt, setApt] = useState(form.apt || "");
  const [city, setCity] = useState(form.city || "");
  const [region, setRegion] = useState(form.region || "");
  const [postal, setPostal] = useState(form.postal || "");
  const [country, setCountry] = useState(form.country || "");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    const next = row.payload || {};
    setStreet(next.street || "");
    setApt(next.apt || "");
    setCity(next.city || "");
    setRegion(next.region || "");
    setPostal(next.postal || "");
    setCountry(next.country || "");
    setOpen(false);
    setError("");
  }, [row.id]);
  async function save(event) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      await correctApplicationAddress({ data: { id: row.id, street, apt, city, region, postal, country } });
      setOpen(false);
      onSaved();
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The address could not be saved.");
    } finally {
      setPending(false);
    }
  }
  if (!open) return <button type="button" className="mt-3 text-sm font-semibold text-action" onClick={() => setOpen(true)}>Correct address</button>;
  return <form className="mt-3 grid gap-2 sm:grid-cols-2" onSubmit={event => void save(event)}>
    <p className="text-sm text-fg sm:col-span-2">This address is printed on the invoice.</p>
    <label className="block text-sm sm:col-span-2"><span className="font-semibold text-primary">Street</span><input className={`${controlClass} mt-1`} value={street} onChange={event => setStreet(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Apartment</span><input className={`${controlClass} mt-1`} value={apt} onChange={event => setApt(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">City</span><input className={`${controlClass} mt-1`} value={city} onChange={event => setCity(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">State or region</span><input className={`${controlClass} mt-1`} value={region} onChange={event => setRegion(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Postal code</span><input className={`${controlClass} mt-1`} value={postal} onChange={event => setPostal(event.target.value)} /></label>
    <label className="block text-sm sm:col-span-2"><span className="font-semibold text-primary">Country</span><input className={`${controlClass} mt-1`} value={country} onChange={event => setCountry(event.target.value)} /></label>
    {error ? <p className="text-sm text-danger sm:col-span-2">{error}</p> : null}
    <div className="flex flex-wrap gap-2 sm:col-span-2">
      <button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending}>{pending ? "Saving…" : "Save address"}</button>
      <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => setOpen(false)}>Cancel</button>
    </div>
  </form>;
}
function ApplicationDetail({
  row,
  onStatus,
  onMailed,
  onRemove,
  onSaved
}) {
  const form = row.payload;
  const fields = [["Account", form.accountType], ["Phone", `${form.phoneCountry} ${form.phone}`], ["Date of birth", [form.dobDay, form.dobMonth, form.dobYear].filter(Boolean).join(" ")], ["Nationality", form.nationality], ["Residence", form.residence], ["Occupation", form.occupation], ["Address", [form.street, form.apt, form.city, form.region, form.postal, form.country].filter(Boolean).join(", ")], ["Tax residence", form.taxResidence], ["Tax ID", form.taxId], ["Source of wealth", form.sourceOfWealth], ["Source of funds", form.sourceOfFunds], ["Purpose", form.investmentPurpose], ["Net worth", form.netWorth], ["Preferred amount", form.preferredAmount], ["Preferred term", form.preferredTerm ? `${form.preferredTerm}-month` : ""], ["Promotional code", form.promoCode], ["Identity document", `${form.idType}${form.idFileName ? ` · ${form.idFileName}` : ""}`], ["Address document", `${form.addressDocType}${form.addressFileName ? ` · ${form.addressFileName}` : ""}`], ["Bank", form.bankName], ["Account holder", form.accountHolder], ["Bank address", [form.bankStreet, form.bankLine2, form.bankCity, form.bankState, form.bankZip].filter(Boolean).join(", ")], ["Routing number", form.routingNumber], ["Account number", form.accountNumber]];
  if (form.selectedOffer) fields.unshift(["Selected CD", form.selectedOffer]);
  if (form.title) fields.splice(1, 0, ["Title", form.title]);
  if (form.idNumber) fields.push(["ID number", form.idNumber]);
  if (form.jointName) fields.push(["Joint account holder", form.jointName]);
  if (form.pep) fields.push(["PEP disclosure", form.pep]);
  return <article className="mt-4 rounded-lg border border-border bg-surface p-5"><ApprovalMail key={row.id} row={row} onQuiet={() => onStatus("approved", true)} onSent={(email, mode, portal) => onMailed(email, mode, row.status === "approved", portal)} actions={<><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => onStatus("hold")}>Hold</button><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary" onClick={() => onStatus("pending")}>Pending</button><button type="button" className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-semibold text-danger" onClick={onRemove}>Remove</button></>} /><NameCorrection row={row} onSaved={onSaved} /><AddressCorrection row={row} onSaved={onSaved} /><dl className="mt-4 grid gap-3 sm:grid-cols-2">{fields.map(([label, value]) => <div key={label}><dt className="text-xs font-semibold tracking-wide text-primary uppercase">{label}</dt><dd className="text-sm text-fg">{value || "—"}</dd></div>)}</dl><div className="mt-6 grid gap-4 sm:grid-cols-2"><StoredDocument label="Identity document" name={form.idFileName} file={form.idFile} /><StoredDocument label="Address document" name={form.addressFileName} file={form.addressFile} /></div>{form.signature?.startsWith("data:image/") ? <div className="mt-4"><p className="text-xs font-semibold tracking-wide text-primary uppercase">Signature</p><img src={form.signature} alt="Applicant signature" className="mt-2 h-24 rounded-md border border-border bg-white object-contain" /></div> : null}<DocumentRequest row={row} /><PortalAccess row={row} /></article>;
}
function documentRequestCopy() {
  return {
    subject: "Additional Documentation Needed to Complete Your Application",
    message: "Thank you for submitting your application.\n\nTo complete the review of your application, we kindly ask that you provide the following documents, which were not included with your submission:\n\n- **Valid government-issued photo identification** (driver's license or passport).\n- **Proof of address dated within the last 90 days**, such as a utility bill or bank statement displaying your name and current residential address.\n\nPlease reply directly to this email and attach clear copies of both documents. You may send them as photo attachments or PDF files.\n\nOnce the requested documentation has been received, our Compliance Department can proceed with the review of your application.\n\nThank you for your cooperation. We appreciate your prompt attention to this request."
  };
}
function documentReceivedCopy() {
  return {
    subject: "We Have Received Your Identification Documents",
    message: "Thank you for sending the requested documents.\n\nThis email confirms that we have received your government-issued photo identification and proof of address.\n\nOur Compliance Department will continue the review of your application. This message does not approve the application. You will be contacted when the review is complete.\n\nPlease reply to this email if you have any questions."
  };
}
function DocumentRequest({ row }) {
  const brand = useBrand();
  const form = row.payload || {};
  const missingId = !form.idFile;
  const missingAddress = !form.addressFile;
  const filesOnFile = !missingId && !missingAddress;
  const [open, setOpen] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [advisors, setAdvisors] = useState([]);
  const [advisorId, setAdvisorId] = useState("");
  const [styles, setStyles] = useState({ advisor: "classic", colors: { ...DEFAULT_EMAIL_COLORS } });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [lead, setLead] = useState(null);
  useEffect(() => {
    if (row.status === "approved") return;
    setLead(null);
    setOpen("");
    applicationLeadContact({ data: { id: row.id } }).then(setLead).catch(() => setLead(null));
    listAdvisors().then(people => {
      setAdvisors(people);
      setAdvisorId(current => current || rememberedAdvisor() || people.find(item => item.mailbox?.trim())?.id || "");
    }).catch(() => undefined);
    getEmailStyles().then(setStyles).catch(() => undefined);
  }, [row.id, row.status]);
  useEffect(() => {
    rememberAdvisor(advisorId);
  }, [advisorId]);
  if (row.status === "approved") return null;
  const advisor = advisors.find(item => item.id === advisorId);
  const portal = /^https?:\/\//i.test(brand.publicDomain.trim()) ? brand.publicDomain.trim().replace(/\/$/, "") : "";
  const letter = advisor && lead && open ? applyEmailStyle(advisorNoteLetter({
    company: brand.companyName,
    companyPhone: brand.companyPhone,
    logo: brand.emailLogo,
    pageUrl: portal,
    advisor,
    greeting: `Dear ${lead.name},`,
    message
  }).html, styles.advisor, styles.colors) : "";
  function show(mode) {
    const copy = mode === "confirm" ? documentReceivedCopy() : documentRequestCopy();
    setSubject(copy.subject);
    setMessage(copy.message);
    setError("");
    setOpen(current => current === mode ? "" : mode);
  }
  async function send() {
    setError("");
    setNotice("");
    setPending(true);
    try {
      const sendLetter = open === "confirm" ? confirmApplicationDocuments : requestApplicationDocuments;
      const result = await sendLetter({
        data: {
          id: row.id,
          advisorId,
          subject,
          message
        }
      });
      setNotice(open === "confirm" ? `Confirmation sent to ${result.name} at ${result.email}. The application was not approved.` : `Request sent to ${result.name} at ${result.email}. The application was not approved.`);
      setOpen("");
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The email could not be sent.");
    } finally {
      setPending(false);
    }
  }
  return <div className="mt-6 rounded-md border border-border p-4">
    <p className="font-semibold text-primary">{filesOnFile ? "Identification received" : "Identification still needed"}</p>
    <p className="mt-1 text-sm text-fg">{filesOnFile ? "Both files are on the application. Send a confirmation from the advisor. This does not approve the application." : `${[missingId ? "No identity document." : "", missingAddress ? "No proof of address." : ""].filter(Boolean).join(" ")} The files may have arrived by email. Confirm receipt, or ask the client to send them again. This does not approve the application.`}</p>
    {notice ? <p className="mt-2 text-sm text-fg">{notice}</p> : null}
    <div className="mt-3 flex flex-wrap gap-2">
      {filesOnFile ? null : <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => show("request")}>{open === "request" ? "Close request" : "Request documents"}</button>}
      <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => show("confirm")}>{open === "confirm" ? "Close confirmation" : "Confirm documents received"}</button>
    </div>
    {open ? <div className="mt-4 grid gap-3">
      <label className="block text-sm"><span className="font-semibold text-primary">Subject</span><input className={`${controlClass} mt-1`} value={subject} onChange={event => setSubject(event.target.value)} /></label>
      <label className="block text-sm"><span className="font-semibold text-primary">Message</span><textarea className={`${controlClass} mt-1 min-h-40`} value={message} onChange={event => setMessage(event.target.value)} /></label>
      <label className="block max-w-md text-sm"><span className="font-semibold text-primary">Advisor</span><select className={`${controlClass} mt-1`} value={advisorId} onChange={event => setAdvisorId(event.target.value)}><option value="">Choose an advisor</option>{advisors.map(item => <option key={item.id} value={item.id}>{item.name}{item.mailbox ? "" : " · no mailbox"}</option>)}</select></label>
      {letter ? <LetterPreview html={letter} title={subject} height="h-[520px]" meta={<div><p className="mt-3 text-sm text-fg"><span className="font-semibold text-primary">To.</span> {`${lead.name} <${lead.email}>`}</p><p className="mt-1 text-sm text-fg"><span className="font-semibold text-primary">Subject.</span> {subject}</p></div>} /> : <p className="text-sm text-fg">{lead ? "Choose an advisor to preview the letter." : "No lead with a name and email matches this application."}</p>}
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <button type="button" className="min-h-11 w-fit rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending || !lead || !advisorId || !subject.trim() || !message.trim() || !advisor?.mailbox} onClick={() => void send()}>{pending ? "Sending…" : open === "confirm" ? "Send confirmation" : "Send from advisor"}</button>
    </div> : null}
  </div>;
}