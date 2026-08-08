# Enterprise Automation Platform

A production-quality, layered Playwright + TypeScript automation framework — built to demonstrate enterprise-grade framework engineering (clean architecture, SOLID, design patterns), not just script automation.

## Why this framework exists

Most Playwright repos are a `tests/` folder and a couple of page objects. This one is structured the way a Senior SDET / Automation Architect would design a framework meant to be owned by a multi-team enterprise program: a dedicated framework layer, typed API clients, a business-workflow service layer, environment-driven configuration, and evidence-first reporting.

## Architecture

```
src/
├── framework/            # Core framework — never contains test-specific logic
│   ├── base/              BasePage, BaseAPI — every page/API class extends these
│   ├── browser/            BrowserFactory (Factory+Strategy), BrowserManager (Singleton), ContextManager
│   ├── config/             ConfigManager (Singleton), Environment enum
│   ├── logger/              ILogger, WinstonLogger, LoggerFactory (Factory+DI)
│   ├── waits/               WaitEngine — explicit wait strategies, no hard sleeps
│   ├── assertions/          CustomAssertions — hard + soft assertions
│   ├── exceptions/          FrameworkError hierarchy (typed, catchable failures)
│   ├── reporting/           ReportManager — screenshots/logs attached to HTML report
│   └── security/            SecretsManager — masks credentials in logs/reports
│
├── pages/                 Page objects (LoginPage, DashboardPage, ...)
├── api/                   Typed REST clients (AuthApi, UserApi, ...)
├── services/              Business-workflow layer composing pages + API (AuthService, ...)
├── models/                Shared TypeScript interfaces (User, ApiResponse, ...)
├── fixtures/               Custom Playwright fixtures wiring everything into `test`
├── helpers/                RetryHelper and other cross-cutting helpers
├── utils/                  RandomDataUtil, DateUtil
└── data/                   Static JSON fixtures + TestDataProvider

tests/
├── ui/                    End-to-end specs (use fixtures, not raw Playwright APIs)
└── api/                   API-only specs
```

## Design patterns in use

| Pattern | Where | Why |
|---|---|---|
| Singleton | `ConfigManager`, `BrowserManager` | One source of truth for config/browser lifecycle per process |
| Factory | `BrowserFactory`, `LoggerFactory` | Callers ask for "a browser" / "a logger" without knowing the concrete implementation |
| Strategy | `BrowserFactory` launch strategies | New browser/channel support = one map entry, zero test changes |
| Dependency Injection | Fixtures inject `page`, `request`, loggers into page/API objects | Testable, swappable dependencies instead of hard-wired `new` calls |
| Facade | `BasePage` / `BaseAPI` | Hide Playwright's raw API behind a consistent, logged, retried interface |

## SOLID in practice

- **Single Responsibility** — `WaitEngine` only waits, `ReportManager` only handles evidence attachment, `AuthService` only orchestrates login workflows.
- **Open/Closed** — new browsers register via `BrowserFactory.registerStrategy()` without modifying the factory itself.
- **Dependency Inversion** — page/API objects depend on `ILogger`/`BasePage`/`BaseAPI` abstractions, not concrete `WinstonLogger` or raw `Page` calls scattered around.

## Getting started

```bash
npm install
npx playwright install --with-deps
npm test                 # runs the full suite (chromium + firefox + webkit + api)
npm run test:chromium    # single browser
npm run test:api         # API-only project
npm run report           # open the last HTML report
```

## Environments

Copy `.env.example` to `.env` and set `TEST_ENV` to `qa`, `uat`, `staging`, or `prod`. Environment-specific overrides live in `.env.<env>` (e.g. `.env.qa`, `.env.uat`), loaded on top of the base `.env` by `ConfigManager`.

## Reporting & evidence

- HTML report: `reports/html`
- Traces / videos / screenshots: captured automatically `retain-on-failure`
- Every test failure auto-attaches a full-page screenshot and the failing page URL via `ReportManager.captureFailureEvidence`, wired into the `page` fixture — no per-spec boilerplate.

## Status

This framework is under active development. See `docs/AI/AI-HANDOFF.md` for the current build status, completed modules, and next steps.
