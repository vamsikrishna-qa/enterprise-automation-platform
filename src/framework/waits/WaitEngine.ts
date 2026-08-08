/**
 * WaitEngine
 *
 * Centralizes explicit-wait strategies so page objects never hand-roll
 * `page.waitForTimeout` sleeps. Every method resolves against Playwright's
 * own auto-waiting where possible and raises a typed framework error
 * with a clear message when the condition is not met in time.
 */
import { Locator, Page } from '@playwright/test';
import { ElementNotFoundError } from '../exceptions';
import { LoggerFactory } from '../logger';

const logger = LoggerFactory.getLogger();

export class WaitEngine {
  static async forVisible(locator: Locator, timeoutMs = 15000): Promise<void> {
    try {
      await locator.waitFor({ state: 'visible', timeout: timeoutMs });
    } catch (error) {
      logger.error(`Timed out waiting for element to become visible`, error as Error);
      throw new ElementNotFoundError(String(locator), timeoutMs);
    }
  }

  static async forHidden(locator: Locator, timeoutMs = 15000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout: timeoutMs });
  }

  static async forAttached(locator: Locator, timeoutMs = 15000): Promise<void> {
    await locator.waitFor({ state: 'attached', timeout: timeoutMs });
  }

  static async forEnabled(locator: Locator, timeoutMs = 15000): Promise<void> {
    await this.forCondition(async () => await locator.isEnabled(), timeoutMs, 'element to become enabled');
  }

  static async forUrlContains(page: Page, fragment: string, timeoutMs = 15000): Promise<void> {
    await page.waitForURL((url) => url.toString().includes(fragment), { timeout: timeoutMs });
  }

  static async forNetworkIdle(page: Page, timeoutMs = 15000): Promise<void> {
    await page.waitForLoadState('networkidle', { timeout: timeoutMs });
  }

  /** Generic polling wait for any custom, non-locator condition (e.g. app-state checks). */
  static async forCondition(
    condition: () => Promise<boolean>,
    timeoutMs = 15000,
    description = 'custom condition',
    pollIntervalMs = 250,
  ): Promise<void> {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      if (await condition()) return;
      await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
    }
    throw new ElementNotFoundError(description, timeoutMs);
  }
}
