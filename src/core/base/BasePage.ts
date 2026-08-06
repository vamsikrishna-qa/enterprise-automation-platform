import { Page, Locator, expect } from '@playwright/test';
export class BasePage {
    protected page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    async navigate(url: string) {
        await this.page.goto(url);
    }
    async click(locator: Locator) {
        await locator.click();
    }
    async fill(locator: Locator, text: string) {
        await locator.fill(text);
    }
    async isVisible(locator: Locator) {
        return await locator.isVisible();
    }
    async getText(locator: Locator) {
        return await locator.textContent();
    }
    async takeScreenshot(name: string) {
        await this.page.screenshot({
            path: `screenshots/${name}.png`,
            fullPage: true
        });
    }
    async waitFor(locator: Locator) {
        await locator.waitFor();
    }
}