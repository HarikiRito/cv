<script lang="ts">
	interface Props {
		/** Which letters have popped up. The intro raises them one by one. */
		risen?: boolean[];
		firstDot?: boolean;
		lastDot?: boolean;
		/** Drops the last dot in from above. */
		dropping?: boolean;
	}
	const { risen, firstDot = true, lastDot = true, dropping = false }: Props = $props();

	// Dotless ı, because the dots are drawn separately: the last one is the star of the site.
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
		return { x: x + letter.offsetWidth / 2, y: y + em * 0.175, r: em * 0.088 };
	}
</script>

<div class="wordmark" role="img" aria-label="Hariki" bind:this={root}>
	{#each letters as letter, index (index)}
		<span class={{ down: risen && !risen[index] }} bind:this={elements[index]}>
			{letter}
			{#if index === 3 && firstDot}<i class="dot ink"></i>{/if}
			{#if index === 5 && lastDot}<i class={['dot', { dropping }]}></i>{/if}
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
		letter-spacing: -0.045em;
		white-space: nowrap;
	}
	span {
		position: relative;
		display: block;
		transform-origin: 50% 84%;
		transition: transform 0.55s cubic-bezier(0.2, 2.1, 0.4, 1);
	}
	.down {
		transform: scaleY(0);
		visibility: hidden;
	}
	.dot {
		position: absolute;
		left: calc(50% - 0.0225em);
		top: 0.087em;
		width: 0.176em;
		height: 0.176em;
		margin-left: -0.088em;
		border-radius: 50%;
		background: var(--color-dot);
	}
	.ink {
		background: currentColor;
	}
	.dropping {
		animation: drop 1.5s 0.2s both;
	}
	@keyframes drop {
		0% {
			transform: translateY(calc(var(--screen) * -0.9));
			animation-timing-function: ease-in;
		}
		40%,
		78%,
		100% {
			transform: none;
			animation-timing-function: ease-out;
		}
		60% {
			transform: translateY(-0.4em);
			animation-timing-function: ease-in;
		}
		88% {
			transform: translateY(-0.1em);
			animation-timing-function: ease-in;
		}
	}
</style>
