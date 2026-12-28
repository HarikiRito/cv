import { error } from '@sveltejs/kit';
import { posts } from '#lib/services/posts.server.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => posts.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const post = posts.find(({ slug }) => slug === params.slug);
	if (!post) error(404, 'There is no post here');
	return { post };
};
