import { sanitizePath } from "#lib/server/path.ts";
import { error, type RequestHandler } from "@sveltejs/kit";
import { existsSync } from "fs";
import { type BunFile } from "bun";

export const GET: RequestHandler = async ({ url, locals, params }) => {
  /*
   * todo: un-comment below code once actual authentication is implemented.
  if (!locals.user) return error(401, "Unauthorised")
  */
  const path = params.path;

  if (!path) return error(400, "Bad request");

  const sanitizedPath: string = sanitizePath(path);

  if (
    !existsSync(sanitizedPath) ||
    (await Bun.file(sanitizedPath).stat()).isDirectory()
  ) return error(403, "The requested path is invalid.");

  /*
    let permission: boolean = true;
    access(sanitizedPath, constants.R_OK, (err)=> permission = err ? false : true)
  */

  const file: BunFile = Bun.file(sanitizedPath);

  return new Response(file.stream(), {
    headers: {
      "Content-Type": file.type || "application/octet-stream",
      "Content-Length": file.size.toString(),
      "Content-Disposition": url.searchParams.get("download") === "true" ? "attachment" : "inline"
    }
  });
}
