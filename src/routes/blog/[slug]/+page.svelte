<script lang="ts">
	import Article from '#lib/features/blog/Article.svelte';
	import Seo from '#lib/features/shell/Seo.svelte';

	const { data } = $props();
</script>

<Seo title={data.post.title} description={data.post.summary} />
<Article post={data.post} />
