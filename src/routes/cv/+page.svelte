<script lang="ts">
	import { profile } from '#lib/content/profile.js';
	import Cv from '#lib/features/cv/index.svelte';
	import Seo from '#lib/features/shell/Seo.svelte';
</script>

<Seo title="CV of {profile.name}" description={profile.description} />
<Cv />
