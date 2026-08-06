# ADR-005: Git Strategy

## Context
A consistent git workflow is important for collaboration and release management.

## Decision
Adopt a branch-based workflow with:
- `main` or `master` for stable, production-ready code.
- Feature branches for new development.
- Pull requests for code review.
- Merge commits or squash merge based on team preference.

## Consequences
- Better traceability of changes.
- Clear review and approval process.
- Safer integration of work from multiple contributors.
