# Changelog

## [0.5.0] - 2026-12-09

### Added
- User registration and login, post creation and browsing, and tag-based search.
- Unit, component, integration, end-to-end, and accessibility tests; verified against isolated PostgreSQL and the matching Playwright image.
- Threat model, OWASP review, SCM policy, and change request template.

### Changed
- Added authenticated author identity, post deletion ownership checks, stronger token secret configuration, and production error handling.
- Applied compatible dependency updates; the server high-severity audit passes, with moderate findings remaining.

The 0.5.0 baseline includes local verification and the Workshop 18 container setup.
