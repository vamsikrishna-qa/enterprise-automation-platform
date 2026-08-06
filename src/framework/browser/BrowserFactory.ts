import { Browser, BrowserType, chromium, firefox, webkit } from '@playwright/test';

export class BrowserFactory {
  static async create(browserName: string = 'chromium'): Promise<Browser> {
    const browserType: BrowserType<Browser> =
      browserName === 'firefox' ? firefox : browserName === 'webkit' ? webkit : chromium;

    return browserType.launch({ headless: true });
  }
}
