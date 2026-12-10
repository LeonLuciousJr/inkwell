# Software configuration management policy

## Branching strategy
Inkwell uses GitHub Flow: `main` is intended to remain deployable; work uses short-lived branches named `<type>/<short-description>`, merged through pull requests after all required automated tests pass. For this individual project, the required approval count is zero; self-review remains expected. Delete branches after merging.

## Commit messages
Use Conventional Commits: `<type>(<scope>): <short summary>`. Types include `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, and `security`.

## Baselines and change control
Record release changes in the changelog and create annotated tags only after required verification succeeds. Use the change request template for changes to released, baselined configuration items.

## CI enforcement (Lecture 20)

`main` is protected and requires successful `dependency-audit`, `server-tests`, `client-tests`, `e2e-tests`, and `docker-build` checks; GitHub reports the checks apply to everyone. The repository owner configured pull requests with zero required approvals, up-to-date branches, and administrator bypass prevention. The public API does not expose those detailed settings without authentication.

The deployment-artifact job runs after the pipeline succeeds on `main` and publishes a commit-tagged server image to GHCR. The Workshop 20 rerun succeeded for commit `8ef2c42`.
