<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<form class="flex w-fit flex-col" method="post" action="?/login" use:enhance>
	<input required name="email" type="email" placeholder="email" />
	<input required name="password" type="password" minlength="8" placeholder="password" />
	<input type="submit" value="login" />
</form>

{form?.message}

<style lang="postcss">
	@reference "#layout";
	input {
		@apply m-1 p-1 outline-1 outline-black;
	}
</style>
