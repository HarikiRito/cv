<script lang="ts">
	import type { Proof } from '#lib/content/profile.js';
	import Rebuild from '#lib/features/projects/demos/Rebuild.svelte';
	import Review from '#lib/features/projects/demos/Review.svelte';
	import { animate } from './motion.js';

	const { proof }: { proof: Proof } = $props();
	let progress = $state(0);
	let width = $state(1280);
	let height = $state(720);
	/** The demos are drawn in px, so they are enlarged along with the screen. */
	const zoom = $derived(
		Math.max(Math.min(0.8, height / 1020), Math.min(width / 100, height * 0.0178) / 16)
	);

	$effect(() => {
		const run = new AbortController();
		animate(700, run.signal, () => undefined)
			.then(() => animate(3200, run.signal, (value) => (progress = value)))
			.catch(() => undefined);
		return () => run.abort();
	});
</script>

<svelte:window bind:innerWidth={width} bind:innerHeight={height} />

<figure>
	<figcaption>{proof.caption}</figcaption>
	<div style:zoom>
		{#if proof.demo === 'rebuild'}
			<Rebuild days={14} {progress} />
		{:else}
			<Review {progress} />
		{/if}
	</div>
</figure>

<style>
	figure {
		position: relative;
		padding: max(20px, calc(var(--s) * 2.2));
		border-radius: max(20px, calc(var(--s) * 1.6));
		background: var(--color-sky);
		box-shadow: 0 calc(var(--s) * 1.6) calc(var(--s) * 5) #04261f66;
		color: var(--color-ink);
	}
	figcaption {
		margin-bottom: max(16px, calc(var(--s) * 1.6));
		font-size: max(18px, calc(var(--s) * 1.4));
		font-weight: 700;
	}
</style>
