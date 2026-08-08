/**
 * ReportManager
 *
 * Standardizes how evidence (screenshots, request/response payloads,
 * step logs) gets attached to the Playwright HTML report, so every
 * project uses the same naming and structure instead of ad-hoc
 * `test.info().attach()` calls scattered across specs.
 */
import { Page, TestInfo } from '@playwright/test';
import { LoggerFactory } from '../logger';

const logger = LoggerFactory.getLogger();

export class ReportManager {
  static async attachScreenshot(page: Page, testInfo: TestInfo, label: string): Promise<void> {
    const buffer = await page.screenshot({ fullPage: true });
    await testInfo.attach(`screenshot-${label}`, { body: buffer, contentType: 'image/png' });
    logger.debug(`Attached screenshot: ${label}`);
  }

  static async attachJson(testInfo: TestInfo, label: string, data: unknown): Promise<void> {
    await testInfo.attach(label, {
      body: Buffer.from(JSON.stringify(data, null, 2)),
      contentType: 'application/json',
    });
  }

  static async attachText(testInfo: TestInfo, label: string, text: string): Promise<void> {
    await testInfo.attach(label, { body: text, contentType: 'text/plain' });
  }

  /** Called from a fixture/hook on failure to capture full diagnostic context in one place. */
  static async captureFailureEvidence(page: Page, testInfo: TestInfo): Promise<void> {
    if (testInfo.status === testInfo.expectedStatus) return;

    await this.attachScreenshot(page, testInfo, 'on-failure');
    await this.attachText(testInfo, 'page-url', page.url());
    logger.error(`Test failed: ${testInfo.title}`, undefined);
  }
}
