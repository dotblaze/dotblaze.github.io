export function syncPictureTheme(root, isDark, systemDark) {
  for (const source of root.querySelectorAll('.vp-doc picture > source')) {
    const media = source.dataset.themeMedia ?? source.getAttribute('media');
    if (media !== '(prefers-color-scheme: dark)' && media !== '(prefers-color-scheme: light)') continue;
    source.dataset.themeMedia = media;
    // Keep the system query unless the site's selected theme differs from it.
    source.media = isDark === systemDark ? media
      : isDark === (media === '(prefers-color-scheme: dark)') ? 'all' : 'not all';
  }
}
