const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    this.passwordInput = page.locator('input[type="password"], input[name="password"]');
    this.submitButton = page.locator('button[type="submit"], input[type="submit"]');
  }

  async goto() {
    await this.page.goto(process.env.BEECEPTOR_BASE_URL || 'https://app.beeceptor.com');
  }

  async login(email = process.env.BEECEPTOR_EMAIL, password = process.env.BEECEPTOR_PASSWORD) {
    await this.emailInput.waitFor({ state: 'visible' });
    await this.emailInput.fill(email || '');
    await this.passwordInput.fill(password || '');
    await this.submitButton.click();
  }
}

module.exports = { LoginPage };
