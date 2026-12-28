<script lang="ts">
	import { flip } from 'svelte/animate';
	import { prefersStill } from '#lib/features/journey/motion.js';

	// The same six blocks every time. Only their order and width (in columns of 6) change.
	const blocks = ['#14121f', '#ff4b2b', '#7a4b86', '#ffc83d', '#8fb7cc', '#ffffff'];
	const pages = [
		[
			[0, 6],
			[1, 4],
			[5, 2],
			[2, 2],
			[3, 2],
			[4, 2]
		],
		[
			[0, 6],
			[4, 3],
			[3, 3],
			[5, 2],
			[1, 4],
			[2, 6]
		],
		[
			[2, 2],
			[1, 4],
			[0, 6],
			[3, 2],
			[5, 2],
			[4, 2]
		]
	] as const;
	const names = ['Home page', 'News page', 'Race page'];
	let page = $state(0);
</script>

<div class="scene">
	<div class="browser" aria-hidden="true">
		{#each pages[page % pages.length] ?? [] as [block, columns] (block)}
			<i
				animate:flip={{ duration: prefersStill() ? 0 : 700 }}
				style:background={blocks[block]}
				style:grid-column="span {columns}"
			></i>
		{/each}
	</div>
	<p aria-live="polite">{names[page % names.length]}</p>
	<button class="pill" onclick={() => page++}>Build another page</button>
</div>

<style>
	.scene {
		display: grid;
		justify-items: center;
		gap: 16px;
	}
	.browser {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		grid-auto-rows: 1fr;
		gap: 11px;
		width: min(500px, 100%);
		height: 320px;
		padding: 38px 14px 14px;
		border: 7px solid var(--color-ink);
		border-radius: 22px;
		background: #f4f2ec;
	}
	i {
		border: 2px solid #0000001f;
		border-radius: 10px;
	}
	p {
		font-size: 24px;
		font-weight: 700;
	}
</style>
