/**
 * Renders src/app/opengraph-image.png with headless Chrome.
 * Run with: node scripts/make-og.mjs
 *
 * next/og is not used here: its WASM loader fails to prerender on Windows,
 * and a static file is the right shape for an image that never changes.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import puppeteer from "puppeteer-core";

const CHROME =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const root = process.cwd();
const fontDir = join(root, "node_modules/@fontsource/syne/files");

const b64 = (file) => readFileSync(join(fontDir, file)).toString("base64");
const face = (subset, weight) => `
@font-face {
  font-family: "Syne";
  font-style: normal;
  font-weight: ${weight};
  src: url(data:font/woff;base64,${b64(`syne-${subset}-${weight}-normal.woff`)}) format("woff");
}`;

const MARK = `<svg viewBox="0 0 512 512" width="96" height="96" fill="none">
  <path d="M 114 166 L 306 166 C 336.93 166 362 191.07 362 222 L 362 382" stroke="#C2703D" stroke-width="72"/>
</svg>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${face("latin", 700)}
${face("latin-ext", 700)}
${face("latin", 800)}
${face("latin-ext", 800)}
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  width: 1200px; height: 630px; background: #0B1A26;
  font-family: Syne, sans-serif; color: #fff;
  padding: 64px 72px; display: flex; flex-direction: column;
  justify-content: space-between;
}
.top { display: flex; align-items: center; gap: 20px; }
.eyebrow { font-weight: 700; font-size: 26px; letter-spacing: 6px; color: #C2703D; }
h1 { font-weight: 800; font-size: 78px; line-height: 1.04; letter-spacing: -2px; }
h1 span { color: #E08B52; }
.foot {
  display: flex; align-items: center; gap: 28px;
  border-top: 2px solid #1E3A48; padding-top: 28px;
  font-weight: 700; font-size: 30px; color: #93A7B1;
}
.foot .num { color: #fff; }
</style></head><body>
  <div class="top">${MARK}<div class="eyebrow">MICHAL KURTY</div></div>
  <h1>Vodoinstalatér a topenář<br><span>ve Znojmě</span></h1>
  <div class="foot">
    <div class="num">+420 608 671 306</div>
    <div>WhatsApp</div>
    <div>Voda, topení, kotle</div>
  </div>
</body></html>`;

if (!existsSync(CHROME)) {
  throw new Error(`Chrome nenalezen na ${CHROME}. Nastavte CHROME_PATH.`);
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--force-color-profile=srgb", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
const out = join(root, "src/app/opengraph-image.png");
const buf = await page.screenshot({ type: "png" });
writeFileSync(out, buf);
await browser.close();
console.log("napsano:", out);
