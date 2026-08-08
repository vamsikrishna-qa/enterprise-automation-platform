/**
 * BasePage
 *
 * Every page object extends this instead of talking to Playwright's
 * `Page` directly. Centralizing navigation, interaction, and evidence
 * capture here means a change to wait strategy, logging, or retry
 * behavior applies to the entire framework in one place.
 */
import { Page, Locator } from '@playwright/test';
import { WaitEngine } from '../waits/WaitEngine';
import { LoggerFactory } from '../logger';
import { RetryHelper } from '../../helpers/RetryHelper';
import { ConfigManager } from '../config/ConfigManager';

const logger = LoggerFactory.getLogger();

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly timeout: number;

  constructor(page: Page) {
    this.page = page;
    this.timeout = ConfigManager.getInstance().get().timeout;
  }

  async navigate(path = ''): Promise<void> {
    const url = path.startsWith('http') ? path : `${ConfigManager.getInstance().get().baseUrl}${path}`;
    logger.info(`Navigating to ${url}`);
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async click(locator: Locator): Promise<void> {
    await WaitEngine.forVisible(locator, this.timeout);
    await RetryHelper.run(() => locator.click(), { actionName: 'click', attempts: 2 });
  }

  async fill(locator: Locator, text: string): Promise<void> {
    await WaitEngine.forVisible(locator, this.timeout);
    await locator.fill(text);
  }

  async getText(locator: Locator): Promise<string> {
    await WaitEngine.forVisible(locator, this.timeout);
    return (await locator.textContent())?.trim() ?? '';
  }

  async isVisible(locator: Locator): Promise<boolean> {
    try {
      await WaitEngine.forVisible(locator, 3000);
      return true;
    } catch {
      return false;
    }
  }

  async waitForPageLoad(): Promise<void> {
    await WaitEngine.forNetworkIdle(this.page, this.timeout);
  }

  /** Captures a full-page screenshot under a consistent, timestamped filename. */
  async takeScreenshot(name: string): Promise<string> {
    const fileName = `${name}-${Date.now()}.png`;
    const filePath = `screenshots/${fileName}`;
    await this.page.screenshot({ path: filePath, fullPage: true });
    logger.debug(`Screenshot captured: ${filePath}`);
    return filePath;
  }

  currentUrl(): string {
    return this.page.url();
  }
}
