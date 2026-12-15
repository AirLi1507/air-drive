import { DATA_ROOT } from "$app/env/private";
import { join, resolve } from "path";

const sanitizePath = (path: string): string => {
  const resolvedRoot: string = resolve(DATA_ROOT);
  const joinedPath: string = join(resolvedRoot, path);
  const resolvedPath: string = resolve(joinedPath);
  if (resolvedPath.startsWith(resolvedRoot)) return resolvedPath
  else return ""
}

export {
  sanitizePath
}
