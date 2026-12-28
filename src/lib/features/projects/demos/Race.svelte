<script lang="ts">
	import type { RaceLane } from '#lib/content/projects.js';

	const { slow, fast }: { slow: RaceLane; fast: RaceLane } = $props();
</script>

<div class="scene">
	{#each [slow, fast] as lane, i (lane.label)}
		<div>
			<p><b>{lane.label}</b><span>{lane.result}</span></p>
			<div class="lane"><i class={{ fast: i === 1 }} style:--time="{lane.seconds}s"></i></div>
		</div>
	{/each}
</div>

<style>
	.scene {
		display: grid;
		gap: 30px;
	}
	p {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px;
		font-size: 20px;
	}
	span {
		font-size: clamp(26px, 3.2vw, 42px);
		font-weight: 800;
		letter-spacing: -0.04em;
	}
	.lane {
		position: relative;
		height: 68px;
		margin-top: 8px;
		border-radius: 34px;
		background: #00000017;
	}
	i {
		position: absolute;
		top: 6px;
		left: calc(100% - 62px);
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: var(--color-ink);
		animation: cross var(--time) linear both;
	}
	.fast {
		background: var(--color-dot);
	}
	@keyframes cross {
		from {
			left: 6px;
		}
	}
</style>
