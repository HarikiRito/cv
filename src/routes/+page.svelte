<script lang="ts">
	import { profile } from '#lib/content/profile.js';
	import Journey from '#lib/features/journey/index.svelte';
	import Seo from '#lib/features/shell/Seo.svelte';
</script>

<Seo title="Hariki, technical lead" description={profile.description} />
<Journey />
