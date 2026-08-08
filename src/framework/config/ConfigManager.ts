/**
 * ConfigManager
 *
 * Centralized, environment-aware configuration for the framework.
 * Implemented as a Singleton so every module (pages, API clients,
 * fixtures, reporters) reads configuration from a single source
 * of truth, loaded once per test run.
 */
import * as dotenv from 'dotenv';
import * as path from 'path';
import { Environment } from './Environment';

export interface FrameworkConfig {
  env: Environment;
  baseUrl: string;
  apiBaseUrl: string;
  browser: string;
  headless: boolean;
  timeout: number;
  retries: number;
  workers: number;
  dbConnectionString?: string;
}

export class ConfigManager {
  private static instance: ConfigManager | null = null;
  private readonly config: FrameworkConfig;

  private constructor() {
    const env = (process.env.TEST_ENV ?? Environment.QA) as Environment;

    // Layered load: base .env first, then environment-specific overrides.
    dotenv.config({ path: path.resolve(process.cwd(), '.env') });
    dotenv.config({ path: path.resolve(process.cwd(), `.env.${env}`), override: true });

    this.config = {
      env,
      baseUrl: process.env.BASE_URL ?? 'https://example.com',
      apiBaseUrl: process.env.API_BASE_URL ?? 'https://api.example.com',
      browser: process.env.BROWSER ?? 'chromium',
      headless: (process.env.HEADLESS ?? 'true') === 'true',
      timeout: Number(process.env.DEFAULT_TIMEOUT ?? 30000),
      retries: Number(process.env.RETRY_COUNT ?? 1),
      workers: Number(process.env.WORKERS ?? 4),
      dbConnectionString: process.env.DB_CONNECTION_STRING,
    };
  }

  /** Returns the single shared ConfigManager instance, creating it on first use. */
  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  get(): Readonly<FrameworkConfig> {
    return this.config;
  }

  isProd(): boolean {
    return this.config.env === Environment.PROD;
  }

  /** Test-only hook to force a clean singleton (used by framework unit tests). */
  static reset(): void {
    ConfigManager.instance = null;
  }
}
