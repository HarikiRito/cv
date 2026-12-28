<script lang="ts">
	import type { Demo } from '#lib/content/projects.js';
	import Blocks from './demos/Blocks.svelte';
	import Broadcast from './demos/Broadcast.svelte';
	import Bungee from './demos/Bungee.svelte';
	import Checks from './demos/Checks.svelte';
	import Conveyor from './demos/Conveyor.svelte';
	import Crowd from './demos/Crowd.svelte';
	import DemoFrame from './demos/DemoFrame.svelte';
	import Gateway from './demos/Gateway.svelte';
	import Gauge from './demos/Gauge.svelte';
	import Purchase from './demos/Purchase.svelte';
	import Race from './demos/Race.svelte';
	import Rebuild from './demos/Rebuild.svelte';
	import Stores from './demos/Stores.svelte';

	const { demo }: { demo: Demo } = $props();
</script>

{#if demo.kind === 'bungee'}
	<Bungee />
{:else if demo.kind === 'crowd'}
	<Crowd {...demo} />
{:else if demo.kind === 'blocks'}
	<Blocks />
{:else if demo.kind === 'purchase'}
	<Purchase />
{:else if demo.kind === 'rebuild'}
	<DemoFrame action="Rebuild it again">
		{#snippet children(run)}
			<Rebuild days={demo.days} {run} />
		{/snippet}
	</DemoFrame>
{:else if demo.kind === 'conveyor'}
	<DemoFrame>
		<Conveyor {...demo} />
	</DemoFrame>
{:else if demo.kind === 'broadcast'}
	<DemoFrame action="Send another">
		<Broadcast {...demo} />
	</DemoFrame>
{:else if demo.kind === 'race'}
	<DemoFrame action="Race again">
		<Race {...demo} />
	</DemoFrame>
{:else if demo.kind === 'checks'}
	<DemoFrame action="Ship another">
		<Checks {...demo} />
	</DemoFrame>
{:else if demo.kind === 'gateway'}
	<DemoFrame action="Ask again">
		<Gateway />
	</DemoFrame>
{:else if demo.kind === 'gauge'}
	<DemoFrame action="Measure again">
		<Gauge {...demo} />
	</DemoFrame>
{:else}
	<DemoFrame action="Launch again">
		<Stores />
	</DemoFrame>
{/if}
