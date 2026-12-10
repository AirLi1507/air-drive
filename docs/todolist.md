# todo
1. Plan the architecture.
2. Revise and enhance the web development skills I have forgotten in the past 5 months.
3. Execute the plan.

# architecture
## frontend stack:
* svelte 5
* tailwindcss 4
* tabler icons
* possibly shadcn-svelte ui component library
* paraglide (i18n)
## backend stack
* bun apis (primarily Bun.file)
* sveltekit
* drizzle orm
* sqlite (suitable as this project tends to be a small self-hosted application.)
* better auth
## deployment
* bun scripts
* docker (will not be implemented soon, at least in early development stage)


# routes

## front page (`/`)
- check authentication status
- if true:
  - show drive at user's own root directory
  - browser path = file browser path. e.g: `https://drive.app/myDirectory` maps to `/path/to/data/users/MyUser/myDirectory`
- if false: redirect to /auth/login

## auth page (`/auth`)
this page does not exist `404`
subroutes:
- `/auth/login`:
  - `username` + `password` login form
- `/auth/register`:
  - `email` + `username` + `password` + `confirm password` register form
- `/auth/reset`:
  - `email` + `captcha` password reset request form

## settings page (`/settings`)
redirects to subroute `/settings/profile` by default
- `/settings/profile`:
  - modify user profile settings. e.g `pfp`, `display name`
- `/settings/appearance`:
  - customise ui appearance. e.g `accent color`, `font`, `font size`
- `/settings/account`:
  - manage account details. e.g `email`, `change password`, `link/unlink social`, `delete account`
- `/settings/usage`:
  - display storage usage.

## admin page (`/admin`)
redirects to subroute
- `/admin/users`:
  - manage users. e.g `add`, `edit`, `delete`, `restrict`
- `/admin/security`:
  - alter security settings. e.g `min password length`, `rate limit`, `session expiry`, `toggle password login`, `toggle new register`, `toggle 2fa`
