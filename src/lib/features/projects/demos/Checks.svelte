<script lang="ts">
	const { checks, last }: { checks: string[]; last: string } = $props();
	const seconds = 4;
	const stops = $derived(checks.length + 1);
</script>

<div class="scene" style:--stops={stops} style:--time="{seconds}s">
	<div class="track" aria-hidden="true"><i></i></div>
	<ol>
		{#each checks as check, i (check)}
			<li style:--at="{((i + 1) / stops) * seconds - 0.35}s">
				<b aria-hidden="true">✓</b>{check}
			</li>
		{/each}
		<li class="live" style:--at="{seconds - 0.1}s"><b aria-hidden="true">✓</b>{last}</li>
	</ol>
</div>

<style>
	.scene {
		position: relative;
		padding: 30px 0;
	}
	.track {
		position: absolute;
		top: 62px;
		left: 0;
		right: calc(100% / var(--stops) / 2);
		height: 6px;
		border-radius: 3px;
		background: var(--color-ink);
	}
	.track i {
		position: absolute;
		top: -15px;
		left: calc(100% - 18px);
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background: var(--color-dot);
		animation: roll var(--time) linear both;
	}
	@keyframes roll {
		from {
			left: -18px;
		}
	}
	ol {
		position: relative;
		display: grid;
		grid-template-columns: repeat(var(--stops), 1fr);
		text-align: center;
		font-size: clamp(15px, 1.5vw, 19px);
		font-weight: 700;
		line-height: 1.2;
	}
	b {
		display: grid;
		place-items: center;
		width: 70px;
		height: 70px;
		margin: 0 auto 14px;
		border: 6px solid var(--color-ink);
		border-radius: 20px;
		background: #007a41;
		color: white;
		font-size: 32px;
		animation: pass 0.45s var(--at) both;
	}
	.live b {
		border-radius: 50%;
	}
	@keyframes pass {
		from {
			background: white;
			color: transparent;
		}
		50% {
			transform: scale(1.2);
		}
	}
	@media (max-width: 480px) {
		b {
			width: 54px;
			height: 54px;
			border-width: 5px;
			font-size: 24px;
		}
		.track {
			top: 54px;
		}
	}
</style>
