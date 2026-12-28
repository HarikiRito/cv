<script lang="ts">
	import { type JobId, jobs } from '#lib/content/career.js';
	import { clamp } from './motion.js';
	import { screen } from './screen.svelte.js';
	import { campAt, camps, pointOnTrail, trailLength, trailPath } from './trail.js';

	const drawingHeight = 860;
	const drawingWidth = 1200;
	/** The dot reaches the peak here, leaving a moment to look around before the next scene. */
	const arrival = 0.92;
	const dotRadius = 17;

	let section: HTMLElement;
	let scrolled = $state(0);
	let arrived = $state(false);

	const climbed = $derived(clamp(scrolled / arrival));
	const dot = $derived(pointOnTrail(climbed));
	const job = $derived.by(() => {
		const camp = campAt(climbed);
		return jobs.find(({ id }) => id === camp?.job);
	});

	const companyOf = (id: JobId) => jobs.find((candidate) => candidate.id === id)?.company;

	/** Extra sky on narrow screens, so the peak stays clear of the title. */
	const sky = $derived(screen.width <= 760 ? 110 : 0);
	const viewHeight = $derived(drawingHeight + sky);

	/** Wide screens show the whole mountain. Narrow ones follow the dot. */
	function viewAt(x: number) {
		const width = (viewHeight * screen.width) / screen.height;
		const left =
			width >= drawingWidth
				? (drawingWidth - width) / 2
				: clamp(x - width / 2, 0, drawingWidth - width);
		return { left, width };
	}
	const view = $derived(viewAt(dot.x));

	/** Where the falling dot from the opening should land, in page coordinates. */
	export function start() {
		const scale = screen.height / viewHeight;
		const point = pointOnTrail(0);
		return {
			x: (point.x - viewAt(point.x).left) * scale,
			y: section.offsetTop + (point.y - dotRadius + sky) * scale,
			r: dotRadius * scale
		};
	}

	const travel = () => section.offsetHeight - screen.height;

	function onscroll() {
		scrolled = clamp((scrollY - section.offsetTop) / travel());
		arrived = scrollY >= section.offsetTop;
	}

	$effect(onscroll);
</script>

<svelte:window {onscroll} onresize={onscroll} />

<section class="climb" bind:this={section} aria-labelledby="climb-title">
	<div class="pin">
		<svg viewBox="{view.left} {-sky} {view.width} {viewHeight}" aria-hidden="true">
			<circle cx="905" cy="170" r="80" fill="#ffffff" />
			<path
				transform="translate({-60 * scrolled} 0)"
				fill="#8ec0ff"
				d="M-700 640L-300 500 0 560 250 420 480 520 760 300 1000 420 1200 300 1500 440 2100 330V1100H-700z"
			/>
			<path
				fill="#0d43cc"
				d="M-700 800L-300 700 60 664 180 590 330 610 520 480 660 500 860 300 960 330 1080 150 1250 330 1500 420 2100 640V1100H-700z"
			/>
			<path fill="#0a2a6b" d="M-700 900L0 790 400 640 700 650 1200 520 2100 600V1100H-700z" />
			<path class="ahead" d={trailPath} />
			<path
				class="casing"
				d={trailPath}
				stroke-dasharray={trailLength}
				stroke-dashoffset={trailLength * (1 - climbed)}
			/>
			<path
				class="behind"
				d={trailPath}
				stroke-dasharray={trailLength}
				stroke-dashoffset={trailLength * (1 - climbed)}
			/>
			{#each camps as camp (camp.job)}
				<g class={['camp', { reached: climbed >= camp.at - 0.004 }]}>
					<circle cx={camp.x} cy={camp.y} r="12" />
					<text x={camp.x} y={camp.y - 32} text-anchor="middle">
						{companyOf(camp.job)}
					</text>
				</g>
			{/each}
			{#if arrived}
				<circle
					cx={dot.x}
					cy={dot.y - dotRadius}
					r={dotRadius}
					fill="var(--color-dot)"
					stroke="white"
					stroke-width="5"
				/>
			{/if}
		</svg>
		<div class="title">
			<h2 class="display" id="climb-title">Eight years up</h2>
			<ol>
				{#each camps as camp (camp.job)}
					<li>
						<span aria-current={job?.id === camp.job ? 'step' : undefined}
							>{companyOf(camp.job)}</span
						>
					</li>
				{/each}
			</ol>
		</div>
		<div class="job" aria-live="polite">
			{#if job}
				<h3>{job.company}</h3>
				<p class="role">{job.role}, {job.period}</p>
				<p>{job.summary}</p>
				{#if job.project}
					<a class="link" href="/projects/{job.project}">See what I shipped</a>
				{/if}
			{:else}
				<h3>Start of the trail, 2018</h3>
				<p>Scroll to climb.</p>
			{/if}
		</div>
	</div>
</section>

<style>
	.climb {
		position: relative;
		height: calc(var(--screen) * 4);
		background: #d9e9ff;
	}
	.pin {
		position: sticky;
		top: 0;
		height: var(--screen);
		overflow: hidden;
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.ahead,
	.casing,
	.behind {
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.ahead {
		stroke: white;
		stroke-width: 4;
		stroke-dasharray: 3 11;
	}
	.casing {
		stroke: white;
		stroke-width: 14;
	}
	.behind {
		stroke: var(--color-dot);
		stroke-width: 6;
	}
	.camp circle {
		fill: white;
		stroke: var(--color-night);
		stroke-width: 4;
	}
	.camp.reached circle {
		fill: var(--color-night);
	}
	.camp text {
		fill: var(--color-night);
		stroke: #d9e9ff;
		stroke-width: 5px;
		paint-order: stroke;
		font-size: 20px;
		font-weight: 700;
	}
	.title {
		position: absolute;
		inset: 34px var(--gutter) auto;
		color: var(--color-night);
	}
	ol {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 20px;
		margin-top: 14px;
		font-size: 17px;
		font-weight: 600;
	}
	ol span {
		border-bottom: 3px solid transparent;
	}
	[aria-current] {
		border-color: var(--color-dot);
	}
	.job {
		position: absolute;
		right: var(--gutter);
		bottom: 34px;
		width: min(460px, 88vw);
		min-height: 150px;
		color: white;
	}
	h3 {
		font-size: 25px;
		font-weight: 700;
		line-height: 1.15;
	}
	.role {
		color: #8ec0ff;
		font-size: 17px;
	}
	@media (max-width: 760px) {
		.job {
			display: flex;
			flex-direction: column;
			justify-content: flex-end;
			align-items: flex-start;
		}
		ol {
			gap: 2px 14px;
			font-size: 15px;
		}
	}
</style>
