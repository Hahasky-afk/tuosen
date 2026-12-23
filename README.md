# Tuosen Apparel · production

This branch preserves the deployed static site and Cloudflare Pages Functions.
The Astro project on main predates this release and does not generate these pages.

Edit the HTML, CSS, JavaScript, product data and media in public/ directly.
Check all localized pages when changing shared product information.
The catalog contains 62 styles and 160 color variants with 480 studio views.
TS-056 follows TS-050 without forcing a new row.

Use Node.js 22. No package installation is needed.

    npm test
    npm run build
    python3 -m http.server 8080 --bind 127.0.0.1 --directory dist

The build replaces dist/ with a byte-for-byte copy of public/. Static preview
does not run the inquiry API. For Cloudflare Pages use dist as the output
directory and keep functions/ at the project root. Configure credentials only
in the Pages environment. Never commit local credentials or Wrangler state.
