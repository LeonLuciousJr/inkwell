# ADR-001: Use a Modular Monolith with a Three-Tier Client-Server Architecture

**Status:** Accepted

## Context
Inkwell is a one-semester project built incrementally by a small team. It needs an architecture that is easy to build and maintain, supports growth, and avoids unnecessary complexity. The intended stack is React, Express, PostgreSQL, and Prisma.

## Decision
Use a three-tier client-server architecture: a React single-page presentation tier; a single Express server organized as a modular monolith with Routes → Services → Repositories; and a PostgreSQL data tier accessed through Prisma only by repositories. Client and server may be deployed separately; the server remains one application.

## Alternatives considered
- **Microservices:** rejected because their operational complexity and slower development outweigh scalability benefits at this project's size.
- **Server-rendered monolith:** rejected because it does not fit the separate client-server design or teach the interaction of separate frontend and backend applications.
- **Pipe-and-filter or event-driven architecture:** rejected as the main architecture because the application primarily handles requests and responses, not a data-processing pipeline. Individual features may use events later.

## Consequences
- Supports fast, gradual development and clear boundaries; loosely coupled features such as search or notifications may be separated later.
- The server is one deployment, so a server failure makes all API features unavailable. This is acceptable now and can be revisited if availability needs change.
