<script lang="ts">
	import type { Snippet } from 'svelte';
	import { whenEntering } from '#lib/features/journey/motion.js';

	const { children }: { children: Snippet } = $props();
	let run = $state(0);
</script>

<!-- Demos are CSS animations. Re-mounting them starts them again each time they scroll into view. -->
<div class="frame" {@attach whenEntering(() => run++)}>
	{#key run}
		<div class={{ waiting: run === 0 }}>{@render children()}</div>
	{/key}
</div>

<style>
	.frame {
		width: 100%;
	}
	.waiting :global(*) {
		animation-play-state: paused !important;
	}
</style>
