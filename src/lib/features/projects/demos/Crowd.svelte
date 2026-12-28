<script lang="ts">
	interface Props {
		total: number;
		start: number;
		goal: number;
		unit: string;
		progress: number;
	}
	const { total, start, goal, unit, progress }: Props = $props();

	const columns = $derived(total > 20 ? 10 : 4);
	const count = $derived(Math.round(start + (goal - start) * progress));
	// A fixed shuffle (37 shares no factor with 100 or 11), so dots light up all over the place.
	const rank = $derived.by(() => {
		const ranks: number[] = [];
		for (let i = 0; i < total; i++) ranks[(i * 37 + 11) % total] = i;
		return ranks;
	});
</script>

<div class="scene">
	<div class="dots" style:--columns={columns} aria-hidden="true">
		{#each { length: total } as _, i (i)}
			<i class={{ lit: (rank[i] ?? 0) < count }}></i>
		{/each}
	</div>
	<div class="side">
		<p aria-live="polite">
			<b>{count}{unit.startsWith('%') ? '%' : ''}</b>
			{unit.replace('% ', '')}
		</p>
	</div>
</div>

<style>
	.scene {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: 28px 48px;
	}
	.dots {
		display: grid;
		grid-template-columns: repeat(var(--columns), 1fr);
		gap: 9px;
		width: min(360px, 100%);
	}
	i {
		aspect-ratio: 1;
		border-radius: 50%;
		background: #0a14302b;
		transition:
			background 0.3s,
			transform 0.4s cubic-bezier(0.2, 2, 0.4, 1);
	}
	.lit {
		background: var(--color-dot);
		transform: scale(1.08);
	}
	.side {
		min-width: 200px;
		text-align: center;
	}
	p {
		font-size: 20px;
	}
	b {
		display: block;
		font-size: 92px;
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 0.95;
		font-variant-numeric: tabular-nums;
	}
</style>
