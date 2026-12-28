<script lang="ts">
	import Bungee from '#lib/features/projects/demos/Bungee.svelte';
	import { clamp } from './motion.js';

	let section: HTMLElement;
	let progress = $state(0);

	function onscroll() {
		const travel = section.offsetHeight - innerHeight;
		progress = clamp(((scrollY - section.offsetTop) / travel - 0.08) / 0.75);
	}
	$effect(onscroll);
</script>

<svelte:window {onscroll} onresize={onscroll} />

<section bind:this={section}>
	<div class="pin">
		<div>
			<h2 class="display">Then I jumped off</h2>
			<p>
				EpicShot films people while they bungee jump. I lead the apps that catch the shot, sort it
				and sell it.
			</p>
			<a class="link" href="/projects/epicshot">See everything I shipped there</a>
		</div>
		<Bungee {progress} />
	</div>
</section>

<style>
	section {
		position: relative;
		height: calc(var(--screen) * 2.6);
		background: linear-gradient(#ffe9cf, #cdeaff 45%, #a5dcff);
	}
	.pin {
		position: sticky;
		top: 0;
		display: grid;
		grid-template-columns: 1fr 1.15fr;
		align-items: center;
		gap: clamp(24px, 5vw, 80px);
		height: 100svh;
		min-height: 560px;
		padding: 24px var(--gutter);
		--jump: calc(100svh - 48px);
	}
	p {
		max-width: 440px;
		margin: 18px 0;
		font-size: 21px;
	}
	@media (max-width: 760px) {
		.pin {
			grid-template-columns: minmax(0, 1fr);
			align-content: center;
			--jump: 52svh;
		}
		p {
			margin: 12px 0;
			font-size: 18px;
		}
	}
</style>
