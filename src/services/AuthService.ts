/**
 * AuthService
 *
 * Business-workflow layer sitting above page objects and API clients.
 * Tests call `AuthService.loginAs(...)` instead of repeating the same
 * UI or API steps across specs — a common enterprise-framework pattern
 * for keeping specs readable and DRY.
 */
import { APIRequestContext, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { AuthApi } from '../api/AuthApi';
import { AuthToken } from '../models';
import { LoggerFactory } from '../framework/logger';

const logger = LoggerFactory.getLogger();

export class AuthService {
  private readonly loginPage: LoginPage;
  private readonly dashboardPage: DashboardPage;

  constructor(private readonly page: Page) {
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
  }

  /** Drives the real UI login flow — use for end-to-end specs. */
  async loginViaUi(username: string, password: string): Promise<DashboardPage> {
    logger.info(`Logging in via UI as "${username}"`);
    await this.loginPage.open();
    await this.loginPage.login(username, password);
    await this.dashboardPage.waitUntilLoaded();
    return this.dashboardPage;
  }

  /** Authenticates via the API and seeds the browser context — use to speed up non-auth specs. */
  static async loginViaApi(
    request: APIRequestContext,
    username: string,
    password: string,
  ): Promise<AuthToken> {
    const authApi = new AuthApi(request);
    return authApi.login(username, password);
  }
}
