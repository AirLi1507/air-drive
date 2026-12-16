import type { PageServerLoad } from "./$types";
import { readdir } from "fs/promises";
import { Dirent, existsSync } from "fs";
import { error, redirect } from "@sveltejs/kit";
import { sanitizePath } from "#lib/server/path.ts";

interface DirectoryEntry {
  name: string;
  type: string;
  size: number;
  isDirectory: boolean;
}

const getDirectoryEntries = async (path: string): Promise<DirectoryEntry[]> => {
  const sanitizedPath: string = sanitizePath(path);
  if (existsSync(sanitizedPath)) {
    const list: Dirent<string>[] = await readdir(sanitizedPath, { withFileTypes: true })
    const entries: DirectoryEntry[] = list
      .map((item: Dirent) => {
        return {
          name: item.name,
          type: Bun.file(item.name).type,
          size: Bun.file(item.name).size,
          isDirectory: item.isDirectory() || item.isSymbolicLink()
        }
      })
    return entries
  } else throw new Error(`The requested path is invalid.`)
}

export const load: PageServerLoad = async ({ locals, params }) => {

  if (!locals.user) {
    return redirect(302, "/login")
  }

  try {
    const entries: DirectoryEntry[] = await getDirectoryEntries(params.path)
    return { entries }
  } catch (err: unknown) {
    if (err instanceof Error) error(500, err.message)
    error(500, "An unknown error occured server-side.")
  }
}
