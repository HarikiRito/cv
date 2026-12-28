<script lang="ts">
	import { clamp } from '#lib/features/journey/motion.js';

	const { progress }: { progress: number } = $props();
	const level = $derived(clamp((progress - 0.15) / 0.6));
	const angle = $derived(-11 * (1 - level));
</script>

<div>
	<svg viewBox="0 0 480 300" role="img" aria-label="A crooked photo of a jumper turning level">
		<defs>
			<clipPath id="photo"><rect width="480" height="300" rx="22" /></clipPath>
		</defs>
		<g clip-path="url(#photo)">
			<g transform="rotate({angle} 240 150) translate(240 150) scale(1.32) translate(-240 -150)">
				<rect x="-60" y="-60" width="600" height="420" fill="#c6e8ff" />
				<circle cx="370" cy="88" r="28" fill="var(--color-sun)" />
				<path d="M-60 190 70 105l90 66 96-88 116 92 60-42 108 62v90H-60z" fill="#9fe5c0" />
				<path d="M-60 206h600v160H-60z" fill="#62b6e8" />
				<path d="M-60 206h600" stroke="white" stroke-width="3" />
				<path d="M240-60v170" stroke="var(--color-ink)" stroke-width="3" />
				<g stroke="var(--color-night)" stroke-width="11" stroke-linecap="round">
					<path d="M240 112v34M240 146l-15 22M240 146l15 22M240 126l-26-14M240 126l26-14" />
				</g>
				<circle cx="240" cy="98" r="13" fill="var(--color-dot)" />
			</g>
			<g stroke="white" stroke-width="1.5" opacity={0.9 * (1 - clamp((progress - 0.75) / 0.12))}>
				<path d="M160 0v300M320 0v300M0 100h480M0 200h480" />
			</g>
		</g>
	</svg>
	<div class="dial" aria-hidden="true"><i style:left="{50 + angle * 3.4}%"></i></div>
	<p>{level === 1 ? 'Level' : `${Math.abs(angle).toFixed(1)}° off`}</p>
</div>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.dial {
		position: relative;
		width: 64%;
		height: 26px;
		margin: 20px auto 0;
		background:
			repeating-linear-gradient(90deg, #7d8fb3 0 2px, transparent 2px 5%) center / 100% 12px
			no-repeat;
	}
	i {
		position: absolute;
		top: 0;
		width: 26px;
		height: 26px;
		margin-left: -13px;
		border: 5px solid white;
		border-radius: 50%;
		background: var(--color-dot);
	}
	p {
		margin-top: 10px;
		text-align: center;
		font-size: clamp(22px, 2.4vw, 30px);
		font-weight: 700;
		letter-spacing: -0.02em;
		font-variant-numeric: tabular-nums;
	}
</style>
