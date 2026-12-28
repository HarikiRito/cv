<script lang="ts">
	import { page } from '$app/state';

	const { title, description }: { title: string; description: string } = $props();
	const image = $derived(new URL('/preview.png', page.url.origin).href);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={page.url.href} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={page.url.href} />
	<meta property="og:image" content={image} />
	<meta name="twitter:card" content="summary_large_image" />
	<link rel="alternate" type="application/rss+xml" title="Hariki's blog" href="/rss.xml" />
</svelte:head>
