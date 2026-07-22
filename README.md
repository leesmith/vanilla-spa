# Vanilla SPA Demo

A tiny Nuxt-like site using only plain HTML/CSS/JS — no framework, no build step.

## Structure

```
index.html        Single shell page; router injects content into <main id="app">
css/style.css     Plain CSS
js/router.js      ~50 lines: matches paths to render functions, handles back/forward
js/pages.js       "Pages" — each is an async function that fetches data and renders it
js/app.js         Registers routes, starts the router
_redirects        Netlify: routes all paths back to index.html (SPA fallback)
vercel.json       Same idea, for Vercel
```

## Run it locally

Any static file server works — ES modules require http(s), not file://:

```
npx serve .
# or
python3 -m http.server 8000
```

Then visit http://localhost:8000 (or whatever port) and click around Home / Users / Posts.
Each page fetches live data from jsonplaceholder.typicode.com on load, the same way
Nuxt's `asyncData`/`useFetch` would.

## Why the _redirects / vercel.json files matter

Because routing happens in JavaScript (`history.pushState`), a hard refresh on
`/users` or a direct link to it will ask the *server* for `/users`, which doesn't
exist as a file. The redirect rule tells the host "serve index.html for any path,
and let the client-side router take it from there." Without this, only `/` will
work on refresh.

## Extending this

- **More pages**: add a render function in `pages.js`, then `registerRoute('/path', fn)` in `app.js`.
- **Shared layout pieces** (nav, footer): already just static HTML in `index.html`;
  for anything dynamic, write a function that returns a string and call it from
  any page.
- **State shared across pages** (e.g. a logged-in user): a plain JS module with
  an exported object works fine at this scale — import it wherever needed.
- **SEO / fast first paint**: this SPA approach renders content client-side, so a
  crawler or slow connection sees a blank shell briefly. If that matters, prerender
  each route at build time into its own static HTML file with fetched data baked in
  (a ~30 line Node script using the same fetch calls), and ship those instead of
  (or alongside) this dynamic version.
