# Default 401/403/404 styles stay active after leaving the page (cacheComponents)

issue: https://github.com/vercel/next.js/issues/103767

1. `npm install && npm run build && npm start`
2. Open http://localhost:3000
3. Click "Missing" (a page that calls `notFound()`)
4. Click "Home"

The background should be beige again. It stays black in dark mode, or white in light mode.
With `cacheComponents: false` in `next.config.ts` it goes back to beige.

The same happens with "Forbidden" (`forbidden()`, 403) and "Unauthorized" (`unauthorized()`, 401). Reload Home before trying each one, so leftover styles from the last page don't affect the result.
