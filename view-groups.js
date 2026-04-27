const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Create directories if they don't exist
const screenshotsDir = path.join(__dirname, 'screenshots');
const reportsDir = path.join(__dirname, 'reports');

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir);
}
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir);
}

// Login credentials
const credentials = {
  email: 'andrew@abrabenefits.com',
  password: 'password'
};

async function loginAndViewGroups() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    console.log('\n--- Login and View Groups ---');
    console.log('Navigating to login page...');
    await page.goto('http://20.124.125.46/login', { waitUntil: 'networkidle' });

    console.log('Filling in email...');
    await page.getByTestId('email-input').fill(credentials.email);

    console.log('Filling in password...');
    await page.getByTestId('password-input').fill(credentials.password);

    console.log('Clicking login button...');
    await page.getByTestId('login-btn').click();

    console.log('Waiting for navigation to dashboard...');
    await page.waitForNavigation({ waitUntil: 'networkidle' });

    console.log('✓ Login successful!');
    console.log('Current URL:', page.url());

    // Wait a moment for page to fully load
    await page.waitForTimeout(2000);

    // Take screenshot before clicking View All Groups
    const beforeScreenshot = path.join(screenshotsDir, 'before_view_groups.png');
    await page.screenshot({ path: beforeScreenshot });
    console.log(`📸 Screenshot saved: before_view_groups.png`);

    // Click on View All Groups button
    console.log('Looking for View All Groups button...');
    const viewAllGroupsButton = page.locator('button:has-text("View All Groups"), a:has-text("View All Groups"), [data-testid="view-all-groups"]');
    
    // Wait for button and click
    await viewAllGroupsButton.click({ timeout: 5000 });
    console.log('✓ Clicked View All Groups button!');

    // Wait for page navigation/content update
    await page.waitForTimeout(2000);

    console.log('Current URL:', page.url());

    // Take screenshot after clicking
    const afterScreenshot = path.join(screenshotsDir, 'after_view_groups.png');
    await page.screenshot({ path: afterScreenshot });
    console.log(`📸 Screenshot saved: after_view_groups.png`);

    console.log('\n✅ Successfully clicked View All Groups!');
    console.log(`📁 Screenshots saved in: ${screenshotsDir}`);

    // Keep browser open for 3 seconds to see the result
    await page.waitForTimeout(3000);

  } catch (error) {
    console.error('❌ Error:', error.message);
    
    // Try to capture error screenshot
    try {
      const errorScreenshot = path.join(screenshotsDir, 'error_view_groups.png');
      await page.screenshot({ path: errorScreenshot });
      console.log(`📸 Error screenshot saved: error_view_groups.png`);
    } catch (e) {
      console.log('Could not capture error screenshot');
    }
  } finally {
    await browser.close();
  }
}

// Run the function
loginAndViewGroups();
