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
	import Review from './demos/Review.svelte';
	import Scrubbed from './demos/Scrubbed.svelte';
	import Stores from './demos/Stores.svelte';
	import Straighten from './demos/Straighten.svelte';

	const { demo }: { demo: Demo } = $props();
</script>

{#if demo.kind === 'bungee'}
	<Scrubbed>
		{#snippet children(progress)}
			<Bungee {progress} />
		{/snippet}
	</Scrubbed>
{:else if demo.kind === 'crowd'}
	<Scrubbed>
		{#snippet children(progress)}
			<Crowd {...demo} {progress} />
		{/snippet}
	</Scrubbed>
{:else if demo.kind === 'blocks'}
	<Scrubbed>
		{#snippet children(progress)}
			<Blocks {progress} />
		{/snippet}
	</Scrubbed>
{:else if demo.kind === 'purchase'}
	<Scrubbed>
		{#snippet children(progress)}
			<Purchase {progress} />
		{/snippet}
	</Scrubbed>
{:else if demo.kind === 'rebuild'}
	<Scrubbed>
		{#snippet children(progress)}
			<Rebuild days={demo.days} {progress} />
		{/snippet}
	</Scrubbed>
{:else if demo.kind === 'straighten'}
	<Scrubbed>
		{#snippet children(progress)}
			<Straighten {progress} />
		{/snippet}
	</Scrubbed>
{:else if demo.kind === 'review'}
	<Scrubbed>
		{#snippet children(progress)}
			<Review {progress} />
		{/snippet}
	</Scrubbed>
{:else if demo.kind === 'conveyor'}
	<DemoFrame>
		<Conveyor {...demo} />
	</DemoFrame>
{:else if demo.kind === 'broadcast'}
	<DemoFrame>
		<Broadcast {...demo} />
	</DemoFrame>
{:else if demo.kind === 'race'}
	<DemoFrame>
		<Race {...demo} />
	</DemoFrame>
{:else if demo.kind === 'checks'}
	<DemoFrame>
		<Checks {...demo} />
	</DemoFrame>
{:else if demo.kind === 'gateway'}
	<DemoFrame>
		<Gateway />
	</DemoFrame>
{:else if demo.kind === 'gauge'}
	<DemoFrame>
		<Gauge {...demo} />
	</DemoFrame>
{:else}
	<DemoFrame>
		<Stores />
	</DemoFrame>
{/if}
