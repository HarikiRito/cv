<script lang="ts">
	import Bungee from '#lib/features/projects/demos/Bungee.svelte';
</script>

<section>
	<div class="text">
		<h2 class="display">Then I jumped off</h2>
		<p>
			EpicShot, our client at Vitex, films people while they bungee jump. I build the apps. Try the
			job: jump, then catch the shot.
		</p>
		<a class="link" href="/projects/vitex">See everything I shipped there</a>
	</div>
	<Bungee />
</section>

<style>
	section {
		display: grid;
		grid-template-columns: 1fr 1.15fr;
		align-items: center;
		gap: clamp(24px, 5vw, 80px);
		min-height: var(--screen);
		padding: 60px var(--gutter);
		background: linear-gradient(#ffd9b8, #d9ecf5 30%, #d9ecf5);
	}
	p {
		max-width: 440px;
		margin: 18px 0;
		font-size: 21px;
	}
	@media (max-width: 760px) {
		section {
			grid-template-columns: minmax(0, 1fr);
		}
		p {
			font-size: 18px;
		}
	}
</style>
