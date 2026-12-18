import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { adoptDeskLine, deleteSipTrunk, getPhoneSwitch, getSipTrunk, listSipTrunks, lookupInboundLead, saveCarrierTrunk, saveSipTrunk } from "@/lib/admin.functions";

type TrunkRow = { id: string; name: string; wss: string; domain: string; user: string; authUser?: string; callerId: string; hasPassword: boolean };
type TrunkDraft = { id: string; name: string; wss: string; domain: string; user: string; authUser: string; password: string; callerId: string; hasPassword: boolean };
type SipAccount = { name: string; wss: string; domain: string; user: string; authUser?: string; password: string; callerId?: string };
type CallSession = {
  answer: (options: object) => void;
  terminate: (options?: object) => void;
  mute: (options?: object) => void;
  unmute: (options?: object) => void;
  sendDTMF?: (tone: string, options?: object) => void;
  connection?: RTCPeerConnection;
  on: (event: string, handler: (data?: { peerconnection?: RTCPeerConnection }) => void) => void;
};
type CallView = { direction: "in" | "out"; peer: string; lead: string; line: string; status: string; active: boolean };
type LineLive = { registered: boolean; pending: boolean; status: string; error: string };
type PhoneUa = {
  start: () => void;
  stop: () => void;
  call: (target: string, options: object) => void;
  on: (event: string, handler: (event?: { cause?: string; session?: CallSession & { direction?: string; remote_identity?: { uri?: { user?: string }; display_name?: string } } }) => void) => void;
};
type Slot = { gen: number; phone: PhoneUa | null; domain: string; callerId: string; registered: boolean };
type PhoneApi = {
  canManage: boolean;
  trunks: TrunkRow[];
  lines: Record<string, LineLive>;
  lineId: string;
  setLineId: (id: string) => void;
  number: string;
  setNumber: (value: string) => void;
  status: string;
  registered: boolean;
  pending: boolean;
  error: string;
  call: CallView;
  muted: boolean;
  tones: string;
  pageOpen: boolean;
  setPageOpen: (open: boolean) => void;
  dockOpen: boolean;
  setDockOpen: (open: boolean) => void;
  connect: (id?: string) => Promise<void>;
  connectAll: () => Promise<void>;
  disconnect: (id?: string) => void;
  callNumber: (raw: string, label?: string) => void;
  press: (digit: string) => void;
  backspace: () => void;
  dial: () => void;
  answer: () => void;
  hangUp: () => void;
  toggleMute: () => void;
  reloadTrunks: () => Promise<void>;
};

const emptyCall: CallView = { direction: "out", peer: "", lead: "", line: "", status: "", active: false };
const answerOptions = { mediaConstraints: { audio: true, video: false }, pcConfig: { iceServers: [{ urls: ["stun:stun.l.google.com:19302"] }] } };
const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
const PhoneContext = createContext<PhoneApi | null>(null);

export function usePhone() {
  return useContext(PhoneContext);
}

function dialable(raw: string) {
  const trimmed = (raw || "").trim();
  const plus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "").slice(0, 15);
  if (digits.length < 3) return "";
  return (plus ? `+${digits}` : digits).slice(0, 16);
}

function peerLabel(session: { direction?: string; remote_identity?: { uri?: { user?: string }; display_name?: string } }) {
  const identity = session.remote_identity;
  return identity?.display_name || identity?.uri?.user || (session.direction === "incoming" ? "Incoming call" : "Outgoing call");
}

function attachAudio(session: CallSession, audio: HTMLAudioElement | null) {
  const useConnection = (connection: RTCPeerConnection | undefined) => {
    if (!connection || !audio) return;
    const stream = new MediaStream();
    connection.getReceivers().forEach((receiver) => {
      if (receiver.track) stream.addTrack(receiver.track);
    });
    connection.addEventListener("track", (event) => {
      audio.srcObject = event.streams[0] || new MediaStream([event.track]);
      void audio.play().catch(() => undefined);
    });
    if (stream.getTracks().length) {
      audio.srcObject = stream;
      void audio.play().catch(() => undefined);
    }
  };
  useConnection(session.connection);
  session.on("peerconnection", (data) => useConnection(data?.peerconnection));
}

export function PhoneProvider({ canManage, children }: { canManage: boolean; children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const slots = useRef<Record<string, Slot>>({});
  const trunksRef = useRef<TrunkRow[]>([]);
  const lineRef = useRef("");
  const sessionLine = useRef("");
  const pendingDial = useRef("");
  const pendingLine = useRef("");
  const trunksLoaded = useRef(false);
  const labelRef = useRef("");
  const sessionRef = useRef<CallSession | null>(null);
  const ringRef = useRef<number | null>(null);
  const audioCtx = useRef<AudioContext | null>(null);
  const [trunks, setTrunks] = useState<TrunkRow[]>([]);
  const [lines, setLines] = useState<Record<string, LineLive>>({});
  const [lineId, setLineId] = useState("");
  const [number, setNumber] = useState("");
  const [status, setStatus] = useState("The phone is not connected.");
  const [error, setError] = useState("");
  const [call, setCall] = useState<CallView>(emptyCall);
  const [muted, setMuted] = useState(false);
  const [tones, setTones] = useState("");
  const [pageOpen, setPageOpen] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);

  function stopRing() {
    if (ringRef.current == null) return;
    window.clearInterval(ringRef.current);
    ringRef.current = null;
  }

  function startRing() {
    stopRing();
    if (!audioCtx.current) audioCtx.current = new AudioContext();
    const ctx = audioCtx.current;
    void ctx.resume().catch(() => undefined);
    const burst = () => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;
      [440, 480].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.04, now + 0.02);
        gain.gain.setValueAtTime(0.04, now + 0.9);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.05);
      });
    };
    burst();
    ringRef.current = window.setInterval(burst, 3000);
  }

  function clearCall() {
    stopRing();
    sessionRef.current = null;
    sessionLine.current = "";
    setMuted(false);
    setTones("");
    setCall(emptyCall);
  }

  function watchSession(session: CallSession, incoming: boolean, remote: string, trunkId: string, lineName: string) {
    if (sessionRef.current) {
      session.terminate({ status_code: 486, reason_phrase: "Busy Here" });
      return;
    }
    sessionRef.current = session;
    sessionLine.current = trunkId;
    setMuted(false);
    setTones("");
    setDockOpen(true);
    setCall({ direction: incoming ? "in" : "out", peer: incoming ? remote : labelRef.current || remote, lead: "", line: lineName, status: incoming ? "Ringing" : "Calling", active: true });
    attachAudio(session, audioRef.current);
    if (incoming) startRing();
    session.on("accepted", () => {
      stopRing();
      setCall((current) => ({ ...current, status: "On call" }));
    });
    session.on("confirmed", () => {
      stopRing();
      setCall((current) => ({ ...current, status: "On call" }));
    });
    session.on("ended", clearCall);
    session.on("failed", clearCall);
    session.on("getusermediafailed", () => setError("Allow the microphone to use the phone."));
    if (!incoming) return;
    const caller = remote.replace(/\D/g, "");
    void lookupInboundLead({ data: { number: caller } })
      .then((result) => {
        const match = result.match;
        if (!match || sessionRef.current !== session) return;
        setCall((current) => ({ ...current, lead: match.name || "", peer: match.phone || current.peer }));
      })
      .catch(() => undefined);
  }

  function patchLine(id: string, patch: Partial<LineLive>) {
    setLines((current) => ({
      ...current,
      [id]: { registered: false, pending: false, status: "Not connected.", error: "", ...current[id], ...patch },
    }));
  }

  async function connect(id?: string) {
    const trunkId = id || lineRef.current || lineId;
    if (!trunkId) {
      setDockOpen(true);
      if (!trunksLoaded.current) {
        setStatus("Waiting for the phone lines…");
        return;
      }
      pendingDial.current = "";
      pendingLine.current = "";
      setError(canManage ? "Add a phone line before calling." : "No phone line is set up yet.");
      return;
    }
    const slot = slots.current[trunkId] || { gen: 0, phone: null, domain: "", callerId: "", registered: false };
    const token = ++slot.gen;
    slot.phone?.stop();
    slot.phone = null;
    slot.registered = false;
    slots.current[trunkId] = slot;
    if (sessionLine.current === trunkId) clearCall();
    patchLine(trunkId, { registered: false, pending: true, status: "Connecting to the phone server…", error: "" });
    if (lineRef.current === trunkId) setError("");
    try {
      const account = (await getSipTrunk({ data: { id: trunkId } })) as SipAccount;
      if (slot.gen !== token) return;
      slot.domain = account.domain;
      slot.callerId = (account.callerId || "").replace(/[^\d+]/g, "");
      const { UA, WebSocketInterface } = await import("jssip");
      if (slot.gen !== token) return;
      const phone = new UA({
        sockets: [new WebSocketInterface(account.wss)],
        uri: `sip:${account.user}@${account.domain}`,
        authorization_user: account.authUser || account.user,
        password: account.password,
        display_name: account.callerId || account.name,
        register: true,
        session_timers: false,
      }) as unknown as PhoneUa;
      phone.on("registered", () => {
        if (slot.gen !== token) return;
        slot.registered = true;
        patchLine(trunkId, { registered: true, pending: false, status: `Ready${account.callerId ? ` · ${account.callerId}` : ""}.`, error: "" });
        if (pendingLine.current !== trunkId || !pendingDial.current) return;
        const next = pendingDial.current;
        pendingDial.current = "";
        pendingLine.current = "";
        phone.call(`sip:${next}@${account.domain}`, callOptions(slot.callerId));
      });
      phone.on("unregistered", () => {
        if (slot.gen !== token) return;
        slot.registered = false;
        patchLine(trunkId, { registered: false, pending: false, status: "Signed out of this line.", error: "" });
      });
      phone.on("registrationFailed", (event) => {
        if (slot.gen !== token) return;
        slot.registered = false;
        if (pendingLine.current === trunkId) {
          pendingDial.current = "";
          pendingLine.current = "";
        }
        const message = event?.cause || "Registration failed. Check the WebSocket address, domain, username, and password.";
        patchLine(trunkId, { registered: false, pending: false, status: "The phone server refused this line.", error: message });
        if (lineRef.current === trunkId) setDockOpen(true);
      });
      phone.on("disconnected", () => {
        if (slot.gen !== token) return;
        slot.registered = false;
        patchLine(trunkId, { registered: false, pending: false, status: "The phone server disconnected.", error: "" });
      });
      phone.on("newRTCSession", (data) => {
        if (slot.gen !== token || !data?.session) return;
        const session = data.session;
        watchSession(session, session.direction === "incoming", peerLabel(session), trunkId, account.name);
      });
      phone.start();
      if (slot.gen !== token) {
        phone.stop();
        return;
      }
      slot.phone = phone;
    } catch (caught) {
      if (slot.gen !== token) return;
      if (pendingLine.current === trunkId) {
        pendingDial.current = "";
        pendingLine.current = "";
      }
      const message = caught instanceof Error && caught.message ? caught.message : "The phone could not connect.";
      patchLine(trunkId, { registered: false, pending: false, status: "Not connected.", error: message });
      if (lineRef.current === trunkId) {
        setError(message);
        setDockOpen(true);
      }
    }
  }

  async function connectAll() {
    const ids = trunksRef.current.map((trunk) => trunk.id);
    await Promise.all(ids.map((trunkId) => connect(trunkId)));
  }

  function disconnect(id?: string) {
    const trunkId = id || lineRef.current;
    if (!trunkId) return;
    const slot = slots.current[trunkId];
    if (slot) {
      slot.gen += 1;
      slot.registered = false;
      slot.phone?.stop();
      slot.phone = null;
    }
    if (pendingLine.current === trunkId) {
      pendingDial.current = "";
      pendingLine.current = "";
    }
    if (sessionLine.current === trunkId) clearCall();
    patchLine(trunkId, { registered: false, pending: false, status: "Signed out of this line.", error: "" });
  }

  function place(target: string, label = "") {
    if (!/^[+\d*#]{3,16}$/.test(target)) {
      setError("That number cannot be called.");
      setDockOpen(true);
      return;
    }
    if (sessionRef.current) {
      setError("Finish the current call first.");
      setDockOpen(true);
      return;
    }
    const trunkId = lineRef.current;
    const slot = trunkId ? slots.current[trunkId] : undefined;
    setError("");
    setNumber(target);
    labelRef.current = label;
    setDockOpen(true);
    if (!slot?.phone || !slot.registered) {
      pendingDial.current = target;
      pendingLine.current = trunkId;
      void connect(trunkId);
      return;
    }
    slot.phone.call(`sip:${target}@${slot.domain}`, callOptions(slot.callerId));
  }

  function dial() {
    place(dialable(number) || number.trim());
  }

  function callNumber(raw: string, label = "") {
    const target = dialable(raw);
    if (!target) {
      setError("That lead has no phone number to call.");
      setDockOpen(true);
      return;
    }
    place(target, label);
  }

  function press(digit: string) {
    if (sessionRef.current && call.status === "On call") {
      try {
        sessionRef.current.sendDTMF?.(digit, { duration: 160, interToneGap: 70 });
      } catch {
        setError("That tone could not be sent.");
      }
      setTones((current) => `${current}${digit}`.slice(-16));
      return;
    }
    if (sessionRef.current) return;
    setNumber((current) => `${current}${digit}`.replace(/[^\d+*#]/g, "").slice(0, 16));
  }

  function backspace() {
    if (sessionRef.current) return;
    setNumber((current) => current.slice(0, -1));
  }

  function answer() {
    const session = sessionRef.current;
    if (!session) return;
    setError("");
    stopRing();
    session.answer(answerOptions);
    void audioRef.current?.play().catch(() => undefined);
  }

  function hangUp() {
    sessionRef.current?.terminate();
    clearCall();
  }

  function toggleMute() {
    const session = sessionRef.current;
    if (!session) return;
    if (muted) session.unmute({ audio: true });
    else session.mute({ audio: true });
    setMuted((current) => !current);
  }

  async function reloadTrunks() {
    const rows = (await listSipTrunks()) as TrunkRow[];
    trunksRef.current = rows;
    setTrunks(rows);
    const ids = new Set(rows.map((row) => row.id));
    for (const [id, slot] of Object.entries(slots.current)) {
      if (ids.has(id)) continue;
      slot.gen += 1;
      slot.registered = false;
      slot.phone?.stop();
      slot.phone = null;
      delete slots.current[id];
      if (sessionLine.current === id) clearCall();
    }
    setLines((current) => {
      const next: Record<string, LineLive> = {};
      for (const [id, live] of Object.entries(current)) if (ids.has(id)) next[id] = live;
      return next;
    });
    setLineId((current) => {
      const next = rows.some((row) => row.id === current) ? current : rows[0]?.id || "";
      lineRef.current = next;
      return next;
    });
  }

  useEffect(() => {
    const unlock = () => {
      if (!audioCtx.current) audioCtx.current = new AudioContext();
      void audioCtx.current.resume().catch(() => undefined);
    };
    window.addEventListener("pointerdown", unlock);
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  useEffect(() => {
    let dead = false;
    listSipTrunks()
      .then((rows) => {
        if (dead) return;
        trunksLoaded.current = true;
        const list = rows as TrunkRow[];
        trunksRef.current = list;
        setTrunks(list);
        const first = list[0]?.id || "";
        setLineId(first);
        lineRef.current = first;
        if (!list.length) {
          const waiting = pendingDial.current;
          pendingDial.current = "";
          pendingLine.current = "";
          setStatus(canManage ? "Add a phone line below, then connect." : "No phone line is set up yet.");
          if (waiting) setError(canManage ? "Add a phone line before calling." : "No phone line is set up yet.");
          return;
        }
        if (pendingDial.current) pendingLine.current = pendingLine.current || first;
        setStatus(list.length > 1 ? "Connecting every line…" : "Connecting to the phone server…");
        for (const row of list) void connect(row.id);
      })
      .catch(() => {
        trunksLoaded.current = true;
        setError("The phone lines could not be loaded.");
      });
    return () => {
      dead = true;
      for (const slot of Object.values(slots.current)) {
        slot.gen += 1;
        slot.phone?.stop();
        slot.phone = null;
        slot.registered = false;
      }
      stopRing();
    };
    // Register every saved line when the desk opens so each one can ring.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const live = lines[lineId];
  const api: PhoneApi = {
    canManage,
    trunks,
    lines,
    lineId,
    setLineId: (id: string) => {
      lineRef.current = id;
      setLineId(id);
      setError("");
    },
    number,
    setNumber,
    status: live?.status || status,
    registered: Boolean(live?.registered),
    pending: Boolean(live?.pending),
    error: error || live?.error || "",
    call,
    muted,
    tones,
    pageOpen,
    setPageOpen,
    dockOpen,
    setDockOpen,
    connect,
    connectAll,
    disconnect,
    callNumber,
    press,
    backspace,
    dial,
    answer,
    hangUp,
    toggleMute,
    reloadTrunks,
  };

  return (
    <PhoneContext.Provider value={api}>
      {children}
      <audio ref={audioRef} autoPlay className="hidden" />
      {pageOpen ? null : <PhoneDock />}
    </PhoneContext.Provider>
  );
}

function callOptions(callerId: string) {
  return {
    ...answerOptions,
    ...(callerId ? { fromUserName: callerId.replace(/^\+/, ""), fromDisplayName: callerId } : {}),
  };
}

function Keypad({ phone }: { phone: PhoneApi }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {keys.map((digit) => (
        <button key={digit} type="button" className="min-h-12 rounded-md border border-border bg-bg text-lg font-semibold text-primary" onClick={() => phone.press(digit)}>
          {digit}
        </button>
      ))}
    </div>
  );
}

function CallBar({ phone }: { phone: PhoneApi }) {
  if (!phone.call.active) return null;
  const who = phone.call.lead ? `${phone.call.lead} · ${phone.call.peer}` : phone.call.peer;
  return (
    <div className="rounded-md border border-border bg-bg px-3 py-3">
      <p className="text-sm font-semibold text-primary">{phone.call.status} · {who || "Unknown caller"}</p>
      {phone.call.line ? <p className="mt-1 text-sm text-fg">On {phone.call.line}</p> : null}
      {phone.tones ? <p className="mt-1 text-sm tracking-widest text-fg">{phone.tones}</p> : null}
      <div className="mt-3 flex flex-wrap gap-2">
        {phone.call.direction === "in" && phone.call.status === "Ringing" ? (
          <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary" onClick={phone.answer}>
            Answer
          </button>
        ) : null}
        <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={phone.toggleMute}>
          {phone.muted ? "Unmute" : "Mute"}
        </button>
        <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={phone.hangUp}>
          {phone.call.status === "Ringing" && phone.call.direction === "in" ? "Decline" : "Hang up"}
        </button>
      </div>
    </div>
  );
}

function PhoneDock() {
  const phone = usePhone();
  if (!phone) return null;
  const ringing = phone.call.active && phone.call.status === "Ringing";
  const open = phone.dockOpen || ringing || phone.call.active;
  const label = ringing ? "Ringing" : phone.call.active ? phone.call.status : phone.registered ? "Phone · Ready" : "Phone";
  if (!open) {
    return (
      <button type="button" className="fixed right-4 bottom-4 z-50 min-h-11 rounded-full bg-action px-4 py-2 text-sm font-semibold text-on-primary shadow-lg" onClick={() => phone.setDockOpen(true)}>
        {label}
      </button>
    );
  }
  return (
    <div className="fixed right-4 bottom-4 z-50 w-[min(100%-2rem,320px)] rounded-lg border border-border bg-surface p-4 shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-primary">{label}</p>
        {phone.call.active ? null : (
          <button type="button" className="min-h-11 px-2 text-sm font-semibold text-primary" onClick={() => phone.setDockOpen(false)}>
            Hide
          </button>
        )}
      </div>
      {phone.error ? <p className="mt-2 text-sm text-danger">{phone.error}</p> : null}
      {phone.trunks.length > 1 ? (
        <label className="mt-2 block text-sm">
          <span className="font-semibold text-primary">Outbound line</span>
          <select className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-fg outline-none" value={phone.lineId} onChange={(event) => phone.setLineId(event.target.value)}>
            {phone.trunks.map((trunk) => (
              <option key={trunk.id} value={trunk.id}>{trunk.name}{trunk.callerId ? ` · ${trunk.callerId}` : ""}{phone.lines[trunk.id]?.registered ? " · Ready" : ""}</option>
            ))}
          </select>
        </label>
      ) : null}
      <p className="mt-1 text-sm text-fg">
        {phone.trunks.length > 1
          ? `${phone.trunks.filter((trunk) => phone.lines[trunk.id]?.registered).length} of ${phone.trunks.length} lines ready. ${phone.status}`
          : phone.status}
      </p>
      <CallBar phone={phone} />
      <label className="mt-3 block text-sm">
        <span className="font-semibold text-primary">Number</span>
        <input className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-lg tracking-wide text-fg outline-none focus:border-primary" value={phone.number} inputMode="tel" readOnly={phone.call.active} placeholder="Number" onChange={(event) => phone.setNumber(event.target.value.replace(/[^\d+*#]/g, "").slice(0, 16))} />
      </label>
      <div className="mt-3">
        <Keypad phone={phone} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="min-h-11 rounded-md border border-border px-3 text-sm font-semibold text-primary" onClick={phone.backspace}>
          Delete
        </button>
        <button type="button" className="min-h-11 flex-1 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={Boolean(phone.call.active)} onClick={phone.dial}>
          Call
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className="min-h-11 rounded-md border border-border px-3 text-sm font-semibold text-primary disabled:opacity-60" disabled={phone.pending || !phone.lineId} onClick={() => void phone.connect()}>
          {phone.pending ? "Connecting…" : phone.registered ? "Reconnect" : "Connect"}
        </button>
        {phone.registered ? (
          <button type="button" className="min-h-11 rounded-md border border-border px-3 text-sm font-semibold text-primary" onClick={phone.disconnect}>
            Disconnect
          </button>
        ) : null}
      </div>
    </div>
  );
}

const controlClass = "mt-1 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-fg outline-none focus:border-primary";
const emptyTrunk: TrunkDraft = { id: "", name: "", wss: "", domain: "", user: "", authUser: "", password: "", callerId: "", hasPassword: false };

type SwitchInfo = {
  installed?: boolean;
  running?: boolean;
  domain?: string;
  wss?: string;
  deskReady?: boolean;
  trunkHost?: string;
  trunkUser?: string;
  trunkCallerId?: string;
  trunkTransport?: string;
  trunkPort?: string;
  trunkAuthUser?: string;
  trunkFromUser?: string;
  trunkMatch?: string;
  trunkQualify?: string;
  trunkRegister?: boolean;
  trunkHasPassword?: boolean;
  trunkState?: string;
};

function PhoneSwitch({ onLineAdded }: { onLineAdded: () => Promise<void> }) {
  const [info, setInfo] = useState<SwitchInfo | null>(null);
  const [host, setHost] = useState("");
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [authUser, setAuthUser] = useState("");
  const [fromUser, setFromUser] = useState("");
  const [callerId, setCallerId] = useState("");
  const [transport, setTransport] = useState("udp");
  const [port, setPort] = useState("");
  const [match, setMatch] = useState("");
  const [qualify, setQualify] = useState("0");
  const [noRegister, setNoRegister] = useState(false);
  const [pending, setPending] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  function applyInfo(next: SwitchInfo) {
    setInfo(next);
    setHost(next.trunkHost || "");
    setUser(next.trunkUser || "");
    setAuthUser(next.trunkAuthUser || "");
    setFromUser(next.trunkFromUser || "");
    setCallerId(next.trunkCallerId || "");
    setTransport(next.trunkTransport === "tls" ? "tls" : "udp");
    setPort(next.trunkPort || "");
    setMatch(next.trunkMatch || "");
    setQualify(next.trunkQualify || "0");
    setNoRegister(next.trunkRegister === false);
    setPassword("");
  }
  useEffect(() => {
    getPhoneSwitch().then((next) => applyInfo(next as SwitchInfo)).catch(() => setInfo({ installed: false }));
  }, []);
  if (!info) return <p className="mt-6 text-sm text-fg">Checking the phone switch…</p>;
  if (!info.installed) {
    return <p className="mt-6 max-w-2xl text-sm text-fg">The phone switch is not installed on this server. SSH is needed only once, to run <span className="font-semibold text-primary">deploy/asterisk/install.sh</span>. After that, the line and the carrier trunk are saved here.</p>;
  }
  const state = info.trunkState === "Registered" ? "Registered" : info.trunkState === "Off" ? "No registration. The carrier must send calls to this server." : info.trunkState === "Unregistered" ? "Not registered" : "Not configured";
  return <form className="mt-6 grid max-w-xl gap-3 rounded-lg border border-border bg-surface p-4 sm:grid-cols-2" onSubmit={(event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setPending("trunk");
    saveCarrierTrunk({ data: { host, user, password, authUser, fromUser, callerId, transport, port, match, qualify, noRegister } })
      .then((next) => {
        applyInfo(next as SwitchInfo);
        setNotice("Carrier trunk saved on this server.");
      })
      .catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The trunk could not be saved."))
      .finally(() => setPending(""));
  }}>
    <h2 className="text-lg font-semibold text-primary sm:col-span-2">Phone switch on this server</h2>
    <p className="text-sm text-fg sm:col-span-2">Asterisk is on this VPS. Add its browser line, then save the carrier trunk. Nothing else needs SSH.</p>
    <p className="text-sm text-fg sm:col-span-2">{info.running ? "Asterisk is running." : "Asterisk is not running."} {info.deskReady ? `Desk line ${info.domain || ""} is loaded.` : "Desk line is not loaded."} Trunk: {state}</p>
    {notice ? <p className="text-sm text-fg sm:col-span-2">{notice}</p> : null}
    {error ? <p className="text-sm text-danger sm:col-span-2">{error}</p> : null}
    <div className="sm:col-span-2">
      <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={pending !== ""} onClick={() => {
        setError("");
        setNotice("");
        setPending("line");
        adoptDeskLine()
          .then(() => onLineAdded())
          .then(() => setNotice("This server’s phone line was added. Connect it above."))
          .catch((caught) => setError(caught instanceof Error && caught.message ? caught.message : "The phone line could not be added."))
          .finally(() => setPending(""));
      }}>{pending === "line" ? "Adding…" : "Add this server’s phone line"}</button>
    </div>
    <label className="block text-sm sm:col-span-2"><span className="font-semibold text-primary">Carrier host</span><input className={controlClass} value={host} placeholder="sip.carrier.example" onChange={(event) => setHost(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">SIP username</span><input className={controlClass} value={user} onChange={(event) => setUser(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Caller ID</span><input className={controlClass} value={callerId} placeholder="+18005551212" onChange={(event) => setCallerId(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Authorization username</span><input className={controlClass} value={authUser} placeholder="Blank if it matches the username" onChange={(event) => setAuthUser(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">From user</span><input className={controlClass} value={fromUser} placeholder="Blank to use the caller ID" onChange={(event) => setFromUser(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Transport</span><select className={controlClass} value={transport} onChange={(event) => setTransport(event.target.value)}><option value="udp">UDP</option><option value="tls">TLS</option></select></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Port</span><input className={controlClass} value={port} placeholder={transport === "tls" ? "5061" : "5060"} onChange={(event) => setPort(event.target.value.replace(/\D/g, "").slice(0, 5))} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Inbound match</span><input className={controlClass} value={match} placeholder="Blank to use the carrier host" onChange={(event) => setMatch(event.target.value)} /></label>
    <label className="block text-sm"><span className="font-semibold text-primary">Qualify, seconds</span><input className={controlClass} value={qualify} onChange={(event) => setQualify(event.target.value.replace(/\D/g, "").slice(0, 4))} /></label>
    <label className="block text-sm sm:col-span-2"><span className="font-semibold text-primary">Trunk password</span><input type="password" autoComplete="new-password" className={controlClass} value={password} placeholder={info.trunkHasPassword ? "Saved on the server. Enter a new password to replace it." : "Carrier password"} onChange={(event) => setPassword(event.target.value)} /></label>
    <label className="flex items-start gap-2 text-sm text-fg sm:col-span-2"><input type="checkbox" className="mt-1" checked={noRegister} onChange={(event) => setNoRegister(event.target.checked)} /><span>Do not register. The carrier authenticates this server by IP.</span></label>
    <div className="sm:col-span-2">
      <button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={pending !== ""}>{pending === "trunk" ? "Saving…" : "Save carrier trunk"}</button>
    </div>
  </form>;
}

export function DeskPhone() {
  const phone = usePhone();
  const [trunkDraft, setTrunkDraft] = useState<TrunkDraft>(emptyTrunk);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  useEffect(() => {
    if (!phone) return;
    phone.setPageOpen(true);
    return () => phone.setPageOpen(false);
  }, [phone?.setPageOpen]);
  if (!phone) return null;
  const line = phone.trunks.find((trunk) => trunk.id === phone.lineId);
  return (
    <section>
      <h1 className="text-3xl font-semibold">Phone</h1>
      <p className="mt-2 max-w-2xl text-fg">{phone.canManage ? "Add more than one hosted SIP line. This browser registers every line you connect, so a call to any of them rings here. Outbound calls use the line you select, including that line’s caller ID. A second browser signed into the same line can take that line’s calls." : "Every office line that is connected rings in this browser. Outbound calls use the line you select. A second browser signed into the same line can take that line’s calls."}</p>
      {phone.error ? <p className="mt-3 text-sm text-danger">{phone.error}</p> : null}
      <div className="mt-4 grid max-w-md gap-3 rounded-lg border border-border bg-surface p-4">
        {phone.trunks.length > 1 ? (
          <div className="grid gap-2">
            <p className="text-sm font-semibold text-primary">Lines</p>
            {phone.trunks.map((trunk) => {
              const live = phone.lines[trunk.id];
              const selected = trunk.id === phone.lineId;
              return (
                <div key={trunk.id}>
                  <button type="button" className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm ${selected ? "border-primary bg-bg" : "border-border"}`} onClick={() => phone.setLineId(trunk.id)}>
                    <span className="text-fg">
                      <span className="font-semibold text-primary">{trunk.name}</span>
                      {trunk.callerId ? ` · ${trunk.callerId}` : ""}
                    </span>
                    <span className="text-fg">{live?.registered ? "Ready" : live?.pending ? "Connecting" : "Off"}</span>
                  </button>
                  {live?.error ? <p className="mt-1 text-sm text-danger">{live.error}</p> : null}
                </div>
              );
            })}
            <p className="text-sm text-fg">Outbound calls use the highlighted line. Incoming calls ring on every line that is ready.</p>
          </div>
        ) : line ? (
          <p className="text-sm text-fg">
            <span className="font-semibold text-primary">{line.name}</span>
            {line.callerId ? ` · ${line.callerId}` : ""}
          </p>
        ) : (
          <p className="text-sm text-fg">{phone.canManage ? "Add a phone line below." : "Ask an administrator to add a phone line."}</p>
        )}
        <p className="text-sm text-fg">{phone.status}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={phone.pending || !phone.lineId} onClick={() => void phone.connect()}>
            {phone.pending ? "Connecting…" : phone.registered ? "Reconnect" : "Connect"}
          </button>
          {phone.registered ? (
            <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => phone.disconnect()}>
              {phone.trunks.length > 1 ? "Disconnect this line" : "Disconnect"}
            </button>
          ) : null}
          {phone.trunks.length > 1 && phone.trunks.some((trunk) => !phone.lines[trunk.id]?.registered) ? (
            <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-60" disabled={phone.trunks.every((trunk) => phone.lines[trunk.id]?.pending)} onClick={() => void phone.connectAll()}>
              Connect all
            </button>
          ) : null}
        </div>
        <CallBar phone={phone} />
        <label className="block text-sm">
          <span className="font-semibold text-primary">Number</span>
          <input className={controlClass + " text-lg tracking-wide"} value={phone.number} inputMode="tel" readOnly={phone.call.active} placeholder="Number" onChange={(event) => phone.setNumber(event.target.value.replace(/[^\d+*#]/g, "").slice(0, 16))} />
        </label>
        <Keypad phone={phone} />
        <div className="flex flex-wrap gap-2">
          <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={phone.backspace}>
            Delete
          </button>
          <button type="button" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={Boolean(phone.call.active)} onClick={phone.dial}>
            Call
          </button>
        </div>
      </div>
      {phone.canManage ? <PhoneSwitch onLineAdded={phone.reloadTrunks} /> : null}
      {phone.canManage ? (
        <form
          className="mt-6 grid max-w-xl gap-3 rounded-lg border border-border bg-surface p-4 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            setFormError("");
            setSaving(true);
            const edited = trunkDraft.id;
            const previous = new Set(phone.trunks.map((trunk) => trunk.id));
            saveSipTrunk({ data: trunkDraft })
              .then(async (saved) => {
                setTrunkDraft(emptyTrunk);
                await phone.reloadTrunks();
                const added = (saved as TrunkRow[]).find((trunk) => !previous.has(trunk.id));
                const id = edited || added?.id || "";
                if (id) {
                  phone.setLineId(id);
                  await phone.connect(id);
                }
              })
              .catch((caught) => setFormError(caught instanceof Error && caught.message ? caught.message : "The phone line could not be saved."))
              .finally(() => setSaving(false));
          }}
        >
          <h2 className="text-lg font-semibold text-primary sm:col-span-2">{trunkDraft.id ? "Edit hosted SIP line" : "Hosted SIP lines"}</h2>
          <p className="text-sm text-fg sm:col-span-2">Save each hosted SIP account the browser should register. The office phone switch is one of these: WebSocket address wss://sip.yourdomain.com/ws, SIP domain sip.yourdomain.com, username desk, and the extension password. Leave authorization username blank. A server name on port 5060 cannot be opened from the browser. Up to 12 lines.</p>
          {formError ? <p className="text-sm text-danger sm:col-span-2">{formError}</p> : null}
          {phone.trunks.length ? (
            <ul className="grid gap-2 sm:col-span-2">
              {phone.trunks.map((trunk) => (
                <li key={trunk.id} className="rounded-md border border-border px-3 py-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm text-fg">
                      <span className="font-semibold text-primary">{trunk.name}</span>
                      {` · ${trunk.user}@${trunk.domain}`}
                      {trunk.callerId ? ` · ${trunk.callerId}` : ""}
                      {` · ${phone.lines[trunk.id]?.registered ? "Ready" : phone.lines[trunk.id]?.pending ? "Connecting" : "Off"}`}
                    </span>
                    <span className="flex gap-2">
                      <button
                        type="button"
                        className="min-h-11 px-2 text-sm font-semibold text-primary"
                        onClick={() => {
                          phone.setLineId(trunk.id);
                          if (!phone.lines[trunk.id]?.registered) void phone.connect(trunk.id);
                        }}
                      >
                        Use
                      </button>
                      <button type="button" className="min-h-11 px-2 text-sm font-semibold text-primary" onClick={() => setTrunkDraft({ ...trunk, authUser: trunk.authUser || "", password: "" })}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="min-h-11 px-2 text-sm font-semibold text-primary"
                        onClick={() => {
                          setFormError("");
                          deleteSipTrunk({ data: { id: trunk.id } })
                            .then(() => phone.reloadTrunks())
                            .catch(() => setFormError("The phone line could not be removed."));
                        }}
                      >
                        Remove
                      </button>
                    </span>
                  </div>
                  {phone.lines[trunk.id]?.error ? <p className="mt-1 text-sm text-danger">{phone.lines[trunk.id]?.error}</p> : null}
                </li>
              ))}
            </ul>
          ) : null}
          <label className="block text-sm">
            <span className="font-semibold text-primary">Name</span>
            <input className={controlClass} value={trunkDraft.name} placeholder="Office" onChange={(event) => setTrunkDraft({ ...trunkDraft, name: event.target.value })} />
          </label>
          <label className="block text-sm">
            <span className="font-semibold text-primary">Caller ID</span>
            <input className={controlClass} value={trunkDraft.callerId} placeholder="+18005551212" onChange={(event) => setTrunkDraft({ ...trunkDraft, callerId: event.target.value })} />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="font-semibold text-primary">WebSocket address</span>
            <input className={controlClass} value={trunkDraft.wss} placeholder="wss://sip.yourdomain.com/ws" onChange={(event) => setTrunkDraft({ ...trunkDraft, wss: event.target.value })} />
            <span className="mt-1 block text-fg">From the office phone switch, or another host that speaks secure WebSocket. Must start with wss://.</span>
          </label>
          <label className="block text-sm">
            <span className="font-semibold text-primary">SIP domain</span>
            <input className={controlClass} value={trunkDraft.domain} placeholder="sip.yourdomain.com" onChange={(event) => setTrunkDraft({ ...trunkDraft, domain: event.target.value })} />
          </label>
          <label className="block text-sm">
            <span className="font-semibold text-primary">SIP username</span>
            <input className={controlClass} value={trunkDraft.user} placeholder="desk" onChange={(event) => setTrunkDraft({ ...trunkDraft, user: event.target.value })} />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="font-semibold text-primary">Authorization username</span>
            <input className={controlClass} value={trunkDraft.authUser} placeholder="Leave blank if it matches the SIP username" onChange={(event) => setTrunkDraft({ ...trunkDraft, authUser: event.target.value })} />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="font-semibold text-primary">SIP password</span>
            <input type="password" autoComplete="new-password" className={controlClass} value={trunkDraft.password} placeholder={trunkDraft.hasPassword ? "Saved. Enter a new password to replace it." : "Line password"} onChange={(event) => setTrunkDraft({ ...trunkDraft, password: event.target.value })} />
          </label>
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <button type="submit" className="min-h-11 rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60" disabled={saving}>
              {trunkDraft.id ? "Save phone line" : phone.trunks.length ? "Add another line" : "Add phone line"}
            </button>
            {trunkDraft.id ? (
              <button type="button" className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold text-primary" onClick={() => setTrunkDraft(emptyTrunk)}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      ) : null}
    </section>
  );
}
