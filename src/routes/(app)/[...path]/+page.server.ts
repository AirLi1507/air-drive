import type { PageServerLoad } from "./$types";
import { readdir } from "fs/promises";

export const load: PageServerLoad = async () => {
  const dir = await readdir(".")
  return {
    dir: dir
  }
}
