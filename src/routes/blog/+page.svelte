<script lang="ts">
	import Blog from '#lib/features/blog/index.svelte';
	import Seo from '#lib/features/shell/Seo.svelte';

	const { data } = $props();
</script>

<Seo title="Hariki's blog" description="Notes on building software and working with AI agents." />
<Blog posts={data.posts} />
