import { posts } from '#lib/services/posts.server.js';
import type { RequestHandler } from './$types';

export const prerender = true;

const xml = (text: string) =>
	text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const GET: RequestHandler = ({ url }) => {
	const items = posts.map((post) => {
		const link = `${url.origin}/blog/${post.slug}`;
		return `<item><title>${xml(post.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(post.date).toUTCString()}</pubDate><description>${xml(post.summary)}</description></item>`;
	});
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Hariki's blog</title><link>${url.origin}/blog</link><description>Notes on building software and working with AI agents.</description>${items.join('')}</channel></rss>`,
		{ headers: { 'content-type': 'application/rss+xml' } }
	);
};
