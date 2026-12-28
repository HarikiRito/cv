<script lang="ts">
	const { progress }: { progress: number } = $props();
	const lines = [62, 84, 48, 72];
	const talk = [
		{ from: 'AI reviewer', text: 'Could this be empty here?' },
		{ from: 'Engineer', text: 'No, it is checked one step earlier.' },
		{ from: 'AI reviewer', text: 'You are right. Approved.' }
	];
</script>

<div class="review">
	<div class="code" aria-hidden="true">
		{#each lines as width, i (i)}
			<i class={{ flagged: i === 1 }} style:width="{width}%"></i>
		{/each}
	</div>
	{#each talk as { from, text }, i (i)}
		<p class={{ engineer: i === 1, approved: i === 2, on: progress > 0.2 + i * 0.25 }}>
			<b>{from}</b>
			{text}
		</p>
	{/each}
</div>

<style>
	.review {
		display: grid;
		gap: 12px;
		max-width: 480px;
		margin: auto;
	}
	.code {
		display: grid;
		gap: 13px;
		margin-bottom: 8px;
		padding: 26px;
		border-radius: 20px;
		background: var(--color-night);
	}
	i {
		height: 11px;
		border-radius: 6px;
		background: #5c7fc4;
	}
	.flagged {
		background: white;
	}
	p {
		width: fit-content;
		max-width: 88%;
		padding: 12px 20px 14px;
		border-radius: 20px 20px 20px 5px;
		background: white;
		font-size: 18px;
		line-height: 1.35;
		opacity: 0;
		transform: translateY(18px) scale(0.96);
		transform-origin: 0 100%;
		transition:
			opacity 0.25s,
			transform 0.45s cubic-bezier(0.2, 1.5, 0.4, 1);
	}
	.on {
		opacity: 1;
		transform: none;
	}
	b {
		display: block;
		font-size: 16px;
		font-weight: 600;
		color: var(--color-soft);
	}
	.engineer {
		justify-self: end;
		border-radius: 20px 20px 5px;
		background: var(--color-blue);
		color: white;
		transform-origin: 100% 100%;
	}
	.engineer b {
		color: white;
	}
	.approved {
		background: var(--color-dot);
	}
	.approved b {
		color: var(--color-ink);
	}
</style>
