# OWASP Top 10 review — Lecture 16

| Category | Assessment |
|---|---|
| A01 Broken access control | Added owner check to post deletion; integration regression exists but awaits isolated PostgreSQL execution. Post creation derives author from token. |
| A02 Cryptographic failures | Removed hard-coded token secret fallbacks; operators must provide two different high-entropy secrets. Password hashing uses bcrypt. |
| A03 Injection | Prisma queries use structured filters; React escapes rendered post text. |
| A04 Insecure design | Threat model and review process exist; account enumeration and remaining design concerns require further work. |
| A05 Security misconfiguration | Production error handler hides internal messages and logs errors; production settings must be configured. |
| A06 Vulnerable components | Applied non-forced compatible updates. Client audit reports zero; server still reports 3 high and 18 moderate findings, including Prisma tooling's effect dependency. Audit threshold remains high. |
| A07 Authentication failures | Login is rate-limited per IP; distributed limiting, verification and token lifecycle need future work. |
| A08 Software and data integrity | Lockfiles tracked; full CI remains future work. |
| A09 Logging and monitoring | Failed logins produce structured log entries; centralized monitoring not yet configured. |
| A10 SSRF | No feature currently fetches user-supplied URLs; reassess when one is introduced. |
