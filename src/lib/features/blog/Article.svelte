<script lang="ts">
	import { formatDate, type Post } from '#lib/services/posts.js';

	const { post }: { post: Post } = $props();
</script>

<main class="mx-auto max-w-2xl px-5 pt-10 pb-24">
	<article>
		<time class="text-soft" datetime={post.date}>{formatDate(post.date)}</time>
		<h1 class="mt-2 text-5xl leading-none font-extrabold tracking-tighter">{post.title}</h1>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- posts are Markdown files from this repo -->
		<div class="body">{@html post.html}</div>
	</article>
	<a class="mt-12 inline-block font-semibold link" href="/blog">All posts</a>
</main>

<style>
	.body {
		margin-top: 36px;
		font-size: 20px;
		line-height: 1.65;
	}
	.body :global {
		> * + * {
			margin-top: 1.1em;
		}
		h2,
		h3 {
			margin-top: 1.8em;
			font-size: 28px;
			font-weight: 800;
			letter-spacing: -0.03em;
			line-height: 1.15;
		}
		h3 {
			font-size: 22px;
		}
		a {
			text-decoration: underline;
			text-decoration-color: var(--color-dot);
			text-decoration-thickness: 2px;
			text-underline-offset: 0.2em;
		}
		ul,
		ol {
			padding-left: 1.3em;
			list-style: disc;
		}
		ol {
			list-style: decimal;
		}
		img {
			border-radius: 12px;
		}
		blockquote {
			padding-left: 1em;
			border-left: 5px solid var(--color-dot);
		}
		code {
			font-family: var(--font-mono);
			font-size: 0.86em;
		}
		pre {
			overflow-x: auto;
			padding: 18px 20px;
			border-radius: 14px;
			background: var(--color-ink);
			color: #f6f1ff;
			line-height: 1.5;
		}
	}
</style>
