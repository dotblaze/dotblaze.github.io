# DotBlaze website

**https://dotblaze.github.io** — a Tailwind CSS v4 landing page and VitePress documentation.

Documentation lives in the public `dotblaze/framework` repository. `npm run docs:sync` fetches its `docs/` folder from branch `1.x` and imports Markdown. GitHub Actions runs the same command, builds the website, and deploys only `.vitepress/dist` to GitHub Pages.

## Local development

Use Node.js 22 or later and Git:

```sh
npm ci
npm run docs:sync
npm run dev
```

Sync requires internet access, but no token or existing framework checkout. It uses a temporary sparse checkout and removes it afterward. Run `docs:sync` again to fetch the latest documentation. To import unpublished local changes instead, run `npm run docs:sync -- ../framework/docs`.

```sh
npm test
npm run build
npm run check
npm run preview
```

The importer derives the sidebar from `docs/documentation.md`, keeps relative Markdown links working, and converts the source's named anchors into stable heading IDs. VitePress provides search, syntax highlighting, code copying, mobile navigation, and previous/next links.

The Vite override uses the patched 6.4 release with VitePress 1.6; remove it when a stable VitePress release includes a patched Vite version directly.

## GitHub setup

### Website repository: `dotblaze/dotblaze.github.io`

1. Set **Settings → Pages → Source** to **GitHub Actions**.
2. Push the site to `main`, or run **Deploy website and documentation** from the Actions tab.

`docs:sync` fetches the public framework repository over HTTPS without a token; no `DOCS_READ_TOKEN` secret is needed. An existing `DOCS_READ_TOKEN` secret can be removed. The temporary source checkout is deleted after sync and generated Markdown is ignored by git; the Pages artifact contains the rendered public site.

### Framework repository: `dotblaze/framework`

To rebuild automatically when documentation changes:

1. Add the `website-docs.yml` workflow prepared in the framework's `.github/workflows/` folder.
2. Create a fine-grained token for **dotblaze/dotblaze.github.io** with **Actions: Read and write**.
3. Store it in the framework repository as **`WEBSITE_DEPLOY_TOKEN`**.
4. Push a change under `docs/` to `1.x`. The workflow dispatches the website's `deploy.yml`, which fetches the latest documentation from the framework's `1.x` branch.

Publish the website workflow before enabling the framework trigger. `WEBSITE_DEPLOY_TOKEN` is still required to dispatch a workflow in another repository, even when both repositories are public.

## Structure

| Path | Purpose |
| --- | --- |
| `.vitepress/theme/Home.vue` | Landing page, styled with Tailwind utilities. |
| `.vitepress/theme/style.css` | Shared red/neutral palette, landing page, and documentation styles. |
| `.vitepress/config.mjs` | Documentation theme, navigation, search, metadata. |
| `site/index.md` | Landing page entry. |
| `site/public/assets/` | Branding and social image. |
| `scripts/sync-docs.mjs` | Markdown import and sidebar generation. |
| `site/docs/`, `.vitepress/sidebar.json` | Generated files; do not edit or commit. |
| `.github/workflows/deploy.yml` | Documentation sync, build, and Pages deployment. |

The quickstart currently follows the source-installation flow documented by the framework. Update the landing page when the public package installation flow becomes available.

The landing page and docs share VitePress navigation, local search, and light/dark appearance. The active documentation section expands automatically. `site/public/assets/banner.png` is the 1280×640 social-preview export of `banner.svg`; regenerate it when the banner changes.
