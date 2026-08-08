/**
 * CustomAssertions
 *
 * Wraps Playwright's `expect` with framework-standard error messages and
 * adds soft-assertion support: failures are collected instead of thrown
 * immediately, so a single test can report every mismatch in one run
 * instead of stopping at the first failure.
 */
import { expect, Locator, Page } from '@playwright/test';
import { LoggerFactory } from '../logger';

const logger = LoggerFactory.getLogger();

export class CustomAssertions {
  private readonly softFailures: string[] = [];

  async assertVisible(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeVisible();
  }

  async assertText(locator: Locator, expected: string | RegExp, message?: string): Promise<void> {
    await expect(locator, message).toHaveText(expected);
  }

  async assertUrl(page: Page, expected: string | RegExp, message?: string): Promise<void> {
    await expect(page, message).toHaveURL(expected);
  }

  async assertCount(locator: Locator, expected: number, message?: string): Promise<void> {
    await expect(locator, message).toHaveCount(expected);
  }

  /** Records a soft failure instead of throwing; call assertAll() to fail the test if any were recorded. */
  async softAssertVisible(locator: Locator, message: string): Promise<void> {
    try {
      await expect(locator).toBeVisible({ timeout: 5000 });
    } catch {
      logger.warn(`Soft assertion failed: ${message}`);
      this.softFailures.push(message);
    }
  }

  softAssertEquals<T>(actual: T, expected: T, message: string): void {
    if (actual !== expected) {
      logger.warn(`Soft assertion failed: ${message} (expected ${expected}, got ${actual})`);
      this.softFailures.push(`${message} (expected ${expected}, got ${actual})`);
    }
  }

  /** Throws with a combined message if any soft assertions failed; call at the end of a test. */
  assertAll(): void {
    if (this.softFailures.length === 0) return;
    const summary = this.softFailures.map((f, i) => `  ${i + 1}. ${f}`).join('\n');
    throw new Error(`${this.softFailures.length} soft assertion(s) failed:\n${summary}`);
  }

  hasFailures(): boolean {
    return this.softFailures.length > 0;
  }
}
