<script lang="ts">
	import type { Snippet } from 'svelte';
	import { whenVisible } from '#lib/features/journey/motion.js';

	interface Props {
		/** Text for the replay button. Leave out for demos with their own controls. */
		action?: string;
		/** `run` goes up on every replay, so a demo can vary what it shows. */
		children: Snippet<[number]>;
	}
	const { action, children }: Props = $props();
	let run = $state(0);
</script>

<!-- Demos are CSS animations. They start when seen, and re-mounting them starts them again. -->
<div class="frame" {@attach whenVisible(() => (run = Math.max(run, 1)), 0.4)}>
	{#key run}
		<div class={['stage', { waiting: action && run === 0 }]}>{@render children(run)}</div>
	{/key}
	{#if action}
		<button type="button" class="pill" onclick={() => run++}>{action}</button>
	{/if}
</div>

<style>
	.frame {
		display: grid;
		justify-items: center;
		gap: 20px;
		width: 100%;
	}
	.stage {
		width: 100%;
	}
	.waiting :global(*) {
		animation-play-state: paused !important;
	}
</style>
