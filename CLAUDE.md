# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

White-label booking platform, sold either as a subscription (multi-tenant, hosted by me) or as a full app (single-tenant deploy).
First target businesses: driving schools, then dental clinics.
Built on the lessons of the earlier `gvnsafestart` demo.

## Tech stack

<!-- Confirm or edit before first use -->

- Language: TypeScript everywhere (backend and frontend), `strict` mode on, no `any`
- Backend: Node.js + Express, MVC + service layer
- Database: MySQL 8 (Docker for local dev), accessed via `mysql2` (or Prisma)
- Frontend: Next.js (App Router) + React + Tailwind, TypeScript. Tenant resolved from the subdomain (middleware) so each tenant gets its own branding.
- Validation: Zod
- Auth: JWT + bcrypt
- Logging: Winston
- Tests: Jest (ts-jest) or Vitest
- Tooling: `tsx` for dev, `tsc` for build, ESLint + Prettier

## Project structure

```
backend/
  src/
    routes/        # URL -> controller mapping only
    controllers/   # parse request, call service, send response
    services/      # business logic lives here
    models/        # database access
    middleware/    # auth, tenant resolution, validation, errors
    validators/    # Zod schemas
  tests/
frontend/
docs/
```

## Architecture rules

- **Multi-tenant from day one.** Every business-owned table has a `tenant_id`. Every query is scoped by it. A cross-tenant data leak is the worst possible bug here.
- Tenant is resolved in middleware (subdomain), never taken from request body.
- **White label is configuration, not code.** Branding (logo, colors, name), terminology ("Instructor" vs "Dentist"), and enabled features are stored per tenant. Never hardcode industry wording in code.
- Feature flags per tenant decide which modules are on.
- Full-app sale = the same codebase deployed with a single tenant. No forks.
- Prevent double-booking at the database level, not only in application code. MySQL has no exclusion constraints, so use a unique key on (tenant_id, staff_id, slot_start) and/or a transaction with `SELECT ... FOR UPDATE`.
- Store timestamps in UTC; display in the tenant's timezone (default Asia/Manila).

## Code conventions

- Follow SOLID, DRY, KISS, YAGNI. Do not build features that are not in the current task.
- Controllers stay thin. Business logic goes in services.
- Validate all input with Zod at the route boundary.
- Use async/await and a central error handler. No swallowed errors.
- TypeScript: `strict` is on. Avoid `any` (use `unknown` and narrow). Infer types from Zod schemas (`z.infer`) instead of writing them twice. Use ES module `import`/`export`.
- Shared types between backend and frontend live in one place; do not duplicate them.
- Never log passwords, tokens, or patient/health data.
- Naming: camelCase for variables and functions, PascalCase for classes and types, snake_case for database columns.

## Security and privacy

- Health data (dental module) is sensitive personal information under the Philippines Data Privacy Act (RA 10173).
- Role-based access on every protected route. Receptionists must not read clinical notes.
- Write an audit log entry for reads/writes of patient records.
- Secrets live in `.env`, never in git. Keep `.env.example` updated.

## Workflow (important)

I own this code. This is agentic coding, not vibe coding.

1. **Plan first.** For any non-trivial task, propose a short plan and wait for my approval before editing files.
2. **Small steps.** One focused change at a time. Do not touch unrelated files.
3. **Tests.** Add or update tests with each change and run them before saying it is done.
4. **Show the diff.** Summarize what changed and why so I can review it before anything is committed.
5. **Ask when unsure** instead of guessing requirements.

## Git

- Branches: `master` is production, `develop` is daily work. Feature branches come off `develop`.
- Commits and pushes are authored as me (Dan). **Never add Claude as co-author or add any Claude attribution line** to commits, PRs, or code comments.
- Small, focused commits with clear messages.
- Never commit directly to `master`. Never force-push.

## Scope for now (MVP)

Build only: services, staff schedules, slot availability, book/reschedule/cancel, walk-in entry, admin calendar, roles (owner/admin/staff), customer list, email reminders, per-tenant branding and labels, subdomains, feature toggles, super admin.
Not yet: online payments, SMS, odontogram, inventory, insurance, multi-branch.
