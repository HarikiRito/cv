<script lang="ts">
	import '../app.css';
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

{#if page.url.pathname !== '/'}
	<SiteHeader />
{/if}
{@render children()}
