# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev          # dev server on http://localhost:3000
npm run build
npm run start        # serve the production build
npm run lint         # eslint
npm run typecheck    # next typegen && tsc --noEmit

npm run db:generate  # create SQL migrations in ./drizzle from the schema
npm run db:migrate   # apply migrations
npm run db:push      # push schema straight to the database, no migration files
npm run db:studio
npm run db:seed      # upsert sample categories, products and stock (idempotent; never overwrites existing stock)
npm run auth:generate  # write Better Auth tables to src/db/auth-schema.ts
```

No test runner is configured.

## Environment

Copy `.env.example` to `.env.local`. `drizzle.config.ts` loads `.env.local`, then `.env`. `src/db/index.ts` throws at import time if `DATABASE_URL` is unset, so anything that imports `db` or `auth` needs it.

## Architecture

An e-commerce app (`mcp-training-ecommerce`) at the scaffold stage: the pages and README are still `create-next-app` boilerplate, while the data and auth layers are wired up. Stack: Next.js 16 App Router, React 19, Tailwind 4, Drizzle on Neon Postgres, Better Auth. `@/*` maps to `src/*`.

Auth and data form one chain:

- `src/db/index.ts`: the single Drizzle client, using the Neon HTTP driver.
- `src/lib/auth.ts`: server-side Better Auth (email and password) on that client through the Drizzle adapter, given `src/db/schema.ts` as its schema. `nextCookies()` must stay the last plugin so Server Actions can set cookies.
- `src/app/api/auth/[...all]/route.ts`: exposes the Better Auth handlers.
- `src/lib/auth-client.ts`: the React client for Client Components.

`src/db/schema.ts` is the only schema entry point for both Drizzle Kit and the auth adapter. It currently exports the catalog tables from `src/db/catalog-schema.ts` (`categories`, `products`, `inventory`; prices are integer cents, stock is a 1:1 `inventory` row). Auth has no tables yet: run `npm run auth:generate`, add `export * from "./auth-schema";` to `schema.ts`, then generate and apply a migration. Export further app tables (orders, ...) from `schema.ts` too.

Catalog reads go through `src/lib/queries/catalog.ts` (`'use cache'` + `cacheTag`: `products`, `inventory`, `categories`). Static hero/editorial content and display helpers (`formatPrice`, `getStockState`) stay in `src/lib/catalog.ts`. After changing stock or products, invalidate the matching tag.

## Configuration that differs from the usual defaults

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, which change how data fetching, caching and prerendering work. Read `node_modules/next/dist/docs/app/getting-started/caching.md` before writing pages or data access.
- Tailwind runs as a Turbopack loader (`@tailwindcss/turbopack`, set in `next.config.ts`), not through PostCSS. Theme tokens live in `src/app/globals.css`; there is no `tailwind.config`.
