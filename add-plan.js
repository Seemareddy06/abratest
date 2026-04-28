const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Login credentials
const credentials = {
  email: 'andrew@abrabenefits.com',
  password: 'password'
};

// Group name created earlier
const groupName = 'Test Company 2026-04-27';

const screenshotsDir = path.join(__dirname, 'screenshots');

async function addPlanToGroup() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    console.log('🚀 Starting Add Plan to Group automation...\n');

    // Step 1: Login
    console.log('--- Step 1: Logging in ---');
    await page.goto('http://20.124.125.46/login', { waitUntil: 'networkidle' });
    await page.getByTestId('email-input').fill(credentials.email);
    await page.getByTestId('password-input').fill(credentials.password);
    await page.getByTestId('login-btn').click();
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    console.log('✓ Login successful!\n');

    // Step 2: Navigate to View All Groups
    console.log('--- Step 2: Navigating to View All Groups ---');
    await page.waitForTimeout(2000);
    const viewAllGroupsButton = page.locator('button:has-text("View All Groups"), a:has-text("View All Groups")');
    await viewAllGroupsButton.click({ timeout: 5000 });
    await page.waitForTimeout(2000);
    console.log('✓ Navigated to groups page\n');

    // Step 3: Find and click on the group we created
    console.log(`--- Step 3: Finding and clicking group "${groupName}" ---`);
    const groupLink = page.locator(`text=${groupName}`).first();
    const groupExists = await groupLink.count() > 0;
    
    if (!groupExists) {
      throw new Error(`Group "${groupName}" not found in the groups list`);
    }

    await groupLink.click({ timeout: 5000 });
    await page.waitForTimeout(2000);
    console.log(`✓ Clicked on group "${groupName}"\n`);

    // Take screenshot of group details
    const groupDetailsScreenshot = path.join(screenshotsDir, 'group_details.png');
    await page.screenshot({ path: groupDetailsScreenshot });
    console.log('📸 Screenshot saved: group_details.png\n');

    // Step 4: Click on Plans tab
    console.log('--- Step 4: Clicking on Plans tab ---');
    const plansTab = page.locator('button:has-text("Plans"), a:has-text("Plans"), [data-testid*="plans"]').first();
    const plansTabExists = await plansTab.count() > 0;
    
    if (!plansTabExists) {
      // Try alternative selector
      const altPlansTab = page.locator('text=Plans').first();
      if (await altPlansTab.count() > 0) {
        await altPlansTab.click({ timeout: 5000 });
      } else {
        throw new Error('Plans tab not found');
      }
    } else {
      await plansTab.click({ timeout: 5000 });
    }

    await page.waitForTimeout(2000);
    console.log('✓ Plans tab opened\n');

    // Take screenshot of Plans tab
    const plansTabScreenshot = path.join(screenshotsDir, 'plans_tab.png');
    await page.screenshot({ path: plansTabScreenshot });
    console.log('📸 Screenshot saved: plans_tab.png\n');

    // Step 5: Click +Add Plan button
    console.log('--- Step 5: Clicking +Add Plan button ---');
    const addPlanButton = page.locator('button:has-text("+Add Plan"), button:has-text("Add Plan"), [data-testid="add-plan-btn"]').first();
    
    if (await addPlanButton.count() > 0) {
      await addPlanButton.click({ timeout: 5000 });
      console.log('✓ Clicked +Add Plan button\n');
    } else {
      throw new Error('+Add Plan button not found');
    }

    await page.waitForTimeout(2500);

    // Take screenshot of plan form
    const planFormScreenshot = path.join(screenshotsDir, 'plan_form_initial.png');
    await page.screenshot({ path: planFormScreenshot });
    console.log('📸 Screenshot saved: plan_form_initial.png\n');

    // Step 6: Inspect form to identify mandatory fields
    console.log('--- Step 6: Inspecting Plan form fields ---\n');

    // Get all input fields
    const inputs = await page.locator('input').all();
    console.log(`Found ${inputs.length} input fields:\n`);
    
    const inputFields = [];
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];
      const name = await input.getAttribute('name');
      const id = await input.getAttribute('id');
      const type = await input.getAttribute('type');
      const placeholder = await input.getAttribute('placeholder');
      const dataTestId = await input.getAttribute('data-testid');
      const visible = await input.isVisible().catch(() => false);

      if (visible && name) {
        inputFields.push({
          name,
          id,
          type: type || 'text',
          placeholder,
          dataTestId,
          selector: `input[name="${name}"]`
        });

        console.log(`Input: ${name}`);
        console.log(`  Type: ${type || 'text'}`);
        console.log(`  Placeholder: ${placeholder || 'N/A'}`);
        console.log(`  Data-TestId: ${dataTestId || 'N/A'}`);
        console.log('');
      }
    }

    // Get all select fields
    const selects = await page.locator('select').all();
    console.log(`Found ${selects.length} select fields:\n`);
    
    const selectFields = [];
    for (let i = 0; i < selects.length; i++) {
      const select = selects[i];
      const name = await select.getAttribute('name');
      const id = await select.getAttribute('id');
      const visible = await select.isVisible().catch(() => false);

      if (visible && name) {
        selectFields.push({
          name,
          id,
          selector: `select[name="${name}"]`
        });

        console.log(`Select: ${name}`);
        console.log(`  ID: ${id || 'N/A'}`);
        console.log('');
      }
    }

    // Get all textareas
    const textareas = await page.locator('textarea').all();
    console.log(`Found ${textareas.length} textarea fields:\n`);
    
    const textareaFields = [];
    for (let i = 0; i < textareas.length; i++) {
      const textarea = textareas[i];
      const name = await textarea.getAttribute('name');
      const id = await textarea.getAttribute('id');
      const placeholder = await textarea.getAttribute('placeholder');
      const visible = await textarea.isVisible().catch(() => false);

      if (visible && name) {
        textareaFields.push({
          name,
          id,
          placeholder,
          selector: `textarea[name="${name}"]`
        });

        console.log(`Textarea: ${name}`);
        console.log(`  Placeholder: ${placeholder || 'N/A'}`);
        console.log('');
      }
    }

    // Get all labels to identify mandatory fields
    const labels = await page.locator('label').all();
    console.log(`Found ${labels.length} labels:\n`);
    
    const mandatoryFields = [];
    for (let i = 0; i < labels.length; i++) {
      const label = labels[i];
      const text = await label.textContent();
      if (text && text.includes('*')) {
        mandatoryFields.push(text.replace('*', '').trim());
        console.log(`Mandatory: "${text.replace('*', '').trim()}"`);
      }
    }
    console.log('');

    console.log('✅ Form inspection complete!');
    console.log('📋 Summary:');
    console.log(`  - Input fields: ${inputFields.length}`);
    console.log(`  - Select fields: ${selectFields.length}`);
    console.log(`  - Textarea fields: ${textareaFields.length}`);
    console.log(`  - Mandatory fields: ${mandatoryFields.length}`);
    console.log('\n🔧 Please review the form structure and mandatory fields');
    console.log('Browser DevTools are available - Press Ctrl+Shift+I to inspect\n');

    // Keep browser open for manual inspection
    console.log('Browser will remain open. Close it when done reviewing the form.');
    await new Promise(() => {});

  } catch (error) {
    console.error('❌ Error:', error.message);
    const errorScreenshot = path.join(screenshotsDir, 'plan_error.png');
    try {
      await page.screenshot({ path: errorScreenshot });
      console.log(`📸 Error screenshot saved: plan_error.png`);
    } catch (e) {
      console.log('Could not capture error screenshot');
    }
  } finally {
    await browser.close();
  }
}

addPlanToGroup();
