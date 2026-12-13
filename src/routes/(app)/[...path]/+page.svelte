<script lang="ts">
	import type { PageProps } from './$types.d.ts';
	let { data, params }: PageProps = $props();
	const path = $derived(params.path || '/');
</script>

<h1>URL: {path}</h1>

<ul>
	{#each data.dir as node, key (node)}
		<li {key}>{node}</li>
	{/each}
</ul>
