import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import test from 'node:test';

const newsDir = fileURLToPath(new URL('../src/content/news/', import.meta.url));
const docsDir = fileURLToPath(new URL('../src/content/docs/docs/', import.meta.url));

function collectMarkdown(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return collectMarkdown(full);
    return /\.mdx?$/.test(entry.name) ? [full] : [];
  });
}

function parseFrontmatter(text, filePath) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  assert.ok(match, `Missing frontmatter: ${filePath}`);
  const fm = match[1];
  const get = (key) => {
    const line = fm.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.trim();
    if (!line) return undefined;
    return line.replace(/^["']|["']$/g, '');
  };
  return {
    title: get('title'),
    description: get('description'),
    date: get('date'),
    draft: /^draft:\s*true$/m.test(fm),
  };
}

const posts = collectMarkdown(newsDir).map((path) => {
  const text = readFileSync(path, 'utf8');
  const rel = path.slice(newsDir.length).replace(/\\/g, '/');
  const slug = rel.replace(/\.mdx?$/, '');
  return { path, rel, slug, text, ...parseFrontmatter(text, path) };
});

const publishedSlugs = new Set(posts.filter((p) => !p.draft).map((p) => p.slug));
const docsFiles = collectMarkdown(docsDir).map((path) => {
  const text = readFileSync(path, 'utf8');
  return { path, text, slug: text.match(/^slug:\s*(.+)$/m)?.[1]?.trim() };
});
const docsSlugs = new Set(docsFiles.map((d) => d.slug).filter(Boolean));

test('news posts use flat lowercase slugs and required frontmatter', () => {
  assert.ok(posts.length > 0, 'Expected at least one news post');
  for (const post of posts) {
    assert.match(post.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Invalid news slug: ${post.slug}`);
    assert.ok(post.title, `Missing title: ${post.rel}`);
    assert.ok(post.description, `Missing description: ${post.rel}`);
    assert.match(post.date ?? '', /^\d{4}-\d{2}-\d{2}$/, `Expected YYYY-MM-DD date in ${post.rel}`);
  }
  assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length, 'Duplicate news slugs');
});

test('at least one published news post exists', () => {
  assert.ok(publishedSlugs.size > 0, 'Expected at least one non-draft news post');
});

test('docs and news links to /news/* and /docs/* resolve to published pages', () => {
  const newsLinkRe = /\]\((\/news(?:\/[^)#?\s]+)?)(?:[#?][^)]*)?\)/g;
  const docsLinkRe = /\]\((\/docs(?:\/[^)#?\s]+)?)(?:[#?][^)]*)?\)/g;

  for (const file of [...docsFiles, ...posts]) {
    for (const match of file.text.matchAll(newsLinkRe)) {
      const target = match[1];
      if (target === '/news' || target === '/news/rss.xml') continue;
      const slug = target.slice('/news/'.length);
      assert.ok(publishedSlugs.has(slug), `Broken news link ${target} in ${file.path}`);
    }
  }

  for (const post of posts) {
    for (const match of post.text.matchAll(docsLinkRe)) {
      const slug = match[1].slice(1);
      assert.ok(docsSlugs.has(slug), `Broken docs link /${slug} in ${post.path}`);
    }
  }
});
