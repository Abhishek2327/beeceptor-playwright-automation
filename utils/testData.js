require('dotenv').config();

module.exports = {
  testData: {
    email: process.env.BEECEPTOR_EMAIL || '',
    password: process.env.BEECEPTOR_PASSWORD || '',
    mockRuleName: process.env.MOCK_RULE_NAME || 'Http Callout Rule',
  },
};
