/**
 * BrowserFactory
 *
 * Factory + Strategy pattern: callers ask for a browser by name and
 * never touch `chromium`/`firefox`/`webkit` directly. Adding a new
 * browser strategy (e.g. a branded Edge/Chrome channel) means adding
 * one entry to the strategy map, not touching any test code.
 */
import { Browser, chromium, firefox, webkit } from '@playwright/test';
import { ConfigManager } from '../config/ConfigManager';
import { LoggerFactory } from '../logger';

const logger = LoggerFactory.getLogger();

type LaunchStrategy = (headless: boolean) => Promise<Browser>;

export class BrowserFactory {
  private static readonly strategies: Record<string, LaunchStrategy> = {
    chromium: (headless) => chromium.launch({ headless }),
    firefox: (headless) => firefox.launch({ headless }),
    webkit: (headless) => webkit.launch({ headless }),
  };

  static async create(browserName?: string): Promise<Browser> {
    const config = ConfigManager.getInstance().get();
    const name = (browserName ?? config.browser).toLowerCase();
    const strategy = this.strategies[name];

    if (!strategy) {
      throw new Error(`Unsupported browser "${name}". Supported: ${Object.keys(this.strategies).join(', ')}`);
    }

    logger.info(`Launching ${name} browser (headless=${config.headless})`);
    return strategy(config.headless);
  }

  /** Allows tests/CI to register an additional launch strategy (e.g. branded Edge/Chrome). */
  static registerStrategy(name: string, strategy: LaunchStrategy): void {
    this.strategies[name.toLowerCase()] = strategy;
  }
}
