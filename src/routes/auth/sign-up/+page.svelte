<script lang="ts">
    import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';
    import { authClient } from '$lib/auth-client';

    let error = $state('');

    async function signup(e: Event) {
        e.preventDefault()

        const form = e.target as HTMLFormElement;
        const email = form.email.value;
        const password = form.password.value;
        const confirmPassword = form.confirmPassword.value;
        const username = form.username.value;

        if (password !== confirmPassword) {
            error = 'Passwords do not match';
            return;
        }
        if (!username || !email || !password  || !confirmPassword) {
            error = 'All fields are required';
            return;
        }
        console.log({email, password, confirmPassword, username});

        await authClient.signUp.email({ email, password, name: username }, {
            onSuccess: () => {
                goto(resolve('/'));
            }
        });
    }

</script>

<div class="box-1">
<h1>Sign Up</h1>

<form onsubmit={signup}>
     <div class="row">
        <label>
            Username:
            <input required id="username" type="text" name="username" placeholder="Username" />
        </label>
    </div>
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
    <div class="row">
        <label>
            Confirm Password:
            <input required id="confirmPassword" type="password" name="confirmPassword" placeholder="Confirm Password" />   
        </label>
    </div>
    {#if error}
        <p style:color="var(--red)">{error}</p>
    {/if}
    <button type="submit">Sign Up</button>
</form>

</div>