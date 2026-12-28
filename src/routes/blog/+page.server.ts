import { posts } from '#lib/services/posts.server.js';

export const load = () => ({
	posts: posts.map(({ slug, title, date, summary }) => ({ slug, title, date, summary }))
});
