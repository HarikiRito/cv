<script lang="ts">
	import { profile } from '#lib/content/profile.js';
	import { whenVisible } from './motion.js';
	import Wordmark from './Wordmark.svelte';

	const { onreplay }: { onreplay: () => void } = $props();
	let seen = $state(false);
</script>

<section {@attach whenVisible(() => (seen = true))}>
	<h2 class="display">Your project is next</h2>
	<Wordmark lastDot={seen} dropping={seen} />
	<div>
		<a class="pill pill-dot" href="mailto:{profile.email}">{profile.email}</a>
		<nav aria-label="Links">
			<button type="button" class="link" onclick={onreplay}>Play it again</button>
			<a class="link" href="/cv">Full CV</a>
			<a class="link" href="/blog">Blog</a>
			<a class="link" href={profile.github}>GitHub</a>
			<a class="link" href={profile.linkedin}>LinkedIn</a>
		</nav>
	</div>
</section>

<style>
	section {
		--wordmark: min(29vw, calc(var(--screen) * 0.38));
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		gap: 40px;
		min-height: var(--screen);
		padding: 60px var(--gutter) 44px;
		overflow: hidden;
		text-align: center;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 10px 28px;
		margin-top: 26px;
	}
</style>
