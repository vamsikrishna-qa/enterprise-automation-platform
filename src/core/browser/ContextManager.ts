import { BrowserContext, Browser, Page } from '@playwright/test';

export class ContextManager {
  context?: BrowserContext;

  async createContext(browser: Browser): Promise<BrowserContext> {
    this.context = await browser.newContext();
    return this.context;
  }

  async newPage(): Promise<Page | undefined> {
    return this.context?.newPage();
  }

  async closeContext(): Promise<void> {
    await this.context?.close();
  }
}
