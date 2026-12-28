export type JobId = 'vnp' | 'futa' | 'ntq' | 'gts' | 'vitex' | 'epicshot';

export interface Job {
	id: JobId;
	company: string;
	role: string;
	period: string;
	summary: string;
	highlights: string[];
	/** Slug of the project page that shows this work, when there is one. */
	project?: string;
}

// Oldest first: this is the order the dot climbs in.
export const jobs: Job[] = [
	{
		id: 'vnp',
		company: 'VNP Group',
		role: 'Software Engineer',
		period: 'Aug 2018 to Mar 2019',
		summary: 'Built a tourism website in a team of 4.',
		highlights: [
			'Core developer on a 4-engineer team. Built a tourism website with React and TypeScript.'
		]
	},
	{
		id: 'futa',
		company: 'FUTA Express',
		role: 'Software Engineer',
		period: 'Mar 2019 to Mar 2020',
		summary: 'Built an internal mobile app and the admin system behind it.',
		highlights: [
			'Developed the internal Flutter app and a React and TypeScript admin system, deployed with Docker.'
		]
	},
	{
		id: 'ntq',
		company: 'NTQ Solution',
		role: 'Senior Software Engineer',
		period: 'Mar 2020 to Mar 2022',
		summary: 'Led 6 people on an online store, and 4 more on mobile.',
		highlights: [
			'Led a 6-person backend team on an e-commerce project in Go, with microservices on Kubernetes.',
			'Managed a 4-person Flutter team through code reviews and mentoring.',
			'Worked across React, React Native and Node.js projects.'
		]
	},
	{
		id: 'gts',
		company: 'GTS Vietnam',
		role: 'Technical Lead',
		period: 'Mar 2022 to Aug 2024',
		summary: 'Led 8+ engineers and delivered 5+ enterprise projects on time.',
		highlights: [
			'Led 8+ engineers across Flutter, Node.js and React, delivering 5+ enterprise projects on time.',
			'Designed shared project templates that cut project setup from 2 days to 4 hours.',
			'Set up CI/CD pipelines with 90%+ code coverage and 50% fewer deployment failures.',
			'Mentored 5 junior developers and improved team velocity by 30%.'
		],
		project: 'gts-templates'
	},
	{
		id: 'vitex',
		company: 'Vitex',
		role: 'Technical Lead',
		period: 'Aug 2024 to now',
		summary: 'Built a team of 11, trained it to work with AI, and raised the quality of its code.',
		highlights: [
			'Built and mentored a team of 11 frontend engineers from the ground up.',
			'Drove AI adoption from 5% to 80% of the engineering team through workshops.',
			'Built an AI code review tool for GitLab.',
			'Managed Deployment Hub, a Dockerized platform that validates code and deploys on merge.'
		],
		project: 'vitex'
	},
	{
		id: 'epicshot',
		company: 'EpicShot',
		role: 'Senior Software Engineer',
		period: '2024 to now',
		summary: 'Lead the apps that film, sort and sell bungee jump photos and videos.',
		highlights: [
			'Lead developer of the photographer app. Rewrote it from React Native to Flutter in 2 weeks, alone, matching the Figma design.',
			'Built camera control over WiFi, SD card import with verified copies, and on-device photo editing that keeps image quality.',
			'Built a live queue board for tablet and phone, with trips, seats and wristband scanning.',
			'Made live updates over RabbitMQ recover from dropped connections, and moved crash reporting to Sentry.',
			'Added self-service payment to the SvelteKit customer portal, so customers can restore and buy archived media.',
			'Helped move on-site video services from C# to Go and FFmpeg, idling at about 12 MB of memory.',
			'Moved the web app from Next.js to Vite and TanStack, cutting build time by 60%.',
			'Contributed to an AI code review agent in Go that remembers its findings and weighs replies from engineers.',
			'Set up pull request checks for the Flutter app, the web app and the Go service.'
		],
		project: 'epicshot'
	}
];
