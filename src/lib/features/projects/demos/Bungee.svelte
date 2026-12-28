<script lang="ts">
	import { onMount } from 'svelte';
	import { clamp, prefersStill } from '#lib/features/journey/motion.js';

	const ledge = 62;
	let jumper = $state({ y: ledge, angle: 0 });
	let photo = $state<{ angle: number; great: boolean }>();
	let airborne = $state(false);
	let flash = $state(0);
	let frame = 0;

	const cord = $derived(
		airborne || photo
			? `M330 118Q${330 + clamp((640 - jumper.y) * 0.14, 0, 80)} ${(118 + jumper.y) / 2} 322 ${jumper.y}`
			: ''
	);

	function jump() {
		photo = undefined;
		airborne = true;
		const startedAt = performance.now();
		const still = prefersStill();
		const fall = () => {
			const t = still ? 1.4 : (performance.now() - startedAt) / 1000;
			jumper = {
				y: ledge + (1 - Math.exp(-t * 0.3) * Math.cos(t * 2.1)) * 250,
				angle: Math.min(180, t * 210) + Math.sin(t * 3) * 16 * clamp(t - 0.8)
			};
			if (!still) frame = requestAnimationFrame(fall);
		};
		fall();
	}

	function shoot() {
		cancelAnimationFrame(frame);
		airborne = false;
		flash++;
		photo = { angle: jumper.angle, great: jumper.y > 330 };
	}

	onMount(() => () => cancelAnimationFrame(frame));
</script>

{#snippet person(angle: number)}
	<g transform="rotate({angle})">
		<path d="M-13-6h26l4 40h-34z" fill="#2c1c47" />
		<path
			d="M-9 34v28M9 34v28M-14 2l-22 22M14 2l22 22"
			stroke="#14121f"
			stroke-width="8"
			stroke-linecap="round"
		/>
		<circle r="17" cy="-22" fill="var(--color-dot)" />
		<path d="M-9-19h18" stroke="#fff" stroke-width="7" stroke-linecap="round" />
	</g>
{/snippet}

<div class="site">
	<svg viewBox="0 0 640 640" aria-hidden="true">
		<path d="M270 118h400v26H270z" fill="#2c1c47" />
		<path d="M390 144l90 96h200v-96z" fill="#7a4b86" />
		<path d={cord} fill="none" stroke="#14121f" stroke-width="4" />
		<g
			transform="translate({airborne || photo ? 322 : 330} {jumper.y -
				(airborne || photo ? 0 : 6)})"
		>
			{@render person(jumper.angle)}
		</g>
	</svg>
	{#key flash}<div class={{ flash: flash > 0 }}></div>{/key}
	<button class="pill pill-dot" onclick={airborne ? shoot : jump}>
		{airborne ? 'Take the photo' : photo ? 'Jump again' : 'Jump'}
	</button>
	<div class="phone" aria-live="polite">
		{#if photo}
			<div class="photo">
				<svg viewBox="-90 -90 180 180" role="img" aria-label="Your photo of the jump">
					{@render person(photo.angle)}
				</svg>
				<b>{photo.great ? 'Great shot' : 'Caught mid-air'}</b>
			</div>
		{:else}
			<span>{airborne ? 'Ready' : 'No photo yet'}</span>
		{/if}
	</div>
</div>

<style>
	.site {
		position: relative;
		width: 100%;
		max-width: 640px;
		margin: auto;
		overflow: hidden;
		border-radius: 22px;
		background: linear-gradient(#e6f3f9, #a5d3ea);
	}
	button {
		position: absolute;
		top: 24px;
		left: 24px;
		z-index: 2;
	}
	.phone {
		position: absolute;
		bottom: 22px;
		left: 24px;
		display: grid;
		place-items: center;
		width: 31%;
		aspect-ratio: 0.62;
		border: 7px solid var(--color-ink);
		border-radius: 24px;
		background: white;
		font-size: 15px;
		text-align: center;
		line-height: 1.2;
	}
	.photo {
		animation: arrive 0.5s 0.15s cubic-bezier(0.2, 1.4, 0.4, 1) both;
	}
	.photo svg {
		border-radius: 8px;
		background: #a5d3ea;
	}
	.photo b {
		display: block;
		margin-top: 8px;
		font-size: 17px;
	}
	@keyframes arrive {
		from {
			opacity: 0;
			transform: translate(120%, -40%) scale(0.4);
		}
	}
	.flash {
		position: absolute;
		inset: 0;
		background: white;
		opacity: 0;
		animation: flash 0.5s;
		pointer-events: none;
	}
	@keyframes flash {
		from {
			opacity: 0.95;
		}
	}
	@media (max-width: 480px) {
		button {
			top: 12px;
			left: 12px;
			padding: 6px 16px;
			font-size: 15px;
		}
		.phone span {
			font-size: 13px;
		}
		.photo b {
			font-size: 13px;
		}
	}
</style>
