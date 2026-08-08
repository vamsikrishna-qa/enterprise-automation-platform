/**
 * Custom Playwright fixtures
 *
 * Extends the base `test` with framework-aware page objects, API
 * clients, and automatic failure-evidence capture. Specs import `test`
 * and `expect` from here instead of `@playwright/test` directly, so
 * every test gets these wired in for free — no manual `new LoginPage(page)`
 * boilerplate per file.
 */
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { AuthApi } from '../api/AuthApi';
import { UserApi } from '../api/UserApi';
import { CustomAssertions } from '../framework/assertions';
import { ReportManager } from '../framework/reporting';
import { LoggerFactory } from '../framework/logger';

type FrameworkFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  authApi: AuthApi;
  userApi: UserApi;
  assertions: CustomAssertions;
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },

  userApi: async ({ request }, use) => {
    await use(new UserApi(request));
  },

  // eslint-disable-next-line no-empty-pattern -- Playwright fixtures require an object-destructuring first param.
  assertions: async ({}, use) => {
    await use(new CustomAssertions());
  },

  // Automatically capture a screenshot + page URL whenever a test fails.
  page: async ({ page }, use, testInfo) => {
    await use(page);
    await ReportManager.captureFailureEvidence(page, testInfo);
  },
});

export { expect };

const logger = LoggerFactory.getLogger();
// eslint-disable-next-line no-empty-pattern -- Playwright hooks require an object-destructuring first param.
test.beforeEach(({}, testInfo) => {
  logger.info(`▶ Starting test: ${testInfo.title}`);
});
// eslint-disable-next-line no-empty-pattern -- Playwright hooks require an object-destructuring first param.
test.afterEach(({}, testInfo) => {
  logger.info(`■ Finished test: ${testInfo.title} — ${testInfo.status}`);
});
