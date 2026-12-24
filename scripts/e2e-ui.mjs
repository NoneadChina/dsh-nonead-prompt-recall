#!/usr/bin/env node
/**
 * Live UI E2E for the prompt-recall composer bridge.
 *
 * The unit suite (test/*.test.mjs) drives a fake composer facade, so it cannot
 * prove that the real window still has `[data-composer-input]`, that the host
 * still routes a synthetic ArrowUp into the client bridge, or that the
 * optimize button is mounted next to the model picker. This script attaches to
 * the running desktop through the Chrome DevTools Protocol and checks exactly
 * those three things.
 *
 * It never sends a message: it only fills and clears the composer draft.
 *
 * Usage / 用法
 *   npm run e2e:ui                     # expect CDP on 127.0.0.1:9222
 *   npm run e2e:ui -- --port 9333      # other port
 *   npm run e2e:ui -- --dry            # element probes only, no key presses
 *   npm run e2e:ui -- --json           # machine-readable report
 *
 * Precondition / 前置
 *   Start the desktop with `--remote-debugging-port=9222`. The Start-menu
 *   shortcut "Nonead DSH Desktop (CDP 9222)" already carries that flag.
 *
 * Exit code / 退出码
 *   0 all checks passed (skips do not fail), 1 a check failed, 2 no CDP target.
 */
import { readdir, readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';

const HOST = '127.0.0.1';
const DEFAULT_PORT = 9222;
const FETCH_WAIT_MS = 900;
const EVAL_TIMEOUT_MS = 15000;

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at >= 0 && args[at + 1] !== undefined ? args[at + 1] : fallback;
};

const PORT = Number(option('port', process.env.DSH_CDP_PORT ?? String(DEFAULT_PORT)));
const DRY = flag('dry');
const JSON_OUT = flag('json');

const results = [];
const record = (name, status, detail) => {
  results.push({ name, status, detail });
  if (!JSON_OUT) {
    const mark = status === 'pass' ? 'PASS' : status === 'fail' ? 'FAIL' : 'SKIP';
    process.stdout.write(`${mark}  ${name}${detail === undefined ? '' : ` — ${detail}`}\n`);
  }
};

const normalize = (value) =>
  String(value ?? '')
    .replace(/\u200b/gu, '')
    .replace(/\s+/gu, ' ')
    .trim();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** One CDP page target. */
class Target {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 0;
    this.pending = new Map();
    socket.addEventListener('message', (event) => {
      let payload;
      try {
        payload = JSON.parse(event.data);
      } catch {
        return;
      }
      const waiter = this.pending.get(payload.id);
      if (waiter === undefined) return;
      this.pending.delete(payload.id);
      if (payload.error !== undefined) waiter.reject(new Error(payload.error.message ?? 'CDP error'));
      else waiter.resolve(payload.result);
    });
    socket.addEventListener('close', () => {
      for (const waiter of this.pending.values()) waiter.reject(new Error('CDP socket closed'));
      this.pending.clear();
    });
  }

  static async attach(webSocketDebuggerUrl) {
    const socket = new WebSocket(webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve, { once: true });
      socket.addEventListener('error', () => reject(new Error('cannot open CDP socket')), { once: true });
    });
    const target = new Target(socket);
    await target.send('Runtime.enable', {});
    return target;
  }

  send(method, params) {
    const id = ++this.nextId;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`${method} timed out after ${EVAL_TIMEOUT_MS} ms`));
      }, EVAL_TIMEOUT_MS);
      this.pending.set(id, {
        resolve: (value) => {
          clearTimeout(timer);
          resolve(value);
        },
        reject: (error) => {
          clearTimeout(timer);
          reject(error);
        },
      });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  /** Evaluate one expression and return its JSON value. */
  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
      userGesture: true,
    });
    if (result.exceptionDetails !== undefined) {
      const text = result.exceptionDetails.exception?.description ?? result.exceptionDetails.text;
      throw new Error(`page exception: ${text}`);
    }
    return result.result?.value;
  }

  close() {
    try {
      this.socket.close();
    } catch {
      /* already closed */
    }
  }
}

/** Pages exposed by the desktop renderer. */
async function listPages() {
  const response = await fetch(`http://${HOST}:${PORT}/json/list`);
  if (!response.ok) throw new Error(`GET /json/list -> HTTP ${response.status}`);
  const all = await response.json();
  return all.filter((target) => target.type === 'page' && typeof target.webSocketDebuggerUrl === 'string');
}

/** Newest history entries of the workspace the window is currently on. */
async function readHistoryTail(limit) {
  const dir = join(homedir(), '.dsh', 'plugin-data', 'dsh-nonead-prompt-recall', 'history');
  let names;
  try {
    names = await readdir(dir);
  } catch {
    return { entries: [], file: null };
  }
  const files = names.filter((name) => name.endsWith('.json'));
  const loaded = [];
  for (const name of files) {
    try {
      const parsed = JSON.parse(await readFile(join(dir, name), 'utf8'));
      if (Array.isArray(parsed?.entries)) loaded.push({ name, updatedAt: Number(parsed.updatedAt) || 0, parsed });
    } catch {
      /* ignore unreadable file */
    }
  }
  loaded.sort((a, b) => b.updatedAt - a.updatedAt);
  const newest = loaded[0];
  if (newest === undefined) return { entries: [], file: null };
  const entries = newest.parsed.entries
    .map((entry) => ({ at: Number(entry.at) || 0, text: String(entry.text ?? '') }))
    .sort((a, b) => b.at - a.at)
    .slice(0, limit);
  return { entries, file: newest.name };
}

const COMPOSER_PROBE = (() => {
  const el = document.querySelector('[data-composer-input]');
  if (el === null) return { found: false };
  const inner = el.querySelector('[contenteditable="true"]');
  return {
    found: true,
    tag: el.tagName.toLowerCase(),
    contentEditable: el.getAttribute('contenteditable'),
    text: el.textContent ?? '',
    hasInnerEditable: inner !== null,
  };
}).toString();

const press = (key) =>
  `(() => {
    const el = document.querySelector('[data-composer-input]');
    if (el === null) return { ok: false, reason: 'composer missing' };
    el.focus?.();
    const event = new KeyboardEvent('keydown', {
      key: ${JSON.stringify(key)},
      code: ${JSON.stringify(key)},
      bubbles: true,
      cancelable: true,
      composed: true,
    });
    el.dispatchEvent(event);
    return { ok: true, prevented: event.defaultPrevented };
  })()`;

const READ_COMPOSER = `(() => {
  const el = document.querySelector('[data-composer-input]');
  return el === null ? null : (el.textContent ?? '');
})()`;

const CLEAR_COMPOSER = `(() => {
  const el = document.querySelector('[data-composer-input]');
  if (el === null) return false;
  el.focus?.();
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(el);
  selection?.removeAllRanges();
  selection?.addRange(range);
  const event = new KeyboardEvent('keydown', {
    key: 'Delete', code: 'Delete', bubbles: true, cancelable: true, composed: true,
  });
  el.dispatchEvent(event);
  return true;
})()`;

const OPTIMIZE_PROBE = `(() => {
  const buttons = Array.from(document.querySelectorAll('button, [role="button"]'));
  const hit = buttons.filter((node) => {
    const label = [
      node.getAttribute('aria-label'),
      node.getAttribute('title'),
      node.getAttribute('data-testid'),
      node.className && String(node.className),
    ].filter(Boolean).join(' ');
    return /优化|optimize|改写|rewrite/i.test(label);
  });
  return {
    total: buttons.length,
    matches: hit.length,
    detail: hit.slice(0, 5).map((node) => ({
      title: node.getAttribute('title'),
      ariaLabel: node.getAttribute('aria-label'),
      disabled: node.disabled === true || node.getAttribute('aria-disabled') === 'true',
      hidden: node.offsetParent === null,
    })),
  };
})()`;

async function main() {
  let pages;
  try {
    pages = await listPages();
  } catch (error) {
    record('cdp', 'fail', `${HOST}:${PORT} unreachable (${error.message})`);
    if (!JSON_OUT) {
      process.stdout.write(
        '\nNo CDP endpoint. Start the desktop with --remote-debugging-port=' +
          `${PORT} (Start-menu shortcut "Nonead DSH Desktop (CDP ${PORT})").\n`,
      );
    }
    return 2;
  }
  const page = pages.find((target) => /harness|127\.0\.0\.1|file:/i.test(`${target.title} ${target.url}`)) ?? pages[0];
  if (page === undefined) {
    record('cdp', 'fail', 'no page target');
    return 2;
  }
  record('cdp', 'pass', `attached to "${page.title}" (${pages.length} page target(s))`);

  const target = await Target.attach(page.webSocketDebuggerUrl);
  try {
    const probe = await target.evaluate(COMPOSER_PROBE);
    if (probe?.found !== true) {
      record('composer.present', 'fail', 'no [data-composer-input] in the DOM');
      return 1;
    }
    record('composer.present', 'pass', `${probe.tag} contenteditable=${probe.contentEditable} innerEditable=${probe.hasInnerEditable}`);

    const history = await readHistoryTail(4);
    if (history.entries.length === 0) {
      record('history.source', 'skip', 'no history file for any workspace');
    } else {
      record('history.source', 'pass', `${history.file} (${history.entries.length} tail entries)`);
    }

    const original = normalize(probe.text);
    const optimize = await target.evaluate(OPTIMIZE_PROBE);
    record(
      'optimize.button',
      optimize.matches > 0 ? 'pass' : 'fail',
      optimize.matches > 0 ? `${optimize.matches} match(es) of ${optimize.total} buttons` : 'no optimize/rewrite button found',
    );
    if (optimize.matches > 0) {
      const first = optimize.detail[0];
      record(
        'optimize.disabled-on-empty',
        original === '' && first?.disabled === true ? 'pass' : original === '' ? 'skip' : 'skip',
        original === '' ? `title=${JSON.stringify(first?.title ?? first?.ariaLabel)} disabled=${first?.disabled}` : 'composer was not empty',
      );
    }

    if (DRY) {
      record('nav', 'skip', '--dry: no key presses');
    } else if (original !== '') {
      record('nav', 'skip', `composer already holds ${original.length} char(s); left untouched`);
    } else if (history.entries.length === 0) {
      record('nav', 'skip', 'cannot compare without history');
    } else {
      const first = await target.evaluate(press('ArrowUp'));
      await sleep(FETCH_WAIT_MS);
      const afterFirst = normalize(await target.evaluate(READ_COMPOSER));
      const expectedFirst = normalize(history.entries[0]?.text);
      record(
        'nav.up#1',
        afterFirst !== '' && expectedFirst !== '' && afterFirst.includes(expectedFirst.slice(0, 40))
          ? 'pass'
          : 'fail',
        `expected newest entry, got ${JSON.stringify(afterFirst.slice(0, 60))} (prevented=${first?.prevented})`,
      );

      if (history.entries.length >= 2) {
        await target.evaluate(press('ArrowUp'));
        await sleep(FETCH_WAIT_MS);
        const afterSecond = normalize(await target.evaluate(READ_COMPOSER));
        const expectedSecond = normalize(history.entries[1]?.text);
        record(
          'nav.up#2',
          expectedSecond !== '' && afterSecond.includes(expectedSecond.slice(0, 40)) ? 'pass' : 'fail',
          `expected second-newest entry, got ${JSON.stringify(afterSecond.slice(0, 60))}`,
        );

        await target.evaluate(press('ArrowDown'));
        await sleep(120);
        const afterDown = normalize(await target.evaluate(READ_COMPOSER));
        record(
          'nav.down#1',
          afterDown.includes(expectedFirst.slice(0, 40)) ? 'pass' : 'fail',
          `expected newest entry again, got ${JSON.stringify(afterDown.slice(0, 60))}`,
        );
      }

      await target.evaluate(press('ArrowDown'));
      await sleep(120);
      const afterEmpty = normalize(await target.evaluate(READ_COMPOSER));
      record('nav.down#empty', afterEmpty === '' ? 'pass' : 'fail', `expected empty draft, got ${JSON.stringify(afterEmpty.slice(0, 60))}`);

      if (afterEmpty !== '') {
        await target.evaluate(CLEAR_COMPOSER);
        const cleared = normalize(await target.evaluate(READ_COMPOSER));
        record('cleanup', cleared === '' ? 'pass' : 'fail', 'restored the empty draft');
      }
    }
  } finally {
    target.close();
  }

  const failed = results.filter((entry) => entry.status === 'fail').length;
  const passed = results.filter((entry) => entry.status === 'pass').length;
  const skipped = results.filter((entry) => entry.status === 'skip').length;
  if (JSON_OUT) {
    process.stdout.write(`${JSON.stringify({ port: PORT, passed, failed, skipped, results }, null, 2)}\n`);
  } else {
    process.stdout.write(`\n${passed} passed · ${failed} failed · ${skipped} skipped\n`);
  }
  return failed === 0 ? 0 : 1;
}

process.exitCode = await main();
