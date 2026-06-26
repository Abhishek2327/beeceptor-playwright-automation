class DashboardPage {
  constructor(page) {
    this.page = page;
    this.pageHeading = page.locator('h1, [data-testid="dashboard"]');
  }

  async goto() {
    await this.page.goto(`${process.env.BEECEPTOR_BASE_URL || 'https://app.beeceptor.com'}/dashboard`);
  }

  async expectLoaded() {
    await this.pageHeading.first().waitFor({ state: 'visible' });
  }
}

module.exports = { DashboardPage };
