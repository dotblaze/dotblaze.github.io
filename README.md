# DotBlaze website

**https://dotblaze.github.io** — a Tailwind CSS v4 landing page and VitePress documentation.

Documentation lives in the private `dotblaze/framework` repository. GitHub Actions checks out its `docs/` folder, imports Markdown, builds the website, and deploys only `.vitepress/dist` to GitHub Pages.

## Local development

Use Node.js 22 or later and a local checkout of the framework:

```sh
npm ci
npm run docs:sync -- ../framework/docs
npm run dev
```

Pass the actual path to your framework's `docs` folder. Run `docs:sync` again after editing source documentation.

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
2. Create a fine-grained personal access token with resource owner **dotblaze**, access to **dotblaze/framework**, and **Contents: Read-only**.
3. Store it as the website repository's Actions secret **`DOCS_READ_TOKEN`**. If the organization requires token approval, approve it before running the workflow.
4. Push the site to `main`, or run **Deploy website and documentation** from the Actions tab.

The default `GITHUB_TOKEN` cannot read a different private repository. The read token is used only in the checkout step, with credential persistence disabled. The private checkout and generated Markdown are ignored by git; the Pages artifact contains the rendered public site.

### Framework repository: `dotblaze/framework`

To rebuild automatically when documentation changes:

1. Add the `website-docs.yml` workflow prepared in the framework's `.github/workflows/` folder.
2. Create a fine-grained token for **dotblaze/dotblaze.github.io** with **Actions: Read and write**.
3. Store it in the framework repository as **`WEBSITE_DEPLOY_TOKEN`**.
4. Push a change under `docs/` to `main`. The workflow dispatches the website's `deploy.yml`, which fetches the latest documentation from the framework's `main` branch.

Publish the website workflow before enabling the framework trigger. The framework stays private; the contents of its `docs/` folder become public documentation on the website.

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
| `.github/workflows/deploy.yml` | Private checkout, build, and Pages deployment. |

The quickstart currently follows the source-installation flow documented by the framework. Update the landing page when the public package installation flow becomes available.

The landing page and docs share VitePress navigation, local search, and light/dark appearance. The active documentation section expands automatically. `site/public/assets/banner.png` is the 1280×640 social-preview export of `banner.svg`; regenerate it when the banner changes.
