import { parsePost, publish } from './posts.js';

const files = import.meta.glob<string>('/src/posts/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

export const posts = publish(Object.entries(files).map(([path, text]) => parsePost(path, text)));
