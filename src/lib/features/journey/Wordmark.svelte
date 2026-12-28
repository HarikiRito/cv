<script lang="ts">
	// Dotless ı: the first dot is drawn below, the last one is the moving dot of the opening.
	const letters = ['H', 'a', 'r', 'ı', 'k', 'ı'];
	const elements: HTMLElement[] = $state([]);
	let root: HTMLElement;

	/** Center of the spot above a letter, relative to `container`. Ignores running transforms. */
	export function above(index: number, container: HTMLElement) {
		const letter = elements[index];
		if (!letter) throw new Error(`No letter ${index}`);
		let x = 0;
		let y = 0;
		for (
			let element: HTMLElement | null = letter;
			element && element !== container;
			element = element.offsetParent as HTMLElement | null
		) {
			x += element.offsetLeft;
			y += element.offsetTop;
		}
		const em = parseFloat(getComputedStyle(root).fontSize);
		return { x: x + letter.offsetWidth / 2 + em * 0.029, y: y + em * 0.14, r: em * 0.1 };
	}
</script>

<div class="wordmark" role="img" aria-label="Hariki" bind:this={root}>
	{#each letters as letter, index (index)}
		<span bind:this={elements[index]}>
			{letter}
			{#if index === 3}
				<i class="dot"></i>
			{/if}
		</span>
	{/each}
</div>

<style>
	.wordmark {
		display: flex;
		justify-content: center;
		font-size: var(--wordmark, min(31vw, calc(var(--screen) * 0.42)));
		font-weight: 800;
		line-height: 1;
		letter-spacing: -0.03em;
		white-space: nowrap;
	}
	span {
		position: relative;
		display: block;
	}
	.dot {
		position: absolute;
		left: calc(50% + 0.029em);
		top: 0.04em;
		width: 0.2em;
		height: 0.2em;
		margin-left: -0.1em;
		border-radius: 50%;
		background: currentColor;
	}
</style>
