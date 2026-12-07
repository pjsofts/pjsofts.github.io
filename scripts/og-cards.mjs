/**
 * Generates a 1200x630 share card for every indexable page, from the built site.
 *
 *   npm run build && node scripts/og-cards.mjs && npm run build
 *
 * Reads each dist/**\/index.html, takes its title, description and path, renders
 * a card in the studio style (paper ground, sticky-note label, Space Grotesk
 * headline) and screenshots it with headless Chrome into public/og/<slug>.png,
 * where <slug> is the path with "/" turned into "--" ("home" for the root).
 * BaseLayout picks the card up on the next build. The PNGs are committed, so
 * CI needs no Chrome. Rerun after adding a page or renaming a title.
 *
 * Skipped: noindex pages, the 404, and pages that set their own image.
 * Options: --only <slug-substring>   CHROME=/path/to/chrome
 */
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, 'public', 'og');
const CHROME = process.env.CHROME ?? 'google-chrome';
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;

const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name === 'index.html') pages.push(p);
  }
})(DIST);

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'").replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const meta = (html, key) =>
  decode(html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1] ?? '');

// The label on the sticky note, by section of the site.
function label(path, html) {
  const mins = html.match(/(\d+) min read/)?.[1];
  const week = path.match(/^curriculum\/week-(\d+)-/)?.[1];
  if (path === '') return '12-week AI engineering course';
  if (path === 'fa') return 'دوره ۱۲ هفته‌ای مهندسی هوش مصنوعی';
  if (path === 'fa/curriculum') return 'سرفصل‌های ۱۲ هفته';
  if (path === 'blog') return 'AI engineering blog';
  if (path.startsWith('blog/')) return mins ? `Article · ${mins} min read` : 'Article';
  if (week) return `Week ${week} · AI engineering course`;
  if (path === 'curriculum') return '12-week curriculum';
  if (path.startsWith('certification')) return 'Free CCDV-P study guide';
  if (path.startsWith('labs/')) return 'Free lab · no API key';
  if (path.startsWith('teach')) return 'Facilitator kit · 75 minutes';
  if (path === 'resume') return 'Instructor';
  if (path.startsWith('webinar/')) return 'Free webinar';
  if (path === 'job-search-group') return '12-week support group';
  if (path === 'design-engineer') return '10-week course';
  return 'PJ AI Engineering';
}

// Font sizes step down with length so every title fits in three lines.
const headSize = (t) => (t.length <= 34 ? 84 : t.length <= 56 ? 70 : t.length <= 80 ? 58 : t.length <= 110 ? 50 : 44);

const fonts = join(ROOT, 'public', 'fonts');
const logo = join(ROOT, 'public', 'logo-mark.png');
const card = ({ lbl, title, sub, rtl }) => `<!doctype html><html${rtl ? ' lang="fa" dir="rtl"' : ''}><head><meta charset="utf-8"><style>
@font-face { font-family: "Vazirmatn"; font-weight: 100 900; src: url("file://${fonts}/vazirmatn-arabic.woff2"); unicode-range: U+0600-06FF, U+200C-200E, U+FB50-FDFF, U+FE70-FEFC; }
html[dir=rtl] h1, html[dir=rtl] p, html[dir=rtl] .lbl { font-family: "Vazirmatn", "Space Grotesk", sans-serif !important; letter-spacing: 0 !important; line-height: 1.5 !important; }
@font-face { font-family: "Space Grotesk"; font-weight: 400 700; src: url("file://${fonts}/space-grotesk.woff2"); }
@font-face { font-family: "Inter"; font-weight: 100 900; src: url("file://${fonts}/inter.woff2"); }
@font-face { font-family: "JetBrains Mono"; font-weight: 100 800; src: url("file://${fonts}/jetbrains-mono.woff2"); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #f5f6f3; color: #1d2a44; font-family: Inter, sans-serif; padding: 62px 72px 0; position: relative; }
body::after { content: ""; position: absolute; right: -120px; top: -140px; width: 520px; height: 520px; border-radius: 50%;
  background: radial-gradient(circle, rgba(246,214,74,.38), rgba(246,214,74,0) 70%); }
.lbl { display: inline-block; background: #f6d64a; font: 700 22px/1 "JetBrains Mono", monospace; letter-spacing: .14em;
  text-transform: uppercase; padding: 14px 18px; transform: rotate(-1.5deg); box-shadow: 0 8px 12px -8px rgba(29,42,68,.5); }
.main { height: 404px; display: flex; flex-direction: column; justify-content: center; position: relative; z-index: 1; }
h1 { font: 700 ${headSize(title)}px/1.06 "Space Grotesk", sans-serif; letter-spacing: -.02em; max-width: 1040px;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
p { margin-top: 22px; font-size: 27px; line-height: 1.4; color: #4b5568; max-width: 980px;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.foot { position: absolute; left: 72px; right: 72px; bottom: 0; height: 104px; border-top: 2px solid rgba(29,42,68,.12);
  display: flex; align-items: center; justify-content: space-between; font: 500 24px "JetBrains Mono", monospace; }
.who { display: flex; align-items: center; gap: 18px; color: #a8231c; }
.who img { width: 46px; height: 46px; border-radius: 9px; }
.dom { color: #4b5568; }
</style></head><body>
<span class="lbl">${esc(lbl)}</span>
<div class="main"><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>
<div class="foot"><span class="who"><img src="file://${logo}" alt="">Pouria Jahandideh</span><span class="dom">pjsofts.github.io</span></div>
</body></html>`;

// sharp ships with Astro; palette PNGs are about a third the size of Chrome's output.
const sharp = await import('sharp').then((m) => m.default).catch(() => null);

mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'og-cards-'));
let made = 0;
for (const file of pages.sort()) {
  const path = file.slice(DIST.length + 1).replace(/\/?index\.html$/, '');
  const slug = path.replace(/\//g, '--') || 'home';
  if (only && !slug.includes(only)) continue;
  const html = readFileSync(file, 'utf8');
  if (/<meta name="robots" content="noindex/.test(html) || path === '404') continue;
  const img = meta(html, 'og:image');
  if (img && !/\/og-default\.png$/.test(img) && !img.endsWith(`/og/${slug}.png`)) continue;

  const title = meta(html, 'og:title').replace(/\s+\|\s+[^|]+$/, '').trim();
  const sub = meta(html, 'og:description') || meta(html, 'description');
  const src = join(tmp, `${slug}.html`);
  const rtl = /<html[^>]*dir="rtl"/.test(html);
  writeFileSync(src, card({ lbl: label(path, html), title, sub, rtl }));
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--allow-file-access-from-files', '--window-size=1200,630', '--virtual-time-budget=2000',
    `--screenshot=${join(tmp, `${slug}.png`)}`, `file://${src}`,
  ], { stdio: 'ignore' });
  const shot = readFileSync(join(tmp, `${slug}.png`));
  writeFileSync(
    join(OUT, `${slug}.png`),
    sharp ? await sharp(shot).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer() : shot,
  );
  made++;
  console.log(`og/${slug}.png  ${title}`);
}
rmSync(tmp, { recursive: true, force: true });
console.log(`\n${made} card(s) written to public/og/. Rebuild to pick them up.`);
