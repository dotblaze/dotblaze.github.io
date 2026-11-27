import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve('.vitepress/dist');
const files = readdirSync(root, { recursive: true }).filter(file => file.endsWith('.html'));
const pages = new Map(files.map(file => [resolve(root, file), readFileSync(join(root, file), 'utf8')]));
assert.ok(pages.size > 2, 'Build the landing page and documentation first.');
const ids = new Map([...pages].map(([path, html]) => [path, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))]));
const failures = [];
let checked = 0;

for (const [path, html] of pages) {
  const relative = path.slice(root.length).replaceAll('\\', '/');
  const base = new URL(relative, 'https://dotblaze.github.io');
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), base);
    if (url.origin !== base.origin) continue;
    const pathname = decodeURIComponent(url.pathname);
    const target = resolve(root, '.' + pathname);
    const resolved = [target, `${target}.html`, join(target, 'index.html')].find(file => pages.has(file)) ?? target;
    if (!existsSync(resolved)) {
      failures.push(`${relative}: missing ${url.pathname}`);
    } else if (url.hash && ids.has(resolved) && !ids.get(resolved).has(decodeURIComponent(url.hash.slice(1)))) {
      failures.push(`${relative}: missing anchor ${url.pathname}${url.hash}`);
    }
    checked++;
  }
}

assert.equal(failures.length, 0, failures.join('\n'));
console.log(`Verified ${checked} internal links and anchors across ${pages.size} built pages.`);
