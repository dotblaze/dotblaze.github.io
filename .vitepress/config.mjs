import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitepress';
import tailwindcss from '@tailwindcss/vite';

const sidebar = JSON.parse(readFileSync(new URL('./sidebar.json', import.meta.url), 'utf8'));

export default defineConfig({
  title: 'DotBlaze',
  description: 'A Laravel-style full-stack framework on ASP.NET Core. Familiar conventions, expressive C#, and the tools to build your next application.',
  srcDir: 'site',
  cleanUrls: true,
  appearance: true,
  sitemap: { hostname: 'https://dotblaze.github.io' },
  head: [
    ['meta', { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#18181b', media: '(prefers-color-scheme: dark)' }],
    ['link', { rel: 'icon', href: '/assets/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', href: '/assets/logo-icon.svg', type: 'image/svg+xml' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'DotBlaze' }],
    ['meta', { property: 'og:image', content: 'https://dotblaze.github.io/assets/banner.png' }],
    ['meta', { property: 'og:image:width', content: '1280' }],
    ['meta', { property: 'og:image:height', content: '640' }],
    ['meta', { property: 'og:image:alt', content: 'DotBlaze — a Laravel-style full-stack framework for ASP.NET Core' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  transformHead({ pageData }) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
    const url = `https://dotblaze.github.io/${path}`;
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: `${pageData.title} | DotBlaze` }],
      ['meta', { property: 'og:description', content: pageData.description }],
    ];
  },
  themeConfig: {
    logo: { src: '/assets/logo-icon.svg', alt: '' },
    nav: [
      { text: 'Framework', link: '/#features', activeMatch: '^/$' },
      { text: 'Starter kit', link: '/starter-kit' },
      { text: 'UI Kit', link: '/docs/ui' },
      { text: 'Documentation', link: '/docs/installation', activeMatch: '^/docs/(?!(?:compare-with-laravel|ui)(?:/|$))' },
      // { text: 'Laravel comparison', link: '/docs/compare-with-laravel' },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/dotblaze/framework' }],
    sidebar: { '/docs/': sidebar.map(group => ({ ...group, collapsed: true })) },
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous', next: 'Next' },
  },
  vite: { plugins: [tailwindcss()] },
});
