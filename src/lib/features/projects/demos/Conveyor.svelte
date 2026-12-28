<script lang="ts">
	interface Props {
		input: string;
		machine: string;
		output: string;
		note: string;
	}
	const { input, machine, output, note }: Props = $props();
	const items = Array.from({ length: 7 }, (_, i) => i);
</script>

<!-- Two identical belts, each showing one half: things go in rough and come out finished. -->
<div class="scene">
	<div class="belts" aria-hidden="true">
		<div class="half before">
			{#each items as i (i)}
				<i style:--i={i}></i>
			{/each}
		</div>
		<div class="half after">
			{#each items as i (i)}
				<i style:--i={i}></i>
			{/each}
		</div>
		<div class="belt"></div>
		<div class="machine"><b></b></div>
	</div>
	<div class="labels"><span>{input}</span><b>{machine}</b><span>{output}</span></div>
	<p>{note}</p>
</div>

<style>
	.belts {
		position: relative;
		height: 230px;
		overflow: hidden;
	}
	.half {
		position: absolute;
		inset: 0;
	}
	.before {
		clip-path: inset(0 50% 0 0);
	}
	.after {
		clip-path: inset(0 0 0 50%);
	}
	.half i {
		position: absolute;
		bottom: 40px;
		left: 0;
		width: 54px;
		height: 54px;
		animation: ride 7s linear infinite;
		animation-delay: calc(var(--i) * -1s);
	}
	.before i {
		border: 3px solid var(--color-ink);
		background: #cfcbc0;
		clip-path: polygon(0 12%, 38% 0, 70% 14%, 100% 4%, 92% 60%, 100% 100%, 46% 90%, 6% 100%);
	}
	.after i {
		border-radius: 50%;
		background: var(--color-dot);
	}
	@keyframes ride {
		from {
			left: -60px;
		}
		to {
			left: 100%;
		}
	}
	.belt {
		position: absolute;
		inset: auto 0 22px;
		height: 14px;
		border-radius: 7px;
		background: repeating-linear-gradient(90deg, var(--color-ink) 0 22px, #45415a 22px 44px);
		background-size: 44px;
		animation: belt 0.36s linear infinite;
	}
	@keyframes belt {
		to {
			background-position: 44px;
		}
	}
	.machine {
		position: absolute;
		bottom: 22px;
		left: calc(50% - 75px);
		display: grid;
		place-items: center;
		width: 150px;
		height: 176px;
		border-radius: 24px 24px 0 0;
		background: var(--color-night);
		animation: hum 0.5s ease-in-out infinite alternate;
		transform-origin: 50% 100%;
	}
	.machine b {
		width: 62px;
		height: 62px;
		border: 9px solid white;
		border-top-color: var(--color-dot);
		border-radius: 50%;
		animation: turn 1.4s linear infinite;
	}
	@keyframes hum {
		to {
			transform: scale(1.02, 0.98);
		}
	}
	@keyframes turn {
		to {
			rotate: 1turn;
		}
	}
	.labels {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 12px;
		text-align: center;
		font-size: 18px;
	}
	p {
		margin-top: 18px;
		text-align: center;
		font-size: clamp(22px, 2.4vw, 30px);
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.15;
	}
	@media (max-width: 480px) {
		.half i {
			width: 32px;
			height: 32px;
		}
		.machine {
			left: calc(50% - 52px);
			width: 104px;
			height: 136px;
		}
		.belts {
			height: 180px;
		}
		.labels {
			font-size: 16px;
		}
	}
</style>
