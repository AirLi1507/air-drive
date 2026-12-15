# Backend

## Introduction

This document shares similarities with [Routes](routes.md), except for consisting detailed explanation for each back-end endpoint.

### `/`

`hooks.server.ts`:
- Validate login status (Done, came with BetterAuth's demo.)
- Return user account details (Done, came with BetterAuth's demo.)

### `/(app)/[...path]`

`+page.server.ts`: 

For the `load()` function, it lists and returns the requested directory in an array.

Below is a function I planned to implement for retrieving the array.

```ts
type listDirectory = (path: string) => {
  type: "file" | "dir", // Whether it is a file or a directory.
  name: string, // Name of file/directory.
  icon?: string // Base64 string of the resized icon image.
}[]
```

-----UPDATE 2026/12/13 START-----

Type Declaration(s):

```ts
interface DirectoryEntry {
  name: string;
  type: string;
  size: number;
  isDirectory: boolean;
}

function getDirectoryEntries(path: string): Promise<DirectoryEntry[]> {...}
```

Now the `load()` function calls `getDirectoryEntries()`, passing `param.path` as the `path` argument, then returns `{ entries: DirectoryEntry[] }` to the front-end.

-----UPDATE END-----

### `/api/file/[...path]`

`+server.ts`:

This endpoint solely serves the purpose of streaming binary data of requested file.

It should return:

```ts
new Response(...)
```

```ts
Bun.file("/path/to/file").stream() // ReadableStream
```

Header:
```
Content-Type: application/octet-stream
Content-Length: byte value of file
Content-Disposition: inline for preview mode, attachment if download is requested.
```

-----UPDATE 2026/12/15 START-----
The above feature in `+server.ts` is implemented.
-----UPDATE END-----
