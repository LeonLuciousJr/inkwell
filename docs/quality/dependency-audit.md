# Dependency audit snapshot

With Node 24, `npm audit --json` on December 9, 2026 reported:

- Client: 7 vulnerabilities: 3 moderate, 3 high, 1 critical. High/critical packages: indirect `brace-expansion`, `cross-spawn` (critical), `zod`, and direct `vite`; npm reports fixes available.
- Server: 24 vulnerabilities: 19 moderate, 4 high, 1 critical. High/critical packages: indirect `@prisma/config`, `body-parser`, `effect`, `proxy-addr` (critical), and direct `prisma`. npm proposes a major-version change to Prisma 6.12.0 for Prisma-related findings, incompatible with the prescribed Prisma 7 walkthrough, and reports other fixes available.

Counts and suggested fixes reflect the advisory database at the time of the audit. No automatic fixes were applied; review advisories and dependency compatibility before remediation.
