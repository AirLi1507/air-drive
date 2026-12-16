import { auth } from "#lib/server/auth.ts";
import { redirect, type RequestHandler } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ request }) => {
  await auth.api.signOut({ headers: request.headers });
  return redirect(302, "/login");
}
