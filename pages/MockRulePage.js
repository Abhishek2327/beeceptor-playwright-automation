class MockRulePage {
  constructor(page) {
    this.page = page;
    this.newRuleButton = page.locator('button', { hasText: /new rule|add rule/i });
    this.ruleNameInput = page.locator('input[name="name"], input[placeholder*="rule" i]');
    this.saveButton = page.locator('button[type="submit"], button', { hasText: /save|create/i });
  }

  async goto() {
    await this.page.goto(`${process.env.BEECEPTOR_BASE_URL || 'https://app.beeceptor.com'}/mock-rules`);
  }

  async createRule(ruleName) {
    await this.newRuleButton.first().click();
    await this.ruleNameInput.waitFor({ state: 'visible' });
    await this.ruleNameInput.fill(ruleName || 'Example Mock Rule');
    await this.saveButton.first().click();
  }
}

module.exports = { MockRulePage };
