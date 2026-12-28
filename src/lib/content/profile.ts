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
	'AI used, built and fitted into any workflow',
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
				href: '/projects/epicshot#a-whole-app-rebuilt-in-2-weeks',
				label: 'See an app rebuilt in 2 weeks'
			}
		}
	},
	{
		label: 'AI agents on my team',
		answer: {
			title: "Let's give agents real work.",
			body: 'I set up coding agents in your codebase, with checks around them so you can trust the result.',
			link: {
				href: '/projects/epicshot#an-ai-that-reviews-code',
				label: 'See an AI that reviews code'
			}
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

/** What the last screen says I take on. */
export const openTo = [
	'AI agents',
	'Web and mobile apps',
	'Backend systems',
	'Projects that got stuck',
	'Contract work',
	'The hard things'
];

/** "I handle the rest": everything between an idea and a running product, in order. */
export const stages = [
	{
		title: 'Decide',
		body: 'We agree on what to build first, what can wait, and what it should do for your business.'
	},
	{
		title: 'Design',
		body: 'Clear, good-looking screens that people understand the first time.'
	},
	{
		title: 'Build',
		body: 'I write it with AI agents beside me. Tests decide what gets through.'
	},
	{
		title: 'Run',
		body: 'In the cloud or on your own server, I set up the security, backups and monitoring.'
	},
	{
		title: 'Grow',
		body: 'After launch I stay on it. I watch it, fix it and keep making it better.'
	}
];

export interface AiSkill {
	title: string;
	body: string;
	proof: { label: string; href: string }[];
}

/** How I work with AI, each with something real to look at. */
export const aiSkills: AiSkill[] = [
	{
		title: 'I use it',
		body: 'Coding agents are part of my working day, from the first plan to the last check.',
		proof: [
			{
				label: 'A whole app rebuilt in 2 weeks',
				href: '/projects/epicshot#a-whole-app-rebuilt-in-2-weeks'
			}
		]
	},
	{
		title: 'I build it',
		body: 'I make AI products and the tools that agents need to do real work.',
		proof: [
			{ label: 'Manhi, a money tracker you talk to', href: 'https://manhi.app' },
			{
				label: 'An AI that reviews code',
				href: '/projects/vitex#a-second-pair-of-eyes-on-all-code'
			}
		]
	},
	{
		title: 'I fit it into your work',
		body: 'I find the slow steps in how a team works, put AI there, and train people to trust it.',
		proof: [
			{
				label: 'From 5% to 80% using AI',
				href: '/projects/vitex#from-5-to-80-using-ai'
			}
		]
	}
];

/** The AI section of the CV. */
export const aiExperience = [
	{
		title: 'Using it',
		body: 'Coding agents in daily work, from planning to review. Rewrote a production app from React Native to Flutter in 2 weeks, alone.'
	},
	{
		title: 'Building it',
		body: 'An AI code review tool for GitLab, work on a review agent in Go that remembers its findings and weighs replies, and Manhi, a money tracker you talk to.'
	},
	{
		title: 'Integrating it',
		body: 'Fit agents into existing workflows: code review, task tracking and screenshots, with automated checks around them. Built linear-cli, capturekit and ai-proxy for this.'
	},
	{
		title: 'Teaching it',
		body: 'Took a company from 5% to 80% AI use with hands-on workshops.'
	}
];

export const skills = [
	{
		title: 'AI',
		items:
			'Coding agents, agent tooling, AI code review, AI in products, workflow integration, team training'
	},
	{ title: 'Languages', items: 'TypeScript, Go, Dart, C#' },
	{ title: 'Frontend', items: 'React, React Native, SvelteKit, Next.js, Flutter' },
	{ title: 'Backend', items: 'Node.js, NestJS, Go, .NET, GraphQL, gRPC, RabbitMQ' },
	{
		title: 'Infrastructure',
		items: 'Self-hosted VPS management, Docker, AWS (EC2, Lambda), CI/CD, PostgreSQL, Redis'
	}
];

export const education = {
	title: 'Diploma in Information Technology',
	school: 'BKACAD Academy of Technology, Hanoi',
	year: '2019'
};
