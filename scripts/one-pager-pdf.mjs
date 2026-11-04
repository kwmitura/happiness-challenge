// Makes the speaker one-pager PDF from /speaking/one-pager/.
// Run after a build: npm run build && npm run one-pager
// Needs Playwright (pre-installed on Claude's cloud machines; elsewhere run
// `npx playwright install chromium` once).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const preview = spawn('npx', ['astro', 'preview', '--port', '4329'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 3500));
try {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:4329/speaking/one-pager/', { waitUntil: 'networkidle' });
  fs.mkdirSync('public/downloads', { recursive: true });
  await page.pdf({ path: 'public/downloads/klaudia-mitura-speaker-one-pager.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('Saved public/downloads/klaudia-mitura-speaker-one-pager.pdf. Rebuild to publish it.');
} finally {
  preview.kill();
}
