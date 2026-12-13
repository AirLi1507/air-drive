# Frontend

## Introduction

This is similar to [Backend](./backend.md), but [Frontend](./frontend.md) primarily focuses on how we display the data.

### `/(app)/[...path]`

`+page.svelte`: 

```ts
let { data, params }: PageProps & {
  data: {
    entries: {
      name: string;
      type: string;
      size: number;
      isDirectory: boolean;
    }[]
  },
  params: RouteParams
} = $props();
```

A `{#each}` for-loop Svelte block is used. Each item is iterated and assigned to the `entry` variable object, which then we can access its properties and display them.

```ts
function cd(directory: string): Promise<void>
```

Above is the `cd()` function, which you can pretty much guess its name originates from POSIX's built-in `cd` utility. It does basically the same thing as well, it changes the user's current browsing directory into the one they click on, by passing the directory's name concatenating the current path, as the `directory` argument, then calling SvelteKit's `goto()` function to navigate into that directory.

A separate case, `".."` is also handled by this function when its passed to the function as the `directory` argument. The function navigates the user to the parent directory, by:
1. Get the length `n` of the current directory's name.
2. Delete the last `n` characters in the current path.
3. Call the `goto()` function, and pass the manipulated path string as the `url` argument.

_Note: SvelteKit's `resolve()` is also used to wrap the `url` argument inside `goto()` to resolve the correct path name._

(todo: fix my grammar mistakes in this page :P)
