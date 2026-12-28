<script lang="ts">
	let paid = $state(false);
</script>

<div class="phone">
	<div class={['content', { paid }]} aria-hidden="true">
		<i></i><i></i><i></i><i></i>
		<svg viewBox="0 0 60 70" aria-hidden="true">
			<path class="shackle" d="M16 34V22a14 14 0 0 1 28 0v12" />
			<rect x="6" y="32" width="48" height="36" rx="9" fill="var(--color-ink)" />
		</svg>
		{#if paid}
			<b></b>
		{/if}
	</div>
	<p aria-live="polite">{paid ? 'Unlocked' : 'Locked'}</p>
	<button type="button" class={['pill', { 'pill-dot': !paid }]} onclick={() => (paid = !paid)}>
		{paid ? 'Reset' : 'Buy'}
	</button>
</div>

<style>
	.phone {
		display: grid;
		gap: 12px;
		width: 236px;
		margin: auto;
		padding: 26px 18px;
		border: 9px solid var(--color-ink);
		border-radius: 38px;
		background: white;
		text-align: center;
	}
	.content {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 9px;
		height: 236px;
	}
	i {
		border-radius: 12px;
		background: #d8d5cc;
		transition:
			background 0.4s 0.7s,
			transform 0.5s 0.7s cubic-bezier(0.2, 2, 0.4, 1);
	}
	.paid i {
		background: #c9bdf2;
	}
	.paid i:nth-child(2) {
		background: #ffc83d;
	}
	.paid i:nth-child(3) {
		background: #7cbcd9;
	}
	svg {
		position: absolute;
		top: calc(50% - 46px);
		left: calc(50% - 38px);
		width: 76px;
		transition:
			opacity 0.3s 0.8s,
			transform 0.4s 0.8s;
	}
	.shackle {
		fill: none;
		stroke: var(--color-ink);
		stroke-width: 9;
		transition: transform 0.25s 0.5s;
	}
	.paid svg {
		opacity: 0;
		transform: scale(1.5);
	}
	.paid .shackle {
		transform: translateY(-11px);
	}
	/* The payment: a dot that flies from the button into the lock. */
	b {
		position: absolute;
		top: calc(50% - 4px);
		left: calc(50% - 14px);
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: var(--color-dot);
		animation: pay 0.55s cubic-bezier(0.3, 0, 0.2, 1) forwards;
	}
	@keyframes pay {
		from {
			transform: translateY(190px) scale(1.8);
		}
		90% {
			opacity: 1;
		}
		to {
			opacity: 0;
		}
	}
	p {
		font-weight: 700;
	}
</style>
