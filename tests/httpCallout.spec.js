const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { MockRulePage } = require('../pages/MockRulePage');
const { testData } = require('../utils/testData');

test.describe('Beeceptor HTTP callout flow', () => {
  test('opens the app and prepares a mock rule', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const mockRulePage = new MockRulePage(page);

    await loginPage.goto();
    await loginPage.login(testData.email, testData.password);

    await dashboardPage.expectLoaded();
    await mockRulePage.goto();
    await mockRulePage.createRule(testData.mockRuleName);

    await expect(page).toHaveURL(/mock|rule/i);
  });
});
