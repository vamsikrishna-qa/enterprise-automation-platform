/**
 * Sample UI spec demonstrating the framework: custom fixtures inject
 * ready-to-use page objects, TestDataProvider supplies scenario data,
 * and CustomAssertions handles soft/hard checks.
 */
import { test, expect } from '../../src/fixtures/pageFixtures';
import { TestDataProvider } from '../../src/data/TestDataProvider';

test.describe('Login @regression', () => {
  test('logs in successfully with valid credentials', async ({ loginPage, dashboardPage }) => {
    const { username, password } = TestDataProvider.validUser;

    await loginPage.open();
    await loginPage.login(username, password);
    await dashboardPage.waitUntilLoaded();

    await expect(dashboardPage.currentUrl()).toBeTruthy();
  });

  test('shows an error for invalid credentials', async ({ loginPage, assertions }) => {
    const { username, password } = TestDataProvider.invalidUser;

    await loginPage.open();
    await loginPage.login(username, password);

    await assertions.softAssertEquals(await loginPage.hasError(), true, 'Login error should be displayed');
    assertions.assertAll();
  });
});
