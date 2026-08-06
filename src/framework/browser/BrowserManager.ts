import { Browser, BrowserContext, Page } from '@playwright/test';

export class BrowserManager {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;

  async init(browser: Browser, baseURL: string): Promise<void> {
    this.browser = browser;
    this.context = await browser.newContext();
    this.page = await this.context.newPage();
    await this.page.goto(baseURL);
  }

  async close(): Promise<void> {
    await this.browser?.close();
  }
}
