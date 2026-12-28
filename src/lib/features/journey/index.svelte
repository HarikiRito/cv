<script lang="ts">
	import { onMount } from 'svelte';
	import Climb from './Climb.svelte';
	import Ending from './Ending.svelte';
	import Layers from './Layers.svelte';
	import Leap from './Leap.svelte';
	import Opening from './Opening.svelte';
	import ProjectList from './ProjectList.svelte';
	import type { Spot } from './motion.js';
	import { measureScreen } from './screen.svelte.js';

	let opening: Opening;
	let climb: Climb;

	const landing = () => climb.start() as Spot;
	const replay = () => {
		opening.replay();
	};

	onMount(measureScreen);
</script>

<svelte:window onresize={measureScreen} />

<main>
	<Opening bind:this={opening} {landing} />
	<Climb bind:this={climb} />
	<Leap />
	<ProjectList />
	<Layers />
	<Ending onreplay={replay} />
</main>
