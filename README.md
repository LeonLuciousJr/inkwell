# Inkwell

## Getting started

Use Node 24 and a running PostgreSQL 16 instance. From a fresh clone, run `npm ci` in the project root, `server/`, and `client/`. Create separate development and test databases; never reuse a database containing data you need to preserve for tests. Copy `server/.env.example` to `server/.env`, set its development `DATABASE_URL`, and generate two distinct random token secrets with `openssl rand -hex 32` (run twice). Create an ignored `server/.env.test` with `TEST_DATABASE_URL` pointing to the separate local database named `inkwell_test`; the secrets must also be available when testing. Do not commit environment files or secrets.

From `server/`, run `npx prisma migrate deploy` and `npx prisma generate`. Apply migrations separately to the test database by explicitly setting `DATABASE_URL` to its URL for that command. Start the server with `npm run dev`, then start the client with `npm run dev` from `client/`. Use an unused port if 5432 is occupied; update the URLs to match. See the test section below before running destructive test fixtures.

## Definition of Done

A backlog item is Done when:

- [ ] Code is committed with a descriptive message
- [ ] It runs locally per the relevant lecture's Code Walkthrough
- [ ] It does not break previously-passing verification steps
- [ ] New setup steps are documented here

## Process

Inkwell follows an incremental process: one lecture, one increment.

See docs/BACKLOG.md for the current product backlog.

## Lecture 6 setup and verification

From `server/`, run `npm install` to install Express, jsonwebtoken, bcrypt, and dotenv. Start the server with `npm run dev`. Set `ACCESS_TOKEN_SECRET` and `REFRESH_TOKEN_SECRET` to different long random values; never commit a `.env` file.

Lecture 6's repositories import `server/src/db/client.js`, which is intentionally absent at this stage. The server cannot start, so its health, version, registration, login, and post endpoints cannot respond yet. The Lecture 7 walkthrough introduces a temporary in-memory database module; Lecture 8 replaces it with PostgreSQL and Prisma. After the appropriate later workshop supplies that module, rerun the Lecture 6 registration, duplicate registration, post creation, and paginated feed curl checks. The Lecture 6 editor also does not supply the `authorId` expected by the post route; the Lecture 7 handout notes that it must be supplied manually for now.

Observed at Lecture 6: starting `node src/index.js` failed with `ERR_MODULE_NOT_FOUND` for `server/src/db/client.js`. Both registration attempts, post creation, and the paginated feed curl check each failed to connect to port 4000 because the server had not started. No response bodies or successful database operations were observed.

## Lecture 8 PostgreSQL setup

Use Node 24 for the installed Prisma 7 and client tooling. Install and start Docker, then start a new PostgreSQL 16 instance using the Lecture 8 handout, taking care not to replace an existing container or database. Copy `server/.env.example` to `server/.env` and set `DATABASE_URL` to the local database connection string. From `server/`, run `npm install`, `npx prisma migrate deploy`, `npx prisma generate`, and `npm run dev`. Apply all committed migrations to your own database before starting the server. Never commit `.env`.

## Tests (Lectures 13–14)

Use Node 24. Server unit tests: `cd server && npm test -- --runInBand src/services/__tests__`. Integration tests delete all test tables: configure `TEST_DATABASE_URL` for a dedicated local database named `inkwell_test`, distinct from `DATABASE_URL`, apply migrations to that database, then run `npm test -- --runInBand`. The test guard rejects missing, remote, and non-test database URLs. Never point these tests at development data.

Client component tests: `cd client && npx vitest run`. Browser tests: install the root dependencies and Playwright browsers, start a server connected to an isolated test database and the client dev server, then run `npx playwright test` at the project root. These tests create users and posts; never run them against a development or production server.

Lecture 16 requires `ACCESS_TOKEN_SECRET` and `REFRESH_TOKEN_SECRET` in `server/.env`; generate two different long random values locally (for example `openssl rand -hex 32` twice). Never commit either value. For isolated integration tests, supply both secrets and `TEST_DATABASE_URL`; keep `DATABASE_URL` distinct. The placeholders in `.env.example` are not valid secrets.

### Local database verification notes

If port 5432 is already occupied, choose an unused port for the separate Docker PostgreSQL container and use that port in both database URLs. For the isolated test suite, load both ignored files explicitly: `node --env-file=.env --env-file=.env.test --experimental-vm-modules node_modules/jest/bin/jest.js --runInBand` from `server/`. `TEST_DATABASE_URL` must name local `inkwell_test`, and `DATABASE_URL` must identify a different database. The test suite deletes rows from the test database; never point it at data you need to preserve.

## Docker Compose (Lecture 18)

Create a root `.env` with independently generated hex values for `POSTGRES_PASSWORD`, `ACCESS_TOKEN_SECRET`, and `REFRESH_TOKEN_SECRET`; never commit it. Run `docker compose up --build -d`, then check `http://localhost:3000/api/health` and register a user to exercise PostgreSQL. PostgreSQL is exposed on localhost port 5433, separate from the existing 55432 instance, and the named Compose volume persists the data. `docker compose down` preserves that volume; do not add `-v` unless intentionally deleting its data.
