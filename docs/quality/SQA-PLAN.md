# Inkwell SQA Plan — v1

## Standards
- Follow the [PR checklist](../../.github/PULL_REQUEST_TEMPLATE.md), [ADR-001](../architecture/adr-001-modular.monolith.md), and [API contract](../design/api-contract.md).

## Reviews
- Authors self-review changes; peer review is intended before merging, but has not yet been performed on these local commits.
- Record actual findings in [reviews](../reviews/).

## Testing
- Unit tests for services (Jest): active as of Lecture 12; repository integration tests remain future work.
- Integration tests for routes (Supertest): planned for Lecture 13.
- End-to-end tests (Playwright): planned for Lecture 14.

## Defect tracking and metrics
Record cause, discovery stage, and remediation in [DEFECT-LOG.md](DEFECT-LOG.md). Track defects per increment, categories, and qualitative review turnaround.

## Ownership
The student/team implementing Inkwell owns adherence to this plan.

## Metrics snapshot
At the start of Lecture 11, after the Lecture 10 commit: 14 commits (`git rev-list --count HEAD`), 3 logged defects, and 4 backlog items marked Requirements Defined or later. The Lecture 11 commit itself is not included in this snapshot.

Lecture 13 adds Supertest integration and React Testing Library component tests. Database integration execution is pending an isolated test database; component verification is reported separately.

Lecture 14 adds Playwright browser and axe accessibility checks for mobile, tablet and desktop. Execution and clean-clone README verification are pending database and browser setup.
