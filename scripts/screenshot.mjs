// Saves a phone-sized screenshot with a local Edge or Chrome: node scripts/screenshot.mjs <url> <file.png> [width]
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, file, width = '390'] = process.argv.slice(2);
const browser = [
  process.env.BROWSER_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find((path) => path && existsSync(path));
if (!browser) throw new Error('No Chrome or Edge found. Set BROWSER_PATH.');

const port = 9333;
const child = spawn(browser, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'shot-'))}`, 'about:blank']);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function findPage() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const targets = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).catch(() => []);
    const page = targets.find((target) => target.type === 'page');
    if (page) return page;
    await sleep(200);
  }
  throw new Error('The browser did not start.');
}

const socket = new WebSocket((await findPage()).webSocketDebuggerUrl);
await new Promise((resolve) => { socket.onopen = resolve; });
let nextId = 0;
const waiting = new Map();
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  if (message.method === 'Runtime.exceptionThrown') console.log('PAGE ERROR', message.params.exceptionDetails.exception?.description?.slice(0, 600));
  if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') console.log('CONSOLE', String(message.params.args[0]?.value).slice(0, 300));
  waiting.get(message.id)?.(message.result);
};
const send = (method, params = {}) => new Promise((resolve) => {
  nextId += 1;
  waiting.set(nextId, resolve);
  socket.send(JSON.stringify({ id: nextId, method, params }));
});

await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: Number(width), height: 844, deviceScaleFactor: 1, mobile: true });
await send('Page.navigate', { url });
await sleep(Number(process.env.WAIT_MS ?? 6000));
const shot = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(file, Buffer.from(shot.data, 'base64'));
socket.close();
child.kill();
process.exit(0);
