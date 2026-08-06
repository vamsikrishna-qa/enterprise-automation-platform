# ADR-004: Folder Structure

## Context
A consistent folder structure helps maintain a clean and scalable automation repository.

## Decision
Use the following structure:

- `src/`
  - `core/`
  - `pages/`
  - `api/`
  - `services/`
  - `models/`
  - `data/`
  - `fixtures/`
  - `helpers/`
  - `utils/`
- `tests/`
- `reports/`
- `screenshots/`
- `traces/`
- `videos/`
- `logs/`

## Consequences
- Clear separation between framework code and test assets.
- Easier navigation for contributors.
