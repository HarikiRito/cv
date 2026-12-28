/** Opens the visitor's own mail app with the message filled in. The site has no server to send it. */
export function emailLink(to: string, subject: string, body?: string) {
	const fields = [`subject=${encodeURIComponent(subject)}`];
	if (body) fields.push(`body=${encodeURIComponent(body)}`);
	return `mailto:${to}?${fields.join('&')}`;
}
