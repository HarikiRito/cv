export type Demo =
	| { kind: 'bungee' }
	| { kind: 'rebuild'; days: number }
	| { kind: 'conveyor'; input: string; machine: string; output: string; note: string }
	| { kind: 'broadcast'; event: string; receivers: string[] }
	| { kind: 'race'; slow: RaceLane; fast: RaceLane }
	| { kind: 'crowd'; total: number; start: number; goal: number; unit: string; action: string }
	| { kind: 'checks'; checks: string[] }
	| { kind: 'gateway' }
	| { kind: 'blocks' }
	| { kind: 'gauge'; score: number }
	| { kind: 'stores' }
	| { kind: 'purchase' };

export interface RaceLane {
	label: string;
	result: string;
	/** How long the dot takes to cross. Keep the real ratio between the two lanes. */
	seconds: number;
}

export interface Milestone {
	/** Groups milestones under a heading when a project covers more than one thing. */
	chapter?: string;
	title: string;
	/** Plain language. Someone outside tech should understand it. */
	body: string;
	/** The technical version, folded away under "For engineers". */
	technical: string;
	demo: Demo;
}

export interface Project {
	slug: string;
	name: string;
	/** One plain sentence: what it is and who it is for. */
	tagline: string;
	role: string;
	team: string;
	period: string;
	tech: string;
	color: string;
	milestones: Milestone[];
}

export const projects: Project[] = [
	{
		slug: 'vitex',
		name: 'Vitex and EpicShot',
		tagline: 'I lead the team at Vitex. Our client EpicShot films people while they bungee jump.',
		role: 'Technical Lead',
		team: 'Team of 11 at Vitex, 4 on EpicShot',
		period: '2024 to now',
		tech: 'Flutter, React, React Native, TypeScript, Go, C#, RabbitMQ, Docker',
		color: '#a5d3ea',
		milestones: [
			{
				chapter: 'For our client, EpicShot',
				title: 'Catch the jump',
				body: 'Nobody jumps twice for a missed photo. I built an app that connects to the camera, so staff can take the shot and see it straight away. Try it.',
				technical:
					'A React Native app that connects to Canon cameras over WiFi, captures shots in real time and manages camera content directly.',
				demo: { kind: 'bungee' }
			},
			{
				chapter: 'For our client, EpicShot',
				title: 'A whole app rebuilt in 2 weeks',
				body: 'The photographer app needed a new foundation. I rebuilt it alone, and kept every screen looking the way people knew it.',
				technical:
					'Rewrote the app from React Native to Flutter with full parity to the existing Figma design system.',
				demo: { kind: 'rebuild', days: 14 }
			},
			{
				chapter: 'For our client, EpicShot',
				title: 'Video on a very small computer',
				body: 'Jump videos have to be prepared on site, on modest machines. I replaced the old program with one that barely uses any memory while it waits.',
				technical:
					'Migrated the C# and .NET backend to Go, with an FFmpeg transcoding pipeline light enough for edge servers.',
				demo: {
					kind: 'conveyor',
					input: 'Raw video',
					machine: 'My program',
					output: 'Ready to watch',
					note: 'About 12 MB of memory while waiting'
				}
			},
			{
				chapter: 'For our client, EpicShot',
				title: 'Everyone knows at the same moment',
				body: 'When something happens on site, every app shows it right away. Nobody has to refresh or call around.',
				technical:
					'Integrated RabbitMQ for instant notifications and live updates across the Flutter apps.',
				demo: {
					kind: 'broadcast',
					event: 'New jump',
					receivers: ['Staff', 'Photographer', 'Customer']
				}
			},
			{
				chapter: 'For our client, EpicShot',
				title: 'Less waiting for every change',
				body: 'Preparing a new version of the web app used to eat into the day. I made it 60% faster.',
				technical:
					'Moved the React codebase from Next.js to Vite and TanStack, with full SPA support.',
				demo: {
					kind: 'race',
					slow: { label: 'Before', result: 'Full wait', seconds: 5 },
					fast: { label: 'After', result: '60% less', seconds: 2 }
				}
			},
			{
				chapter: 'For the team at Vitex',
				title: 'A team of 11, from zero',
				body: 'There was no frontend team when I started. I built one and mentored it. Add the engineers yourself.',
				technical: 'Built and mentored 11 frontend engineers from the ground up.',
				demo: { kind: 'crowd', total: 11, start: 0, goal: 11, unit: 'engineers', action: 'Add one' }
			},
			{
				chapter: 'For the team at Vitex',
				title: 'From 5% to 80% using AI',
				body: 'Most engineers had not tried AI at work. Hands-on workshops changed that. Sweep across the dots to spread it.',
				technical: 'Drove company-wide AI adoption across the engineering team through workshops.',
				demo: {
					kind: 'crowd',
					total: 100,
					start: 5,
					goal: 80,
					unit: '% use AI',
					action: 'Run a workshop'
				}
			},
			{
				chapter: 'For the team at Vitex',
				title: 'New versions that ship themselves',
				body: 'Releasing used to be manual work. Now each change is checked, and goes live once everything passes.',
				technical:
					'Managed Deployment Hub: a Dockerized CD platform with reusable templates, lint and structure validation in CI, and auto-deploy on merge to main.',
				demo: { kind: 'checks', checks: ['Clean code', 'Right structure', 'Approved'] }
			}
		]
	},
	{
		slug: 'gts-templates',
		name: 'GTS Templates',
		tagline: 'A head start for every new project in the company.',
		role: 'Technical Lead',
		team: 'Team of 8+',
		period: '2022 to 2024',
		tech: 'Flutter, Node.js, React, CI/CD',
		color: '#ffc83d',
		milestones: [
			{
				title: 'From 2 days to 4 hours',
				body: 'Every new project began with the same slow setup. I did it once, properly, and turned it into a starting point anyone could use.',
				technical:
					'Standardized Flutter, Node.js and React templates with mandatory linting and formatting.',
				demo: {
					kind: 'race',
					slow: { label: 'From scratch', result: '2 days', seconds: 7.2 },
					fast: { label: 'With my template', result: '4 hours', seconds: 0.6 }
				}
			},
			{
				title: 'Half as many failed releases',
				body: 'Problems get caught before customers see them, because every change has to pass the same checks.',
				technical: 'CI/CD pipelines with 90%+ code coverage and 50% fewer deployment failures.',
				demo: { kind: 'checks', checks: ['Style', 'Tests', 'Build'] }
			}
		]
	},
	{
		slug: 'supercar',
		name: 'Supercars.com',
		tagline: 'A fast website for very fast cars.',
		role: 'Web Developer',
		team: 'Team of 8',
		period: '15 months',
		tech: 'Next.js 14, React, Contentful, Firebase, AWS Lambda',
		color: '#ccd6df',
		milestones: [
			{
				title: 'Quick to open',
				body: 'Google scores how fast and healthy a website is, out of 100. This one scored above 95.',
				technical: 'Built with Next.js 14, reaching a 95+ Lighthouse performance score.',
				demo: { kind: 'gauge', score: 95 }
			},
			{
				title: '10,000 files moved every day',
				body: 'The old system kept its information in a format the new site could not use. I built the machine that translates it, every day.',
				technical:
					'AWS Lambda functions that process 10K+ XML documents a day from the legacy system into Firebase.',
				demo: {
					kind: 'conveyor',
					input: 'Old system',
					machine: 'Translator',
					output: 'New website',
					note: '10,000+ files a day'
				}
			},
			{
				title: 'One kit, every page',
				body: 'I made a set of 50+ building blocks. New pages are put together from them, instead of being made from nothing.',
				technical:
					'An atomic component library with 50+ reusable components, cutting development time by 40%.',
				demo: { kind: 'blocks' }
			}
		]
	},
	{
		slug: 'sayang',
		name: 'Sayang',
		tagline: 'One big system, split into small parts that talk to each other.',
		role: 'Go Developer',
		team: 'Team of 10',
		period: '20 months',
		tech: 'Go, gRPC, GraphQL, PostgreSQL, Kubernetes, Redis',
		color: '#b4ddbd',
		milestones: [
			{
				title: 'One front door',
				body: 'Behind the scenes there are many small services. The app only asks one question at one door, and gets one answer back.',
				technical:
					'A GraphQL API gateway over gRPC microservices, with type-safe code generation that cut API development time by 50%.',
				demo: { kind: 'gateway' }
			},
			{
				title: 'Updates that arrive by themselves',
				body: 'When something changes, every open screen shows it. No refresh button needed.',
				technical: 'Real-time GraphQL subscriptions backed by Redis.',
				demo: {
					kind: 'broadcast',
					event: 'Change',
					receivers: ['Screen 1', 'Screen 2', 'Screen 3']
				}
			}
		]
	},
	{
		slug: 'v-pro',
		name: 'V-Pro',
		tagline: 'One mobile app, launched in both app stores.',
		role: 'Technical Lead',
		team: 'Team of 8',
		period: '6 months',
		tech: 'Flutter, Node.js, GraphQL, React, Next.js, PostgreSQL, Docker',
		color: '#c9bdf2',
		milestones: [
			{
				title: 'Made once, launched twice',
				body: 'iPhone and Android usually mean building two apps. We built one that runs on both, and I took it through both stores.',
				technical:
					'Led 8 full-stack engineers on a Flutter app, including App Store and Google Play setup.',
				demo: { kind: 'stores' }
			},
			{
				title: 'Paying without leaving the app',
				body: 'Tap, pay, and it unlocks. Making that feel simple takes careful work behind the button.',
				technical:
					'In-app purchases for the App Store and Google Play, across backend and frontend.',
				demo: { kind: 'purchase' }
			}
		]
	}
];

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

/** Address of one milestone inside its project page. */
export const milestoneId = (title: string) =>
	title
		.toLowerCase()
		.replaceAll(/[^a-z0-9]+/g, '-')
		.replaceAll(/^-|-$/g, '');

export const workingOn = {
	name: 'Manhi',
	body: 'A money tracker you talk to. Say what you spent and it files it for you.',
	href: 'https://manhi.app',
	site: 'manhi.app'
};

/** Smaller things, named but without their own page. */
export const sideProjects = [
	{
		name: 'linear-cli',
		body: 'Lets coding agents work with Linear, the task tracker.',
		href: 'https://github.com/HarikiRito/linear-cli'
	},
	{
		name: 'capturekit',
		body: 'Takes browser and phone screenshots from a script.',
		href: 'https://github.com/HarikiRito/capturekit'
	},
	{
		name: 'ai-proxy',
		body: 'Puts many AI providers behind one key.',
		href: 'https://github.com/HarikiRito/ai-proxy'
	},
	{ name: 'Team Skill Assessment', body: 'Shows a team what it knows and what to learn next.' },
	{ name: 'AI Code Review', body: 'Reviews code changes in GitLab.' }
];
