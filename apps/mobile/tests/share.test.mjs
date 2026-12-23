import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const ts = require('typescript');

/** Loads shareInvite.ts with a stand-in for react-native. */
function load(os) {
  const calls = { opened: [], shared: [] };
  const reactNative = {
    Platform: { OS: os },
    Linking: { openURL: async (url) => { calls.opened.push(url); } },
    Share: { share: async (content) => { calls.shared.push(content); } },
  };
  const source = readFileSync(new URL('../src/lib/shareInvite.ts', import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  const module = { exports: {} };
  new Function('require', 'module', 'exports', outputText)(() => reactNative, module, module.exports);
  return { ...module.exports, calls };
}

const URL_SENT = 'https://dawat.link/i/x';

test('WhatsApp and SMS open their app with the message', async () => {
  const { sendInvite, calls } = load('android');
  await sendInvite('WhatsApp', 'A & B', URL_SENT);
  await sendInvite('SMS', 'A & B', URL_SENT);
  assert.match(calls.opened[0], /^whatsapp:\/\/send\?text=.*dawat\.link/);
  assert.match(calls.opened[1], /^sms:\?body=.*dawat\.link/);
});

test('imo, Messenger and More apps open the phone share list', async () => {
  const { sendInvite, calls } = load('android');
  for (const channel of ['imo', 'Messenger', 'More']) assert.equal(await sendInvite(channel, 'A & B', URL_SENT), 'shared');
  assert.equal(calls.shared.length, 3);
  assert.ok(calls.shared.every((content) => content.message.includes(URL_SENT)));
});

test('a browser without a share list copies the message', async () => {
  let copied = '';
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { writeText: async (text) => { copied = text; } } } });
  globalThis.document = {};
  const { sendInvite } = load('web');
  assert.equal(await sendInvite('imo', 'A & B', URL_SENT), 'copied');
  assert.ok(copied.includes(URL_SENT));
  delete globalThis.document;
});
