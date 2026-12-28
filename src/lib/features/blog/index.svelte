<script lang="ts">
	import { formatDate, type Post } from '#lib/services/posts.js';

	const { posts }: { posts: Pick<Post, 'slug' | 'title' | 'date' | 'summary'>[] } = $props();
</script>

<main class="mx-auto max-w-4xl px-(--gutter) pt-10 pb-24">
	<h1 class="display">Blog</h1>
	<ul class="mt-12">
		{#each posts as post (post.slug)}
			<li>
				<a class="group block border-t-2 border-line py-7" href="/blog/{post.slug}">
					<time class="text-soft" datetime={post.date}>{formatDate(post.date)}</time>
					<h2 class="mt-1 text-3xl font-bold tracking-tight group-hover:underline">{post.title}</h2>
					<p class="mt-2">{post.summary}</p>
				</a>
			</li>
		{:else}
			<li>No posts yet.</li>
		{/each}
	</ul>
</main>
