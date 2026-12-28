<script lang="ts">
	import { aiSkills } from '#lib/content/profile.js';
	import { scrub } from './motion.js';

	const steps = ['Idea', 'Plan', 'Design', 'Code', 'Review', 'Release'];
	let progress = $state(0);
</script>

<section>
	<h2 class="display">AI, built into any workflow</h2>
	<p class="intro">
		I have worked with AI since the early days. I use it, I build it, and I know where it fits.
	</p>

	<ol
		class="flow"
		aria-label="A workflow with AI in every step"
		style:--progress={progress}
		{@attach scrub((value) => (progress = value))}
	>
		{#each steps as step, i (step)}
			<li class={{ on: progress >= i / (steps.length - 1) - 0.01 }}><i></i>{step}</li>
		{/each}
	</ol>

	<div class="skills">
		{#each aiSkills as { title, body, proof } (title)}
			<article>
				<h3>{title}</h3>
				<p>{body}</p>
				<ul>
					{#each proof as { label, href } (href)}
						<li><a class="link" {href}>{label}</a></li>
					{/each}
				</ul>
			</article>
		{/each}
	</div>
</section>

<style>
	section {
		padding: clamp(80px, 13vh, 150px) var(--gutter);
		background: var(--color-night);
		color: white;
	}
	.intro {
		max-width: 32em;
		margin-top: 18px;
		font-size: clamp(19px, 1.7vw, 26px);
		line-height: 1.45;
		color: #d9e9ff;
	}
	.flow {
		--count: 6;
		position: relative;
		display: grid;
		grid-template-columns: repeat(var(--count), 1fr);
		margin: clamp(48px, 9vh, 96px) 0;
		text-align: center;
		font-size: clamp(16px, 1.5vw, 22px);
		font-weight: 600;
	}
	.flow::before,
	.flow::after {
		content: '';
		position: absolute;
		top: 24px;
		left: calc(50% / var(--count));
		width: calc(100% - 100% / var(--count));
		height: 6px;
		border-radius: 3px;
		background: #3d62ad;
	}
	.flow::after {
		background: var(--color-dot);
		transform: scaleX(var(--progress));
		transform-origin: 0 50%;
	}
	.flow li {
		z-index: 1;
		display: grid;
		justify-items: center;
		gap: 14px;
	}
	i {
		display: grid;
		place-items: center;
		width: 54px;
		height: 54px;
		border: 6px solid #3d62ad;
		border-radius: 50%;
		background: var(--color-night);
		font-size: 18px;
		font-style: normal;
		font-weight: 700;
		color: var(--color-ink);
		transition:
			background 0.2s,
			border-color 0.2s,
			transform 0.45s cubic-bezier(0.2, 2.2, 0.4, 1);
	}
	i::before {
		content: 'AI';
		opacity: 0;
		transition: opacity 0.2s;
	}
	.on i {
		border-color: var(--color-dot);
		background: var(--color-dot);
		transform: scale(1.12);
	}
	.on i::before {
		opacity: 1;
	}
	.skills {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px clamp(28px, 4vw, 72px);
	}
	h3 {
		font-size: clamp(26px, 2.5vw, 38px);
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: -0.02em;
	}
	article p {
		margin: 12px 0 18px;
		color: #d9e9ff;
	}
	article li + li {
		margin-top: 8px;
	}
	article a {
		font-weight: 600;
	}
	@media (max-width: 760px) {
		.skills {
			grid-template-columns: minmax(0, 1fr);
		}
		.flow {
			font-size: 14px;
			margin-inline: -8px;
		}
		.flow::before,
		.flow::after {
			top: 19px;
		}
		i {
			width: 44px;
			height: 44px;
			border-width: 5px;
			font-size: 16px;
		}
	}
</style>
