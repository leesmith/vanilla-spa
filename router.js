// A router table maps a path to an async render function.
// Each render function owns fetching its own data and injecting HTML.
const routes = {};

export function registerRoute(path, handler) {
  routes[path] = handler;
}

function matchRoute(path) {
  // exact match first
  if (routes[path]) return { handler: routes[path], params: {} };

  // simple dynamic segment support: /users/:id
  for (const routePath of Object.keys(routes)) {
    const routeParts = routePath.split('/').filter(Boolean);
    const pathParts = path.split('/').filter(Boolean);
    if (routeParts.length !== pathParts.length) continue;

    const params = {};
    const isMatch = routeParts.every((part, i) => {
      if (part.startsWith(':')) {
        params[part.slice(1)] = pathParts[i];
        return true;
      }
      return part === pathParts[i];
    });

    if (isMatch) return { handler: routes[routePath], params };
  }

  return null;
}

async function render(path) {
  const app = document.getElementById('app');
  const match = matchRoute(path);

  if (!match) {
    app.innerHTML = `<h1>404</h1><p class="state-msg">No page found for "${path}".</p>`;
    return;
  }

  try {
    await match.handler(app, match.params);
  } catch (err) {
    console.error(err);
    app.innerHTML = `<p class="state-msg error">Something went wrong loading this page.</p>`;
  }
}

export function navigate(path, { replace = false } = {}) {
  if (replace) {
    history.replaceState({}, '', path);
  } else {
    history.pushState({}, '', path);
  }
  render(path);
}

export function startRouter() {
  // Intercept clicks on internal links so the browser doesn't do a full reload
  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-link]');
    if (!link) return;
    e.preventDefault();
    const path = link.getAttribute('href');
    if (path !== location.pathname) navigate(path);
  });

  // Handle browser back/forward buttons
  window.addEventListener('popstate', () => render(location.pathname));

  // Initial render on page load
  render(location.pathname);
}
