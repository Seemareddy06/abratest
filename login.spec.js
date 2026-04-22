const { test, expect } = require('@playwright/test');

test.use({
  locale: 'javascript'
});

test('test', async ({ page }) => {
  await page.goto('http://20.124.125.46/login');
  await page.getByTestId('email-input').click();
  await page.getByTestId('email-input').fill('andrew@abrabenefits.com');
  await page.getByTestId('password-input').click();
  await page.getByTestId('password-input').fill('password');
  await page.getByTestId('login-btn').click();
});
