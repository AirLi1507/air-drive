<script lang="ts">
	import type { ErrorProps } from './$types';

	let { error }: ErrorProps = $props();
</script>

{error.message}
