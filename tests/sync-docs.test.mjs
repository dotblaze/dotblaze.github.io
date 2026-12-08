import assert from 'node:assert/strict';
import childProcess from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { convertMarkdown, parseSidebar, syncDocs, syncRemoteDocs } from '../scripts/sync-docs.mjs';

for (const failure of [undefined, 'clone', 'sparse-checkout']) {
  test(`remote sync cleans up and preserves existing docs on failure: ${failure ?? 'success'}`, t => {
    const root = mkdtempSync(join(tmpdir(), 'dotblaze-sync-test-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    mkdirSync(join(root, 'site/docs'), { recursive: true });
    writeFileSync(join(root, 'site/docs/installation.md'), 'Existing docs');
    let checkout;
    const git = t.mock.method(childProcess, 'execFileSync', (command, args) => {
      assert.equal(command, 'git');
      if (args[0] === 'clone') {
        checkout = args.at(-1);
        assert.deepEqual(args.slice(0, -1), [
          'clone', '--depth=1', '--filter=blob:none', '--sparse', '--branch', '1.x',
          'https://github.com/dotblaze/framework.git',
        ]);
        if (failure === 'clone') throw new Error('clone failed');
      } else {
        assert.deepEqual(args, ['-C', checkout, 'sparse-checkout', 'set', 'docs']);
        if (failure === 'sparse-checkout') throw new Error('sparse-checkout failed');
        mkdirSync(join(checkout, 'docs'), { recursive: true });
        writeFileSync(join(checkout, 'docs/documentation.md'), '- ## Start\n    - [Install](/docs/{{version}}/installation)\n');
        writeFileSync(join(checkout, 'docs/installation.md'), '# Installation\n');
      }
    });
    if (failure) {
      assert.throws(() => syncRemoteDocs(root), new RegExp(`${failure} failed`));
      assert.equal(readFileSync(join(root, 'site/docs/installation.md'), 'utf8'), 'Existing docs');
    } else {
      assert.equal(syncRemoteDocs(root), 3);
      assert.equal(readFileSync(join(root, 'site/docs/installation.md'), 'utf8'), convertMarkdown('# Installation\n'));
    }
    assert.equal(git.mock.callCount(), failure === 'clone' ? 1 : 2);
    assert.ok(!existsSync(dirname(checkout)));
  });
}

test('imports Laravel-style navigation and rejects malformed or empty sections', () => {
  const groups = parseSidebar('- ## Getting Started\n    - [Install](/docs/{{version}}/installation)\n');
  assert.deepEqual(groups, [{ text: 'Getting Started', collapsed: false, items: [{ text: 'Install', link: '/docs/installation' }] }]);
  assert.throws(() => parseSidebar('- ## Empty'), /non-empty/);
  assert.throws(() => parseSidebar('    - [Install](/docs/{{version}}/installation)'), /Unrecognized/);
});

test('indexes nested chapters and resumes at the correct parent', () => {
  const markdown = [
    '- ## Panel', '    - ### Tables', '        - #### Columns',
    '            - [Text column](/docs/{{version}}/text-column)',
    '        - [Actions](/docs/{{version}}/actions)',
    '    - ### Forms', '        - [Overview](/docs/{{version}}/forms)',
  ].join('\n');
  const [panel] = parseSidebar(markdown);
  const [tables, forms] = panel.items;
  assert.deepEqual(tables.items[0].items, [{ text: 'Text column', link: '/docs/text-column' }]);
  assert.equal(tables.items[1].link, '/docs/actions');
  assert.equal(forms.items[0].link, '/docs/forms');
  assert.throws(() => parseSidebar(markdown.replace('        - #### Columns', '        - #### Empty\n        - #### Columns')), /non-empty/);
});

test('preserves code examples while moving legacy anchors onto headings', () => {
  const code = '```html\n<a name="example"></a>\n## Example\n```\n~~~md\n<a name="another"></a>\n## Another\n~~~';
  const input = `<a name="stable-link"></a>\n\n## Renamed Heading\n\n[Next](models.md#queries)\n\n${code}`;
  const output = convertMarkdown(input);
  assert.ok(output.includes('## Renamed Heading {#stable-link}'));
  assert.ok(output.includes('[Next](models.md#queries)'));
  assert.ok(output.includes(code));
  assert.ok(output.startsWith('::: v-pre\n'));
});

test('unlinks paths outside the docs folder but keeps their labels and code', () => {
  const output = convertMarkdown('See [`A.cs`](../tests/A.cs) and [docs](models.md).\n```md\n[x](../src)\n```');
  assert.ok(output.includes('See `A.cs` and [docs](models.md).'));
  assert.ok(output.includes('[x](../src)'));
});

test('normalizes HTML image imports without changing fenced examples', () => {
  const picture = '<picture>\n  <source srcset="images/ui/avatar-dark.png">\n  <img src="images/ui/avatar.png" alt="Avatar">\n</picture>';
  const example = `\`\`\`html\n${picture}\n\`\`\``;
  const output = convertMarkdown(`${picture}\n${example}`);
  assert.ok(output.includes(picture.replaceAll('="images/', '="./images/')));
  assert.ok(output.includes(example));
});

test('preserves system-theme pictures and fenced examples', () => {
  const picture = '<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="images/ui/avatar-dark.png">\n  <img src="images/ui/avatar.png" alt="Avatar">\n</picture>';
  for (const fence of ['```', '~~~']) {
    const example = `${fence}html\n${picture}\n${fence}`;
    const output = convertMarkdown(`${picture}\n${example}\nAfter`);
    assert.ok(output.includes(picture.replaceAll('="images/', '="./images/')));
    assert.ok(output.includes(`${example}\nAfter`));
  }
});

test('preserves standalone and consecutive named anchors as link targets', () => {
  const input = '<a name="introduction"></a>\n\n<a name="complete-example"></a>\n\n## Complete Example\n\n<a name="note"></a>\nText';
  const output = convertMarkdown(input);
  assert.ok(output.includes('<a id="introduction"></a>'));
  assert.ok(output.includes('## Complete Example {#complete-example}'));
  assert.ok(output.includes('<a id="note"></a>\nText'));
});

test('sync removes stale pages and leaves the last import intact on invalid input', t => {
  const root = mkdtempSync(join(tmpdir(), 'dotblaze-docs-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, 'source');
  mkdirSync(source);
  writeFileSync(join(source, 'documentation.md'), '- ## Start\n    - [Install](/docs/{{version}}/installation)\n');
  writeFileSync(join(source, 'installation.md'), '# Installation\n');
  writeFileSync(join(source, 'old.md'), '# Old page\n');
  mkdirSync(join(source, 'images/ui'), { recursive: true });
  const image = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x00, 0xff]);
  writeFileSync(join(source, 'images/ui/avatar.png'), image);
  syncDocs(source, root);
  assert.ok(existsSync(join(root, 'site/docs/old.md')));
  assert.deepEqual(readFileSync(join(root, 'site/docs/images/ui/avatar.png')), image);
  rmSync(join(source, 'old.md'));
  rmSync(join(source, 'images'), { recursive: true });
  syncDocs(source, root);
  assert.ok(!existsSync(join(root, 'site/docs/old.md')));
  assert.ok(!existsSync(join(root, 'site/docs/images')));
  assert.ok(readFileSync(join(root, 'site/docs/documentation.md'), 'utf8').includes('(/docs/installation)'));
  rmSync(join(source, 'installation.md'));
  assert.throws(() => syncDocs(source, root), /Missing documentation page/);
  assert.equal(readFileSync(join(root, 'site/docs/installation.md'), 'utf8'), convertMarkdown('# Installation\n'));
});
