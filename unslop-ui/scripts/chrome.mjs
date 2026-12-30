// chrome.mjs — shared headless-Chrome launcher for the other scripts (not run directly).
// Each launch gets its own free port and its own profile, so scripts can run in parallel
// without picking up each other's pages.
//   GL=soft  software WebGL: correct frames of 3D pages, slowly
//   GL=gpu   the real GPU: for measuring frame rate
//   (unset)  no WebGL, which also shows you what visitors without it see
// Needs Node 22+ (built-in WebSocket) and Google Chrome (override with CHROME=/path/to/chrome).
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const sleep = ms => new Promise(r => setTimeout(r, ms));

export async function launch({ gl = process.env.GL || "" } = {}) {
  const bin = process.env.CHROME || (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");
  const dir = mkdtempSync(join(tmpdir(), "unslop-"));
  const gpu = gl === "soft" ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
    : gl === "gpu" ? ["--enable-gpu", "--ignore-gpu-blocklist", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])]
    : ["--disable-gpu"];
  const proc = spawn(bin, ["--headless=new", "--hide-scrollbars", "--no-first-run", ...gpu, "--remote-debugging-port=0", "--user-data-dir=" + dir, "about:blank"], { stdio: "ignore" });
  proc.on("error", e => { console.error("Could not start Chrome: " + e.message + " (set CHROME=/path/to/chrome)"); process.exit(1); });
  const file = join(dir, "DevToolsActivePort");
  for (let i = 0; i < 100 && !(existsSync(file) && readFileSync(file, "utf8").includes("\n")); i++) await sleep(100);
  if (!existsSync(file)) { proc.kill(); throw new Error("Chrome did not start"); }
  const port = readFileSync(file, "utf8").split("\n")[0];
  let page; for (let i = 0; i < 50 && !page; i++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page"); } catch {} if (!page) await sleep(100); }
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener("open", r));
  let id = 0; const pending = new Map(), errors = [];
  ws.addEventListener("message", e => { const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(m.params.args.map(a => a.value || a.description).join(" "));
    if (m.method === "Log.entryAdded" && m.params.entry.level === "error") errors.push(m.params.entry.text + " " + (m.params.entry.url || ""));
  });
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async expression => { const r = (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result;
    if (r?.exceptionDetails) errors.push("in check: " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r?.result?.value; };
  const size = (width, height, deviceScaleFactor = 1, mobile = width < 760) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor, mobile });
  const close = async () => { try { ws.close(); } catch {} const gone = new Promise(r => proc.once("exit", r)); proc.kill(); await Promise.race([gone, sleep(3000)]); try { rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); } catch {} };
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");
  return { send, ev, size, errors, close };
}
