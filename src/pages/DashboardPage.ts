/**
 * DashboardPage
 *
 * Landing page after a successful login. Kept intentionally small —
 * it exists to demonstrate how a second page object composes with
 * LoginPage in a multi-page workflow/spec.
 */
import { Page } from '@playwright/test';
import { BasePage } from '../framework/base/BasePage';
import { WaitEngine } from '../framework/waits/WaitEngine';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get welcomeBanner() {
    return this.page.getByTestId('welcome-banner');
  }

  private get logoutButton() {
    return this.page.getByRole('button', { name: /log out|sign out/i });
  }

  async waitUntilLoaded(): Promise<void> {
    await WaitEngine.forVisible(this.welcomeBanner, this.timeout);
  }

  async getWelcomeText(): Promise<string> {
    return this.getText(this.welcomeBanner);
  }

  async logout(): Promise<void> {
    await this.click(this.logoutButton);
  }
}
