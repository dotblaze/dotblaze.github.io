import childProcess from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function parseSidebar(markdown) {
  const groups = [];
  const parents = [];
  const sections = [];
  for (const line of markdown.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const depth = line.match(/^ */)[0].length / 4;
    const heading = line.trimStart().match(/^- (#{2,6}) (.+)$/);
    const link = line.trimStart().match(/^- \[([^\]]+)\]\(\/docs\/\{\{version\}\}\/([a-z0-9-]+)\)$/);
    if (!Number.isInteger(depth) || depth > parents.length) throw new Error(`Unrecognized documentation navigation: ${line}`);
    parents.length = depth;
    const siblings = depth ? parents.at(-1).items : groups;
    if (heading && heading[1].length === depth + 2) {
      const group = { text: heading[2], collapsed: depth > 0, items: [] };
      siblings.push(group);
      parents.push(group);
      sections.push(group);
    } else if (link && depth) {
      siblings.push({ text: link[1], link: `/docs/${link[2]}` });
    } else {
      throw new Error(`Unrecognized documentation navigation: ${line}`);
    }
  }
  if (!groups.length || sections.some(group => !group.items.length)) {
    throw new Error('Documentation navigation must contain non-empty groups.');
  }
  return groups;
}

export function convertMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let fence;
  for (let i = 0; i < lines.length; i++) {
    const marker = lines[i].match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = undefined;
      continue;
    }
    if (marker) {
      fence = marker[1];
      continue;
    }
    // Make HTML image paths explicit relative imports for Vite's asset handling.
    lines[i] = lines[i].replace(/(\b(?:src|srcset)=["'])images\//g, '$1./images/');
    // Links above docs/ target files not imported into the site; keep the label, drop the dead link.
    lines[i] = lines[i].replace(/\[([^\]]+)\]\(\.\.\/[^)]*\)/g, '$1');
    const anchor = lines[i].match(/^<a name="([\w-]+)"><\/a>$/);
    if (!anchor) continue;
    let next = i + 1;
    while (next < lines.length && !lines[next].trim()) next++;
    if (!/^#{1,6} .+/.test(lines[next] ?? '')) {
      lines[i] = `<a id="${anchor[1]}"></a>`;
      continue;
    }
    // Use one heading ID for source links, the outline, and client-side navigation.
    lines[i] = '';
    lines[next] += ` {#${anchor[1]}}`;
  }
  // Blade expressions are documentation, not Vue template expressions.
  return `::: v-pre\n${lines.join('\n')}\n:::\n`;
}

export function syncDocs(source, root) {
  const destination = join(root, 'site/docs');
  if (resolve(source) === resolve(destination)) throw new Error('Use the framework docs as the source, not the generated site/docs folder.');
  const sidebar = parseSidebar(readFileSync(join(source, 'documentation.md'), 'utf8'));
  // shortcut: Markdown pages are flat; extend the importer when they gain subfolders.
  const pages = new Map(readdirSync(source).filter(file => file.endsWith('.md')).map(file => [
    // Some Windows checkouts retain README.md for the tracked readme.md page.
    file.toLowerCase() === 'readme.md' ? 'readme.md' : file, convertMarkdown(readFileSync(join(source, file), 'utf8')),
  ]));
  function renderContents(items, level) {
    return items.map(item => {
      if (item.items) return `\n${'#'.repeat(level)} ${item.text}\n\n${renderContents(item.items, level + 1)}\n`;
      if (!pages.has(`${item.link.slice('/docs/'.length)}.md`)) throw new Error(`Missing documentation page: ${item.link}`);
      return `- [${item.text}](${item.link})`;
    }).join('\n');
  }
  pages.set('documentation.md', '# Documentation\n' + renderContents(sidebar, 2) + '\n');
  if (!pages.has('installation.md')) throw new Error('The installation page is required.');
  pages.set('index.md', '# DotBlaze Documentation\n\nStart with [Installation](installation.md), or browse the [full documentation](documentation.md).\n');

  // Validate and read everything before replacing the disposable generated content.
  rmSync(destination, { recursive: true, force: true });
  mkdirSync(destination, { recursive: true });
  for (const [file, content] of pages) writeFileSync(join(destination, file), content);
  const images = join(source, 'images');
  if (existsSync(images)) cpSync(images, join(destination, 'images'), { recursive: true });
  const sidebarPath = join(root, '.vitepress/sidebar.json');
  mkdirSync(dirname(sidebarPath), { recursive: true });
  writeFileSync(sidebarPath, JSON.stringify(sidebar, null, 2) + '\n');
  return pages.size;
}

export function syncRemoteDocs(root) {
  const temporary = mkdtempSync(join(tmpdir(), 'dotblaze-framework-'));
  const checkout = join(temporary, 'framework');
  try {
    childProcess.execFileSync('git', [
      'clone', '--depth=1', '--filter=blob:none', '--sparse', '--branch', '1.x',
      'https://github.com/dotblaze/framework.git', checkout,
    ], { stdio: 'inherit' });
    childProcess.execFileSync('git', ['-C', checkout, 'sparse-checkout', 'set', 'docs'], { stdio: 'inherit' });
    return syncDocs(join(checkout, 'docs'), root);
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const count = process.argv[2]
      ? syncDocs(resolve(process.argv[2]), process.cwd())
      : syncRemoteDocs(process.cwd());
    console.log(`Imported ${count} documentation pages`);
  } catch (error) {
    console.error(`Docs import failed: ${error.message}`);
    process.exitCode = 1;
  }
}
