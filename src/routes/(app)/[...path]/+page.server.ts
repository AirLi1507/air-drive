import type { PageServerLoad } from "./$types";
import { DATA_ROOT } from "$app/env/private";
import { readdir } from "fs/promises";
import { Dirent, existsSync } from "fs";
import { join } from "path";
import { error } from "@sveltejs/kit";

interface DirectoryEntry {
  name: string;
  type: string;
  size: number;
  isDirectory: boolean;
}

const pathSanitize = (path: string): string =>
  join(DATA_ROOT,
    path.trim().
      replaceAll("..", "")
  );

const getDirectoryEntries = async (path: string): Promise<DirectoryEntry[]> => {
  const sanitizedPath: string = pathSanitize(path);
  if (existsSync(sanitizedPath)) {
    const list: Dirent<string>[] = await readdir(sanitizedPath, { withFileTypes: true })
    const entries: DirectoryEntry[] = list
      .map((item: Dirent) => {
        return {
          name: item.name,
          type: Bun.file(item.name).type,
          size: Bun.file(item.name).size,
          isDirectory: item.isDirectory() ?? item.isSymbolicLink()
        }
      })
    return entries
  } else throw new Error(`The requested path ${sanitizedPath} is invalid.`)
}

export const load: PageServerLoad = async ({ params }) => {
  try {
    const entries: DirectoryEntry[] = await getDirectoryEntries(params.path)
    return { entries }
  } catch (err: unknown) {
    if (err instanceof Error) error(500, err.message)
    error(500, "An unknown error occured server-side.")
  }
}
