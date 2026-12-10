// Comun pentru record.mjs și voce.mjs: pornește Chrome/Edge și deschide o animație care expune window.clip.
import puppeteer from 'puppeteer-core';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export async function launch() {
  const exe = [process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].filter(Boolean).find(p => existsSync(p));
  if (!exe) throw new Error('Nu găsesc Chrome sau Edge. Setează CHROME_PATH.');
  return puppeteer.launch({ executablePath: exe, headless: true,
    // --disable-gpu: pe mașini fără GPU real, randarea software e de ~15x mai rapidă la captură.
    args: ['--hide-scrollbars', '--force-device-scale-factor=1', '--font-render-hinting=none', '--disable-gpu'] });
}

export async function openClip(browser, input, errors = []) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(input).href, { waitUntil: 'networkidle0', timeout: 60000 });
  try {
    await page.waitForFunction(() => window.clip && document.fonts.status === 'loaded', { timeout: 30000 });
  } catch {
    throw new Error('Pagina nu expune window.clip (sau fonturile nu s-au încărcat).' + (errors.length ? '\nErori JS: ' + errors.join(' | ') : ''));
  }
  return page;
}
