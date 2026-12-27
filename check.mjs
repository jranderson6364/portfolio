// Checks the page at phone and desktop widths. Run: node check.mjs [folder for screenshots]
// Uses the Playwright already installed in ../sf-shot-planner.
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const { chromium } = createRequire(import.meta.url)("../sf-shot-planner/node_modules/playwright");
const out = process.argv[2], url = pathToFileURL(new URL("index.html", import.meta.url).pathname.slice(1)).href;
const browser = await chromium.launch();
let bad = 0;
await Promise.all([["desktop", 1280, 800, "light"], ["phone", 375, 812, "light"], ["desktop-dark", 1280, 800, "dark"], ["phone-dark", 375, 812, "dark"]].map(async ([name, width, height, colorScheme]) => {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => m.type() === "error" && errors.push(m.text()));
  await page.goto(url);
  const r = await page.evaluate(async () => {
    document.querySelectorAll("img").forEach(i => (i.loading = "eager"));
    document.querySelectorAll("details").forEach(d => (d.open = true)); // measure with everything unfolded
    await Promise.all([...document.images].map(i => i.complete || new Promise(d => (i.onload = i.onerror = d))));
    await document.fonts.ready;
    const vids = await Promise.all([...document.querySelectorAll("video")].map(v => new Promise(d => { v.onloadeddata = () => d(true); v.onerror = () => d(false); setTimeout(() => d(false), 8000); v.preload = "auto"; v.load(); })));
    const ids = window.PORTFOLIO.entries.map(e => e.id);
    return { overflow: document.documentElement.scrollWidth - innerWidth, brokenImages: [...document.images].filter(i => !i.naturalWidth).map(i => i.src),
      brokenVideos: vids.filter(v => !v).length, missing: ids.filter(i => !document.getElementById(i)), duplicateIds: ids.length - new Set(ids).size };
  });
  if (errors.length || r.overflow > 0 || r.brokenImages.length || r.brokenVideos || r.missing.length || r.duplicateIds) bad++;
  console.log(name, JSON.stringify({ ...r, errors }));
  if (out) {
    await page.reload(); // fresh page: no half-loaded video spinners
    await page.evaluate(async () => { document.querySelectorAll("img").forEach(i => (i.loading = "eager")); await Promise.all([...document.images].map(i => i.complete || new Promise(d => (i.onload = i.onerror = d)))); await document.fonts.ready; });
    await page.screenshot({ path: `${out}/${name}-top.png` });
    await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
  }
}));
await browser.close();
console.log(bad ? "FAIL" : "PASS");
process.exit(bad ? 1 : 0);
