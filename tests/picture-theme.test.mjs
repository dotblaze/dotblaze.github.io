import assert from 'node:assert/strict';
import test from 'node:test';
import { syncPictureTheme } from '../.vitepress/theme/picture-theme.mjs';

test('pictures follow system preference with a manual site-theme override', () => {
  const sources = ['(prefers-color-scheme: dark)', '(prefers-color-scheme: light)', '(min-width: 800px)']
    .map(media => ({ media, dataset: {}, getAttribute() { return this.media; } }));
  const root = { querySelectorAll: () => sources };
  for (const [site, system, dark, light] of [
    [true, true, '(prefers-color-scheme: dark)', '(prefers-color-scheme: light)'],
    [false, true, 'not all', 'all'],
    [true, false, 'all', 'not all'],
    [false, false, '(prefers-color-scheme: dark)', '(prefers-color-scheme: light)'],
  ]) {
    syncPictureTheme(root, site, system);
    assert.deepEqual(sources.map(source => source.media), [dark, light, '(min-width: 800px)']);
  }
});
