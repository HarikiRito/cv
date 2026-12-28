<script lang="ts">
	import type { Spot } from './motion.js';

	/** Lines of type, each stretched to the full width, or as large as the height allows. */
	const { lines, spread = false }: { lines: string[]; spread?: boolean } = $props();

	let root: HTMLElement;

	function stretch() {
		const rows = [...root.children] as HTMLElement[];
		const { clientWidth: width, clientHeight: height } = root;
		if (!width || !height) return;
		for (const row of rows) row.style.fontSize = '100px';
		const sizes = rows.map((row) => (100 * width) / (row.offsetWidth - 3));
		const shrink = Math.min(1, height / sizes.reduce((sum, size) => sum + size * 1.11, 0));
		rows.forEach((row, i) => {
			const size = (sizes[i] ?? 100) * shrink;
			row.style.fontSize = `${size}px`;
			// The font gets wider at some sizes, so measure once more at the real one.
			const inked = row.offsetWidth - size * 0.03;
			if (inked > width) row.style.fontSize = `${(size * width) / inked}px`;
		});
	}

	export const rows = () => [...root.children] as HTMLElement[];
	export const letters = () => [...root.querySelectorAll<HTMLElement>('.letter')];
	export const glyphs = () => [...root.querySelectorAll<HTMLElement>('.glyph')];

	/** The missing dot of the last letter, relative to `container`. Read it before animating. */
	export function lastDot(container: HTMLElement): Spot {
		const letter = letters().at(-1);
		if (!letter) throw new Error('Poster has no letters');
		const box = letter.getBoundingClientRect();
		const frame = container.getBoundingClientRect();
		const em = parseFloat(getComputedStyle(letter).fontSize);
		return {
			x: box.left - frame.left + box.width / 2 + 0.029 * em,
			y: box.top - frame.top + 0.13 * em,
			r: 0.1 * em
		};
	}

	$effect(() => {
		void lines;
		stretch();
		const observer = new ResizeObserver(stretch);
		observer.observe(root);
		// A first visit can start with the fallback font, which has other widths.
		document.fonts.addEventListener('loadingdone', stretch);
		return () => {
			document.fonts.removeEventListener('loadingdone', stretch);
			observer.disconnect();
		};
	});
</script>

<div class={['poster', { spread }]} bind:this={root}>
	{#each lines as line, row (row)}
		<div class="row">
			{#each line as character, i (i)}
				<span class="letter"
					><span
						class={[
							'glyph',
							{ dotted: character === 'ı' && !(row === lines.length - 1 && i === line.length - 1) }
						]}
						>{character}</span
					></span
				>
			{/each}
		</div>
	{/each}
</div>

<style>
	.poster {
		position: absolute;
		inset: 64px var(--gutter) 56px;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	.row {
		display: flex;
		width: max-content;
		padding-bottom: 0.13em;
		font-weight: 800;
		line-height: 0.98;
		letter-spacing: -0.03em;
		white-space: pre;
	}
	.spread .row:last-child {
		align-self: flex-end;
		margin-right: -0.03em;
	}
	.letter {
		position: relative;
		display: block;
	}
	/* The dots that bring the letters in. Only visible while they are animated. */
	.letter::before {
		content: '';
		position: absolute;
		top: 72%;
		left: 50%;
		width: 20px;
		height: 20px;
		margin: -10px;
		border-radius: 50%;
		background: white;
		transform: scale(0);
	}
	.glyph {
		position: relative;
		display: block;
		transform-origin: 50% 85%;
	}
	.dotted::after {
		content: '';
		position: absolute;
		top: 0.03em;
		left: calc(50% + 0.029em);
		width: 0.2em;
		height: 0.2em;
		margin-left: -0.1em;
		border-radius: 50%;
		background: currentColor;
	}
</style>
