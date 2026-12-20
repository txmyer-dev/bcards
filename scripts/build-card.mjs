/*
 * Sync generated files from app/card-data.js:
 *   - app/contact.vcf (always)
 *   - app/qr.svg (when siteUrl is set)
 *
 * No dependencies. Run with `npm run sync` or `npm start`.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, URL } from 'node:url';
import { TextEncoder } from 'node:util';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appDir = path.join(root, 'app');

/*
 * These browser files are loaded in a VM sandbox instead of with import/require.
 * That keeps them independent of package.json "type": "module" and works on
 * every supported Node version.
 */
async function loadBrowserScript(filename, globalName) {
  const code = await readFile(path.join(appDir, filename), 'utf8');
  const sandbox = { TextEncoder, URL };
  vm.runInNewContext(code, sandbox, { filename });
  return sandbox[globalName];
}

async function loadCore() {
  const core = await loadBrowserScript('card-core.js', 'CardCore');
  if (!core || typeof core.buildVCard !== 'function') {
    throw new Error('app/card-core.js did not load correctly.');
  }
  return core;
}

async function loadQrFactory() {
  const code = await readFile(path.join(appDir, 'vendor', 'qrcode.js'), 'utf8');
  const sandbox = { module: { exports: {} }, exports: {} };
  vm.runInNewContext(code, sandbox, { filename: 'qrcode.js' });
  if (typeof sandbox.module.exports !== 'function') {
    throw new Error('app/vendor/qrcode.js did not load correctly.');
  }
  return sandbox.module.exports;
}

const core = await loadCore();

async function loadCard() {
  const code = await readFile(path.join(appDir, 'card-data.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: 'card-data.js' });
  const card = sandbox.window && sandbox.window.CARD;
  if (!card || typeof card !== 'object') {
    throw new Error('app/card-data.js must set window.CARD to an object.');
  }
  if (!String(card.name || '').trim()) {
    throw new Error('window.CARD.name is required. Add your full name to app/card-data.js.');
  }
  return card;
}

async function main() {
  const card = await loadCard();
  const vcf = core.buildVCard(card);
  await writeFile(path.join(appDir, 'contact.vcf'), vcf, 'utf8');
  console.log(`Synced app/contact.vcf for ${card.name} (${core.vcardFilename(card)}).`);

  const rawSiteUrl = String(card.siteUrl || '').trim();
  if (!rawSiteUrl) {
    console.log('siteUrl is blank. qr.html will build the QR code from the address in the browser.');
    return;
  }

  const siteUrl = core.parseHttpUrl(rawSiteUrl);
  const qrcode = await loadQrFactory();
  const qr = qrcode(0, 'M');
  qr.addData(siteUrl, 'Byte');
  qr.make();
  const svg = qr.createSvgTag({
    cellSize: 16,
    margin: 64,
    title: `Scan to open ${card.name}'s card`
  });
  await writeFile(
    path.join(appDir, 'qr.svg'),
    '<?xml version="1.0" encoding="UTF-8"?>\n' + svg + '\n',
    'utf8'
  );
  console.log(`Wrote app/qr.svg for ${siteUrl}.`);
}

main().catch((error) => {
  console.error(`Sync failed: ${error.message}`);
  process.exitCode = 1;
});
