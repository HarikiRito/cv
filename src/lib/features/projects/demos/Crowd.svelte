<script lang="ts">
	interface Props {
		total: number;
		start: number;
		goal: number;
		unit: string;
		action: string;
	}
	const { total, start, goal, unit, action }: Props = $props();

	const columns = $derived(total > 20 ? 10 : 4);
	const step = $derived(total > 20 ? 15 : 1);
	// A fixed shuffle (37 shares no factor with 100 or 11), so dots light up all over the place.
	const order = $derived(Array.from({ length: total }, (_, i) => (i * 37 + 11) % total));
	const begin = () => order.slice(0, start);
	let lit = $state<number[]>(begin());

	const light = (dots: number[]) => {
		const fresh = dots.filter((dot) => !lit.includes(dot));
		lit = [...lit, ...fresh].slice(0, goal);
	};
	const next = () => {
		if (lit.length >= goal) lit = begin();
		else light(order.filter((dot) => !lit.includes(dot)).slice(0, step));
	};

	function sweep(event: PointerEvent & { currentTarget: HTMLElement }) {
		const box = event.currentTarget.getBoundingClientRect();
		const cell = box.width / columns;
		const rows = Math.ceil(total / columns);
		const near = order.filter((dot) => {
			const x = ((dot % columns) + 0.5) * cell;
			const y = ((Math.floor(dot / columns) + 0.5) * box.height) / rows;
			return Math.hypot(event.clientX - box.left - x, event.clientY - box.top - y) < cell * 0.9;
		});
		light(near);
	}
</script>

<div class="scene">
	<div
		class="dots"
		style:--columns={columns}
		onpointermove={sweep}
		onpointerdown={sweep}
		role="presentation"
	>
		{#each { length: total } as _, i (i)}
			<i class={{ lit: lit.includes(i) }}></i>
		{/each}
	</div>
	<div class="side">
		<p aria-live="polite">
			<b>{lit.length}{unit.startsWith('%') ? '%' : ''}</b>
			{unit.replace('% ', '')}
		</p>
		<button type="button" class="pill" onclick={next}>
			{lit.length >= goal ? 'Start over' : action}
		</button>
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
		touch-action: pan-y;
	}
	i {
		aspect-ratio: 1;
		border-radius: 50%;
		background: #00000017;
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
		margin-bottom: 18px;
		font-size: 20px;
	}
	b {
		display: block;
		font-size: 92px;
		font-weight: 800;
		letter-spacing: -0.06em;
		line-height: 0.95;
		font-variant-numeric: tabular-nums;
	}
</style>
