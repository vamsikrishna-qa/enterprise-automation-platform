# ADR-003: Design Patterns

## Context
Framework design should use established automation patterns to keep code organized and resilient.

## Patterns
- **Page Object Model (POM):** Encapsulate page behavior in reusable page classes.
- **Factory Pattern:** Create browser and context instances through factory helpers.
- **Singleton/Manager Pattern:** Manage shared resources such as browser context and logging.
- **Data-Driven Testing:** Separate test data from test logic to support multiple scenarios.
