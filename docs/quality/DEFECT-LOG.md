# Inkwell Defect Log

| ID | Found during | Cause category | Description | Remediation |
|----|--------------|----------------|-------------|-------------|
| D-001 | Lecture 10 self-review | Compatibility | Minimum Node version was undocumented. | Added server engines constraint; Node 24 used for verification. |
| D-002 | Lecture 10 self-review | Security / integration | Post route trusts client authorId; editor does not supply it. | Open; authentication middleware is deferred by the course to Lecture 15. |
| D-003 | Lecture 10 self-review | Input validation | Negative page numbers can produce negative Prisma skip values. | Open; validate pagination. |
