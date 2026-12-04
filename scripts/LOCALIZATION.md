# Localization

The Vite build creates static HTML for each route and locale, including a sitemap and page-level metadata. Locale URLs follow the pattern `/fr/about/`. Legacy unprefixed URLs remain accessible and use the browser or saved preference. The Cloudflare worker supplies country information as a fallback through `/__locale`; static hosts can serve the same build without the worker.

Each JSON file in `src/locales/` is a published catalog. The language menu and localized build pages discover these files automatically. Names, official account numbers and links remain in shared profile data. Imported image and newspaper content stays in its original language.

## Updating or adding a language

1. Run `npm run locales:extract -- source.json` to export the English catalog, including the copy used by the existing pages and metadata.
2. Populate a locale catalog with the same keys, arrays and `{{placeholders}}`. For offline drafts, run `python scripts/generate-locales.py MODEL_DIRECTORY source.json src/locales fr` with Python, CTranslate2, SentencePiece and local M2M100 weights. Existing catalog entries are reused.
3. Review the translation before publishing, especially financial details, legal terms and form instructions. Review longer text on mobile and RTL layouts where applicable.
4. Run `npm run build` to regenerate the localized HTML and sitemap.

An authorized translation provider can generate the same catalog shape at build time. Visitors load only the English fallback and active catalog, with no translation provider credentials or requests in the browser.
