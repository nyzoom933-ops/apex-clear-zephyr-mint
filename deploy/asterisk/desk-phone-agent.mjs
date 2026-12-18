#!/usr/bin/env node
// Root-only helper. The desk talks to the Unix socket. It does not get a shell.
import { execFileSync, spawn } from "node:child_process";
import { createServer } from "node:net";
import { chmodSync, chownSync, existsSync, readFileSync, unlinkSync } from "node:fs";

const sockPath = "/run/desk-phone/desk.sock";
const groupName = process.env.DESK_GROUP || "deploy";
const trunkScript = new URL("./configure-trunk.sh", import.meta.url).pathname;

function run(command, args, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { env: { ...process.env, ...env } });
    let out = "";
    let err = "";
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error("The phone switch took too long."));
    }, 20000);
    child.stdout.on("data", (chunk) => {
      out += chunk;
    });
    child.stderr.on("data", (chunk) => {
      err += chunk;
    });
    child.on("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(out);
      else reject(new Error((err || out).trim().split("\n").pop() || "The phone switch rejected that setting."));
    });
  });
}

function readEnv(file) {
  const values = {};
  if (!existsSync(file)) return values;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const cut = line.indexOf("=");
    if (cut < 1) continue;
    values[line.slice(0, cut)] = line.slice(cut + 1).trim();
  }
  return values;
}

function hostOk(value) {
  return /^[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?$/.test(value) || /^[0-9]+(\.[0-9]+){3}$/.test(value);
}

function tokenOk(value) {
  return /^[A-Za-z0-9._+-]{1,64}$/.test(value);
}

async function status() {
  const desk = readEnv("/etc/asterisk/desk.env");
  const trunk = readEnv("/etc/asterisk/trunk.env");
  const domain = desk.HOST || "";
  let running = false;
  let deskReady = false;
  let trunkState = "None";
  try {
    const version = await run("asterisk", ["-rx", "core show version"]);
    running = /Asterisk/i.test(version);
    const endpoint = await run("asterisk", ["-rx", "pjsip show endpoint desk"]);
    deskReady = /Endpoint:\s+desk/.test(endpoint);
    if (trunk.HOST) {
      const registrations = await run("asterisk", ["-rx", "pjsip show registrations"]);
      const line = registrations.split("\n").find((row) => row.includes(trunk.HOST) || row.includes("trunk-reg")) || "";
      if (trunk.NO_REGISTER === "1") trunkState = "Off";
      else if (/\bRegistered\b/.test(line) && !/Unregistered/.test(line)) trunkState = "Registered";
      else trunkState = "Unregistered";
    }
  } catch {
    running = false;
  }
  return {
    installed: true,
    running,
    domain,
    wss: domain ? `wss://${domain}/ws` : "",
    deskUser: "desk",
    deskReady,
    trunkHost: trunk.HOST || "",
    trunkUser: trunk.USER_NAME || "",
    trunkCallerId: trunk.CALLER_ID || "",
    trunkTransport: trunk.TRANSPORT || "udp",
    trunkPort: trunk.PORT || "",
    trunkAuthUser: trunk.AUTH_USER && trunk.AUTH_USER !== trunk.USER_NAME ? trunk.AUTH_USER : "",
    trunkFromUser: trunk.FROM_USER || "",
    trunkMatch: trunk.MATCH && trunk.MATCH !== trunk.HOST ? trunk.MATCH : "",
    trunkQualify: trunk.QUALIFY || "0",
    trunkRegister: trunk.NO_REGISTER !== "1",
    trunkHasPassword: existsSync("/etc/asterisk/trunk.secret"),
    trunkState,
  };
}

async function deskLine() {
  const desk = readEnv("/etc/asterisk/desk.env");
  if (!desk.HOST || !hostOk(desk.HOST)) throw new Error("The phone switch has no SIP domain yet. Run the install script.");
  if (!existsSync("/etc/asterisk/desk.secret")) throw new Error("The desk extension password is missing. Run the install script again.");
  const password = readFileSync("/etc/asterisk/desk.secret", "utf8").trim();
  if (password.length < 8) throw new Error("The desk extension password is missing. Run the install script again.");
  return { domain: desk.HOST, wss: `wss://${desk.HOST}/ws`, user: "desk", password };
}

async function applyTrunk(input) {
  const host = String(input.host || "").trim();
  const user = String(input.user || "").trim();
  const authUser = String(input.authUser || "").trim();
  const fromUser = String(input.fromUser || "").trim();
  const callerId = String(input.callerId || "").trim();
  const transport = String(input.transport || "udp").trim();
  const port = String(input.port || "").trim();
  const match = String(input.match || "").trim();
  const qualify = String(input.qualify || "0").trim();
  const noRegister = Boolean(input.noRegister);
  const password = String(input.password || "");
  if (!hostOk(host)) throw new Error("Enter the carrier SIP host.");
  if (transport !== "udp" && transport !== "tls") throw new Error("Transport must be udp or tls.");
  if (port && (!/^[0-9]+$/.test(port) || Number(port) < 1 || Number(port) > 65535)) throw new Error("Port must be between 1 and 65535.");
  if (!/^[0-9]+$/.test(qualify) || Number(qualify) > 3600) throw new Error("Qualify must be seconds from 0 to 3600.");
  if (callerId && !/^\+?[0-9]{3,16}$/.test(callerId)) throw new Error("Caller ID must be digits, with an optional leading +.");
  if (!noRegister && !tokenOk(user)) throw new Error("Enter the carrier SIP username.");
  if (user && !tokenOk(user)) throw new Error("The SIP username may only use letters, numbers, and . _ + -.");
  if (authUser && !tokenOk(authUser)) throw new Error("The authorization username may only use letters, numbers, and . _ + -.");
  if (fromUser && !tokenOk(fromUser)) throw new Error("The From user may only use letters, numbers, and . _ + -.");
  if (match && !/^[A-Za-z0-9.:-]+$/.test(match)) throw new Error("The inbound match must be a hostname or IP address.");
  if (!noRegister && password && (password.includes("\n") || password.includes(";") || password.includes("#") || password.length < 8 || password.length > 128)) {
    throw new Error("The trunk password must be 8 to 128 characters, without ; or #.");
  }
  if (!noRegister && !password && !existsSync("/etc/asterisk/trunk.secret")) throw new Error("Enter the carrier password.");
  if (!existsSync(trunkScript)) throw new Error("The trunk program is not installed.");
  const args = [trunkScript, "--host", host, "--transport", transport, "--qualify", qualify];
  if (user) args.push("--user", user);
  if (authUser) args.push("--auth-user", authUser);
  if (fromUser) args.push("--from-user", fromUser);
  if (callerId) args.push("--caller-id", callerId);
  if (port) args.push("--port", port);
  if (match) args.push("--match", match);
  if (noRegister) args.push("--no-register");
  await run("bash", args, password ? { TRUNK_PASSWORD: password } : {});
  return status();
}

async function handle(input) {
  const action = String(input.action || "");
  if (action === "status") return status();
  if (action === "desk-line") return deskLine();
  if (action === "trunk") return applyTrunk(input);
  throw new Error("Unknown phone switch request.");
}

const server = createServer((socket) => {
  let body = "";
  let done = false;
  const finish = (value) => {
    if (done) return;
    done = true;
    socket.end(JSON.stringify(value));
  };
  socket.on("data", (chunk) => {
    body += chunk;
    if (body.length > 8192) finish({ error: "That request is too large." });
  });
  socket.on("end", () => {
    let input = {};
    try {
      input = JSON.parse(body || "{}");
    } catch {
      finish({ error: "The phone switch could not read that request." });
      return;
    }
    handle(input).then((result) => finish(result)).catch((error) => finish({ error: error instanceof Error && error.message ? error.message : "The phone switch could not apply that setting." }));
  });
});

if (existsSync(sockPath)) unlinkSync(sockPath);
server.listen(sockPath, () => {
  chmodSync(sockPath, 0o660);
  try {
    const gid = execFileSync("id", ["-g", groupName], { encoding: "utf8" }).trim();
    if (/^[0-9]+$/.test(gid)) chownSync(sockPath, 0, Number(gid));
  } catch {
    // The desk group is missing. Leave the socket for root until the install script sets the group.
  }
});
