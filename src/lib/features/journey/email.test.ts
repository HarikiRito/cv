import { expect, it } from 'vitest';
import { emailLink } from './email.js';

it('keeps special characters of the message intact', () => {
	const link = emailLink('me@example.com', 'An app & a website', 'Hi?\nCost = 5% & up');
	const url = new URL(link);
	expect(url.pathname).toBe('me@example.com');
	expect(url.searchParams.get('subject')).toBe('An app & a website');
	expect(url.searchParams.get('body')).toBe('Hi?\nCost = 5% & up');
});

it('leaves the body out when there is none', () => {
	expect(emailLink('me@example.com', 'Hello')).toBe('mailto:me@example.com?subject=Hello');
});
