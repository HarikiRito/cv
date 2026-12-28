<script lang="ts">
	const { name }: { name: string } = $props();
</script>

<picture>
	<source media="(max-aspect-ratio: 1/1)" srcset="/bg/{name}-tall.webp">
	<img src="/bg/{name}.webp" alt="" width="2560" height="1440">
</picture>

<style>
	img {
		position: absolute;
		left: 0;
		/* On very wide windows the picture is taller than the screen. Half of the extra goes below, to keep the hills low. */
		bottom: calc(max(0px, 100vw * 9 / 16 - 100svh) * -0.5);
		width: 100%;
		max-width: none;
		height: max(100%, 100vw * 9 / 16);
		object-fit: cover;
		object-position: 50% 100%;
	}
</style>
