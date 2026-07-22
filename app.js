import { registerRoute, startRouter } from './router.js';
import { renderHome, renderUsers, renderUserDetail, renderPosts } from './pages.js';

registerRoute('/', renderHome);
registerRoute('/users', renderUsers);
registerRoute('/users/:id', renderUserDetail);
registerRoute('/posts', renderPosts);

startRouter();
