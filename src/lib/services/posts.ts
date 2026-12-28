import { marked } from 'marked';

export interface Post {
	slug: string;
	title: string;
	/** YYYY-MM-DD */
	date: string;
	summary: string;
	draft: boolean;
	html: string;
}

/** Turns one Markdown file with a `key: value` header into a post. Throws so a broken post fails the build. */
export function parsePost(path: string, source: string): Post {
	const slug = path.split('/').at(-1)?.replace(/\.md$/, '') ?? '';
	const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
	if (!match) throw new Error(`${path}: the file must start with a --- header`);
	const [, header = '', body = ''] = match;
	const fields = new Map(
		header.split(/\r?\n/).map((line) => {
			const colon = line.indexOf(':');
			return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()] as const;
		})
	);
	const required = (name: string) => {
		const value = fields.get(name);
		if (!value) throw new Error(`${path}: missing "${name}" in the header`);
		return value;
	};
	const date = required('date');
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)))
		throw new Error(`${path}: date must look like 2026-12-28`);
	return {
		slug,
		title: required('title'),
		date,
		summary: required('summary'),
		draft: fields.get('draft') === 'true',
		html: marked.parse(body, { async: false })
	};
}

/** Published posts, newest first. */
export const publish = (posts: Post[]) =>
	posts.filter((post) => !post.draft).toSorted((a, b) => b.date.localeCompare(a.date));

export const formatDate = (date: string) =>
	new Date(date).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
