<script lang="ts">
	import { jobs } from '#lib/content/career.js';
	import { education, profile, skills } from '#lib/content/profile.js';
	import { projects, sideProjects } from '#lib/content/projects.js';

	const recentFirst = jobs.toReversed();
	// Vitex and GTS are already covered under experience.
	const clientProjects = projects.filter(({ slug }) => !jobs.some((job) => job.project === slug));
</script>

<main class="mx-auto max-w-4xl px-(--gutter) pt-10 pb-24 text-[17px] print:p-0 print:text-[10.5pt]">
	<h1 class="display print:text-4xl">{profile.name}</h1>
	<p class="mt-3 text-xl font-semibold">
		{profile.fullName}, {profile.role.toLowerCase()} in {profile.city}
	</p>
	<p class="mt-2 flex flex-wrap gap-x-6">
		<a class="link" href="mailto:{profile.email}">{profile.email}</a>
		<a class="link" href={profile.github}>github.com/HarikiRito</a>
		<a class="link" href={profile.linkedin}>linkedin.com/in/harikirito</a>
	</p>
	<p class="mt-6 max-w-2xl text-xl print:text-base">
		8+ years building full-stack products in TypeScript, Go and Flutter. I lead and mentor
		engineering teams, and I've worked with AI coding agents on production software for over 2
		years.
	</p>
	<button type="button" class="mt-6 pill print:hidden" onclick={() => print()}>
		Print or save as PDF
	</button>

	<h2>Skills</h2>
	<dl class="grid gap-x-8 gap-y-1 sm:grid-cols-[9rem_1fr] print:grid-cols-[8rem_1fr]">
		{#each skills as skill (skill.title)}
			<dt class="font-bold">{skill.title}</dt>
			<dd>{skill.items}</dd>
		{/each}
	</dl>

	<h2>Experience</h2>
	{#each recentFirst as job (job.id)}
		<article>
			<h3>{job.company}, {job.role}</h3>
			<p class="text-soft">{job.period}, Hanoi</p>
			<ul>
				{#each job.highlights as highlight (highlight)}
					<li>{highlight}</li>
				{/each}
			</ul>
			{#if job.client}
				<h4 class="mt-4 font-bold">Client: {job.client.name}</h4>
				<p class="text-soft">{job.client.about}</p>
				<ul>
					{#each job.client.highlights as highlight (highlight)}
						<li>{highlight}</li>
					{/each}
				</ul>
			{/if}
		</article>
	{/each}

	<h2>Key projects</h2>
	{#each clientProjects as project (project.slug)}
		<article>
			<h3>{project.name}, {project.role}</h3>
			<p class="text-soft">{project.team}, {project.period}. {project.tech}</p>
			<ul>
				{#each project.milestones as milestone (milestone.title)}
					<li>
						{milestone.technical}
					</li>
				{/each}
			</ul>
		</article>
	{/each}

	<h2>Personal projects</h2>
	<ul>
		{#each sideProjects as side (side.name)}
			<li><b>{side.name}.</b> {side.body}</li>
		{/each}
	</ul>

	<h2>Education</h2>
	<p><b>{education.title}</b>, {education.school}, {education.year}</p>
</main>

<style>
	h2 {
		margin: 56px 0 18px;
		font-size: 34px;
		font-weight: 800;
		letter-spacing: -0.04em;
	}
	h3 {
		font-size: 21px;
		font-weight: 700;
	}
	article {
		margin-bottom: 30px;
	}
	ul {
		margin-top: 8px;
		padding-left: 20px;
		list-style: disc;
	}
	li {
		margin-top: 4px;
	}
	li::marker {
		color: var(--color-dot);
	}
	@media print {
		h2 {
			margin: 18px 0 6px;
			font-size: 16pt;
		}
		h3 {
			font-size: 12pt;
		}
		article {
			margin-bottom: 10px;
			break-inside: avoid-page;
		}
	}
</style>
