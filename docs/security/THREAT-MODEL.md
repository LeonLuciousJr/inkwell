# Inkwell threat model — Lecture 15

Attack surface: registration and login; authenticated post creation; public feed and search; bearer access tokens.

| Component | STRIDE threat | Likelihood | Impact | Risk | Mitigation / verification |
|---|---|---|---|---|---|
| POST posts | Spoofed author identity | High | High | Critical | Verify bearer token and use its subject as author; database-backed verification pending. |
| Feed/search | Disclosure of user fields | High | Medium | High | Explicit public-user DTO; database-backed verification pending. |
| Login | Credential guessing / denial of service | Medium | High | High | Limit requests per IP; the limiter counts all attempts, not consecutive account failures. |
| Post body | Stored XSS | Medium | High | High | React text rendering; component regression test. |
| GET posts | Excessive page size / denial of service | Medium | Medium | Medium | Reject pageSize above 100 or below 1; route unit test. |

Hardening is an initial pass, not a complete security program. Access-token revocation, distributed rate limiting, and registration enumeration remain open. Never store real secrets in this document.
