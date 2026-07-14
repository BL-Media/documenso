# Agent Guidelines for Documenso

## Build/Test/Lint Commands

- `npm run build` - Build all packages
- `npm run lint` - Lint all packages
- `npm run lint:fix` - Auto-fix linting issues
- `npm run test:e2e` - Run E2E tests with Playwright
- `npm run test:dev -w @documenso/app-tests` - Run single E2E test in dev mode
- `npm run test-ui:dev -w @documenso/app-tests` - Run E2E tests with UI
- `npm run format` - Format code with Biome
- `npm run dev` - Start development server for Remix app

**Important:** Do not run `npm run build` to verify changes unless explicitly asked. Builds take a long time (~2 minutes). Use `npx tsc --noEmit` for type checking specific packages if needed.

## Code Style Guidelines

- Use TypeScript for all code; prefer `type` over `interface`
- Use functional components with `const Component = () => {}`
- Never use classes; prefer functional/declarative patterns
- Use descriptive variable names with auxiliary verbs (isLoading, hasError)
- Directory names: lowercase with dashes (auth-wizard)
- Use named exports for components
- Never use 'use client' directive
- Never use 1-line if statements
- Structure files: exported component, subcomponents, helpers, static content, types

## Error Handling & Validation

- Use custom AppError class when throwing errors
- When catching errors on the frontend use `const error = AppError.parse(error)` to get the error code
- Use early returns and guard clauses
- Use Zod for form validation and react-hook-form for forms
- Use error boundaries for unexpected errors

## UI & Styling

- Use Shadcn UI, Radix, and Tailwind CSS with mobile-first approach
- Use `<Form>` `<FormItem>` elements with fieldset having `:disabled` attribute when loading
- Use Lucide icons with longhand names (HomeIcon vs Home)

## TRPC Routes

- Each route in own file: `routers/teams/create-team.ts`
- Associated types file: `routers/teams/create-team.types.ts`
- Request/response schemas: `Z[RouteName]RequestSchema`, `Z[RouteName]ResponseSchema`
- Only use GET and POST methods in OpenAPI meta
- Deconstruct input argument on its own line
- Prefer route names such as get/getMany/find/create/update/delete
- "create" routes request schema should have the ID and data in the top level
- "update" routes request schema should have the ID in the top level and the data in a nested "data" object

## Translations & Remix

- Use `<Trans>string</Trans>` for JSX translations from `@lingui/react/macro`
- Use `t\`string\`` macro for TypeScript translations
- Use `(params: Route.Params)` and `(loaderData: Route.LoaderData)` for routes
- Directly return data from loaders, don't use `json()`
- Use `superLoaderJson` when sending complex data through loaders such as dates or prisma decimals

## Cursor Cloud specific instructions

The update script already runs `npm install` + `npm run prisma:generate -w @documenso/prisma` on startup. Startup requirements beyond that:

- **Docker daemon**: must be running before starting services. It is configured with the `fuse-overlayfs` storage driver (see `/etc/docker/daemon.json`) and iptables-legacy. If `docker ps` fails, start it with `sudo dockerd` (e.g. in a tmux session). Local dev dependencies then come up via `npm run dx:up` (Postgres on `54320`, Inbucket mail on `2500`/UI `9000`, Redis `63790`, MinIO `9001/9002`). Postgres, mail and DB are required; Redis/MinIO/Gotenberg are optional with the default config.
- **`.env`**: copied from `.env.example` (already present in the environment). Defaults use `database` upload transport (no S3 needed), `local` jobs and `local` signing, so no extra secrets are required for the core signing flow.
- **Database**: after services are up, run `npm run prisma:migrate-dev` then `npm run prisma:seed` (only needed on a fresh DB). Seeded logins: `example@documenso.com` / `password` and `admin@documenso.com` / `password`.
- **Run the app**: `npm run dev` serves the Remix app + all APIs on `http://localhost:3000`. It is a Vite dev server that compiles routes on demand, so the first hit to each page/route is slow (tens of seconds); subsequent hits are fast.
- **Dependencies**: use `npm install`, NOT `npm ci`. The committed `package-lock.json` is out of sync with `apps/docs` (typescript `^5.9.3`), so `npm ci` fails. Prisma client is generated explicitly (the prisma package's `post-install` hyphenated script is not an npm lifecycle hook and does not auto-run).
- **E2E tests**: `npm run test:dev -w @documenso/app-tests` runs Playwright against the already-running dev server (`npm run dev` must be up; chromium is installed). Set `DANGEROUS_BYPASS_RATE_LIMITS=true` to avoid auth rate limits. Because the dev server compiles on demand, large spec files are slow — target a single test with `-g "<title>"` / a single file plus `--workers=1` when iterating.
- **Sent emails** are captured by Inbucket; view them at `http://localhost:9000` or its API (`/api/v1/mailbox/<name>`).
