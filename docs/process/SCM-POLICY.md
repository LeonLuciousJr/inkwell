# Software configuration management policy

## Branching strategy
Inkwell uses GitHub Flow: `main` is intended to remain deployable; work uses short-lived branches named `<type>/<short-description>`, merged through pull requests after all required automated tests pass. For this individual project, the required approval count is zero; self-review remains expected. Delete branches after merging.

## Commit messages
Use Conventional Commits: `<type>(<scope>): <short summary>`. Types include `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, and `security`.

## Baselines and change control
Record release changes in the changelog and create annotated tags only after required verification succeeds. Use the change request template for changes to released, baselined configuration items.

## CI enforcement (Lecture 20)

The intended `main` branch protection requires a pull request, an up-to-date branch, and successful `dependency-audit`, `server-tests`, `client-tests`, `e2e-tests`, and `docker-build` checks. The rule should apply to administrators as well. **Activation has not yet been independently verified.** The GHCR publication job remains a separate required Workshop 20 verification; do not claim publication until its run succeeds.
