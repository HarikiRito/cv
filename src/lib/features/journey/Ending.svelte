<script lang="ts">
	import { openTo, profile } from '#lib/content/profile.js';
	import { emailLink } from './email.js';
	import { whenVisible } from './motion.js';

	let seen = $state(false);

	const stars = [
		[742, 38, 1.6],
		[846, 96, 2.2],
		[905, 30, 1.4],
		[958, 212, 1.6],
		[1018, 292, 2.2],
		[1052, 40, 1.6],
		[1088, 236, 1.4],
		[1150, 316, 1.8],
		[1172, 60, 2],
		[1120, 402, 1.5],
		[1002, 392, 1.4]
	];
</script>

<section id="contact" {@attach whenVisible(() => (seen = true))}>
	<svg class="night" viewBox="0 0 1200 700" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
		{#each stars as [x, y, r], i (i)}
			<circle cx={x} cy={y} {r} style:animation-delay="{i * -0.7}s" />
		{/each}
	</svg>
	<i class="moon"></i>
	<div class="pitch">
		<h2>
			<span>Got a problem?</span> <span>Let's build the solution<i class={{ seen }}></i></span>
		</h2>
		<p>
			Bring me the hard thing. We'll build it fast, make it secure and reliable, and aim for your
			next big thing.
		</p>
		<p class="promise">
			This isn't outsourcing. You work with me directly, from the first idea to launch, and you get
			my best work. Start with one project and I'll show you.
		</p>
	</div>
	<ul class="open" aria-label="Open to">
		{#each openTo as item (item)}
			<li>{item}</li>
		{/each}
	</ul>
	<div class="ways">
		<a class="email" href={emailLink(profile.email, "Let's build something")}>
			<span>Email me</span>
			<b>{profile.email}</b>
		</a>
		<a class="linkedin" href={profile.linkedin}>
			<span>Message me on LinkedIn</span>
			<b>in/harikirito</b>
		</a>
	</div>
	<nav aria-label="More">
		<span>{profile.name}, {profile.city}</span>
		<a class="link" href="/cv">Full CV</a>
		<a class="link" href="/blog">Blog</a>
		<a class="link" href={profile.github}>GitHub</a>
	</nav>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: clamp(18px, 3svh, 36px);
		min-height: 100svh;
		padding: clamp(36px, 7svh, 84px) var(--gutter) 24px;
		overflow: hidden;
		position: relative;
		isolation: isolate;
		--color-dot: #1fcf7f;
		background: linear-gradient(#14243f, #35456f 62%, #8d6488);
		color: white;
	}
	.night {
		position: absolute;
		inset: 0;
		z-index: -1;
		width: 100%;
		height: 100%;
		fill: white;
	}
	.night circle {
		animation: twinkle 4s ease-in-out infinite;
	}
	@keyframes twinkle {
		50% {
			opacity: 0.25;
		}
	}
	.moon {
		position: absolute;
		top: clamp(-20px, 7svh, 84px);
		right: calc(var(--gutter) + 1vw);
		z-index: -1;
		width: clamp(56px, 11vw, 210px);
		aspect-ratio: 1;
		border-radius: 50%;
		background: #fff3c4;
		box-shadow: 0 0 90px #fff3c455;
	}
	h2 {
		font-size: clamp(34px, min(6.8vw, 11.5svh), 136px);
		font-weight: 800;
		line-height: 1.04;
		letter-spacing: -0.03em;
	}
	h2 span {
		display: block;
	}
	/* The dot that ran through the whole page ends here, as the full stop. */
	h2 i {
		display: inline-block;
		width: 0.2em;
		height: 0.2em;
		margin-left: 0.06em;
		border-radius: 50%;
		background: var(--color-dot);
	}
	.seen {
		animation: drop 1.2s 0.2s both;
	}
	@keyframes drop {
		0% {
			transform: translateY(-90svh);
			animation-timing-function: ease-in;
		}
		45%,
		80%,
		100% {
			transform: none;
			animation-timing-function: ease-out;
		}
		64% {
			transform: translateY(-0.7em);
			animation-timing-function: ease-in;
		}
		90% {
			transform: translateY(-0.15em);
			animation-timing-function: ease-in;
		}
	}
	p {
		max-width: 42em;
		margin-top: clamp(12px, 2.2svh, 24px);
		font-size: clamp(18px, 1.9vw, 38px);
		line-height: 1.4;
		text-wrap: pretty;
	}
	.promise {
		margin-top: 8px;
	}
	.open {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 28px;
		font-size: clamp(16px, 1.35vw, 26px);
		font-weight: 600;
	}
	.open li::before {
		content: '';
		display: inline-block;
		width: 0.55em;
		height: 0.55em;
		margin-right: 0.5em;
		border-radius: 50%;
		background: var(--color-dot);
	}
	.ways {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 14px;
	}
	.ways a {
		display: grid;
		gap: 4px;
		padding: clamp(18px, 3.2svh, 36px) clamp(20px, 2.4vw, 40px);
		border-radius: 22px;
		transition: transform 0.25s cubic-bezier(0.2, 1.6, 0.4, 1);
	}
	.ways a:hover {
		transform: translateY(-5px);
	}
	.ways span {
		font-size: clamp(16px, 1.3vw, 25px);
		font-weight: 600;
	}
	.ways b {
		font-size: clamp(22px, 2.9vw, 48px);
		font-weight: 800;
		line-height: 1.15;
		letter-spacing: -0.03em;
		overflow-wrap: anywhere;
	}
	.email {
		background: var(--color-dot);
		color: var(--color-ink);
	}
	.linkedin {
		background: white;
		color: var(--color-ink);
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 26px;
		font-size: 16px;
	}
	nav span {
		margin-right: auto;
	}
	@media (max-width: 760px) {
		.night {
			display: none;
		}
		.moon {
			top: -18px;
			right: -14px;
		}
		.ways {
			grid-template-columns: minmax(0, 1fr);
			gap: 10px;
		}
	}
	/* Small phones: everything, headline included, has to fit on one screen. */
	@media (max-width: 760px) and (max-height: 760px) {
		section {
			gap: 12px;
			padding-block: 20px 14px;
		}
		h2 {
			font-size: 28px;
		}
		p {
			margin-top: 8px;
			font-size: 16px;
		}
		.open {
			gap: 2px 20px;
		}
		.ways a {
			gap: 0;
			padding-block: 10px;
		}
	}
</style>
