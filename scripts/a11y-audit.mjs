#!/usr/bin/env node
/**
 * Automated accessibility check: runs axe-core's WCAG 2.0, 2.1 and 2.2 A/AA
 * rules on every page, at desktop width and at 360px, in headless Chrome.
 *
 *   pnpm build && pnpm start       # in one terminal
 *   pnpm audit:a11y                # in another; or pass a base URL
 *   AUDIT_ROUTES=/,/contact pnpm audit:a11y   # a subset only
 *
 * No extra dependencies: it drives an installed Chrome or Edge over the
 * DevTools protocol, and loads axe-core from node_modules (it is already
 * installed with eslint-config-next). Set CHROME_PATH if Chrome is elsewhere.
 * Exits 1 if any page has a violation, so it can gate a build.
 *
 * Automated rules catch only part of the problem. This does not replace the
 * keyboard, screen-reader and user testing listed in the accessibility statement.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = (process.argv[2] ?? process.env.AUDIT_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const PORT = 9333;
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const ALL_ROUTES = [
  "/", "/about", "/membership", "/our-work", "/resources", "/resources/r1", "/resources/r8",
  "/events", "/news", "/news/zuri-retail-supported-roles", "/impact", "/contact",
  "/accessibility", "/privacy", "/site-map", "/easy-read", "/partners", "/opportunities",
  "/self-assessment", "/glossary", "/search", "/search?q=recruitment",
];
/** AUDIT_ROUTES="/,/contact" checks a subset, e.g. one page per run on a low-memory machine. */
const ROUTES = process.env.AUDIT_ROUTES ? process.env.AUDIT_ROUTES.split(",") : ALL_ROUTES;
const WIDTHS = [1280, 360];

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  const found = candidates.find((path) => path && existsSync(path));
  if (!found) throw new Error("No Chrome or Edge found. Set CHROME_PATH.");
  return found;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDebugger() {
  for (let i = 0; i < 50; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (res.ok) return;
    } catch {}
    await sleep(200);
  }
  throw new Error("Chrome did not start its debugger.");
}

/** A minimal DevTools protocol client for one page. */
async function openPage() {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" });
  const { webSocketDebuggerUrl } = await res.json();
  const ws = new WebSocket(webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method && listeners.has(msg.method)) {
      listeners.get(msg.method)();
      listeners.delete(msg.method);
    }
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const once = (method) => new Promise((resolve) => listeners.set(method, resolve));
  return { send, once, close: () => ws.close() };
}

async function audit(page, route, width) {
  await page.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
  const loaded = page.once("Page.loadEventFired");
  await page.send("Page.navigate", { url: `${BASE}${route}` });
  await loaded;
  await sleep(800); // let client components hydrate
  await page.send("Runtime.evaluate", { expression: axeSource });
  const { result, exceptionDetails } = await page.send("Runtime.evaluate", {
    expression: `axe.run(document, { runOnly: { type: "tag", values: ${JSON.stringify(TAGS)} } }).then(r => r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map(n => n.target.join(" ")).slice(0, 5), count: v.nodes.length })))`,
    awaitPromise: true,
    returnByValue: true,
  });
  if (exceptionDetails) throw new Error(exceptionDetails.text);
  return result.value;
}

const profile = mkdtempSync(join(tmpdir(), "kbdn-a11y-"));
const chrome = spawn(findChrome(), [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--disable-extensions",
], { stdio: "ignore" });

let failures = 0;
try {
  await waitForDebugger();
  const page = await openPage();
  await page.send("Page.enable");
  for (const route of ROUTES) {
    for (const width of WIDTHS) {
      const label = `${route} @ ${width}px`;
      const status = (await fetch(`${BASE}${route}`)).status;
      if (status !== 200) {
        failures += 1;
        console.log(`FAIL  ${label}: HTTP ${status}`);
        continue;
      }
      const violations = await audit(page, route, width);
      if (violations.length === 0) {
        console.log(`pass  ${label}`);
      } else {
        failures += violations.length;
        console.log(`FAIL  ${label}`);
        for (const v of violations) {
          console.log(`      [${v.impact}] ${v.id}: ${v.help} (${v.count} element${v.count === 1 ? "" : "s"})`);
          for (const node of v.nodes) console.log(`        ${node}`);
        }
      }
    }
  }
  page.close();
} finally {
  chrome.kill();
  await sleep(300);
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {}
}

console.log(failures === 0 ? `\nNo axe violations on ${ROUTES.length} pages at ${WIDTHS.join(" and ")}px.` : `\n${failures} violation(s).`);
process.exit(failures === 0 ? 0 : 1);
