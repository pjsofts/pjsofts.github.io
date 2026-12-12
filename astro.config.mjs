// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { readdirSync, readFileSync } from 'node:fs';

// lastmod for each article, from its frontmatter (updatedDate, else pubDate).
// Other pages get the build date, since they change with the curriculum.
const BLOG_DIR = './src/content/blog';
const blogDates = Object.fromEntries(
  readdirSync(BLOG_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const fm = readFileSync(`${BLOG_DIR}/${f}`, 'utf8').split('---')[1] ?? '';
      const d = fm.match(/^updatedDate:\s*(\S+)/m)?.[1] ?? fm.match(/^pubDate:\s*(\S+)/m)?.[1];
      return [f.replace(/\.mdx?$/, ''), d];
    })
    .filter(([, d]) => d),
);
const buildDate = new Date().toISOString();

// GitHub Pages answers /blog/foo with a 301 to /blog/foo/. Source code and
// Markdown link both ways, so after the build every internal page link (href
// and JSON-LD url/item/@id) is rewritten to the slash form: crawlers then reach
// each page in one hop, and links agree with the canonical and the sitemap.
const SITE_ORIGIN = 'https://pjsofts.github.io';
const addSlash = (path) => (path === '' || path.endsWith('/') || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`);
const trailingSlashLinks = {
  name: 'trailing-slash-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const { readdir, readFile, writeFile } = await import('node:fs/promises');
      const { fileURLToPath } = await import('node:url');
      const root = fileURLToPath(dir);
      const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
      let changed = 0;
      for (const f of files) {
        const file = `${root}/${f}`;
        const html = await readFile(file, 'utf8');
        const out = html
          // href="/path", href="/path#x", href="/path?x"
          .replace(/href="(\/[^"#?]*)([#?][^"]*)?"/g, (_, p, rest = '') => `href="${addSlash(p)}${rest}"`)
          // the meta refresh on old week URLs (config redirects)
          .replace(/content="0;url=(\/[^"#?]*)"/g, (_, p) => `content="0;url=${addSlash(p)}"`)
          // absolute links to this site, in markup and JSON-LD
          .replace(/(["'])https:\/\/pjsofts\.github\.io(\/[^"'#?]*)([#?][^"']*)?\1/g, (_, q, p, rest = '') => `${q}${SITE_ORIGIN}${addSlash(p)}${rest}${q}`);
        if (out !== html) {
          await writeFile(file, out);
          changed++;
        }
      }
      console.log(`[trailing-slash-links] normalized links in ${changed} page(s)`);
    },
  },
};

// User/organization GitHub Pages site -> served from the domain root.
export default defineConfig({
  site: 'https://pjsofts.github.io',
  base: '/',
  trailingSlash: 'ignore',
  // The curriculum was reordered in November 2026. Old week URLs keep working.
  redirects: {
    '/curriculum/week-2-evals-and-discipline': '/curriculum/week-5-evals-and-discipline',
    '/curriculum/week-3-the-runtime-harness': '/curriculum/week-3-harness-engineering',
    '/curriculum/week-4-the-chat-interface': '/curriculum/week-6-chat-interface-and-tools',
    '/curriculum/week-5-tools-that-touch-code': '/curriculum/week-6-chat-interface-and-tools',
    '/curriculum/week-6-context-and-prompt-engineering': '/curriculum/week-7-context-and-prompt-engineering',
    '/curriculum/week-7-rag-and-vector-databases': '/curriculum/week-8-rag-and-vector-databases',
    '/curriculum/week-8-planning-and-agent-loops': '/curriculum/week-9-planning-and-memory',
    '/curriculum/week-9-memory-and-sessions': '/curriculum/week-9-planning-and-memory',
    '/curriculum/bonus-background-agents': '/curriculum/week-4-background-agents',
  },
  integrations: [
    mdx(),
    trailingSlashLinks,
    sitemap({
      // Served on this host but built elsewhere: PJ Voice is its own repo's Pages
      // site under /pj-voice/. (The workflow replay in public/ is noindex: an app
      // with little text, so its landing page is the one listed.)
      customPages: ['https://pjsofts.github.io/pj-voice/'],
      // Slide decks carry noindex (they repeat their landing pages), so they stay out.
      filter: (page) => !/\/slides\/?$/.test(page),
      serialize(item) {
        const slug = item.url.match(/\/blog\/([^/]+)\/?$/)?.[1];
        item.lastmod = slug && blogDates[slug] ? new Date(blogDates[slug]).toISOString() : buildDate;
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-default', wrap: true },
  },
});
