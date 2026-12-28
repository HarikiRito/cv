<script lang="ts">
	import '../app.css';
	import lexend from '@fontsource-variable/lexend/files/lexend-latin-wght-normal.woff2?url';
	import SiteHeader from '#lib/features/shell/SiteHeader.svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';

	const { children } = $props();

	// Lets a project card grow into its page in browsers that support view transitions.
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link rel="preload" as="font" type="font/woff2" href={lexend} crossorigin="anonymous">
</svelte:head>

{#if page.url.pathname !== '/'}
	<SiteHeader />
{/if}
{@render children()}
