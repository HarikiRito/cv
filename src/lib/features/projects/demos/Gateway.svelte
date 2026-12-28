<script lang="ts">
	const rows = [60, 140, 220, 300];
	const paths = rows.map((y) => `M96 180H250C350 180 350 ${y} 450 ${y}`);
</script>

<!-- One dot leaves, splits at the door, visits every service and comes back as one answer. -->
<svg
	viewBox="0 0 560 360"
	role="img"
	aria-label="One question goes in, four services answer together"
>
	{#each paths as path (path)}
		<path class="wire" d={path} />
	{/each}
	{#each rows as y (y)}
		<rect x="450" y={y - 28} width="92" height="56" rx="14" />
	{/each}
	<rect class="door" x="222" y="112" width="58" height="136" rx="12" />
	<rect class="phone" x="18" y="104" width="78" height="152" rx="16" />
	{#each paths as path (path)}
		<circle r="15" fill="var(--color-dot)" style:offset-path="path('{path}')" />
	{/each}
	<rect class="answer" x="30" y="146" width="54" height="68" rx="8" />
	<g class="words">
		<text x="57" y="290">App</text>
		<text x="251" y="290">One door</text>
		<text x="496" y="350">Services</text>
	</g>
</svg>

<style>
	svg {
		width: 100%;
		max-width: 640px;
		margin: auto;
	}
	.wire {
		fill: none;
		stroke: #0000002b;
		stroke-width: 5;
	}
	rect {
		fill: var(--color-ink);
	}
	.phone {
		fill: white;
		stroke: var(--color-ink);
		stroke-width: 8;
	}
	.door {
		fill: var(--color-night);
	}
	circle {
		offset-rotate: 0deg;
		animation: visit 3.4s cubic-bezier(0.5, 0, 0.5, 1) both;
	}
	@keyframes visit {
		0% {
			offset-distance: 0%;
		}
		46%,
		56% {
			offset-distance: 100%;
		}
		99% {
			opacity: 1;
		}
		100% {
			offset-distance: 0%;
			opacity: 0;
		}
	}
	.answer {
		fill: var(--color-dot);
		transform-box: fill-box;
		transform-origin: center;
		animation: answer 0.45s 3.35s cubic-bezier(0.2, 1.7, 0.4, 1) both;
	}
	@keyframes answer {
		from {
			opacity: 0;
			transform: scale(0.3);
		}
	}
	text {
		font-size: 20px;
		font-weight: 700;
		text-anchor: middle;
	}
</style>
