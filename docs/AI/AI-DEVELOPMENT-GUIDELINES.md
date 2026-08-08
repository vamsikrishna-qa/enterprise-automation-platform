# AI Development Guidelines

Rules for any AI session (or engineer) modifying this repository.

## Before writing any code

1. Read `docs/AI/MASTER-FRAMEWORK-VISION.md`.
2. Read `docs/AI/AI-HANDOFF.md` — this is the source of truth for current state, not memory of a past conversation.
3. Read `README.md`.
4. Run `git status` and `git log --oneline -10` to see uncommitted work and recent history.
5. Run `npm run typecheck` to confirm the repo currently compiles before you touch anything — if it doesn't, that's the first thing to fix, and it's already a known blocker (check `AI-HANDOFF.md` § Blockers first).
6. Only then start writing code.

## Architectural rules

- **Dependency direction:** `tests/ → services/ → pages/ + api/ → framework/`. Code in `src/framework/` must never import from `pages/`, `api/`, `services/`, or `tests/`.
- **No direct Playwright calls in specs.** Specs use fixtures (`src/fixtures/pageFixtures.ts`) and page/API/service objects — never `page.click(...)` directly in a `.spec.ts` file.
- **No hard sleeps.** Use `WaitEngine`, never `page.waitForTimeout()` as a synchronization mechanism.
- **No secrets in logs.** Anything passed to `logger.info`/`logger.debug` that could contain a credential must go through `SecretsManager.mask()` first.
- **Every new page object extends `BasePage`. Every new API client extends `BaseAPI`.** Do not bypass these to "save time" — that's exactly the pattern this framework exists to prevent.

## Do not silently change approved architecture

If you believe an existing decision (e.g. Singleton `ConfigManager`, the `framework/` vs `core/` naming, the fixture composition approach) should change:

1. State the current approach and why you think it should change.
2. State the alternative and its trade-offs.
3. Ask for approval before making the change.
4. Never rewrite architecture silently and describe it as a "cleanup."

## Updating the handoff doc

Update `docs/AI/AI-HANDOFF.md` whenever:
- A module moves between `[NOT STARTED]` / `[IN PROGRESS]` / `[COMPLETED]`.
- A new design decision is made.
- A new blocker appears or an existing one is resolved.
- Before ending a session, if meaningful work happened.

## Honesty rule (no false memory, no false completion)

- If information isn't in this conversation, `AI-HANDOFF.md`, repo docs, or source code — say so explicitly. Do not guess and present it as fact.
- Never mark a module `[COMPLETED]` unless it type-checks and is actually wired into the framework (imported and used somewhere real, not just an orphaned file).
- Never claim a test suite "passes" unless it was actually executed in this session against a real or explicitly-stubbed target. `npx playwright test --list` only proves discovery, not passing execution — say which one you did.
- This is a personal portfolio/resume-support project for a real job search. Do not let framework capability descriptions drift into implying real production usage, real client data, or real employer systems unless the user explicitly confirms that.

## Code style

- TypeScript strict mode is on (`tsconfig.json`) — do not disable strict checks to make something compile faster.
- Prettier config (`.prettierrc.json`) and ESLint config (`.eslintrc.json`) are the formatting/lint source of truth — run `npm run lint` and `npm run format` before considering a module finished.
- JSDoc-style block comments at the top of every framework class explaining *why* it exists, not just what it does (see any file under `src/framework/` for the expected tone).
