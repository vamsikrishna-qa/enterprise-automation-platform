# Master Framework Vision

## Project Identity

- **Project Name:** Enterprise Automation Platform
- **Primary Technology:** Playwright + TypeScript
- **Project Type:** Enterprise Test Automation Framework (not a demo repo)
- **Owner:** Vamsi Krishna Padharthi
- **Development Objective:** Build a production-quality, scalable, maintainable automation platform that credibly demonstrates Senior SDET / Senior Playwright Automation Engineer capability — for real project use and for portfolio/interview purposes.

## Why this framework exists

Most public Playwright repos are a `tests/` folder with a couple of page objects sharing one `page` object directly. This framework exists to demonstrate the difference between **automation scripting** and **automation framework engineering**:

- A dedicated `framework/` layer that owns cross-cutting concerns (config, logging, waits, assertions, exceptions, reporting, security) so page objects and specs never reimplement them.
- A typed API layer (`api/`) independent of the UI layer, so API-only suites don't need a browser.
- A business-workflow layer (`services/`) that composes pages + API calls into named, reusable flows (e.g. `AuthService.loginViaUi`) instead of specs repeating multi-step flows.
- Environment-driven configuration (`ConfigManager`) so the same suite runs against QA/UAT/Staging/Prod by changing `TEST_ENV`, not code.
- Evidence-first reporting: every failure auto-captures a screenshot and page URL with zero per-spec boilerplate.

## Principles this framework is built on

- **Clean Architecture** — dependency direction flows inward: specs → services → pages/api → framework. Framework code never imports from `pages/`, `api/`, or `tests/`.
- **SOLID**, applied concretely (see `README.md` § SOLID in practice) — not just claimed.
- **Design patterns used with a reason**, not decoration: Singleton (`ConfigManager`, `BrowserManager`), Factory (`BrowserFactory`, `LoggerFactory`), Strategy (browser launch strategies), Dependency Injection (Playwright fixtures), Facade (`BasePage`/`BaseAPI`).
- **No fabricated capability.** This document and `AI-HANDOFF.md` describe only what is actually implemented and verified (type-checked, tests discoverable). Planned-but-not-built items are listed explicitly as such — never presented as done.

## Non-goals (for now)

- BDD/Cucumber integration — planned, not started.
- CI/CD pipeline definitions (GitHub Actions/Azure Pipelines YAML) — planned, not started.
- Docker packaging — planned, not started.
- Real backend/UI under test — the sample `LoginPage`/`DashboardPage`/`UserApi` target a placeholder app (`example.com` URLs in `.env.*`) purely to prove the framework wiring compiles and runs; they are not connected to a real Marriott/IDFC/Wegmans/CNA system (and never should be — those are client-confidential systems).

## How to evaluate "done"

A module is only marked `[COMPLETED]` in `AI-HANDOFF.md` when:
1. It type-checks (`npm run typecheck` passes).
2. It is actually wired into at least one page object, API client, fixture, or spec (not just an isolated file nobody imports).
3. It has been visually/structurally reviewed in this session (not assumed).
