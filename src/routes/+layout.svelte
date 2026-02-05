<script lang="ts">
	import { resolve } from '$app/paths';
	import favicon from '$lib/assets/favicon.svg';
	import './styles.css';
	import '@drop-in/graffiti';
	import { getUser, logout } from './users.remote';

	const user = $derived(await getUser());

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<div class="layout-readable center split">
		<a href={resolve('/')}>Blog</a>
		{#if user.email}
			<div>
				<span>{user.email}</span>
				<button onclick={() => logout()}>Logout</button>
			</div>
		{:else}
			<a href={resolve('/auth/login')}>Login</a>
		{/if}
	</div>
</header>

<main class="layout-readable">
	{@render children()}
</main>

<style>
	header {
		border-bottom: 1px solid var(--color-border);
	}
</style>
