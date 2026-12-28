<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersStill } from '#lib/features/journey/motion.js';

	const { days, run }: { days: number; run: number } = $props();
	const blocks = 7;
	let day = $state(0);

	onMount(() => {
		if (run === 0) return;
		if (prefersStill()) {
			day = days;
			return;
		}
		const timer = setInterval(() => {
			day++;
			if (day >= days) clearInterval(timer);
		}, 260);
		return () => clearInterval(timer);
	});
</script>

<div class="scene">
	<div class="phone" aria-hidden="true">
		{#each { length: blocks } as _, i (i)}
			<i class={{ done: day >= ((i + 1) * days) / blocks }}></i>
		{/each}
	</div>
	<div>
		<p class="day">Day {day}</p>
		<div class="calendar" aria-hidden="true">
			{#each { length: days } as _, i (i)}<i class={{ past: i < day }}></i>{/each}
		</div>
	</div>
</div>

<style>
	.scene {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: clamp(24px, 5vw, 64px);
	}
	.phone {
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-template-rows: 28px 1.6fr 1fr 1fr 44px;
		gap: 9px;
		width: 196px;
		height: 380px;
		flex: none;
		padding: 16px 13px;
		border: 9px solid var(--color-ink);
		border-radius: 34px;
		background: white;
	}
	.phone i {
		border: 2px dashed #b9b5ab;
		border-radius: 8px;
		background: #efeeea;
	}
	.phone i:nth-child(-n + 2),
	.phone i:last-child {
		grid-column: 1 / -1;
	}
	.phone .done {
		border: 0;
		background: var(--color-night);
		animation: build 0.45s cubic-bezier(0.2, 1.8, 0.4, 1);
	}
	.phone .done:nth-child(2) {
		background: #7cbcd9;
	}
	.phone .done:last-child {
		border-radius: 99px;
		background: var(--color-dot);
	}
	@keyframes build {
		from {
			transform: scale(0.6);
		}
	}
	.day {
		font-size: clamp(38px, 5vw, 68px);
		font-weight: 800;
		letter-spacing: -0.05em;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.calendar {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		gap: 7px;
		width: clamp(120px, 15vw, 210px);
		margin-top: 12px;
	}
	.calendar i {
		aspect-ratio: 1;
		border-radius: 50%;
		background: #0000001c;
	}
	.calendar .past {
		background: var(--color-dot);
	}
	@media (max-width: 480px) {
		.scene {
			flex-direction: column;
			text-align: center;
		}
		.phone {
			width: 160px;
			height: 300px;
		}
		.calendar {
			width: 200px;
		}
	}
</style>
