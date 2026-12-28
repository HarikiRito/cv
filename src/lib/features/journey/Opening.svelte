<script lang="ts" module>
	type Scene = 'greeting' | 'years' | 'ai' | 'built' | 'done';

	// The intro plays once per visit. Coming back from another page shows the finished screen.
	let played = false;

	const popEasing = 'cubic-bezier(.2,1.7,.4,1)';
	const wipeEasing = 'cubic-bezier(.7,0,.2,1)';
</script>

<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { expertise, needs, profile } from '#lib/content/profile.js';
	import { emailLink } from './email.js';
	import { animate, clamp, type Spot } from './motion.js';
	import Poster from './Poster.svelte';
	import Wordmark from './Wordmark.svelte';

	/** `landing` is where the dot meets the mountain trail, in page coordinates. */
	const { landing }: { landing: () => Spot } = $props();

	interface Answer {
		title: string;
		body: string;
		email: string;
		link?: { href: string; label: string };
	}

	let scene = $state<Scene>('greeting');
	/** The scene being covered by the current one. */
	let under = $state<Scene>();
	let tall = $state(false);
	let aimed = $state<number>();
	let answer = $state<Answer>();
	let message = $state('');
	let caret = $state<{ x: number; y: number; size: number; still: boolean }>();
	let dotHidden = $state(false);

	let hero: HTMLElement;
	let dotElement: HTMLElement;
	let intro: HTMLElement;
	let name: HTMLElement;
	let list: HTMLElement;
	let options: HTMLElement;
	let panel = $state<HTMLElement>();
	let wordmark: Wordmark;
	let greeting: Poster;
	let years: Poster;
	let ai: Poster;
	let built: Poster;
	const sections: Partial<Record<Scene, HTMLElement>> = $state({});

	let dot: Spot = { x: 0, y: -100, r: 20 };
	let run = new AbortController();
	let move = new AbortController();
	let leaving: ReturnType<typeof setTimeout> | undefined;

	const shown = (candidate: Scene) => scene === candidate || under === candidate;
	const dark = $derived(scene === 'ai' || scene === 'built');
	const home = () => wordmark.above(5, hero);
	const choice = (index: number) => options.querySelectorAll('button')[index];
	const pause = (ms: number) => animate(ms, run.signal, () => undefined);

	function draw(stretch = 0) {
		const scale = dot.r / 50;
		dotElement.style.transform = `translate(${dot.x}px, ${dot.y}px) scale(${scale * (1 - stretch)}, ${scale * (1 + stretch)})`;
	}

	function hop(to: Spot, ms: number, height: number, signal: AbortSignal) {
		const from = { ...dot };
		return animate(ms, signal, (t) => {
			dot = {
				x: from.x + (to.x - from.x) * t,
				y: from.y + (to.y - from.y) * t - 4 * height * t * (1 - t),
				r: from.r + (to.r - from.r) * t
			};
			draw(t < 1 ? Math.abs(1 - 2 * t) * 0.18 : 0);
		});
	}

	/** Opens or closes a full-screen layer as a circle around the dot. */
	function circle(layer: HTMLElement, opening: boolean, ms: number) {
		const center = `at ${dot.x}px ${dot.y}px`;
		const radius = Math.hypot(hero.offsetWidth, hero.offsetHeight);
		const frames = [
			{ clipPath: `circle(0px ${center})` },
			{ clipPath: `circle(${radius}px ${center})` }
		];
		if (!opening) frames.reverse();
		return layer.animate(frames, {
			duration: ms,
			easing: opening ? 'cubic-bezier(.7,0,.7,1)' : 'cubic-bezier(.2,.8,.2,1)'
		}).finished;
	}

	const enter = (element: Element, from: string, duration: number, delay: number, easing: string) =>
		element.animate([{ transform: from }, { transform: 'none' }], {
			duration,
			delay,
			easing,
			fill: 'backwards'
		});

	/** Moves on to the next scene and returns its layer. */
	async function cut(to: Scene) {
		under = scene;
		scene = to;
		await tick();
		const layer = sections[to];
		if (!layer) throw new Error(`No layer for ${to}`);
		return layer;
	}

	const ignoreAbort = (error: unknown) => {
		if (!(error instanceof DOMException && error.name === 'AbortError')) throw error;
	};

	function fitName() {
		const width = intro.clientWidth;
		const room = intro.clientHeight - list.offsetHeight - 16;
		const set = (size: number) => {
			intro.style.setProperty('--wordmark', `${size}px`);
		};
		set(100);
		const size = Math.max(60, Math.min((100 * width) / (name.offsetWidth - 4.5), room));
		set(size);
		const inked = name.offsetWidth - size * 0.045;
		if (inked > width) set((size * width) / inked);
	}

	function stop() {
		run.abort();
		move.abort();
		clearTimeout(leaving);
		for (const animation of hero.getAnimations({ subtree: true })) animation.cancel();
		for (const glyph of greeting.glyphs()) glyph.style.visibility = '';
		caret = undefined;
		under = undefined;
		dotHidden = false;
		aimed = undefined;
		answer = undefined;
	}

	function finish() {
		stop();
		played = true;
		scene = 'done';
		follow();
	}

	async function typeGreeting() {
		const glyphs = greeting.glyphs();
		const point = (glyph: HTMLElement, after: boolean, still = false) => {
			const box = glyph.getBoundingClientRect();
			const frame = hero.getBoundingClientRect();
			const size = parseFloat(getComputedStyle(glyph).fontSize);
			caret = {
				x: (after ? box.right + size * 0.02 : box.left) - frame.left,
				y: box.top - frame.top + size * 0.08,
				size,
				still
			};
		};
		for (const glyph of glyphs) glyph.style.visibility = 'hidden';
		if (glyphs[0]) point(glyphs[0], false, true);
		await pause(550);
		for (const glyph of glyphs) {
			glyph.style.visibility = '';
			point(glyph, true);
			await pause(glyph.textContent === ',' ? 260 : glyph.textContent === ' ' ? 60 : 105);
		}
		if (caret) caret.still = true;
		await pause(350);
		caret = undefined;
	}

	async function play() {
		stop();
		run = new AbortController();
		scene = 'greeting';
		dot = { x: 0, y: -100, r: 20 };
		draw();
		try {
			await tick();
			await pause(50);
			await typeGreeting();
			const height = hero.offsetHeight;
			const spot = greeting.lastDot(hero);
			dot = { ...spot, y: -spot.r * 2 };
			await hop(spot, 260, 0, run.signal);
			await hop(spot, 300, height * 0.07, run.signal);
			await pause(1300);

			const opened = circle(await cut('years'), true, 340);
			dotHidden = true;
			years.rows().forEach((row, i) => {
				enter(row, 'translateY(130%)', 420, 120 + i * 400, 'cubic-bezier(.2,.9,.2,1)');
				row.animate([{ opacity: 0 }, { opacity: 1 }], {
					duration: 160,
					delay: 120 + i * 400,
					fill: 'backwards'
				});
			});
			await opened;
			await pause(2100);

			(await cut('ai')).animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], {
				duration: 260,
				easing: wipeEasing
			});
			// One dot per letter: they fly in like a team of agents and each builds its part.
			const width = hero.offsetWidth;
			ai.letters().forEach((letter, i) => {
				if (letter.textContent.trim() === '') return;
				const delay = 200 + i * 42;
				const side = (((i * 97) % 200) - 100) / 100;
				letter.animate(
					[
						{ transform: `translate(${side * width * 0.5}px, ${-height * 0.8}px)` },
						{ transform: 'none', offset: 0.75 },
						{ transform: 'scale(0)' }
					],
					{ duration: 420, delay, fill: 'both', easing: 'ease-in', pseudoElement: '::before' }
				);
				const glyph = letter.firstElementChild;
				if (glyph) enter(glyph, 'scaleY(0)', 280, delay + 310, popEasing);
			});
			await pause(3300);

			(await cut('built')).animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], {
				duration: 220,
				easing: wipeEasing
			});
			const rows = built.rows();
			rows.forEach((row, i) => {
				if (i < rows.length / 2) {
					enter(row, 'translateX(-110%) skewX(-24deg)', 340, 80, 'cubic-bezier(.2,.8,.3,1)');
					return;
				}
				row.animate(
					[
						{ transform: `translateY(${-height}px)` },
						{ transform: 'none', offset: 0.6, easing: 'ease-out' },
						{ transform: 'scaleY(.93)', offset: 0.75 },
						{ transform: 'none' }
					],
					{ duration: 480, delay: 1150, fill: 'backwards', easing: 'ease-in' }
				);
			});
			await pause(3000);

			under = 'built';
			scene = 'done';
			await tick();
			fitName();
			dot = home();
			draw();
			const parts = hero.querySelectorAll('.final li, .need, .own');
			parts.forEach((part, i) => {
				part.animate(
					[
						{ transform: 'translateY(24px)', opacity: 0 },
						{ transform: 'none', opacity: 1 }
					],
					{
						duration: 360,
						delay: 200 + i * 110,
						fill: 'backwards',
						easing: 'cubic-bezier(.2,.9,.2,1)'
					}
				);
			});
			if (sections.built) await circle(sections.built, false, 480);
			under = undefined;
			dotHidden = false;
			played = true;
			follow();
		} catch (error) {
			ignoreAbort(error);
		}
	}

	/** Once the intro is over, scrolling carries the dot from the name down to the trail. */
	function follow() {
		if (scene !== 'done' || under || answer) return;
		move.abort();
		aimed = undefined;
		const from = home();
		const to = landing();
		const t = clamp(scrollY / hero.offsetHeight);
		dot = {
			x: from.x + (to.x - from.x) * t * t,
			y: from.y + (to.y - from.y) * (t * t * 0.6 + t * 0.4),
			r: from.r + (to.r - from.r) * t
		};
		dotHidden = t >= 1;
		draw();
	}

	/** The dot marks the choice under the pointer or the keyboard focus. */
	function aim(index?: number) {
		clearTimeout(leaving);
		if (scene !== 'done' || under || answer) return;
		aimed = index;
		move.abort();
		move = new AbortController();
		let to = home();
		const button = index === undefined ? undefined : choice(index);
		if (button) {
			const box = button.getBoundingClientRect();
			const frame = hero.getBoundingClientRect();
			const size = parseFloat(getComputedStyle(button).fontSize);
			to = {
				x: options.getBoundingClientRect().left - frame.left + size * 0.3,
				y: box.top - frame.top + box.height / 2 + size * 0.04,
				r: size * 0.25
			};
		}
		hop(to, 220, 32, move.signal).catch(ignoreAbort);
	}

	async function open(next: Answer) {
		clearTimeout(leaving);
		answer = next;
		dotHidden = true;
		await tick();
		if (!panel) return;
		panel.querySelector('h2')?.focus({ preventScroll: true });
		circle(panel, true, 340).catch(ignoreAbort);
	}

	async function close() {
		if (!panel || !answer) return;
		const back = aimed;
		try {
			await circle(panel, false, 300);
		} catch (error) {
			ignoreAbort(error);
			return;
		}
		answer = undefined;
		dotHidden = false;
		await tick();
		if (back === undefined) hero.querySelector('input')?.focus({ preventScroll: true });
		else choice(back)?.focus({ preventScroll: true });
	}

	function pick(index: number) {
		const need = needs[index];
		if (!need) return;
		if (!need.answer) {
			scrollTo({ top: hero.offsetHeight, behavior: 'smooth' });
			return;
		}
		aimed = index;
		void open({ ...need.answer, email: emailLink(profile.email, need.label) });
	}

	function send(event: SubmitEvent) {
		event.preventDefault();
		const text = message.trim();
		if (!text) return;
		aimed = undefined;
		void open({
			title: "Let's talk about it.",
			body: `“${text}”`,
			email: emailLink(profile.email, 'A project for you', text)
		});
	}

	function onscroll() {
		if ((scene !== 'done' || under) && scrollY > 30) finish();
		else follow();
	}

	function measure() {
		tall = hero.offsetWidth <= hero.offsetHeight;
		fitName();
		follow();
	}

	export function replay() {
		scrollTo({ top: 0, behavior: 'instant' });
		void play();
	}

	onMount(() => {
		const observer = new ResizeObserver(measure);
		void document.fonts.load('800 100px "Bricolage Grotesque Variable"', 'Harıkı').finally(() => {
			measure();
			observer.observe(hero);
			// Someone may have skipped the intro while the font was loading.
			if (scene === 'done') return;
			if (played || scrollY > 30) finish();
			else void play();
		});
		return () => {
			run.abort();
			move.abort();
			clearTimeout(leaving);
			observer.disconnect();
		};
	});
</script>

<svelte:window {onscroll} onkeydown={(event) => event.key === 'Escape' && void close()} />

<section class="hero" bind:this={hero}>
	<header class={{ light: dark }}>
		<nav aria-label="Main">
			<a href="#projects">Projects</a>
			<a href="/cv">CV</a>
			<a href="/blog">Blog</a>
		</nav>
	</header>

	<div class="scenes" aria-hidden="true">
		<div class={['scene', { on: shown('greeting') }]} bind:this={sections.greeting}>
			<Poster bind:this={greeting} lines={["Hi, I'm", 'Harıkı']} spread={!tall} />
		</div>
		<div class={['scene years', { on: shown('years') }]} bind:this={sections.years}>
			<Poster
				bind:this={years}
				lines={tall
					? ['8+', 'years of', 'building', 'software']
					: ['8+ years', 'of building software']}
			/>
		</div>
		<div class={['scene ai', { on: shown('ai') }]} bind:this={sections.ai}>
			<Poster
				bind:this={ai}
				lines={tall ? ['With AI', 'since the', 'early days'] : ['With AI', 'since the early days']}
			/>
		</div>
		<div
			class={['scene built', { on: shown('built'), closing: scene === 'done' }]}
			bind:this={sections.built}
		>
			<Poster
				bind:this={built}
				lines={tall ? ['Built', 'fast.', 'Built', 'to last.'] : ['Built fast.', 'Built to last.']}
			/>
		</div>
		{#if caret}
			<i
				class={['caret', { still: caret.still }]}
				style:left="{caret.x}px"
				style:top="{caret.y}px"
				style:font-size="{caret.size}px"
			></i>
		{/if}
	</div>

	<div class={['final', { on: scene === 'done' }]} inert={answer !== undefined}>
		<div class="intro" bind:this={intro}>
			<h1 bind:this={name}><Wordmark bind:this={wordmark} lastDot={false} /></h1>
			<ul bind:this={list}>
				{#each expertise as line (line)}
					<li>{line}</li>
				{/each}
			</ul>
		</div>
		<div class="ask">
			<h2 class="need" id="need">What do you need?</h2>
			<ul class="options" aria-labelledby="need" bind:this={options}>
				{#each needs as need, i (need.label)}
					<li>
						<button
							type="button"
							class={{ aimed: aimed === i }}
							onclick={() => pick(i)}
							onfocus={() => aim(i)}
							onpointerenter={(event) => event.pointerType === 'mouse' && aim(i)}
							onpointerleave={(event) => {
								if (event.pointerType === 'mouse') leaving = setTimeout(() => aim(), 90);
							}}
						>
							{need.label}
						</button>
					</li>
				{/each}
			</ul>
			<form class="own" onsubmit={send}>
				<input
					bind:value={message}
					aria-label="Tell me in your own words"
					placeholder="Or tell me in your own words"
					maxlength="1000"
				>
				<button type="submit">Send</button>
			</form>
		</div>
	</div>

	{#if answer}
		<div class="answer" bind:this={panel} role="dialog" aria-labelledby="answer-title">
			<h2 id="answer-title" tabindex="-1">{answer.title}</h2>
			<p>{answer.body}</p>
			<div class="actions">
				<a class="email" href={answer.email}>Email me about it</a>
				{#if answer.link}
					<a class="link" href={answer.link.href}>{answer.link.label}</a>
				{/if}
				<button type="button" onclick={close}>Back</button>
			</div>
		</div>
	{:else}
		<button
			type="button"
			class={['skip', { light: dark }]}
			onclick={() => {
				if (scene === 'done') void play();
				else finish();
			}}
		>
			{scene === 'done' ? 'Replay' : 'Skip'}
		</button>
	{/if}
	<div class={['actor', { hidden: dotHidden }]} bind:this={dotElement}></div>
</section>

<style>
	.hero {
		--short: min(1svh, 11px);
		position: relative;
		z-index: 3;
		height: 100svh;
		min-height: 640px;
	}
	header {
		position: absolute;
		inset: 20px var(--gutter) auto;
		z-index: 7;
		display: flex;
		justify-content: flex-end;
		font-weight: 600;
		pointer-events: none;
	}
	nav {
		display: flex;
		gap: clamp(14px, 2vw, 28px);
		pointer-events: auto;
	}
	nav a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.light {
		color: white;
	}
	.scenes,
	.scene {
		position: absolute;
		inset: 0;
		overflow: hidden;
	}
	.scenes {
		pointer-events: none;
	}
	.scene {
		visibility: hidden;
	}
	:global(.js) .scene.on {
		visibility: visible;
	}
	.years {
		background: var(--color-dot);
		color: #1d0500;
	}
	.ai {
		background: var(--color-night);
		color: white;
	}
	.built {
		background: var(--color-ink);
		color: white;
	}
	/* While it closes, the last scene has to sit above the finished screen. */
	.scenes:has(.closing.on) {
		z-index: 4;
	}
	.caret {
		position: absolute;
		width: 0.055em;
		height: 0.74em;
		background: var(--color-dot);
	}
	.still {
		animation: blink 0.5s steps(1) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
	.final {
		position: absolute;
		inset: 62px var(--gutter) 58px;
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		gap: 5vw;
	}
	:global(.js) .final:not(.on) {
		visibility: hidden;
	}
	.intro {
		--wordmark: min(17vw, 30svh);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: 0;
	}
	h1 {
		width: max-content;
	}
	.intro ul {
		font-size: clamp(18px, 2.15vw, 38px);
		font-weight: 600;
		line-height: 1.2;
		letter-spacing: -0.015em;
	}
	.intro li {
		padding: 0.42em 0;
		border-top: 2px solid var(--color-line);
	}
	.ask {
		align-self: end;
	}
	.need {
		font-size: clamp(16px, 1.45vw, 22px);
		font-weight: 600;
	}
	.options button {
		padding: 0.17em 0;
		font-size: min(4vw, calc(var(--short) * 7.6));
		font-weight: 800;
		line-height: 1;
		letter-spacing: -0.045em;
		text-align: left;
		transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.2, 1);
	}
	.options li {
		display: flex;
	}
	.options .aimed {
		transform: translateX(0.75em);
	}
	.own {
		display: flex;
		gap: 16px;
		margin-top: 14px;
		border-bottom: 2px solid;
	}
	.own:focus-within {
		border-color: var(--color-dot);
	}
	input {
		flex: 1;
		min-width: 0;
		padding: 10px 0;
		outline: 0;
	}
	input::placeholder {
		color: var(--color-soft);
		opacity: 1;
	}
	.own button {
		font-weight: 700;
	}
	.answer {
		position: absolute;
		inset: 0;
		z-index: 6;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: clamp(18px, 3svh, 34px);
		padding: 64px var(--gutter) 56px;
		overflow-y: auto;
		background: var(--color-dot);
		color: #1d0500;
	}
	.answer h2 {
		font-size: min(10.6vw, 21svh);
		font-weight: 800;
		line-height: 0.88;
		letter-spacing: -0.05em;
		outline: 0;
	}
	.answer p {
		max-width: 30em;
		font-size: clamp(19px, 2.2vw, 34px);
		line-height: 1.25;
		overflow-wrap: anywhere;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 14px 30px;
		font-weight: 700;
	}
	.email {
		padding: 14px 28px;
		border-radius: 99px;
		background: #1d0500;
		color: white;
	}
	.skip {
		position: absolute;
		right: var(--gutter);
		bottom: 18px;
		z-index: 7;
		font-size: 17px;
		font-weight: 600;
	}
	:global(html:not(.js)) .skip {
		display: none;
	}
	.actor {
		position: absolute;
		top: 0;
		left: 0;
		z-index: 5;
		width: 100px;
		height: 100px;
		margin: -50px;
		border-radius: 50%;
		background: var(--color-dot);
		pointer-events: none;
		visibility: hidden;
		will-change: transform;
	}
	:global(.js) .actor:not(.hidden) {
		visibility: visible;
	}
	@media (max-aspect-ratio: 1 / 1) {
		.final {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: minmax(0, 1fr) auto;
			gap: 2svh;
		}
		.intro ul {
			font-size: clamp(14px, 4.6vw, 32px);
		}
		.intro li {
			padding: 0.3em 0;
		}
		.options button {
			font-size: min(8.7vw, 5.2svh);
		}
		.answer h2 {
			font-size: 15vw;
		}
	}
</style>
