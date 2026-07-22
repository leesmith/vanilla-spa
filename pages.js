const API_BASE = 'https://jsonplaceholder.typicode.com';

// Small reusable "component" — just a function returning an HTML string
function UserCard(user) {
  return `
    <a class="card-link" href="/users/${user.id}" data-link>
      <div class="card">
        <h3>${user.name} <span class="badge">@${user.username}</span></h3>
        <p>${user.email} — ${user.company.name}</p>
      </div>
    </a>
  `;
}

function PostCard(post) {
  return `
    <div class="card">
      <h3>${post.title}</h3>
      <p>${post.body.slice(0, 100)}...</p>
    </div>
  `;
}

export async function renderHome(app) {
  app.innerHTML = `
    <h1>Vanilla SPA Demo</h1>
    <p>This page, the Users list, and the Posts list are all plain HTML/CSS/JS —
    no framework, no build step. Data below is fetched live from a public API
    on every page load.</p>
    <p class="state-msg">Try navigating to Users or Posts, then use your browser's back button.</p>
  `;
}

export async function renderUsers(app) {
  app.innerHTML = `<h1>Users</h1><p class="state-msg">Loading users…</p>`;

  const res = await fetch(`${API_BASE}/users`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const users = await res.json();

  app.innerHTML = `
    <h1>Users</h1>
    <div class="grid">
      ${users.map(UserCard).join('')}
    </div>
  `;
}

export async function renderUserDetail(app, params) {
  app.innerHTML = `<p class="state-msg">Loading user…</p>`;

  const res = await fetch(`${API_BASE}/users/${params.id}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const user = await res.json();

  app.innerHTML = `
    <a href="/users" data-link>&larr; Back to users</a>
    <h1>${user.name}</h1>
    <div class="card">
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Company:</strong> ${user.company.name}</p>
      <p><strong>City:</strong> ${user.address.city}</p>
    </div>
  `;
}

export async function renderPosts(app) {
  app.innerHTML = `<h1>Posts</h1><p class="state-msg">Loading posts…</p>`;

  const res = await fetch(`${API_BASE}/posts?_limit=12`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const posts = await res.json();

  app.innerHTML = `
    <h1>Posts</h1>
    <div class="grid">
      ${posts.map(PostCard).join('')}
    </div>
  `;
}
