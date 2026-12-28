<script lang="ts">
	import { page } from '$app/state';
</script>

<main class="grid min-h-[70svh] place-content-center px-(--gutter) text-center">
	<h1 class="display">{page.status === 404 ? 'Nothing here' : 'Something broke'}</h1>
	<p class="mt-4 mb-8 text-xl">{page.error?.message}</p>
	<p><a class="pill" href="/">Back to the start</a></p>
</main>
