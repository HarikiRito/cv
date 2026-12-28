<script lang="ts" module>
	type Scene = 'greeting' | 'years' | 'ai' | 'built' | 'done';

	// The intro plays once per visit. Coming back from another page shows the finished screen.
	let played = false;

	const riseEasing = 'cubic-bezier(.16,1,.3,1)';

	const statements: { id: Scene; lines: string[] }[] = [
		{ id: 'years', lines: ['8+ years of', 'building software.'] },
		{ id: 'ai', lines: ['With AI since', 'the early days.'] },
		{ id: 'built', lines: ['Built fast.', 'Built to last.'] }
	];

	/** How bright the morning is in each scene. */
	const lights: Record<Scene, number> = { greeting: 0, years: 0.2, ai: 0.38, built: 0.56, done: 1 };
</script>

<script lang="ts">
	import { onMount, tick } from 'svelte';
	import {
		introduction,
		needs,
		type Proof as ProofContent,
		profile
	} from '#lib/content/profile.js';
	import Dawn from './Dawn.svelte';
	import { emailLink } from './email.js';
	import Forest from './Forest.svelte';
	import { animate, clamp, type Spot } from './motion.js';
	import Proof from './Proof.svelte';
	import Wordmark from './Wordmark.svelte';

	/** `landing` is where the dot meets the mountain trail, in page coordinates. */
	const { landing }: { landing: () => Spot } = $props();

	interface Answer {
		title: string;
		body: string;
		email: string;
		proof?: ProofContent;
	}

	let scene = $state<Scene>('greeting');
	let aimed = $state<number>();
	let answer = $state<Answer>();
	let message = $state('');
	let caret = $state<{ x: number; y: number; size: number; still: boolean }>();
	let dotHidden = $state(false);
	let falling = $state(false);

	let hero: HTMLElement;
	let dotElement: HTMLElement;
	let options: HTMLElement;
	let panel = $state<HTMLElement>();
	let wordmark: Wordmark;
	const sections: Partial<Record<Scene, HTMLElement>> = $state({});

	let dot: Spot = { x: 0, y: -100, r: 20 };
	let run = new AbortController();
	let move = new AbortController();
	let leaving: ReturnType<typeof setTimeout> | undefined;

	const glyphs = () => [...(sections.greeting?.querySelectorAll<HTMLElement>('.glyph') ?? [])];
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

	/** Fades the current statement out and raises the next one, line by line. */
	async function say(next: Scene) {
		const fade = { duration: 260, easing: 'ease-in', fill: 'forwards' } as const;
		const old = [sections[scene], dotElement].map((element) =>
			element?.animate({ opacity: 0 }, fade)
		);
		await pause(280);
		dotHidden = true;
		scene = next;
		for (const animation of old) animation?.cancel();
		await tick();
		sections[next]?.querySelectorAll('.line > span').forEach((line, i) => {
			line.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], {
				duration: 900,
				delay: 80 + i * 130,
				easing: riseEasing,
				fill: 'backwards'
			});
		});
	}

	const ignoreAbort = (error: unknown) => {
		if (!(error instanceof DOMException && error.name === 'AbortError')) throw error;
	};

	function stop() {
		run.abort();
		move.abort();
		clearTimeout(leaving);
		for (const animation of hero.getAnimations({ subtree: true })) animation.cancel();
		for (const glyph of glyphs()) glyph.style.visibility = '';
		caret = undefined;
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

	/** Where the missing dot of the greeting's last letter goes. */
	function greetingDot(): Spot {
		const letter = glyphs().at(-1);
		if (!letter) throw new Error('The greeting has no letters');
		const box = letter.getBoundingClientRect();
		const frame = hero.getBoundingClientRect();
		const em = parseFloat(getComputedStyle(letter).fontSize);
		return {
			x: box.left - frame.left + box.width / 2 + 0.029 * em,
			y: box.top - frame.top + 0.14 * em,
			r: 0.1 * em
		};
	}

	async function typeGreeting() {
		const typed = glyphs();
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
		for (const glyph of typed) glyph.style.visibility = 'hidden';
		if (typed[0]) point(typed[0], false, true);
		await pause(550);
		for (const glyph of typed) {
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
			const spot = greetingDot();
			dot = { ...spot, y: -spot.r * 2 };
			await hop(spot, 300, 0, run.signal);
			await hop(spot, 280, spot.r * 2.4, run.signal);
			await pause(1300);

			await say('years');
			await pause(2500);
			await say('ai');
			await pause(2600);
			await say('built');
			await pause(2500);

			await say('done');
			hero.querySelectorAll('.final .part').forEach((part, i) => {
				part.animate(
					[
						{ transform: 'translateY(28px)', opacity: 0 },
						{ transform: 'none', opacity: 1 }
					],
					{ duration: 800, delay: 250 + i * 130, fill: 'backwards', easing: riseEasing }
				);
			});
			await pause(650);
			const end = home();
			dot = { ...end, y: -end.r * 2 };
			dotHidden = false;
			await hop(end, 320, 0, run.signal);
			played = true;
			follow();
		} catch (error) {
			ignoreAbort(error);
		}
	}

	/** Once the intro is over, scrolling carries the dot from the name down to the trail. */
	function follow() {
		if (!played || scene !== 'done' || answer) return;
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
		falling = t > 0;
		draw();
	}

	/** The dot marks the choice under the pointer or the keyboard focus. */
	function aim(index?: number) {
		clearTimeout(leaving);
		if (!played || scene !== 'done' || answer) return;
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
		if (!played && scrollY > 30) finish();
		else follow();
	}

	function measure() {
		follow();
	}

	onMount(() => {
		const observer = new ResizeObserver(measure);
		void document.fonts.load('700 100px "Lexend Variable"', 'Harıkı').finally(() => {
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

<section
	class={['hero', { dark: scene !== 'done', answering: answer !== undefined }]}
	bind:this={hero}
>
	<Dawn light={lights[scene]} />
	<header>
		<nav aria-label="Main">
			<a href="#projects">Projects</a>
			<a href="/cv">CV</a>
			<a href="/blog">Blog</a>
		</nav>
	</header>

	<div class="scenes" aria-hidden="true">
		<div class={['scene', { on: scene === 'greeting' }]} bind:this={sections.greeting}>
			{#each ["Hi, I'm ", 'Harıkı'] as word, w (w)}
				<span class="word"
					>{#each word as character, i (i)}
						<span class={['glyph', { dotted: character === 'ı' && i < word.length - 1 }]}
							>{character}</span
						>
					{/each}</span
				>
			{/each}
		</div>
		{#each statements as { id, lines } (id)}
			<div class={['scene', { on: scene === id }]} bind:this={sections[id]}>
				{#each lines as line (line)}
					<span class="line"><span>{line}</span></span>
				{/each}
			</div>
		{/each}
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
		<div class="intro">
			<h1 class="part"><Wordmark bind:this={wordmark} /></h1>
			<p class="part">{introduction}</p>
		</div>
		<div class="ask part">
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
					placeholder="In your own words"
					maxlength="1000"
				>
				<button type="submit">Send</button>
			</form>
		</div>
	</div>

	{#if answer}
		<div class="answer" bind:this={panel} role="dialog" aria-labelledby="answer-title">
			<Forest />
			<div class="reply">
				<h2 id="answer-title" tabindex="-1">{answer.title}</h2>
				<p>{answer.body}</p>
				<div class="actions">
					<a class="email" href={answer.email}>Email me about it</a>
					<button type="button" onclick={close}>Back</button>
				</div>
			</div>
			{#if answer.proof}
				<Proof proof={answer.proof} />
			{/if}
		</div>
	{:else}
		<p class="hint" aria-hidden="true">Scroll to explore</p>
	{/if}
	<div class={['actor', { hidden: dotHidden, falling }]} bind:this={dotElement}></div>
</section>

<style>
	.hero {
		/* One unit for all type here, so a large screen gets the same picture, only larger. */
		--s: min(1vw, 1.78svh);
		--side: max(var(--gutter), 6vw);
		position: relative;
		z-index: 3;
		height: 100svh;
		min-height: 640px;
	}
	header {
		position: absolute;
		inset: calc(var(--s) * 2) var(--side) auto;
		z-index: 7;
		display: flex;
		justify-content: flex-end;
		font-size: max(17px, calc(var(--s) * 1.15));
		font-weight: 600;
		pointer-events: none;
	}
	nav {
		display: flex;
		gap: max(18px, calc(var(--s) * 2.4));
		pointer-events: auto;
	}
	nav a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	header,
	.hint {
		transition: color 1s;
	}
	:global(.js) .dark :is(header, .hint),
	.answering header {
		color: white;
	}
	.scenes {
		position: absolute;
		inset: 0;
		overflow: hidden;
		color: white;
		font-size: calc(var(--s) * 8);
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.035em;
		pointer-events: none;
	}
	.scene {
		position: absolute;
		inset: 0 var(--side) 24%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		visibility: hidden;
	}
	.scene:first-child {
		flex-flow: row wrap;
		justify-content: flex-start;
		align-content: center;
		font-size: calc(var(--s) * 10);
	}
	:global(.js) .scene.on {
		visibility: visible;
	}
	.word {
		display: flex;
		white-space: pre;
	}
	.glyph {
		position: relative;
		display: block;
	}
	.dotted::after {
		content: '';
		position: absolute;
		top: 0.04em;
		left: calc(50% + 0.029em);
		width: 0.2em;
		height: 0.2em;
		margin-left: -0.1em;
		border-radius: 50%;
		background: currentColor;
	}
	/* The mask the lines rise from. The padding keeps descenders inside it. */
	.line {
		overflow: hidden;
		padding: 0.04em 0 0.16em;
		margin-bottom: -0.08em;
		white-space: nowrap;
	}
	.line > span {
		display: block;
	}
	.caret {
		position: absolute;
		width: 0.045em;
		height: 0.84em;
		background: #1fcf7f;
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
		z-index: 1;
		inset: calc(var(--s) * 5) var(--side) 21%;
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
		align-items: center;
		gap: calc(var(--s) * 7);
	}
	:global(.js) .dark .final {
		visibility: hidden;
	}
	.intro {
		--wordmark: calc(var(--s) * 13);
	}
	h1 {
		width: max-content;
		margin-left: calc(var(--wordmark) * -0.075);
	}
	.intro p {
		max-width: 21em;
		margin-top: calc(var(--s) * 1.6);
		font-size: max(18px, calc(var(--s) * 2.05));
		font-weight: 500;
		line-height: 1.4;
		letter-spacing: -0.015em;
	}
	.ask {
		padding: calc(var(--s) * 2.4) calc(var(--s) * 2.6);
		border-radius: calc(var(--s) * 1.6);
		background: white;
		box-shadow: 0 calc(var(--s) * 1.6) calc(var(--s) * 5) #24618f33;
	}
	.need {
		font-size: max(17px, calc(var(--s) * 1.25));
		font-weight: 500;
		color: var(--color-soft);
	}
	.options {
		margin-top: calc(var(--s) * 0.8);
	}
	.options li {
		border-bottom: 1px solid var(--color-line);
	}
	.options button {
		width: 100%;
		padding: 0.62em 0;
		font-size: max(20px, calc(var(--s) * 2.1));
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: -0.025em;
		text-align: left;
		transition: padding 0.25s cubic-bezier(0.2, 0.9, 0.2, 1);
	}
	.options .aimed {
		padding-left: 0.8em;
	}
	.own {
		display: flex;
		gap: 16px;
		margin-top: calc(var(--s) * 1.4);
		font-size: max(17px, calc(var(--s) * 1.25));
	}
	input {
		flex: 1;
		min-width: 0;
		padding: 0.5em 0;
		border-bottom: 2px solid var(--color-ink);
		outline: 0;
	}
	input:focus {
		border-color: var(--color-dot);
	}
	input::placeholder {
		color: var(--color-soft);
		opacity: 1;
	}
	.own button {
		padding: 0.5em 1.3em;
		border-radius: 99px;
		background: var(--color-ink);
		color: white;
		font-weight: 600;
	}
	.answer {
		position: absolute;
		inset: 0;
		z-index: 6;
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		align-items: center;
		gap: calc(var(--s) * 6);
		padding: calc(var(--s) * 6) var(--side) calc(var(--s) * 4);
		overflow: hidden auto;
		background: #0e5443;
		color: white;
	}
	.reply {
		position: relative;
		margin-bottom: 12svh;
	}
	.answer h2 {
		font-size: calc(var(--s) * 5.6);
		font-weight: 700;
		line-height: 1.05;
		letter-spacing: -0.035em;
		outline: 0;
	}
	.answer p {
		max-width: 24em;
		margin: calc(var(--s) * 1.8) 0 calc(var(--s) * 2.4);
		font-size: max(18px, calc(var(--s) * 1.9));
		line-height: 1.4;
		overflow-wrap: anywhere;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
		font-size: max(18px, calc(var(--s) * 1.35));
		font-weight: 600;
	}
	.actions > * {
		background: #0b3f34b3;
		padding: 0.7em 1.6em;
		border: 2px solid white;
		border-radius: 99px;
	}
	.actions .email {
		background: white;
		color: var(--color-ink);
	}
	.hint {
		position: absolute;
		right: var(--side);
		bottom: calc(var(--s) * 1.6);
		z-index: 7;
		font-size: max(17px, calc(var(--s) * 1.15));
		font-weight: 600;
	}
	:global(html:not(.js)) .hint {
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
	/* On its way down it passes behind the words. */
	.falling {
		z-index: 0;
	}
	:global(.js) .actor:not(.hidden) {
		visibility: visible;
	}
	@media (max-aspect-ratio: 1 / 1) {
		.scenes {
			font-size: min(10vw, 9svh);
		}
		.scene:first-child {
			font-size: min(18vw, 14svh);
		}
		.final {
			grid-template-columns: minmax(0, 1fr);
			align-content: space-evenly;
			inset: 60px var(--side) 56px;
			gap: 20px;
		}
		.intro {
			--wordmark: min(24vw, 17svh);
		}
		.intro p {
			margin-top: 12px;
			font-size: clamp(17px, 2.7vw, 34px);
		}
		.ask {
			padding: 20px 22px;
			border-radius: 20px;
		}
		.options button {
			font-size: clamp(20px, 3.4vw, 40px);
		}
		.answer {
			grid-template-columns: minmax(0, 1fr);
			align-content: center;
			gap: 16px;
			padding: 14px var(--side);
		}
		.answering header {
			visibility: hidden;
		}
		.actions > * {
			padding: 0.6em 1.2em;
		}
		.reply {
			margin-bottom: 0;
		}
		.answer h2 {
			font-size: min(10vw, 6.4svh);
		}
		.answer p {
			margin: 12px 0 18px;
		}
	}
</style>
