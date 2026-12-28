<script lang="ts" module>
	// The intro plays once per visit. Coming back from another page shows the finished screen.
	let played = false;
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import { profile, services } from '#lib/content/profile.js';
	import { animate, clamp, prefersStill, type Spot } from './motion.js';
	import { screen } from './screen.svelte.js';
	import Wordmark from './Wordmark.svelte';

	/** `landing` is where the dot meets the mountain trail, in page coordinates. */
	const { landing }: { landing: () => Spot } = $props();

	let scene = $state<'name' | 'years' | 'projects' | 'agents' | 'done'>('name');
	let risen = $state<boolean[]>(Array.from({ length: 6 }, () => false));
	let firstDot = $state(false);
	let burst = $state(false);

	let hero: HTMLElement;
	let dotElement: HTMLElement;
	let wordmark: Wordmark;
	let period: HTMLElement;
	let grid: HTMLElement;
	let headline: HTMLElement;
	let dot: Spot = { x: 0, y: -100, r: 20 };
	let run = new AbortController();

	const above = (letter: number) => wordmark.above(letter, hero) as Spot;
	const home = () => above(5);

	function draw(stretchX = 1, stretchY = 1) {
		const scale = dot.r / 50;
		dotElement.style.transform = `translate(${dot.x}px, ${dot.y}px) scale(${scale * stretchX}, ${scale * stretchY})`;
	}

	function spotOf(element: HTMLElement): Spot {
		const box = element.getBoundingClientRect();
		const frame = hero.getBoundingClientRect();
		return {
			x: box.left - frame.left + box.width / 2,
			y: box.top - frame.top + box.height / 2,
			r: box.width / 2
		};
	}

	async function hop(to: Spot, ms: number, height: number) {
		const from = { ...dot };
		await animate(ms, run.signal, (t) => {
			dot = {
				x: from.x + (to.x - from.x) * t,
				y: from.y + (to.y - from.y) * t - 4 * height * t * (1 - t),
				r: from.r + (to.r - from.r) * t
			};
			const speed = Math.abs(1 - 2 * t) * Math.min(0.22, height / 900);
			draw(1 - speed, 1 + speed);
		});
		await animate(80, run.signal, (t) => {
			const squash = Math.sin(t * Math.PI) * 0.3;
			draw(1 + squash, 1 - squash);
		});
		draw();
	}

	const pause = (ms: number) => animate(ms, run.signal, () => undefined);

	function finish() {
		run.abort();
		played = true;
		scene = 'done';
		risen = risen.map(() => true);
		firstDot = true;
		follow();
	}

	async function play() {
		run.abort();
		run = new AbortController();
		scene = 'name';
		risen = risen.map(() => false);
		firstDot = false;
		burst = false;
		try {
			const { height, width } = screen;
			dot = { ...above(0), y: -60 };
			draw();
			await pause(300);
			for (let letter = 0; letter < 6; letter++) {
				await hop(above(letter), letter ? 250 : 380, letter ? height * 0.07 : 0);
				risen[letter] = true;
				if (letter === 3) firstDot = true;
			}
			await hop(home(), 320, height * 0.09);
			await pause(1000);

			scene = 'years';
			await pause(20);
			await hop(spotOf(period), 600, height * 0.2);
			headline.animate(
				[{ transform: 'none' }, { transform: 'translateY(14px)' }, { transform: 'none' }],
				{ duration: 420, easing: 'cubic-bezier(.2,1.8,.4,1)' }
			);
			await pause(1200);

			scene = 'projects';
			await pause(20);
			await hop({ ...spotOf(grid), r: 18 }, 460, height * 0.14);
			burst = true;
			dot.r = 0;
			draw();
			await pause(1700);

			const flood = Math.hypot(width, height) * 0.62;
			dot = { x: width / 2, y: height / 2, r: 10 };
			await animate(560, run.signal, (t) => {
				dot.r = 10 + flood * t ** 3;
				draw();
			});
			scene = 'agents';
			await pause(1900);
			scene = 'name';
			const end = home();
			await animate(480, run.signal, (t) => {
				const eased = 1 - (1 - t) ** 3;
				dot.r = (flood + 10) * (1 - eased) + end.r * eased;
				draw();
			});
			await hop(end, 520, height * 0.12);
			finish();
		} catch (error) {
			if (!(error instanceof DOMException && error.name === 'AbortError')) throw error;
		}
	}

	/** Once the intro is over, scrolling carries the dot from the name down to the trail. */
	function follow() {
		if (scene !== 'done') return;
		const from = home();
		const to = landing();
		const t = clamp(scrollY / hero.offsetHeight);
		dot = {
			x: from.x + (to.x - from.x) * t * t,
			y: from.y + (to.y - from.y) * (t * t * 0.6 + t * 0.4),
			r: from.r + (to.r - from.r) * t
		};
		dotElement.style.visibility = t >= 1 ? 'hidden' : 'visible';
		draw();
	}

	function onscroll() {
		if (scene !== 'done' && scrollY > 30) finish();
		else follow();
	}

	export function replay() {
		scrollTo({ top: 0, behavior: 'instant' });
		void play();
	}

	onMount(() => {
		void document.fonts.load('800 100px "Bricolage Grotesque Variable"', 'Harıkı').finally(() => {
			if (played || prefersStill() || scrollY > 30) finish();
			else void play();
		});
		return () => run.abort();
	});
</script>

<svelte:window {onscroll} onresize={follow} />

<section class="hero" bind:this={hero}>
	<header>
		<span>{profile.fullName}</span>
		<nav aria-label="Main">
			<a href="#projects">Projects</a>
			<a href="/cv">CV</a>
			<a href="/blog">Blog</a>
		</nav>
	</header>

	<div class={['name', { away: scene !== 'name' && scene !== 'done' }]}>
		<Wordmark bind:this={wordmark} {risen} {firstDot} lastDot={false} />
	</div>

	<div class={['scene', { on: scene === 'years' }]} aria-hidden="true">
		<p class="big" bind:this={headline}>
			8+ years of shipping software<i class="period" bind:this={period}></i>
		</p>
	</div>
	<div class={['scene', { on: scene === 'projects' }]} aria-hidden="true">
		<div class={['grid', { burst }]} bind:this={grid}>
			{#each { length: 10 } as _, i (i)}
				<i style:--x="{(2 - (i % 5)) * 130}%" style:--y="{(0.5 - Math.floor(i / 5)) * 130}%"></i>
			{/each}
		</div>
		<p class="big">10+ projects</p>
	</div>
	<div class={['scene agents', { on: scene === 'agents' }]} aria-hidden="true">
		<p class="big">Now with AI agents on the team</p>
	</div>

	<div class={['final', { on: scene === 'done' }]}>
		<h1>{profile.pitch}</h1>
		<ul>
			{#each services as service (service.title)}
				<li><b>{service.title}</b>{service.body}</li>
			{/each}
		</ul>
	</div>
	<button class="skip" onclick={() => (scene === 'done' ? void play() : finish())}>
		{scene === 'done' ? 'Replay intro' : 'Skip intro'}
	</button>
	<div class="actor" bind:this={dotElement}></div>
</section>

<style>
	.hero {
		position: relative;
		z-index: 3;
		height: var(--screen);
		min-height: 640px;
	}
	header {
		position: absolute;
		inset: 24px var(--gutter) auto;
		z-index: 4;
		display: flex;
		justify-content: space-between;
		gap: 16px;
		font-weight: 600;
	}
	nav {
		display: flex;
		gap: clamp(14px, 2vw, 28px);
	}
	nav a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.name {
		position: absolute;
		inset: calc(var(--screen) * 0.13) 0 auto;
	}
	.away {
		visibility: hidden;
	}
	.scene {
		position: absolute;
		inset: 0;
		display: grid;
		place-content: center;
		justify-items: center;
		padding: 0 5vw;
		text-align: center;
		visibility: hidden;
	}
	.scene.on {
		visibility: visible;
	}
	.big {
		font-size: clamp(44px, 9.4vw, 136px);
		font-weight: 800;
		line-height: 0.98;
		letter-spacing: -0.05em;
		text-wrap: balance;
	}
	.period {
		display: inline-block;
		width: 0.17em;
		height: 0.17em;
		margin-left: 0.05em;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: clamp(12px, 2vw, 26px);
		width: min(560px, 74vw);
		margin-bottom: 30px;
	}
	.grid i {
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--color-dot);
		transform: translate(var(--x), var(--y)) scale(0.3);
		visibility: hidden;
	}
	.burst i {
		transform: none;
		visibility: inherit;
		transition: transform 0.7s cubic-bezier(0.2, 1.4, 0.4, 1);
	}
	.agents {
		z-index: 3;
		color: #1d0500;
	}
	.agents .big {
		transform: translateY(40px);
	}
	.agents.on .big {
		transform: none;
		transition: transform 0.6s cubic-bezier(0.2, 0.9, 0.2, 1);
	}
	.final {
		position: absolute;
		inset: auto var(--gutter) 84px;
	}
	:global(.js) .final:not(.on) {
		visibility: hidden;
		opacity: 0;
		transform: translateY(24px);
	}
	.final.on {
		transition:
			opacity 0.6s,
			transform 0.6s;
	}
	h1 {
		max-width: 820px;
		margin: 0 auto 26px;
		font-size: clamp(23px, 3vw, 40px);
		font-weight: 700;
		line-height: 1.12;
		letter-spacing: -0.03em;
		text-align: center;
	}
	ul {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 28px;
		max-width: 1080px;
		margin: auto;
		font-size: 17px;
		line-height: 1.4;
	}
	li b {
		display: block;
		font-size: 20px;
	}
	.skip {
		position: absolute;
		right: var(--gutter);
		bottom: 24px;
		z-index: 4;
		font-size: 17px;
		font-weight: 600;
	}
	.actor {
		position: absolute;
		top: 0;
		left: 0;
		z-index: 2;
		width: 100px;
		height: 100px;
		margin: -50px;
		border-radius: 50%;
		background: var(--color-dot);
		pointer-events: none;
		visibility: hidden;
		will-change: transform;
	}
	:global(.js) .actor {
		visibility: visible;
	}
	@media (max-width: 760px) {
		header {
			font-size: 16px;
		}
		ul {
			grid-template-columns: 1fr;
			gap: 10px;
			font-size: 15.5px;
		}
		li b {
			font-size: 17px;
		}
		.final {
			bottom: 64px;
		}
		h1 {
			margin-bottom: 18px;
		}
	}
</style>
