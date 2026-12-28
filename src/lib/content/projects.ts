export type Demo =
	| { kind: 'bungee' }
	| { kind: 'rebuild'; days: number }
	| { kind: 'conveyor'; input: string; machine: string; output: string; note: string }
	| { kind: 'broadcast'; event: string; receivers: string[] }
	| { kind: 'race'; slow: RaceLane; fast: RaceLane }
	| { kind: 'crowd'; total: number; start: number; goal: number; unit: string }
	| { kind: 'checks'; checks: string[]; last: string }
	| { kind: 'gateway' }
	| { kind: 'blocks' }
	| { kind: 'gauge'; score: number }
	| { kind: 'stores' }
	| { kind: 'purchase' }
	| { kind: 'straighten' }
	| { kind: 'review' };

export interface RaceLane {
	label: string;
	result: string;
	/** How long the dot takes to cross. Keep the real ratio between the two lanes. */
	seconds: number;
}

export interface Milestone {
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
	/** Background of its card and page header. Dark text has to be readable on it. */
	color: string;
	/** One plain sentence: what it is and who it is for. */
	tagline: string;
	role: string;
	team: string;
	period: string;
	tech: string;
	milestones: Milestone[];
}

export const projects: Project[] = [
	{
		slug: 'epicshot',
		name: 'EpicShot',
		color: '#8fd3fe',
		tagline:
			'EpicShot films people while they bungee jump. I build the apps that catch the moment.',
		role: 'Senior Software Engineer, leading the apps I own',
		team: 'International team, working remotely',
		period: '2024 to now',
		tech: 'Flutter, SvelteKit, React, TypeScript, Go, .NET, RabbitMQ, FFmpeg, Docker',
		milestones: [
			{
				title: 'Catch the jump',
				body: 'Nobody jumps twice for a missed photo. My app talks to the camera, so staff see every shot straight away and send it to the right person.',
				technical:
					'A tablet app that controls Canon cameras over WiFi, imports SD cards with verified copies, and only clears the originals once the upload is safe.',
				demo: { kind: 'bungee' }
			},
			{
				title: 'A whole app rebuilt in 2 weeks',
				body: 'The photographer app needed a new foundation. I rebuilt it alone, and kept every screen looking the way people knew it.',
				technical:
					'Rewrote the app from React Native to Flutter in April 2026, matching the existing Figma design. It has grown every week since.',
				demo: { kind: 'rebuild', days: 14 }
			},
			{
				title: 'Straighten a photo in seconds',
				body: 'Photographers fix a crooked shot on the tablet, right after the jump. The edited photo still looks as good as the original.',
				technical:
					'Crop, rotate and straighten in a single pass over the raw pixels, then re-encoded with the original JPEG settings and with its metadata kept.',
				demo: { kind: 'straighten' }
			},
			{
				title: 'The right jumper, every time',
				body: 'On a busy day, a board shows who is waiting, who is ready and who sits where. Scan a wristband and the right person comes up.',
				technical:
					'A live queue board for tablet and phone, with trips, seats and wristband scanning. Every change shows up on the other devices.',
				demo: { kind: 'checks', checks: ['Wristband scanned', 'Seat given', 'Ready'], last: 'Jump' }
			},
			{
				title: 'Everyone knows at the same moment',
				body: 'When something happens on site, every app shows it right away, even after the connection drops and comes back.',
				technical:
					'Live updates over RabbitMQ across the Flutter apps and the on-site server, with dead connections detected and recovered.',
				demo: {
					kind: 'broadcast',
					event: 'New jump',
					receivers: ['Staff', 'Photographer', 'Customer']
				}
			},
			{
				title: 'Video on a very small computer',
				body: 'Jump videos are prepared on site, on modest machines. I helped replace the old program with one that barely uses any memory while it waits.',
				technical:
					'Moved on-site services from C# to Go, with an FFmpeg pipeline light enough for edge servers.',
				demo: {
					kind: 'conveyor',
					input: 'Raw video',
					machine: 'Video program',
					output: 'Ready to watch',
					note: 'About 12 MB of memory while waiting'
				}
			},
			{
				title: 'Old jumps, back on sale',
				body: 'Photos from long ago used to stay locked away. Now customers can pay to bring them back by themselves.',
				technical:
					'A self-service payment flow in the SvelteKit customer portal that restores archived media, with guards so nobody pays twice.',
				demo: { kind: 'purchase' }
			},
			{
				title: 'An AI that reviews code',
				body: 'Before new code goes in, an AI reads it and points out problems. I taught it to listen when an engineer answers back.',
				technical:
					'Contributed to a code review agent in Go: it remembers earlier findings, weighs replies, closes what is fixed and approves clean changes.',
				demo: { kind: 'review' }
			},
			{
				title: 'Less waiting for every change',
				body: 'Preparing a new version of the web app used to eat into the day. I made it 60% faster.',
				technical: 'Moved the React web app from Next.js to Vite and TanStack.',
				demo: {
					kind: 'race',
					slow: { label: 'Before', result: 'Full wait', seconds: 5 },
					fast: { label: 'After', result: '60% less', seconds: 2 }
				}
			}
		]
	},
	{
		slug: 'vitex',
		name: 'Vitex',
		color: '#9fe5c0',
		tagline:
			'Here I look after people. I build the team, train it, and raise the quality of what it ships.',
		role: 'Technical Lead',
		team: '11 frontend engineers',
		period: '2024 to now',
		tech: 'AI coding agents, GitLab, Docker, CI/CD, TypeScript',
		milestones: [
			{
				title: 'A team of 11, from zero',
				body: 'There was no frontend team when I started. I built one and mentored it.',
				technical: 'Built and mentored 11 frontend engineers from the ground up.',
				demo: { kind: 'crowd', total: 11, start: 0, goal: 11, unit: 'engineers' }
			},
			{
				title: 'From 5% to 80% using AI',
				body: 'Most engineers had not tried AI at work. Hands-on workshops changed that.',
				technical: 'Drove company-wide AI adoption across the engineering team through workshops.',
				demo: { kind: 'crowd', total: 100, start: 5, goal: 80, unit: '% use AI' }
			},
			{
				title: 'A second pair of eyes on all code',
				body: 'I built a tool that reads code changes and flags problems early, so people can spend their time on the hard questions.',
				technical: 'An AI code review tool for GitLab merge requests.',
				demo: {
					kind: 'conveyor',
					input: 'New code',
					machine: 'Review tool',
					output: 'Better code',
					note: 'Problems found before release'
				}
			},
			{
				title: 'New versions that ship themselves',
				body: 'Releasing used to be manual work. Now each change is checked, and goes live once everything passes.',
				technical:
					'Managed Deployment Hub: a Dockerized CD platform with reusable templates, lint and structure validation in CI, and auto-deploy on merge to main.',
				demo: {
					kind: 'checks',
					checks: ['Clean code', 'Right structure', 'Approved'],
					last: 'Live'
				}
			}
		]
	},
	{
		slug: 'gts-templates',
		name: 'GTS Templates',
		color: '#ffd54f',
		tagline: 'A head start for every new project in the company.',
		role: 'Technical Lead',
		team: 'Team of 8+',
		period: '2022 to 2024',
		tech: 'Flutter, Node.js, React, CI/CD',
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
				demo: { kind: 'checks', checks: ['Style', 'Tests', 'Build'], last: 'Live' }
			}
		]
	},
	{
		slug: 'supercar',
		name: 'Supercars.com',
		color: '#8ae3dd',
		tagline: 'A fast website for very fast cars.',
		role: 'Web Developer',
		team: 'Team of 8',
		period: '15 months',
		tech: 'Next.js 14, React, Contentful, Firebase, AWS Lambda',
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
		color: '#c3caff',
		tagline: 'One big system, split into small parts that talk to each other.',
		role: 'Go Developer',
		team: 'Team of 10',
		period: '20 months',
		tech: 'Go, gRPC, GraphQL, PostgreSQL, Kubernetes, Redis',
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
		color: '#cfec8a',
		tagline: 'One mobile app, launched in both app stores.',
		role: 'Technical Lead',
		team: 'Team of 8',
		period: '6 months',
		tech: 'Flutter, Node.js, GraphQL, React, Next.js, PostgreSQL, Docker',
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
	{ name: 'Team Skill Assessment', body: 'Shows a team what it knows and what to learn next.' }
];
