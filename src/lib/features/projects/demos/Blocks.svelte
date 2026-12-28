<script lang="ts">
	import { flip } from 'svelte/animate';

	// The same six blocks every time. Only their order and width (in columns of 6) change.
	const blocks = ['#0a1430', '#00a85a', '#1257ff', '#6fdca6', '#8ec0ff', '#ffffff'];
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
	const { progress }: { progress: number } = $props();
	const page = $derived(Math.min(pages.length - 1, Math.floor(progress * pages.length)));
</script>

<div class="scene">
	<div class="browser" aria-hidden="true">
		{#each pages[page] ?? [] as [block, columns] (block)}
			<i
				animate:flip={{ duration: 700 }}
				style:background={blocks[block]}
				style:grid-column="span {columns}"
			></i>
		{/each}
	</div>
	<p aria-live="polite">{names[page]}</p>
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
		background: #eef6ff;
	}
	i {
		border: 2px solid #0a14302b;
		border-radius: 10px;
	}
	p {
		font-size: 24px;
		font-weight: 700;
	}
</style>
