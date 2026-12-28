import { describe, expect, it } from 'vitest';
import { formatDate, parsePost, publish } from './posts.js';

const file = (header: string, body = 'Hello **there**') => `---\n${header}\n---\n${body}`;
const valid = 'title: First: a start\ndate: 2026-12-28\nsummary: Short';

describe('parsePost', () => {
	it('reads the header, keeps colons in values and renders Markdown', () => {
		const post = parsePost('/src/posts/first.md', file(valid));
		expect(post).toMatchObject({ slug: 'first', title: 'First: a start', draft: false });
		expect(post.html).toContain('<strong>there</strong>');
	});

	it('names the file and the problem when a post is broken', () => {
		expect(() => parsePost('a.md', 'no header')).toThrow('a.md');
		expect(() => parsePost('a.md', file('title: A\ndate: 2026-12-28'))).toThrow('summary');
		expect(() => parsePost('a.md', file('title: A\ndate: 28/12/2026\nsummary: B'))).toThrow('date');
	});
});

describe('publish', () => {
	it('hides drafts and puts the newest first', () => {
		const post = (slug: string, date: string, extra = '') =>
			parsePost(`${slug}.md`, file(`title: T\ndate: ${date}\nsummary: S${extra}`));
		const list = publish([
			post('old', '2026-01-01'),
			post('hidden', '2026-06-01', '\ndraft: true'),
			post('new', '2026-12-01')
		]);
		expect(list.map(({ slug }) => slug)).toEqual(['new', 'old']);
	});
});

it('formats dates the same in every time zone', () => {
	expect(formatDate('2026-12-28')).toBe('28 December 2026');
});
