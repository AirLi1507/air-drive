<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();

	let password: string = $state('');
	let confirmPassword: string = $state('');

	let passwordConsistent: boolean = $derived(password !== '' && password === confirmPassword);
</script>

<form class="flex w-fit flex-col" method="POST" action="?/register" use:enhance>
	<input required name="name" type="text" placeholder="name" />
	<input required name="email" type="email" placeholder="email" />
	<input
		required
		name="password"
		type="password"
		minlength="8"
		placeholder="password"
		bind:value={password}
	/>
	<input
		required
		type="password"
		minlength="8"
		placeholder="confirm password"
		bind:value={confirmPassword}
	/>
	<input disabled={!passwordConsistent} type="submit" value="register" />
</form>

{form?.message}

<style lang="postcss">
	@reference "#layout";
	input {
		@apply m-1 p-1 outline-1 outline-black disabled:opacity-50;
	}
</style>
