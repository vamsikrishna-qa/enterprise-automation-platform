/**
 * BrowserManager
 *
 * Singleton owner of the browser lifecycle for a worker process.
 * Playwright Test already isolates workers, so this Singleton is
 * scoped per worker/process rather than globally shared — it exists
 * to guarantee a single, well-defined init/teardown path instead of
 * specs launching browsers ad hoc.
 */
import { Browser, BrowserContext, Page } from '@playwright/test';
import { BrowserFactory } from './BrowserFactory';
import { ContextManager } from './ContextManager';
import { LoggerFactory } from '../logger';

const logger = LoggerFactory.getLogger();

export class BrowserManager {
  private static instance: BrowserManager | null = null;

  private browser?: Browser;
  private contextManager = new ContextManager();

  private constructor() {}

  static getInstance(): BrowserManager {
    if (!BrowserManager.instance) {
      BrowserManager.instance = new BrowserManager();
    }
    return BrowserManager.instance;
  }

  async launch(browserName?: string): Promise<Browser> {
    this.browser = await BrowserFactory.create(browserName);
    return this.browser;
  }

  async newPage(): Promise<Page> {
    if (!this.browser) {
      throw new Error('BrowserManager.launch() must be called before newPage()');
    }
    await this.contextManager.createContext(this.browser);
    const page = await this.contextManager.newPage();
    if (!page) throw new Error('Failed to create a new page from the browser context');
    return page;
  }

  getContext(): BrowserContext | undefined {
    return this.contextManager.context;
  }

  async close(): Promise<void> {
    await this.contextManager.closeContext();
    await this.browser?.close();
    logger.info('Browser closed and resources released');
  }

  /** Resets the singleton — used between test files to avoid state leaking across workers. */
  static reset(): void {
    BrowserManager.instance = null;
  }
}
