export const profile = {
	name: 'Hariki',
	fullName: 'Nghiêm Xuân Hậu',
	role: 'Technical lead',
	city: 'Hanoi',
	email: 'nxh0809@gmail.com',
	github: 'https://github.com/HarikiRito',
	linkedin: 'https://linkedin.com/in/harikirito',
	description:
		'Hariki (Nghiêm Xuân Hậu) is a technical lead in Hanoi who builds web, mobile and backend products with AI agents.'
};

/** The quick introduction next to the name. */
export const expertise = [
	'Technical lead with 8+ years in software',
	'Web, mobile and backend, idea to launch',
	'Building with AI since the early days',
	'Teams trained to work with AI agents'
];

export interface Need {
	label: string;
	/** Without an answer, the choice scrolls on to the story. */
	answer?: { title: string; body: string; link: { href: string; label: string } };
}

/** What a visitor can pick under "What do you need?". */
export const needs: Need[] = [
	{
		label: 'An app or a website',
		answer: {
			title: 'From first idea to launch.',
			body: 'Web, mobile and backend. AI agents write alongside me, and tests decide what ships.',
			link: {
				href: '/projects/vitex#a-whole-app-rebuilt-in-2-weeks',
				label: 'See an app rebuilt in 2 weeks'
			}
		}
	},
	{
		label: 'AI agents on my team',
		answer: {
			title: "Let's give agents real work.",
			body: 'I set up coding agents in your codebase, with checks around them so you can trust the result.',
			link: { href: '/projects/vitex', label: 'See my work at Vitex' }
		}
	},
	{
		label: 'Training for my team',
		answer: {
			title: 'Your team, building with AI.',
			body: 'My workshops took one company from 5% to 80% AI use.',
			link: { href: '/projects/vitex#from-5-to-80-using-ai', label: 'See how that went' }
		}
	},
	{ label: 'Just looking around' }
];

export const layers = [
	{ title: 'Interface', body: 'What people see and touch, on the web and on their phones.' },
	{ title: 'AI agents', body: 'Agents that write code, with tests that decide what gets through.' },
	{ title: 'Backend', body: 'The part that remembers, calculates and connects everything.' },
	{ title: 'Deployment', body: 'New versions go live by themselves, once the checks pass.' }
];

export const skills = [
	{ title: 'Languages', items: 'TypeScript, Go, Dart' },
	{ title: 'Frontend', items: 'React, React Native, Next.js, Svelte, Flutter' },
	{ title: 'Backend', items: 'Node.js, NestJS, GraphQL, gRPC, Go' },
	{ title: 'Infrastructure', items: 'PostgreSQL, Redis, Docker, AWS (EC2, Lambda), CI/CD' }
];

export const education = {
	title: 'Diploma in Information Technology',
	school: 'BKACAD Academy of Technology, Hanoi',
	year: '2019'
};
