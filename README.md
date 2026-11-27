# template-web-local

A small Next.js starter with no backend: app router, TypeScript, Tailwind, and a counter that persists to the browser's IndexedDB. There is no database, no auth, no API routes and no secrets beyond the Vercel token used by CI.

## What is here

- `src/lib/storage.ts` wraps `idb-keyval` with typed `load` and `save` helpers, an in-memory fallback and an IndexedDB availability probe.
- `src/components/counter.tsx` reads the stored count after mount, writes on change, and exports and imports the value as JSON.
- `src/app/page.tsx` is the single page and states that the data is device-bound.
- `.github/workflows/deploy.yml` deploys every push to `main` to Vercel.

## Local setup

1. Run `pnpm install`.
2. Run `pnpm dev` and open http://localhost:3000.

Use `pnpm build` for a production build and `pnpm lint` for ESLint. Node and pnpm versions are pinned by `.node-version` and the `packageManager` field.

## How the counter persists

The count is stored under the `counter` key in IndexedDB. The component renders a loading state on the server and during the first client render, then loads the stored value in `useEffect`; the server HTML and the first client render therefore agree and hydration does not mismatch. If IndexedDB is unavailable, for example in some private or embedded browsers, storage falls back to an in-memory map for the life of the page and the UI says so. Nothing is sent to a server, so clearing site data deletes the count; Export JSON is the only backup.

## Deployment model

Every push to `main`, and any manual run of the Deploy workflow, links the Vercel project named `jdnhlf-<repo name>`, pulls the production environment, builds with `vercel build --prod` and ships with `vercel deploy --prebuilt --prod`. The only secret is `VERCEL_TOKEN`; set its repository access to all repositories. The deploy step hides `.git` for the duration of the upload because Hobby deployments carrying a commit author other than the account owner are blocked with `TEAM_ACCESS_REQUIRED`. Whether a project created by the first `vercel link` picks the Next.js framework preset has not been verified, so check the project settings if the first deploy fails.
