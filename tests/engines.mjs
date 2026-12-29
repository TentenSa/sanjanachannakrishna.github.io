// Loads the page in Chromium, Firefox and WebKit (Safari's engine), runs every demo
// and fails on script errors, CSP violations or a demo that does not finish.
import { chromium, firefox, webkit, devices } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE || 'http://localhost:8000/';
const only = process.env.ENGINES ? process.env.ENGINES.split(',') : ['chromium', 'firefox', 'webkit'];
const engines = { chromium, firefox, webkit };
const views = [
  { name: 'desktop', opts: { viewport: { width: 1280, height: 800 } } },
  { name: 'phone', opts: { ...devices['iPhone 13'] } },
];
mkdirSync('shots', { recursive: true });
let failed = 0;

for (const name of only) {
  const launch = name === 'chromium' && process.env.CHROME ? { executablePath: process.env.CHROME } : {};
  const browser = await engines[name].launch(launch);
  for (const v of views) {
    if (name === 'firefox' && v.name === 'phone') v.opts = { viewport: { width: 390, height: 844 } }; // no isMobile in Firefox
    const ctx = await browser.newContext(v.opts);
    const page = await ctx.newPage();
    const problems = [];
    page.on('pageerror', e => problems.push('error: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
    await page.addInitScript(() => document.addEventListener('securitypolicyviolation',
      e => console.error('CSP blocked ' + e.violatedDirective + ' ' + e.blockedURI)));
    await page.goto(BASE, { waitUntil: 'load' });
    const check = async (label, fn) => { try { await fn(); } catch (e) { problems.push(label + ': ' + e.message.split('\n')[0]); } };

    await check('measured boot', () => page.waitForFunction(
      () => /measured (\d+)\/\1/.test(document.getElementById('meas')?.textContent || ''), null, { timeout: 8000 }));
    await check('linker replay', async () => {
      await page.locator('#cv').scrollIntoViewIfNeeded();
      await page.click('#link');
      await page.waitForFunction(() => document.getElementById('lstat').textContent.startsWith('691 of 691'), null, { timeout: 12000 });
    });
    for (const id of ['#play', '#m-ser', '#m-par', '#f-cut', '#f-old', '#f-ok', '#f-re', '#ta', '#tb', '#h1', '#h2', '#h3', '#dpz', '#dpz', '#thm', '#thm']) {
      await check('click ' + id, async () => { await page.click(id, { timeout: 3000 }); await page.waitForTimeout(400); });
    }
    await check('no horizontal scroll', async () => {
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 1) throw new Error(over + 'px wider than the screen');
    });
    await page.screenshot({ path: `shots/${name}-${v.name}.png`, fullPage: true });
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${name} ${v.name}`);
    problems.forEach(p => console.log('     ' + p));
    failed += problems.length;
    await ctx.close();
  }
  await browser.close();
}
process.exit(failed ? 1 : 0);
