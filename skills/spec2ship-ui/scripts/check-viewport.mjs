#!/usr/bin/env node
/**
 * spec2ship-ui — rendered viewport check
 *
 * Renders real pages in a headless Chromium browser at mobile, tablet, and
 * desktop widths, then mechanically checks what static CSS reading cannot:
 *   - horizontal overflow / content clipped at the viewport edge
 *   - missing mobile viewport meta tag
 *   - touch targets below 24x24px (fail) or 44x44px (warn)
 *   - form fields below 16px font size (iOS zoom-on-focus, warn)
 *   - uncaught runtime errors (fail), console errors & failed requests (warn)
 *   - blank renders (fail)
 * and saves a screenshot per viewport for the agent to inspect visually.
 *
 * It verifies layout mechanics only. It does NOT judge visual quality.
 *
 * Zero dependencies: Node.js >= 22 (global WebSocket) + a local Chromium-based
 * browser (Chrome, Chromium, Edge, Brave). Set CHROME_PATH to override discovery.
 *
 * Usage:
 *   node check-viewport.mjs --url http://127.0.0.1:3000/ [--url http://127.0.0.1:3000/settings]
 *     [--viewports 375x812,768x1024,1280x800] [--out <dir>] [--settle 1200]
 *     [--timeout 30000] [--json]
 *
 * Exit codes: 0 = PASS (warnings allowed) | 1 = FAIL | 2 = UNVERIFIED (check could not run)
 */

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const HARD_MIN_TARGET = 24; // WCAG 2.2 SC 2.5.8 (AA)
const RECOMMENDED_MIN_TARGET = 44; // Apple HIG / WCAG 2.5.5 (AAA)
const MAX_SCREENSHOT_HEIGHT = 4000;

const USAGE = `Usage: node check-viewport.mjs --url <url> [--url <url> ...]
  [--viewports 375x812,768x1024,1280x800] [--out <dir>] [--settle <ms>] [--timeout <ms>] [--json]

Exit codes: 0 PASS | 1 FAIL | 2 UNVERIFIED`;

function parseArgs(argv) {
  const opts = {
    urls: [],
    viewports: '375x812,768x1024,1280x800',
    out: null,
    settle: 1200,
    timeout: 30000,
    json: false,
    help: false
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      const value = argv[++i];
      if (value === undefined) throw new Error(`Missing value for ${arg}`);
      return value;
    };
    if (arg === '--url') opts.urls.push(next());
    else if (arg === '--viewports') opts.viewports = next();
    else if (arg === '--out') opts.out = next();
    else if (arg === '--settle') opts.settle = Number(next());
    else if (arg === '--timeout') opts.timeout = Number(next());
    else if (arg === '--json') opts.json = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
    else if (!arg.startsWith('-')) opts.urls.push(arg);
    else throw new Error(`Unknown option: ${arg}`);
  }
  const viewports = opts.viewports.split(',').map((raw) => {
    const match = /^(\d{2,5})x(\d{2,5})$/.exec(raw.trim());
    if (!match) throw new Error(`Invalid viewport "${raw}" (expected WIDTHxHEIGHT, e.g. 375x812)`);
    return { width: Number(match[1]), height: Number(match[2]) };
  });
  if (!Number.isFinite(opts.settle) || opts.settle < 0) throw new Error('--settle must be a non-negative number');
  if (!Number.isFinite(opts.timeout) || opts.timeout < 1000) throw new Error('--timeout must be >= 1000');
  return { ...opts, viewports };
}

function findBrowser() {
  if (process.env.CHROME_PATH) {
    return existsSync(process.env.CHROME_PATH) ? process.env.CHROME_PATH : null;
  }
  const candidates = [];
  if (process.platform === 'darwin') {
    for (const base of ['/Applications', join(homedir(), 'Applications')]) {
      candidates.push(
        join(base, 'Google Chrome.app/Contents/MacOS/Google Chrome'),
        join(base, 'Chromium.app/Contents/MacOS/Chromium'),
        join(base, 'Microsoft Edge.app/Contents/MacOS/Microsoft Edge'),
        join(base, 'Brave Browser.app/Contents/MacOS/Brave Browser')
      );
    }
  } else if (process.platform === 'win32') {
    const roots = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean);
    for (const root of roots) {
      candidates.push(
        join(root, 'Google/Chrome/Application/chrome.exe'),
        join(root, 'Chromium/Application/chrome.exe'),
        join(root, 'Microsoft/Edge/Application/msedge.exe')
      );
    }
  }
  const names = process.platform === 'win32'
    ? ['chrome.exe', 'msedge.exe']
    : ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser'];
  for (const dir of (process.env.PATH || '').split(delimiter)) {
    if (!dir) continue;
    for (const name of names) candidates.push(join(dir, name));
  }
  return candidates.find((candidate) => existsSync(candidate)) || null;
}

async function launchBrowser(executable) {
  const profile = mkdtempSync(join(tmpdir(), 'spec2ship-chrome-'));
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--hide-scrollbars',
    '--mute-audio',
    `--user-data-dir=${profile}`,
    '--remote-debugging-port=0',
    'about:blank'
  ];
  if (process.platform === 'linux' && typeof process.getuid === 'function' && process.getuid() === 0) {
    args.push('--no-sandbox');
  }
  const proc = spawn(executable, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  let stderr = '';
  proc.stderr.on('data', (chunk) => {
    stderr = (stderr + chunk).slice(-4000);
  });
  const portFile = join(profile, 'DevToolsActivePort');
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) {
      throw new Error(`Browser exited early (code ${proc.exitCode}). ${stderr.trim().split('\n').slice(-3).join(' ')}`);
    }
    if (existsSync(portFile)) {
      const [port, path] = readFileSync(portFile, 'utf8').trim().split('\n');
      if (port && path) return { proc, profile, wsUrl: `ws://127.0.0.1:${port}${path}` };
    }
    await sleep(100);
  }
  proc.kill('SIGKILL');
  throw new Error('Timed out waiting for the browser DevTools endpoint.');
}

function connectCdp(wsUrl) {
  return new Promise((resolvePromise, rejectPromise) => {
    if (typeof WebSocket !== 'function') {
      rejectPromise(new Error('Global WebSocket is unavailable — Node.js >= 22 is required.'));
      return;
    }
    const ws = new WebSocket(wsUrl);
    const pending = new Map();
    const listeners = new Set();
    let nextId = 0;
    let opened = false;

    ws.addEventListener('open', () => {
      opened = true;
      resolvePromise({
        send(method, params = {}, sessionId) {
          const id = ++nextId;
          const message = { id, method, params };
          if (sessionId) message.sessionId = sessionId;
          ws.send(JSON.stringify(message));
          return new Promise((res, rej) => pending.set(id, { res, rej, method }));
        },
        on(listener) {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        close() {
          try {
            ws.close();
          } catch {}
        }
      });
    });
    ws.addEventListener('error', (event) => {
      if (!opened) rejectPromise(new Error(`Could not connect to the browser: ${event.message || 'connection error'}`));
    });
    ws.addEventListener('close', () => {
      for (const { rej, method } of pending.values()) rej(new Error(`${method}: browser connection closed`));
      pending.clear();
    });
    ws.addEventListener('message', (event) => {
      const raw = typeof event.data === 'string' ? event.data : Buffer.from(event.data).toString('utf8');
      const message = JSON.parse(raw);
      if (message.id !== undefined) {
        const entry = pending.get(message.id);
        if (!entry) return;
        pending.delete(message.id);
        if (message.error) entry.rej(new Error(`${entry.method}: ${message.error.message}`));
        else entry.res(message.result);
        return;
      }
      for (const listener of listeners) listener(message);
    });
  });
}

function waitForEvent(cdp, method, sessionId, timeoutMs) {
  return new Promise((resolvePromise, rejectPromise) => {
    const timer = setTimeout(() => {
      off();
      rejectPromise(new Error(`Timed out after ${timeoutMs}ms waiting for ${method}`));
    }, timeoutMs);
    const off = cdp.on((message) => {
      if (message.method === method && message.sessionId === sessionId) {
        clearTimeout(timer);
        off();
        resolvePromise(message.params);
      }
    });
  });
}

/**
 * Runs inside the page (serialized via Function.prototype.toString).
 * Must stay fully self-contained.
 */
async function measurePage(cfg) {
  try {
    await document.fonts.ready;
  } catch {}
  const root = document.documentElement;
  const body = document.body;
  const vw = root.clientWidth;
  const docWidth = Math.max(root.scrollWidth, body ? body.scrollWidth : 0);
  const docHeight = Math.max(root.scrollHeight, body ? body.scrollHeight : 0);
  const meta = document.querySelector('meta[name="viewport"]');
  const hasViewportMeta = Boolean(meta) && /width\s*=\s*device-width/i.test(meta.getAttribute('content') || '');

  const describe = (el) => {
    let label = el.tagName.toLowerCase();
    if (el.id) label += `#${el.id}`;
    else if (el.classList.length) label += `.${Array.from(el.classList).slice(0, 2).join('.')}`;
    const text = (el.getAttribute('aria-label') || el.textContent || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return text ? `${label} "${text}"` : label;
  };
  const isVisible = (cs, r) =>
    cs.display !== 'none' && cs.visibility !== 'hidden' && Number(cs.opacity) !== 0 && r.width > 0 && r.height > 0;
  // An ancestor (other than html/body) that clips or scrolls horizontally and itself fits
  // inside the viewport makes the overflow intentional (scroll container, truncation, carousel).
  const containedHorizontally = (el) => {
    for (let p = el.parentElement; p && p !== body && p !== root; p = p.parentElement) {
      if (getComputedStyle(p).overflowX !== 'visible') {
        const pr = p.getBoundingClientRect();
        if (pr.right <= vw + 1 && pr.left >= -1) return true;
      }
    }
    return false;
  };

  const offenders = new Map();
  for (const el of body ? body.querySelectorAll('*') : []) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const pastRight = r.right > vw + 1;
    const straddlesLeft = r.left < -1 && r.right > 1;
    if (!pastRight && !straddlesLeft) continue;
    const cs = getComputedStyle(el);
    if (!isVisible(cs, r)) continue;
    if ((cs.position === 'absolute' || cs.position === 'fixed') && r.width <= 2 && r.height <= 2) continue; // sr-only
    if (cs.position === 'fixed' && (r.left >= vw - 1 || r.right <= 1)) continue; // parked off-canvas drawer/toast
    if (containedHorizontally(el)) continue;
    offenders.set(el, r);
  }
  const outermost = [];
  for (const [el, r] of offenders) {
    let nested = false;
    for (let p = el.parentElement; p; p = p.parentElement) {
      if (offenders.has(p)) {
        nested = true;
        break;
      }
    }
    if (!nested) outermost.push(`${describe(el)} → spans ${Math.round(r.left)}px to ${Math.round(r.right)}px (viewport is ${vw}px)`);
  }

  const tinyTargets = [];
  const smallTargets = [];
  const smallInputs = [];
  const interactive = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="tab"], [role="checkbox"], [role="radio"], [role="switch"], [role="menuitem"]';
  for (const el of document.querySelectorAll(interactive)) {
    const cs = getComputedStyle(el);
    let r = el.getBoundingClientRect();
    if (!isVisible(cs, r)) continue;
    if (r.right <= 0 || r.left >= vw) continue;
    if (r.width <= 2 && r.height <= 2) continue;
    if (el.tagName === 'A' && cs.display === 'inline') continue; // inline text links are exempt (WCAG 2.5.8)
    if (el.matches('input[type="checkbox"], input[type="radio"]')) {
      const label = el.closest('label') || (el.id ? document.querySelector(`label[for="${CSS.escape(el.id)}"]`) : null);
      if (label) r = label.getBoundingClientRect();
    }
    const size = Math.min(r.width, r.height);
    const entry = `${describe(el)} (${Math.round(r.width)}×${Math.round(r.height)}px)`;
    if (size < cfg.hardMin) tinyTargets.push(entry);
    else if (size < cfg.recommendedMin) smallTargets.push(entry);
    if (el.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="submit"]):not([type="button"]), select, textarea')) {
      const fontSize = parseFloat(cs.fontSize);
      if (fontSize < 16) smallInputs.push(`${describe(el)} (${fontSize}px)`);
    }
  }

  return {
    viewportWidth: vw,
    docWidth,
    docHeight,
    hasViewportMeta,
    visibleTextLength: body ? (body.innerText || '').trim().length : 0,
    overflowOffenders: outermost,
    tinyTargets,
    smallTargets,
    smallInputs
  };
}

const result = (status, id, message, details = []) => ({ status, id, message, details });

function slugify(url, index) {
  let label;
  try {
    const u = new URL(url);
    const tail = (u.pathname && u.pathname !== '/' ? u.pathname : u.host || 'page').replace(/^\/+/, '');
    label = tail.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').slice(-40) || 'page';
  } catch {
    label = url.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').slice(-40) || 'page';
  }
  return `${String(index + 1).padStart(2, '0')}-${label}`;
}

async function checkPage(cdp, url, urlIndex, viewport, opts, outDir) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => cdp.send(method, params, sessionId);
  const runtimeErrors = [];
  const consoleErrors = [];
  const failedRequests = [];
  const off = cdp.on((message) => {
    if (message.sessionId !== sessionId) return;
    const { method, params } = message;
    if (method === 'Runtime.exceptionThrown') {
      const details = params.exceptionDetails || {};
      runtimeErrors.push(((details.exception && details.exception.description) || details.text || 'Uncaught error').split('\n')[0]);
    } else if (method === 'Runtime.consoleAPICalled' && params.type === 'error') {
      consoleErrors.push(params.args.map((arg) => arg.value ?? arg.description ?? '').join(' ').slice(0, 200));
    } else if (method === 'Network.responseReceived' && params.response.status >= 400) {
      failedRequests.push(`${params.response.status} ${params.response.url}`);
    } else if (method === 'Network.loadingFailed' && !params.canceled) {
      failedRequests.push(`${params.errorText} (${params.type})`);
    }
  });

  const mobile = viewport.width < 768;
  const label = `${viewport.width}x${viewport.height}`;
  try {
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: mobile ? 2 : 1,
      mobile
    });
    if (mobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

    const loaded = waitForEvent(cdp, 'Page.loadEventFired', sessionId, opts.timeout);
    const navigation = await send('Page.navigate', { url });
    if (navigation.errorText) {
      loaded.catch(() => {});
      return {
        url,
        viewport: label,
        status: 'UNVERIFIED',
        error: `Navigation failed (${navigation.errorText}). Is the app running at ${url}?`,
        checks: []
      };
    }
    await loaded;
    await sleep(opts.settle);

    const evaluation = await send('Runtime.evaluate', {
      expression: `(${measurePage.toString()})(${JSON.stringify({ hardMin: HARD_MIN_TARGET, recommendedMin: RECOMMENDED_MIN_TARGET })})`,
      awaitPromise: true,
      returnByValue: true
    });
    if (evaluation.exceptionDetails) {
      throw new Error(`Measurement script failed: ${evaluation.exceptionDetails.text}`);
    }
    const m = evaluation.result.value;

    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      clip: {
        x: 0,
        y: 0,
        width: Math.max(viewport.width, m.docWidth),
        height: Math.min(Math.max(viewport.height, m.docHeight), MAX_SCREENSHOT_HEIGHT),
        scale: 1
      }
    });
    const screenshot = join(outDir, `${slugify(url, urlIndex)}-${label}.png`);
    writeFileSync(screenshot, Buffer.from(shot.data, 'base64'));

    const checks = [];
    if (mobile) {
      checks.push(
        m.hasViewportMeta
          ? result('PASS', 'viewport-meta', 'Mobile viewport meta tag present.')
          : result('FAIL', 'viewport-meta', 'Missing <meta name="viewport" content="width=device-width, initial-scale=1"> — phones will render a zoomed-out desktop layout.')
      );
    }
    if (m.docWidth > Math.min(m.viewportWidth, viewport.width) + 1) {
      checks.push(result('FAIL', 'horizontal-overflow', `Page is ${m.docWidth}px wide in a ${viewport.width}px viewport (+${m.docWidth - viewport.width}px) — users must scroll sideways.`, m.overflowOffenders.slice(0, 10)));
    } else if (m.overflowOffenders.length) {
      checks.push(result('FAIL', 'clipped-content', `${m.overflowOffenders.length} element(s) extend past the viewport edge and are cut off (often hidden by overflow-x: hidden on html/body).`, m.overflowOffenders.slice(0, 10)));
    } else {
      checks.push(result('PASS', 'horizontal-overflow', 'No horizontal overflow or clipped elements.'));
    }
    if (m.visibleTextLength === 0) {
      checks.push(result('FAIL', 'blank-render', 'Page rendered no visible text — likely a blank screen or failed client-side render.'));
    }
    if (mobile) {
      if (m.tinyTargets.length) {
        checks.push(result('FAIL', 'touch-targets', `${m.tinyTargets.length} interactive element(s) below the ${HARD_MIN_TARGET}×${HARD_MIN_TARGET}px minimum (WCAG 2.5.8).`, m.tinyTargets.slice(0, 10)));
      }
      if (m.smallTargets.length) {
        checks.push(result('WARN', 'touch-targets-recommended', `${m.smallTargets.length} interactive element(s) below the recommended ${RECOMMENDED_MIN_TARGET}×${RECOMMENDED_MIN_TARGET}px.`, m.smallTargets.slice(0, 10)));
      }
      if (!m.tinyTargets.length && !m.smallTargets.length) {
        checks.push(result('PASS', 'touch-targets', `All interactive elements are at least ${RECOMMENDED_MIN_TARGET}×${RECOMMENDED_MIN_TARGET}px.`));
      }
      if (m.smallInputs.length) {
        checks.push(result('WARN', 'input-font-size', `${m.smallInputs.length} form field(s) below 16px font size — iOS Safari zooms the page on focus.`, m.smallInputs.slice(0, 10)));
      }
    }
    if (runtimeErrors.length) {
      checks.push(result('FAIL', 'runtime-errors', `${runtimeErrors.length} uncaught JavaScript error(s).`, [...new Set(runtimeErrors)].slice(0, 5)));
    }
    if (consoleErrors.length) {
      checks.push(result('WARN', 'console-errors', `${consoleErrors.length} console error(s).`, [...new Set(consoleErrors)].slice(0, 5)));
    }
    if (failedRequests.length) {
      checks.push(result('WARN', 'failed-requests', `${failedRequests.length} failed network request(s).`, [...new Set(failedRequests)].slice(0, 5)));
    }

    const status = checks.some((check) => check.status === 'FAIL') ? 'FAIL' : 'PASS';
    return { url, viewport: label, status, screenshot, checks };
  } finally {
    off();
    await cdp.send('Target.closeTarget', { targetId }).catch(() => {});
  }
}

function printReport(report) {
  const icon = { PASS: '✓', WARN: '!', FAIL: '✗' };
  const lines = ['spec2ship-ui — rendered viewport check', ''];
  let currentUrl = null;
  for (const page of report.pages) {
    if (page.url !== currentUrl) {
      currentUrl = page.url;
      lines.push(`URL: ${page.url}`);
    }
    lines.push(`  ${page.viewport.padEnd(10)} ${page.status}`);
    if (page.error) lines.push(`    ${page.error}`);
    for (const check of page.checks) {
      lines.push(`    ${icon[check.status]} ${check.id} — ${check.message}`);
      for (const detail of check.details) lines.push(`        • ${detail}`);
    }
    if (page.screenshot) lines.push(`    screenshot: ${page.screenshot}`);
  }
  lines.push('');
  lines.push(`Verdict: ${report.verdict}`);
  lines.push(`Report:  ${report.reportFile}`);
  lines.push('');
  lines.push('Next: open every screenshot and review it visually. This check verifies layout');
  lines.push('mechanics (overflow, targets, errors) — it does not judge visual quality.');
  console.log(lines.join('\n'));
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`${err.message}\n\n${USAGE}`);
    return 2;
  }
  if (opts.help) {
    console.log(USAGE);
    return 0;
  }
  if (opts.urls.length === 0) {
    console.error(`No --url provided.\n\n${USAGE}`);
    return 2;
  }

  const executable = findBrowser();
  if (!executable) {
    console.error('UNVERIFIED: No Chromium-based browser found (Chrome, Chromium, Edge, Brave).');
    console.error('Set CHROME_PATH=/path/to/browser, or verify each viewport manually with a browser tool');
    console.error('and report the rendered viewport check as UNVERIFIED — never as PASS.');
    return 2;
  }

  const outDir = resolve(opts.out || join(tmpdir(), 'spec2ship-viewport', new Date().toISOString().replace(/[:.]/g, '-')));
  mkdirSync(outDir, { recursive: true });

  const watchdog = setTimeout(() => {
    console.error('UNVERIFIED: viewport check exceeded its overall time budget.');
    process.exit(2);
  }, opts.timeout * opts.urls.length * opts.viewports.length + 30000);
  watchdog.unref();

  let browser;
  let cdp;
  const pages = [];
  try {
    browser = await launchBrowser(executable);
    cdp = await connectCdp(browser.wsUrl);
    for (let uIdx = 0; uIdx < opts.urls.length; uIdx++) {
      const url = opts.urls[uIdx];
      for (const viewport of opts.viewports) {
        try {
          pages.push(await checkPage(cdp, url, uIdx, viewport, opts, outDir));
        } catch (err) {
          pages.push({ url, viewport: `${viewport.width}x${viewport.height}`, status: 'UNVERIFIED', error: err.message, checks: [] });
        }
      }
    }
  } catch (err) {
    console.error(`UNVERIFIED: ${err.message}`);
    return 2;
  } finally {
    if (cdp) cdp.close();
    if (browser) {
      browser.proc.kill('SIGTERM');
      await Promise.race([new Promise((r) => browser.proc.once('exit', r)), sleep(2000)]);
      if (browser.proc.exitCode === null) browser.proc.kill('SIGKILL');
      rmSync(browser.profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    }
  }

  const failing = pages.filter((page) => page.status === 'FAIL').length;
  const unverified = pages.filter((page) => page.status === 'UNVERIFIED').length;
  const verdict = failing
    ? `FAIL (${failing} of ${pages.length} page/viewport combinations failing${unverified ? `, ${unverified} unverified` : ''})`
    : unverified
      ? `UNVERIFIED (${unverified} of ${pages.length} page/viewport combinations could not be checked)`
      : `PASS (${pages.length} page/viewport combinations)`;
  const reportFile = join(outDir, 'report.json');
  const report = { verdict, generatedAt: new Date().toISOString(), outDir, reportFile, pages };
  writeFileSync(reportFile, JSON.stringify(report, null, 2));

  if (opts.json) console.log(JSON.stringify(report, null, 2));
  else printReport(report);

  return failing ? 1 : unverified ? 2 : 0;
}

process.exitCode = await main();
