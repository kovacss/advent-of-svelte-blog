<script lang="ts">
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';
	import { authClient } from '$lib/auth-client';
	import { getUser } from '../../users.remote';

	let error = $state('');

	async function login(e: Event) {
		e.preventDefault();

		const form = e.target as HTMLFormElement;
		const email = form.email.value;
		const password = form.password.value;

		if (!email || !password) {
			error = 'All fields are required';
			return;
		}

		await authClient.signIn.email(
			{ email, password },
			{
				onSuccess: async () => {
                    await getUser().refresh();
					goto(resolve('/'));
				},
				onError: (ctx) => {
					error = ctx.error.message || 'Invalid email or password';
				}
			}
		);
	}
</script>

<div class="box-1">
	<h1>Login</h1>

	<form onsubmit={login}>
		<div class="row">
			<label>
				Email:
				<input required id="email" type="email" name="email" placeholder="Email" />
			</label>
		</div>
		<div class="row">
			<label>
				Password:
				<input required id="password" type="password" name="password" placeholder="Password" />
			</label>
		</div>
		{#if error}
			<p style:color="var(--red)">{error}</p>
		{/if}
		<button type="submit">Login</button>
	</form>

	<p style:margin-top="1rem" style:text-align="center">
		Don't have an account? <a href="/auth/sign-up">Sign up</a>
	</p>
</div>
