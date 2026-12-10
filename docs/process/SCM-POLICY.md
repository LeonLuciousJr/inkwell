# Software configuration management policy

## Branching strategy
Inkwell uses GitHub Flow: `main` is intended to remain deployable; work uses short-lived branches named `<type>/<short-description>`, merged through pull requests after all automated tests pass and at least one reviewer approves. Delete branches after merging. The present local workshop commits have not yet undergone peer review or full verification.

## Commit messages
Use Conventional Commits: `<type>(<scope>): <short summary>`. Types include `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, and `security`.

## Baselines and change control
Record release changes in the changelog and create annotated tags only after required verification succeeds. Use the change request template for changes to released, baselined configuration items.
