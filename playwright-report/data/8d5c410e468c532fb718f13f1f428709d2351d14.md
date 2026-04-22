# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> test
- Location: login.spec.js:7:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_ABORTED at http://20.124.125.46/login
Call log:
  - navigating to "http://20.124.125.46/login", waiting until "load"

```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test.use({
  4  |   locale: 'javascript'
  5  | });
  6  | 
  7  | test('test', async ({ page }) => {
> 8  |   await page.goto('http://20.124.125.46/login');
     |              ^ Error: page.goto: net::ERR_CONNECTION_ABORTED at http://20.124.125.46/login
  9  |   await page.getByTestId('email-input').click();
  10 |   await page.getByTestId('email-input').fill('andrew@abrabenefits.com');
  11 |   await page.getByTestId('password-input').click();
  12 |   await page.getByTestId('password-input').fill('password');
  13 |   await page.getByTestId('login-btn').click();
  14 | });
  15 | 
```