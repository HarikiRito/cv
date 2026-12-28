<script lang="ts">
	const { score }: { score: number } = $props();
	const length = 471; // circumference of the dial: 2πr with r = 75
</script>

<div class="scene">
	<svg viewBox="0 0 200 200" aria-hidden="true">
		<circle cx="100" cy="100" r="75" />
		<circle
			class="value"
			cx="100"
			cy="100"
			r="75"
			stroke-dasharray={length}
			style:--from={length}
			style:--to={length * (1 - score / 100)}
		/>
	</svg>
	<p><b>{score}+</b>out of 100</p>
</div>

<style>
	.scene {
		position: relative;
		width: min(340px, 100%);
		margin: auto;
	}
	circle {
		fill: none;
		stroke: #0a14302b;
		stroke-width: 20;
	}
	.value {
		stroke: var(--color-dot);
		stroke-linecap: round;
		stroke-dashoffset: var(--to);
		transform: rotate(-90deg);
		transform-origin: center;
		animation: fill 1.4s cubic-bezier(0.3, 0.8, 0.3, 1);
	}
	@keyframes fill {
		from {
			stroke-dashoffset: var(--from);
		}
	}
	p {
		position: absolute;
		inset: 0;
		display: grid;
		place-content: center;
		text-align: center;
		line-height: 1.1;
	}
	b {
		font-size: 72px;
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 1;
	}
</style>
