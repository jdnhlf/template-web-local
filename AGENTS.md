# template-web-local

Next.js app router with no backend. All state lives in IndexedDB in the visitor's browser.

## Testing

- Vitest covers the storage wrapper against `fake-indexeddb`, which runs the real IndexedDB API in memory, plus `appName` precedence. No hand-written storage mock.
- Playwright covers the journeys that must not break: the counter increments, survives a reload, exports JSON, plus the manifest and service worker. Add a spec there when a user-visible flow changes.
- Quota pressure, install prompts and iOS storage eviction cannot be exercised in CI. State them as unverified rather than simulating them.
- Do not mock your own modules. Stub only boundaries outside your control, such as a third-party HTTP call.

## Acceptance

- Walk local steps with `pnpm build` then `pnpm start` on `http://127.0.0.1:3000`; each step's state lives in IndexedDB in its own browser context.
- User-visible flow changes are covered by extending Playwright (`e2e/`); note those steps as covered by the spec and walk only what it cannot cover.
- Items Testing lists as not exercisable in CI stay `unverified` in a local walk too.

## UI

- Components live in `src/components/ui` and come from shadcn/ui. Add one with `pnpm exec shadcn add <name>`; the CLI version is pinned in `package.json`.
- Those files export several components each, which is the one exception to the one-export rule. Editing them is fine, but re-running `add` overwrites the file.
- Design tokens are CSS variables in `src/app/globals.css`. Dark mode follows `prefers-color-scheme`; there is no class toggle.

## Commands

- `pnpm format` and `pnpm format:check`
- `pnpm lint`
- `pnpm test:unit`
- `pnpm build`, then `pnpm test:e2e`
