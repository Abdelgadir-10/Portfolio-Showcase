# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains a React + Vite portfolio web app.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS (portfolio)
- **API framework**: Express 5 (api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- **portfolio** (`artifacts/portfolio/`) — React + Vite portfolio app at `/`
  - Components: AboutMe, Education, Experience, Skills, Contact
  - Features: sticky navbar, hero section, animated skill bars, tabbed skills, form validation, footer
- **api-server** (`artifacts/api-server/`) — Express 5 API at `/api`
- **mockup-sandbox** (`artifacts/mockup-sandbox/`) — UI prototyping sandbox

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/portfolio run dev` — run portfolio locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
