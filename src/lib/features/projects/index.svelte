<script lang="ts">
	import { profile } from '#lib/content/profile.js';
	import { milestoneId, type Project, projects } from '#lib/content/projects.js';
	import { clamp } from '#lib/features/journey/motion.js';
	import MilestoneDemo from './MilestoneDemo.svelte';

	const { project }: { project: Project } = $props();
	const next = $derived(projects[(projects.indexOf(project) + 1) % projects.length] ?? project);

	let list: HTMLElement;
	let progress = $state(0);

	/** The dot travels down the milestone line, staying around the middle of the window. */
	function onscroll() {
		const box = list.getBoundingClientRect();
		progress = clamp((innerHeight * 0.45 - box.top) / box.height);
	}
	$effect(onscroll);
</script>

<svelte:window {onscroll} onresize={onscroll} />

<main style:--color={project.color}>
	<header style:view-transition-name="project-{project.slug}">
		<h1 class="display">{project.name}</h1>
		<p class="tagline">{project.tagline}</p>
		<dl>
			<div>
				<dt>My role</dt>
				<dd>{project.role}</dd>
			</div>
			<div>
				<dt>Team</dt>
				<dd>{project.team}</dd>
			</div>
			<div>
				<dt>When</dt>
				<dd>{project.period}</dd>
			</div>
		</dl>
	</header>

	<ol bind:this={list}>
		<li class="line" aria-hidden="true"><i style:top="{progress * 100}%"></i></li>
		{#each project.milestones as milestone, i (milestone.title)}
			{#if milestone.chapter && milestone.chapter !== project.milestones[i - 1]?.chapter}
				<li class="chapter"><h2>{milestone.chapter}</h2></li>
			{/if}
			<li class="milestone" id={milestoneId(milestone.title)}>
				<div class="text">
					<h3>{milestone.title}</h3>
					<p>{milestone.body}</p>
					<details>
						<summary>For engineers</summary>
						<p>{milestone.technical}</p>
					</details>
				</div>
				<div class="demo"><MilestoneDemo demo={milestone.demo} /></div>
			</li>
		{/each}
	</ol>

	<p class="tech"><b>Built with</b> {project.tech}</p>
	<nav aria-label="More">
		<a
			class="next"
			href="/projects/{next.slug}"
			style:--color={next.color}
			style:view-transition-name={next === project ? undefined : `project-${next.slug}`}
		>
			Next project<b>{next.name}</b>
		</a>
		<a class="pill pill-dot" href="mailto:{profile.email}">Work with me</a>
	</nav>
</main>

<style>
	header {
		margin: 0 12px;
		padding: clamp(48px, 9vw, 120px) max(22px, calc(var(--gutter) - 12px)) 44px;
		border-radius: 26px;
		background: var(--color);
	}
	h1 {
		font-size: clamp(48px, 9vw, 132px);
	}
	.tagline {
		max-width: 720px;
		margin: 22px 0 40px;
		font-size: clamp(21px, 2.3vw, 30px);
		line-height: 1.3;
	}
	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 14px 48px;
	}
	dt {
		font-size: 16px;
	}
	dd {
		font-weight: 700;
	}
	ol {
		position: relative;
		max-width: 1320px;
		margin: 70px auto 0;
		padding: 0 var(--gutter) 0 calc(var(--gutter) + 48px);
	}
	.line {
		position: absolute;
		inset: 0 auto 0 calc(var(--gutter) + 9px);
		width: 5px;
		border-radius: 3px;
		background: var(--color-line);
	}
	.line i {
		position: absolute;
		left: -11px;
		width: 27px;
		height: 27px;
		margin-top: -13px;
		border-radius: 50%;
		background: var(--color-dot);
	}
	.chapter {
		padding: 20px 0 10px;
		font-size: 22px;
		font-weight: 700;
		color: var(--color-soft);
	}
	.milestone {
		display: grid;
		grid-template-columns: 0.8fr 1.2fr;
		align-items: center;
		gap: clamp(28px, 5vw, 80px);
		padding: clamp(36px, 6vw, 80px) 0;
	}
	h3 {
		font-size: clamp(32px, 3.9vw, 54px);
		font-weight: 800;
		letter-spacing: -0.045em;
		line-height: 1;
	}
	.text > p {
		margin: 18px 0;
		max-width: 460px;
		font-size: 21px;
	}
	details {
		max-width: 460px;
		font-size: 17px;
	}
	summary {
		cursor: pointer;
		font-weight: 600;
	}
	details p {
		margin-top: 8px;
		color: var(--color-soft);
	}
	.demo {
		display: grid;
		align-items: center;
		min-height: 440px;
		padding: clamp(16px, 2.6vw, 40px);
		border-radius: 26px;
		background: color-mix(in oklab, var(--color) 38%, white);
	}
	.tech {
		max-width: 1320px;
		margin: 40px auto;
		padding: 0 var(--gutter) 0 calc(var(--gutter) + 48px);
	}
	nav {
		display: grid;
		justify-items: start;
		gap: 26px;
		padding: 0 12px 60px;
	}
	.next {
		width: 100%;
		padding: 40px max(22px, calc(var(--gutter) - 12px));
		border-radius: 26px;
		background: var(--color);
	}
	.next b {
		display: block;
		font-size: clamp(36px, 6vw, 86px);
		font-weight: 800;
		letter-spacing: -0.05em;
		line-height: 1;
	}
	.next:hover b {
		text-decoration: underline;
		text-decoration-thickness: 0.06em;
	}
	.pill {
		margin-left: calc(var(--gutter) - 12px);
	}
	@media (max-width: 860px) {
		ol {
			padding-left: calc(var(--gutter) + 26px);
		}
		.line {
			left: 14px;
		}
		.milestone {
			grid-template-columns: minmax(0, 1fr);
		}
		.demo {
			min-height: 320px;
		}
		.text > p {
			font-size: 19px;
		}
	}
</style>
