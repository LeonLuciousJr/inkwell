# Repository boundary

Repositories are the only modules permitted to import from `@prisma/client` or execute raw SQL. Routes and services must not import Prisma directly. This is ADR-001's architecture rule; automated enforcement is introduced in Lecture 17.
