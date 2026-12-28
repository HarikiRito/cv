<script lang="ts">
	import { clamp } from '#lib/features/journey/motion.js';

	/** Falls with `progress`. The photo is taken at the lowest point. */
	const { progress }: { progress: number } = $props();

	const ledge = 62;
	const shot = 0.8;
	const t = $derived(clamp(progress / shot) * 1.5);
	const airborne = $derived(progress > 0);
	const photo = $derived(progress >= shot);
	const jumper = $derived({
		y: ledge + (1 - Math.exp(-t * 0.3) * Math.cos(t * 2.1)) * 250,
		angle: Math.min(180, t * 210) + Math.sin(t * 3) * 16 * clamp(t - 0.8)
	});
	const cord = $derived(
		airborne
			? `M330 118Q${330 + clamp((640 - jumper.y) * 0.14, 0, 80)} ${(118 + jumper.y) / 2} 322 ${jumper.y}`
			: ''
	);
</script>

{#snippet person(angle: number)}
	<g transform="rotate({angle})">
		<path d="M-13-6h26l4 40h-34z" fill="#24618f" />
		<path
			d="M-9 34v28M9 34v28M-14 2l-22 22M14 2l22 22"
			stroke="#0a1430"
			stroke-width="8"
			stroke-linecap="round"
		/>
		<circle r="17" cy="-22" fill="var(--color-dot)" />
		<path d="M-9-19h18" stroke="#fff" stroke-width="7" stroke-linecap="round" />
	</g>
{/snippet}

<div class="site">
	<svg viewBox="0 0 640 640" aria-hidden="true">
		<circle cx="150" cy="120" r="54" fill="var(--color-sun)" />
		<path d="M0 500q160-70 320-20t320-30v190H0z" fill="#9fe5c0" />
		<path d="M0 580q170-40 340-10t300-20v90H0z" fill="#5fb4e6" />
		<path d="M270 118h400v26H270z" fill="#24618f" />
		<path d="M390 144l90 96h200v-96z" fill="#5f9fc7" />
		<path d={cord} fill="none" stroke="#0a1430" stroke-width="4" />
		<g transform="translate({airborne ? 322 : 330} {jumper.y - (airborne ? 0 : 6)})">
			{@render person(jumper.angle)}
		</g>
	</svg>
	{#if photo}
		<div class="flash"></div>
	{/if}
	<div class="phone">
		{#if photo}
			<div class="photo">
				<svg viewBox="-90 -90 180 180" role="img" aria-label="A photo of the jump">
					{@render person(jumper.angle)}
				</svg>
				<b>Got it</b>
			</div>
		{:else}
			<span>{airborne ? 'Ready' : 'No photo yet'} </span>
		{/if}
	</div>
</div>

<style>
	.site {
		position: relative;
		width: 100%;
		max-width: min(640px, var(--jump, 640px));
		margin: auto;
		overflow: hidden;
		border-radius: 22px;
		background: linear-gradient(#f1f9ff, #c6e8ff);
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
		background: #c6e8ff;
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
		.phone span {
			font-size: 13px;
		}
		.photo b {
			font-size: 13px;
		}
	}
</style>
