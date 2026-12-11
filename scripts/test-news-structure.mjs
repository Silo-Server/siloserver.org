import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import test from 'node:test';
import { parse as parseYaml } from 'yaml';

const newsDir = fileURLToPath(new URL('../src/content/news/', import.meta.url));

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
  const data = parseYaml(match[1]);
  assert.ok(data && typeof data === 'object', `Invalid frontmatter YAML: ${filePath}`);
  return data;
}

function assertIsoCalendarDate(value, label) {
  assert.equal(typeof value, 'string', `Expected YYYY-MM-DD date string in ${label}`);
  assert.match(value, /^\d{4}-\d{2}-\d{2}$/, `Expected YYYY-MM-DD date in ${label}`);
  const parsed = new Date(`${value}T00:00:00Z`);
  assert.ok(
    !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value,
    `Invalid calendar date ${value} in ${label}`,
  );
}

const posts = collectMarkdown(newsDir).map((path) => {
  const text = readFileSync(path, 'utf8');
  const rel = path.slice(newsDir.length).replace(/\\/g, '/');
  const slug = rel.replace(/\.mdx?$/, '');
  return { path, rel, slug, data: parseFrontmatter(text, path) };
});

test('news posts use flat lowercase slugs and valid frontmatter', () => {
  assert.ok(posts.length > 0, 'Expected at least one news post');
  for (const post of posts) {
    assert.match(post.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Invalid news slug: ${post.slug}`);
    assert.equal(post.data.slug, undefined, `Use the filename instead of a frontmatter slug in ${post.rel}`);
    assert.equal(typeof post.data.title, 'string', `Missing title: ${post.rel}`);
    assert.ok(post.data.title.trim().length > 0, `Empty title: ${post.rel}`);
    assert.equal(typeof post.data.description, 'string', `Missing description: ${post.rel}`);
    assert.ok(post.data.description.trim().length > 0, `Empty description: ${post.rel}`);
    assertIsoCalendarDate(post.data.date, post.rel);
    if (post.data.updated !== undefined) assertIsoCalendarDate(post.data.updated, post.rel);
    if (post.data.draft !== undefined) {
      assert.equal(typeof post.data.draft, 'boolean', `Expected boolean draft flag in ${post.rel}`);
    }
  }
  assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length, 'Duplicate news slugs');
});

test('at least one published news post exists', () => {
  assert.ok(posts.some((p) => p.data.draft !== true), 'Expected at least one non-draft news post');
});
