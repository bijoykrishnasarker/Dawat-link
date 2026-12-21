import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const mobileDistDir = path.join(rootDir, 'apps', 'mobile', 'dist');
const guestPublicDir = path.join(rootDir, 'apps', 'guest-web', 'public');

if (!fs.existsSync(mobileDistDir)) {
  throw new Error(`Missing mobile web export at ${mobileDistDir}. Run expo export first.`);
}

// Clean previously synced mobile assets without touching templates/ or themes/
for (const target of ['_expo', 'assets', 'mobile-app.html']) {
  const fullPath = path.join(guestPublicDir, target);
  if (fs.existsSync(fullPath)) {
    fs.rmSync(fullPath, { recursive: true, force: true });
  }
}

for (const entry of fs.readdirSync(mobileDistDir, { withFileTypes: true })) {
  const srcPath = path.join(mobileDistDir, entry.name);
  if (entry.name === 'index.html') {
    fs.copyFileSync(srcPath, path.join(guestPublicDir, 'mobile-app.html'));
    continue;
  }
  const destPath = path.join(guestPublicDir, entry.name);
  if (entry.isDirectory()) {
    fs.cpSync(srcPath, destPath, { recursive: true, force: true });
  } else if (!fs.existsSync(destPath)) {
    fs.copyFileSync(srcPath, destPath);
  }
}

console.log('Synced apps/mobile/dist into apps/guest-web/public (/app -> /mobile-app.html)');
