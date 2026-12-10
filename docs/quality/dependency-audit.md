# Dependency audit snapshot

With Node 24, `npm audit --json` on December 9, 2026 reported:

- Client: 7 vulnerabilities: 3 moderate, 3 high, 1 critical. High/critical packages: indirect `brace-expansion`, `cross-spawn` (critical), `zod`, and direct `vite`; npm reports fixes available.
- Server: 24 vulnerabilities: 19 moderate, 4 high, 1 critical. High/critical packages: indirect `@prisma/config`, `body-parser`, `effect`, `proxy-addr` (critical), and direct `prisma`. npm proposes a major-version change to Prisma 6.12.0 for Prisma-related findings, incompatible with the prescribed Prisma 7 walkthrough, and reports other fixes available.

Counts and suggested fixes reflect the advisory database at the time of the audit. No automatic fixes were applied; review advisories and dependency compatibility before remediation.

## Lecture 16 follow-up

Applied `npm audit fix` without `--force` on client and server under Node 24. Client: zero vulnerabilities reported. Server: 21 findings (18 moderate, 3 high). The high findings trace from `prisma` through `@prisma/config` to `effect` (GHSA-7589-6fvf-x4pw); npm proposes downgrading Prisma to 6.12.0 with a forced breaking change, which was not applied. Moderate findings trace through Jest/glob/minimatch; npm also proposes a forced change. The high-severity audit remains failing and is not suppressed.

## Follow-up verification

After PostgreSQL became available, npm showed Prisma 7.10.1 pins `effect` 3.20.0, while patched 3.22.6 is published. A targeted npm override updates that indirect dependency without downgrading Prisma. With Node 24, Prisma migration status and the complete server test suite pass, and `npm audit --audit-level=high` exits successfully: 18 moderate findings remain in development tooling. Client production-dependency and root audits also reported no vulnerabilities at the high threshold. Reassess and remove the override when Prisma adopts a patched version.
