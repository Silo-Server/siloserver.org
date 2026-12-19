// Validates cross-links between /news and /docs against the built HTML in dist/,
// including target page existence and generated heading/element #anchor IDs.
// Run after `astro build`.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fromHtml } from 'hast-util-from-html';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');

function collectHtml(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return collectHtml(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

function routeFor(filePath) {
  const rel = relative(dist, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'/index.html'.length)}`;
  return `/${rel.slice(0, -'.html'.length)}`;
}

function inspectHtml(filePath) {
  const tree = fromHtml(readFileSync(filePath, 'utf8'));
  const ids = new Set();
  const hrefs = [];
  const walk = (node) => {
    if (node.type === 'element') {
      const id = node.properties?.id;
      if (typeof id === 'string' && id) ids.add(id);
      if (node.tagName === 'a' && typeof node.properties?.href === 'string') {
        hrefs.push(node.properties.href);
      }
    }
    for (const child of node.children ?? []) walk(child);
  };
  walk(tree);
  return { ids, hrefs };
}

const htmlFiles = collectHtml(dist);
const pages = new Map();
for (const file of htmlFiles) {
  pages.set(routeFor(file), { file, ...inspectHtml(file) });
}

const failures = [];
let checked = 0;

function stripBase(rawPath) {
  if (base && rawPath.startsWith(`${base}/`)) return rawPath.slice(base.length);
  if (base && rawPath === base) return '/';
  return rawPath;
}

function validateLink(sourceRoute, rawHref) {
  if (!rawHref.startsWith('/') || rawHref.startsWith('//')) return;
  const [withoutHash, hash = ''] = rawHref.split('#');
  const [pathname] = withoutHash.split('?');
  const normalized = stripBase(pathname).replace(/\/$/, '') || '/';

  const isNewsSource = sourceRoute === '/news' || sourceRoute.startsWith('/news/');
  const isDocsSource = sourceRoute === '/docs' || sourceRoute.startsWith('/docs/');
  const isNewsTarget = normalized === '/news' || normalized.startsWith('/news/');
  const isDocsTarget = normalized === '/docs' || normalized.startsWith('/docs/');

  // Check all /news/* links from anywhere, and all /docs/* links from /news pages.
  if (!isNewsTarget && !(isNewsSource && isDocsTarget)) return;
  if (!isNewsSource && !isDocsSource && !isNewsTarget) return;

  checked++;

  if (normalized === '/news/rss.xml') {
    if (!existsSync(join(dist, 'news', 'rss.xml'))) {
      failures.push(`  ${sourceRoute}: missing built RSS feed for ${rawHref}`);
    }
    return;
  }

  const target = pages.get(normalized);
  if (!target) {
    failures.push(`  ${sourceRoute}: missing built page for ${rawHref}`);
    return;
  }

  if (hash) {
    const decoded = decodeURIComponent(hash);
    if (!target.ids.has(decoded)) {
      failures.push(`  ${sourceRoute}: missing anchor #${decoded} on built page ${normalized} (from ${rawHref})`);
    }
  }
}

for (const [route, page] of pages) {
  for (const href of page.hrefs) {
    validateLink(route, href);
  }
}

if (failures.length > 0) {
  console.error(`Built news/docs link check failed:\n${failures.join('\n')}`);
  process.exit(1);
}

console.log(`News links: verified ${checked} links against built pages and anchors.`);
