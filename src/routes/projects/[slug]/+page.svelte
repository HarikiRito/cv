<script lang="ts">
	import Project from '#lib/features/projects/index.svelte';
	import Seo from '#lib/features/shell/Seo.svelte';

	const { data } = $props();
</script>

<Seo title="{data.project.name}, by Hariki" description={data.project.tagline} />
{#key data.project.slug}
	<Project project={data.project} />
{/key}
