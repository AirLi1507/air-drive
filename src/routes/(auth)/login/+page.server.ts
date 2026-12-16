import { auth } from "#lib/server/auth.ts";
import { APIError } from "better-auth";
import type { Actions } from "./$types";
import { fail, redirect } from "@sveltejs/kit";
import { parseEntry } from "#lib/server/form.ts";

export const actions: Actions = {
  login: async ({ request }) => {
    const formData = await request.formData();
    const email: string = parseEntry(formData.get("email"));
    const password: string = parseEntry(formData.get("password"));
    try {
      await auth.api.signInEmail({
        body: {
          email: email,
          password: password,
          callbackURL: "/auth/verification-success"
        }
      });
    } catch (err) {
      if (err instanceof APIError) {
        return fail(400, { message: err.message || "Login failed." });
      }
      return fail(500, { message: "An unexpected error has occurred." });
    }
    return redirect(302, "/");
  }
}
