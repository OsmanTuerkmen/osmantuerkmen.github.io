# Osman Türkmen · Personal Website

An initial English portfolio template for GitHub Pages. Built with static HTML, CSS and JavaScript; no build step or installation required.

## Editing the content

- index.html: copy, projects, experience, contact details and metadata.
- styles.css: colors in :root, typography, layout and responsive styles.
- script.js: the current year, the scroll-in reveal of sections and the nav highlight for the section in view.
- i18n.js: the EN/DE language switch. English text stays in index.html; the German translations live in the `de` table, keyed by each element's `data-i18n` (text) or `data-i18n-attr` (attributes such as `aria-label` or `alt`). English is always the default; a visitor who switches to German sees German again on their next visit.
- favicon.svg: browser-tab monogram.
- assets/osman-tuerkmen.jpg: portrait shown in the hero (square crop).
- assets/logos/: locally hosted employer logos; see [logo sources](assets/logos/SOURCES.md).

The biography, project descriptions and links are based on [OsmanTuerkmen’s public profile README](https://github.com/OsmanTuerkmen/OsmanTuerkmen), retrieved on December 10, 2026. Please review the wording and confirm that the information is current before final publication. Project visuals are illustrations, not screenshots. The website does not load external fonts, analytics services or cookies.

## Preview

Open index.html directly in a browser. The website also works without JavaScript; all navigation links remain visible in that case.

## Hosting

The site is published with GitHub Pages from the **main** branch, **/ (root)** folder, at https://osmantuerkmen.github.io/. Every push to main redeploys it within a minute or two (see the **Actions** tab).

The repository is named `osmantuerkmen.github.io`, which is why the site is served at the root address instead of a subpath.

[GitHub documentation on publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
