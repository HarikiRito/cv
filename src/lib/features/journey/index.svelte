<script lang="ts">
	import { onMount } from 'svelte';
	import AiWork from './AiWork.svelte';
	import Climb from './Climb.svelte';
	import Ending from './Ending.svelte';
	import Everything from './Everything.svelte';
	import Leap from './Leap.svelte';
	import type { Spot } from './motion.js';
	import Opening from './Opening.svelte';
	import ProjectList from './ProjectList.svelte';
	import { measureScreen } from './screen.svelte.js';

	let climb: Climb;

	const landing = () => climb.start() as Spot;

	onMount(measureScreen);
</script>

<svelte:window onresize={measureScreen} />

<main>
	<Opening {landing} />
	<Climb bind:this={climb} />
	<Leap />
	<AiWork />
	<ProjectList />
	<Everything />
	<Ending />
</main>
