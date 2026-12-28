<script lang="ts">
	import { page } from '$app/state';

	const links = [
		{ href: '/#projects', label: 'Projects', match: '/projects' },
		{ href: '/cv', label: 'CV', match: '/cv' },
		{ href: '/blog', label: 'Blog', match: '/blog' }
	];
</script>

<header>
	<a class="home" href="/" aria-label="Hariki, home"
		>Harik<span>ı<i></i></span></a
	>
	<nav aria-label="Main">
		{#each links as link (link.href)}
			<a
				href={link.href}
				aria-current={page.url.pathname.startsWith(link.match) ? 'page' : undefined}
			>
				{link.label}
			</a>
		{/each}
	</nav>
</header>

<style>
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px var(--gutter);
		font-weight: 600;
	}
	.home {
		font-size: 30px;
		font-weight: 800;
		letter-spacing: -0.03em;
	}
	span {
		position: relative;
	}
	i {
		position: absolute;
		top: 0.15em;
		left: calc(50% + 0.029em);
		width: 0.22em;
		height: 0.22em;
		margin-left: -0.11em;
		border-radius: 50%;
		background: var(--color-dot);
	}
	nav {
		display: flex;
		gap: clamp(14px, 2vw, 28px);
	}
	nav a:hover,
	[aria-current] {
		text-decoration: underline;
		text-decoration-thickness: 3px;
		text-decoration-color: var(--color-dot);
		text-underline-offset: 0.3em;
	}
	@media print {
		header {
			display: none;
		}
	}
</style>
