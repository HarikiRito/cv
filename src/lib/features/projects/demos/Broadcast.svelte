<script lang="ts">
	const { event, receivers }: { event: string; receivers: string[] } = $props();
</script>

<div class="scene">
	<div class="source"><i></i><i></i><b>{event}</b></div>
	<ul>
		{#each receivers as receiver (receiver)}
			<li>
				<div class="phone"><span>{event}</span></div>
				{receiver}
			</li>
		{/each}
	</ul>
</div>

<style>
	.scene {
		display: grid;
		justify-items: center;
		gap: 34px;
		overflow: hidden;
		padding-top: 20px;
	}
	.source {
		position: relative;
		display: grid;
		place-items: center;
		width: 112px;
		height: 112px;
	}
	.source b {
		position: relative;
		display: grid;
		place-items: center;
		width: 112px;
		height: 112px;
		border-radius: 50%;
		background: var(--color-dot);
		color: #1d0500;
		text-align: center;
		line-height: 1.1;
		animation: press 0.5s;
	}
	.source i {
		position: absolute;
		inset: 0;
		border-radius: 50%;
		background: var(--color-dot);
		opacity: 0;
		animation: wave 1.2s 0.3s ease-out;
	}
	.source i:nth-child(2) {
		animation-delay: 0.55s;
	}
	@keyframes press {
		40% {
			transform: scale(0.82);
		}
	}
	@keyframes wave {
		from {
			opacity: 0.45;
		}
		to {
			opacity: 0;
			transform: scale(6.5);
		}
	}
	ul {
		position: relative;
		display: flex;
		justify-content: center;
		gap: clamp(12px, 3.4vw, 44px);
		font-weight: 600;
		text-align: center;
	}
	.phone {
		width: clamp(84px, 11vw, 122px);
		aspect-ratio: 0.58;
		margin-bottom: 10px;
		padding: 12px 7px;
		border: 7px solid var(--color-ink);
		border-radius: 22px;
		background: white;
		animation: buzz 0.4s 1s;
	}
	span {
		display: block;
		padding: 9px 5px;
		border-radius: 9px;
		background: var(--color-dot);
		color: #1d0500;
		font-size: 15px;
		line-height: 1.1;
		animation: pop 0.4s 1s cubic-bezier(0.2, 1.7, 0.4, 1) both;
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: translateY(-24px) scale(0.7);
		}
	}
	@keyframes buzz {
		25%,
		75% {
			transform: rotate(-3deg);
		}
		50% {
			transform: rotate(3deg);
		}
	}
	@media (max-width: 480px) {
		ul {
			gap: 10px;
			width: 100%;
			font-size: 13px;
		}
		li {
			flex: 1;
			min-width: 0;
		}
		.phone {
			width: 100%;
			max-width: 84px;
			margin-inline: auto;
			padding: 8px 4px;
			border-width: 5px;
			border-radius: 18px;
		}
		span {
			padding: 7px 2px;
			font-size: 12px;
		}
	}
</style>
