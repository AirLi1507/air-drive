<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { join } from 'path-browserify';
	import type { PageProps } from './$types.d.ts';
	import IconFile from '@tabler/icons-svelte/icons/file';
	import IconFolder from '@tabler/icons-svelte/icons/folder';
	let { data, params }: PageProps = $props();
	let viewUrl: string | undefined = $state<string | undefined>();
	const currentPath: string = $derived(params.path || '/');

	async function cd(directory: string): Promise<void> {
		let nextPath: string;
		if (directory === '..') {
			const currentDirectory: string = currentPath.split('/').pop() ?? '';
			nextPath = currentPath.slice(0, -currentDirectory.length - 1);
		} else {
			nextPath = join(currentPath, directory);
		}
		if (nextPath.startsWith('/')) nextPath = nextPath.slice(1);
		await goto(resolve('/(app)/[...path]', { path: nextPath }));
	}

	function view(file: string): void {
		viewUrl = file;
	}
</script>

{#if viewUrl}
	<button onclick={(): void => (viewUrl = undefined)}>Exit preview</button>
	<iframe title={viewUrl} src={'/api/file/' + viewUrl}></iframe>
{:else}
	<h1>URL: {currentPath}</h1>

	{#if currentPath !== '/'}
		<button onclick={() => cd('..')}>Parent directory</button>
	{/if}

	<ul>
		{#each data.entries as entry, key (entry)}
			<li {key}>
				<button
					class="flex"
					onclick={entry.isDirectory ? () => cd(entry.name) : () => view(entry.name)}
				>
					{#if entry.isDirectory}
						<IconFolder />
					{:else}
						<IconFile />
					{/if}
					{entry.name}
				</button>
			</li>
		{/each}
	</ul>
{/if}
