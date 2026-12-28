<script lang="ts">
	import { layers } from '#lib/content/profile.js';
	import { clamp } from './motion.js';
	import { screen } from './screen.svelte.js';

	let section: HTMLElement;
	let scrolled = $state(0);
	const current = $derived(clamp(Math.floor((scrolled - 0.12) / 0.21), 0, layers.length - 1));

	const plates = [
		{ top: '#ffffff', side: '#cfcdc4' },
		{ top: '#ff4b2b', side: '#b52a10' },
		{ top: '#3a3356', side: '#14121f' },
		{ top: '#c9ccd1', side: '#979ba2' }
	];

	function onscroll() {
		const distance = section.offsetHeight - screen.height * 0.75;
		scrolled = clamp((scrollY - section.offsetTop + screen.height * 0.35) / distance);
	}
	$effect(onscroll);
</script>

<svelte:window {onscroll} onresize={onscroll} />

<section class="layers" bind:this={section}>
	<div class="pin">
		<div class="stack" style:--open={clamp(scrolled / 0.3)} aria-hidden="true">
			{#each plates as plate, i (i)}
				<div
					class={['plate', { dim: i !== current }]}
					style:--level={3 - i}
					style:--top={plate.top}
					style:--side={plate.side}
				></div>
			{/each}
		</div>
		<div>
			<h2 class="display">What I can build for you</h2>
			<ul>
				{#each layers as layer, i (layer.title)}
					<li class={{ on: i === current }}>
						<h3>{layer.title}</h3>
						<p>{layer.body}</p>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.layers {
		position: relative;
		height: calc(var(--screen) * 3.2);
		background: #efeeea;
	}
	.pin {
		position: sticky;
		top: 0;
		display: grid;
		grid-template-columns: 1.1fr 1fr;
		align-items: center;
		gap: 30px;
		height: var(--screen);
		padding: 0 var(--gutter);
		overflow: hidden;
	}
	.stack {
		--size: min(27vw, calc(var(--screen) * 0.32));
		--spread: 0.115;
		position: relative;
		height: calc(var(--screen) * 0.8);
	}
	.plate {
		position: absolute;
		top: 50%;
		left: 50%;
		z-index: var(--level);
		width: var(--size);
		height: var(--size);
		margin: calc(var(--size) * -0.5);
		border-radius: 12%;
		background: var(--top);
		box-shadow: -8px 8px 0 var(--side);
		transform: translateY(
				calc((1.5 - var(--level)) * (18px + var(--open) * var(--screen) * var(--spread)))
			)
			rotateX(60deg) rotateZ(-45deg);
		transition: filter 0.3s;
	}
	.plate::after {
		content: '';
		position: absolute;
		inset: 11%;
		border: 3px solid #ffffff70;
		border-radius: 10%;
	}
	.dim {
		filter: saturate(0.45) opacity(0.72);
	}
	ul {
		margin-top: 26px;
	}
	li {
		padding: 12px 0;
		border-top: 2px solid #cfcdc4;
		color: var(--color-soft);
	}
	h3 {
		font-size: 25px;
		font-weight: 700;
	}
	p {
		max-height: 0;
		overflow: hidden;
		font-size: 18px;
		transition: max-height 0.4s;
	}
	.on {
		color: var(--color-ink);
	}
	.on h3 {
		color: #c8300f;
	}
	.on p {
		max-height: 110px;
	}
	@media (max-width: 760px) {
		.pin {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: 42% 1fr;
			align-items: start;
			gap: 0;
		}
		.stack {
			--size: 32vw;
			--spread: 0.055;
			height: 100%;
		}
		ul {
			margin-top: 12px;
		}
		li {
			padding: 7px 0;
		}
		h3 {
			font-size: 20px;
		}
		p {
			font-size: 16px;
		}
	}
</style>
