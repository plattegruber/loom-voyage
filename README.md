# Loom

An illustrated field guide to the Jovian fleet at [loom.voyage](https://loom.voyage/).

The landing page lives at `/`. The field guide starts at `/wiki/` and existing article URLs stay under `/wiki/<id>/`. The development blog at `/blog/` links to the illustrated asset diaries. Legacy links to `/#fleet` and `/#life` open the corresponding wiki sections.

## Run locally

Use Node.js 24.22.3 or a compatible newer LTS version.

```sh
npm ci
npm run dev
```

Run `npm run build` before publishing. Astro generates the site in `dist/`, then `scripts/check.mjs` checks internal links, page fragments, duplicate IDs, missing media and file sizes. Use `npm run preview` to try the built site.

## Edit the wiki

Each JSON file in [src/content](src/content) is one article. The site generates the fleet index, article URLs, category filters, search, gallery, film library and sitemap from these entries. Edits to the original offline SpaceSim library do not automatically sync.

1. Copy [lantern.json](src/content/lantern.json) for a simple entry. Give it a unique lowercase `id` and name the file after it. Its address will be `/wiki/your-id/`.
2. Put web images in `public/media/your-id/`. Use paths such as `/media/your-id/cover.webp` in the JSON. Include alt text, a cover, a wide thumbnail and any section images. Keep individual files below 25 MiB.
3. Fill in the facts and sections. Use an empty array for unused plans. For a silent motion study, put an MP4 in `public/films/` and add a section with `"kind": "film"`. Otherwise set `film` to null and omit the film section.
4. Set `related` to other entries' IDs. Titles and optional aliases in the body automatically link to their entries. Keep section headings unique within each article.
5. Use [src/wiki.js](src/wiki.js) to adjust ordering and [src/pages/index.astro](src/pages/index.astro) to change featured entries. Specialized studies live in [Register.astro](src/components/Register.astro) and the [article template](src/pages/wiki/%5Bid%5D.astro).

For a longer illustrated article, see [Dredger](src/content/dredger.json). Its film section has a custom `poster`. The entry’s optional `chapters` use zero-based frame numbers in the exported 24 fps film. Add a `clip` with `src` and `label` to a section to open a supporting film in the media viewer.

## Publish

Cloudflare Pages project `loom-voyage` tracks `main` through its GitHub integration. Each push to that branch runs `npm run build` at the repository root and publishes `dist/` to [loom.voyage](https://loom.voyage/). A local commit stays local until pushed. Preview builds for other branches are disabled.

Commit just the intended changes. The repository is public. Keep tokens, Blender masters, production archives and 4K exports out of Git.
