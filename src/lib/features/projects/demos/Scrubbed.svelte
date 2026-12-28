<script lang="ts">
	import type { Snippet } from 'svelte';
	import { scrub } from '#lib/features/journey/motion.js';

	const { children }: { children: Snippet<[number]> } = $props();
	let progress = $state(0);
</script>

<!-- Demos that move with the scroll, forwards and backwards. -->
<div {@attach scrub((value) => (progress = value))}>{@render children(progress)}</div>

<style>
	div {
		width: 100%;
	}
</style>
