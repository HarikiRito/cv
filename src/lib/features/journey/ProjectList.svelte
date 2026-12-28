<script lang="ts">
	import { projects, sideProjects, workingOn } from '#lib/content/projects.js';
</script>

<section id="projects">
	<h2 class="display">Pick a project. See what I shipped.</h2>
	<ul class="list">
		{#each projects as project (project.slug)}
			<li>
				<a
					href="/projects/{project.slug}"
					style:--tone={project.color}
					style:view-transition-name="project-{project.slug}"
				>
					<h3>{project.name}</h3>
					<p>{project.tagline}</p>
					<span class="path" aria-hidden="true">
						{#each project.milestones as milestone (milestone.title)}
							<i></i>
						{/each}
						<b></b>
					</span>
					<span class="count">{project.milestones.length} milestones</span>
				</a>
			</li>
		{/each}
	</ul>
	<h3 class="also">What I'm working on</h3>
	<a class="now" href={workingOn.href}>
		<h4>{workingOn.name}</h4>
		<p>{workingOn.body} <u>{workingOn.site}</u></p>
		<img src="/manhi-cat.png" alt="" width="190" height="190" loading="lazy">
	</a>
	<h3 class="also">Also mine</h3>
	<ul class="side">
		{#each sideProjects as side (side.name)}
			<li>
				{#if side.href}
					<a class="link" href={side.href}>{side.name}</a>
				{:else}
					<b>
						{side.name}
					</b>
				{/if}
				<p>{side.body}</p>
			</li>
		{/each}
	</ul>
</section>

<style>
	section {
		padding: calc(var(--screen) * 0.13) var(--gutter);
		background: linear-gradient(#fff3d6, #ffd9a8);
	}
	h2 {
		max-width: 900px;
	}
	.list {
		display: grid;
		gap: 14px;
		margin-top: 48px;
	}
	.list a {
		display: grid;
		grid-template-columns: 1.1fr 1fr 220px;
		align-items: center;
		gap: 10px 32px;
		padding: clamp(24px, 3.4vw, 46px);
		border-radius: 22px;
		background: white;
		transition: background 0.3s;
	}
	.list h3,
	.now h4 {
		font-size: clamp(30px, 4.2vw, 60px);
		font-weight: 800;
		line-height: 1;
		letter-spacing: -0.03em;
	}
	.list a:hover,
	.list a:focus-visible {
		background: var(--tone);
	}
	/* A small trail per project: one stop per milestone, and the dot runs it on hover. */
	.path {
		position: relative;
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 28px;
	}
	.path::before {
		content: '';
		position: absolute;
		inset: 12.5px 5px auto;
		height: 3px;
		background: var(--color-ink);
	}
	.path i {
		position: relative;
		width: 13px;
		height: 13px;
		border: 3px solid var(--color-ink);
		border-radius: 50%;
		background: var(--tone);
	}
	.path b {
		position: absolute;
		left: 0;
		width: 26px;
		height: 26px;
		margin-left: -6px;
		border-radius: 50%;
		border: 4px solid white;
		background: var(--color-dot);
		transition: left 0.9s cubic-bezier(0.5, 0, 0.2, 1);
	}
	a:hover .path b,
	a:focus-visible .path b {
		left: calc(100% - 14px);
	}
	.count {
		grid-column: 3;
		font-size: 16px;
		font-weight: 600;
	}
	.now {
		display: grid;
		grid-template-columns: 1.1fr 1fr 220px;
		align-items: center;
		gap: 10px 32px;
		min-height: 200px;
		margin-top: 18px;
		padding: 0 clamp(24px, 3.4vw, 46px);
		overflow: hidden;
		border-radius: 22px;
		background: white;
	}
	.now u {
		display: block;
		margin-top: 8px;
		font-weight: 700;
		text-underline-offset: 0.2em;
	}
	.now img {
		align-self: end;
		justify-self: end;
		margin-bottom: -26px;
		transition: transform 0.3s cubic-bezier(0.2, 1.6, 0.4, 1);
	}
	.now:hover img,
	.now:focus-visible img {
		transform: translateY(-22px);
	}
	.also {
		margin-top: 72px;
		font-size: 25px;
		font-weight: 700;
	}
	.side {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 22px 32px;
		margin-top: 18px;
		font-size: 17px;
		line-height: 1.4;
	}
	.side a,
	.side b {
		font-weight: 700;
	}
	@media (max-width: 860px) {
		.list a {
			grid-template-columns: minmax(0, 1fr);
		}
		.now {
			grid-template-columns: minmax(0, 1fr);
			padding-top: 28px;
		}
		.now img {
			width: 140px;
			height: 140px;
		}
		.path {
			max-width: 220px;
			margin-top: 8px;
		}
		.count {
			grid-column: 1;
		}
	}
</style>
