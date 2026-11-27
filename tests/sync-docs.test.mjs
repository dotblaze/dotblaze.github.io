import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { convertMarkdown, parseSidebar, syncDocs } from '../scripts/sync-docs.mjs';

test('imports Laravel-style navigation and rejects malformed or empty sections', () => {
  const groups = parseSidebar('- ## Getting Started\n    - [Install](/docs/{{version}}/installation)\n');
  assert.deepEqual(groups, [{ text: 'Getting Started', collapsed: false, items: [{ text: 'Install', link: '/docs/installation' }] }]);
  assert.throws(() => parseSidebar('- ## Empty'), /non-empty/);
  assert.throws(() => parseSidebar('    - [Install](/docs/{{version}}/installation)'), /Unrecognized/);
});

test('preserves code examples while moving legacy anchors onto headings', () => {
  const code = '```html\n<a name="example"></a>\n## Example\n```\n~~~md\n<a name="another"></a>\n## Another\n~~~';
  const input = `<a name="stable-link"></a>\n\n## Renamed Heading\n\n[Next](models.md#queries)\n\n${code}`;
  const output = convertMarkdown(input);
  assert.ok(output.includes('## Renamed Heading {#stable-link}'));
  assert.ok(output.includes('[Next](models.md#queries)'));
  assert.ok(output.includes(code));
  assert.ok(output.startsWith('::: v-pre\n'));
  assert.throws(() => convertMarkdown('<a name="orphan"></a>\nText'), /precede a heading/);
});

test('sync removes stale pages and leaves the last import intact on invalid input', t => {
  const root = mkdtempSync(join(tmpdir(), 'dotblaze-docs-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, 'source');
  mkdirSync(source);
  writeFileSync(join(source, 'documentation.md'), '- ## Start\n    - [Install](/docs/{{version}}/installation)\n');
  writeFileSync(join(source, 'installation.md'), '# Installation\n');
  writeFileSync(join(source, 'old.md'), '# Old page\n');
  syncDocs(source, root);
  assert.ok(existsSync(join(root, 'site/docs/old.md')));
  rmSync(join(source, 'old.md'));
  syncDocs(source, root);
  assert.ok(!existsSync(join(root, 'site/docs/old.md')));
  assert.ok(readFileSync(join(root, 'site/docs/documentation.md'), 'utf8').includes('(/docs/installation)'));
  rmSync(join(source, 'installation.md'));
  assert.throws(() => syncDocs(source, root), /Missing documentation page/);
  assert.equal(readFileSync(join(root, 'site/docs/installation.md'), 'utf8'), convertMarkdown('# Installation\n'));
});
