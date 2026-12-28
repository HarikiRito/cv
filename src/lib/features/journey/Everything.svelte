<script lang="ts">
	import { stages } from '#lib/content/profile.js';
	import { clamp } from './motion.js';
	import ProductScene from './ProductScene.svelte';

	/** The afternoon turns into evening, one stage at a time. */
	const tints = ['#ffe0b0', '#ffd3ae', '#efd0e2', '#dccdf0', '#c3caf2'];

	let section: HTMLElement;
	/** Counts through the stages: 1.5 is halfway through the second one. */
	let position = $state(0);
	const current = $derived(Math.min(Math.floor(position), stages.length - 1));

	function onscroll() {
		const travel = section.offsetHeight - innerHeight;
		position = clamp((scrollY - section.offsetTop) / travel) * stages.length;
	}
	$effect(onscroll);
</script>

<svelte:window {onscroll} onresize={onscroll} />

<section class="everything" bind:this={section} style:background-color={tints[current]}>
	<div class="pin">
		<div class="words">
			<h2 class="display"><span>You bring the idea.</span> <span>I handle the rest.</span></h2>
			<ol>
				{#each stages as { title, body }, i (title)}
					<li class={{ on: i === current, done: i < current }}>
						<h3>{title}</h3>
						<p>{body}</p>
					</li>
				{/each}
			</ol>
		</div>
		<ProductScene {position} stage={current} />
	</div>
</section>

<style>
	.everything {
		position: relative;
		height: calc(var(--screen) * 6);
		background-image: linear-gradient(#ffffff99, transparent 70%);
		transition: background-color 0.6s;
	}
	.pin {
		position: sticky;
		top: 0;
		display: grid;
		grid-template-columns: 1.12fr 1fr;
		align-items: center;
		gap: clamp(24px, 4vw, 72px);
		height: 100svh;
		padding: 28px var(--gutter);
		overflow: hidden;
	}
	h2 {
		font-size: clamp(32px, min(4.1vw, 8.4svh), 84px);
	}
	h2 span {
		display: block;
	}
	ol {
		margin-top: clamp(16px, 4svh, 44px);
	}
	li {
		position: relative;
		padding: clamp(4px, 1svh, 10px) 0 clamp(4px, 1svh, 10px) 38px;
		color: var(--color-soft);
		transition: color 0.3s;
	}
	li::before {
		content: '';
		position: absolute;
		top: calc(clamp(4px, 1svh, 10px) + 0.62em);
		left: 0;
		width: 16px;
		height: 16px;
		border: 3px solid #7d8fb3;
		border-radius: 50%;
		transition: all 0.35s cubic-bezier(0.2, 1.8, 0.4, 1);
	}
	li:not(:last-child)::after {
		content: '';
		position: absolute;
		top: calc(clamp(4px, 1svh, 10px) + 0.62em + 20px);
		bottom: calc(-0.62em - clamp(4px, 1svh, 10px) + 4px);
		left: 6.5px;
		width: 3px;
		background: #b9c9e4;
		transition: background 0.3s;
	}
	.on::before,
	.done::before {
		border-color: var(--color-dot);
		background: var(--color-dot);
	}
	.on::before {
		transform: scale(1.45);
	}
	.done:not(:last-child)::after {
		background: var(--color-dot);
	}
	h3 {
		font-size: clamp(21px, min(1.9vw, 3.6svh), 32px);
		font-weight: 700;
		line-height: 1.4;
	}
	p {
		max-width: 25em;
		max-height: 0;
		overflow: hidden;
		font-size: clamp(17px, min(1.5vw, 2.9svh), 25px);
		line-height: 1.4;
		opacity: 0;
		transition:
			max-height 0.45s ease,
			opacity 0.3s;
	}
	.on {
		color: var(--color-ink);
	}
	.on p {
		max-height: 6em;
		opacity: 1;
	}
	@media (max-width: 760px) {
		.pin {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: auto minmax(0, 1fr);
			gap: 8px;
			padding: 22px var(--gutter) 14px;
		}
		h2 {
			font-size: clamp(27px, 8.4vw, 40px);
		}
		/* Only the current stage has room for words, so the names form a row above it. */
		ol {
			position: relative;
			display: flex;
			justify-content: space-between;
			margin-top: 14px;
			padding-bottom: 82px;
		}
		li {
			position: static;
			padding: 0;
		}
		li::before,
		li::after {
			display: none;
		}
		h3 {
			font-size: 16px;
			border-bottom: 4px solid transparent;
		}
		.on h3 {
			border-color: var(--color-dot);
		}
		p {
			position: absolute;
			inset: 40px 0 auto;
			max-height: none;
			font-size: 17px;
		}
	}
</style>
