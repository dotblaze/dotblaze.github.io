import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitepress';
import tailwindcss from '@tailwindcss/vite';

const sidebar = JSON.parse(readFileSync(new URL('./sidebar.json', import.meta.url), 'utf8'));

export default defineConfig({
  title: 'DotBlaze',
  description: 'A Laravel-style full-stack framework on ASP.NET Core. Familiar conventions, expressive C#, and the tools to build your next application.',
  srcDir: 'site',
  cleanUrls: true,
  appearance: 'dark',
  sitemap: { hostname: 'https://dotblaze.github.io' },
  head: [
    ['meta', { name: 'theme-color', content: '#0f1115' }],
    ['link', { rel: 'icon', href: '/assets/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', href: '/assets/logo-icon.svg', type: 'image/svg+xml' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'DotBlaze' }],
    ['meta', { property: 'og:image', content: 'https://dotblaze.github.io/assets/social.png' }],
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
      { text: 'Home', link: '/' },
      { text: 'Documentation', link: '/docs/installation', activeMatch: '/docs/' },
      { text: 'Laravel comparison', link: '/docs/compare-with-laravel' },
    ],
    sidebar: { '/docs/': sidebar },
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous', next: 'Next' },
    footer: { message: 'Built on ASP.NET Core. Inspired by Laravel.' },
  },
  vite: { plugins: [tailwindcss()] },
});
