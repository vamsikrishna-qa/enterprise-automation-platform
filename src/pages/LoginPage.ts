/**
 * LoginPage
 *
 * Sample page object demonstrating framework conventions: locators as
 * getters, actions return `this`/void, and all interaction goes through
 * BasePage helpers rather than the raw Playwright `Page`.
 */
import { Page } from '@playwright/test';
import { BasePage } from '../framework/base/BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get usernameInput() {
    return this.page.getByTestId('username');
  }

  private get passwordInput() {
    return this.page.getByTestId('password');
  }

  private get loginButton() {
    return this.page.getByRole('button', { name: /log in|sign in/i });
  }

  private get errorMessage() {
    return this.page.getByTestId('login-error');
  }

  async open(): Promise<void> {
    await this.navigate('/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    return this.getText(this.errorMessage);
  }

  async hasError(): Promise<boolean> {
    return this.isVisible(this.errorMessage);
  }
}
