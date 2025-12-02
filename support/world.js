const { setWorldConstructor, Before, After, AfterStep, Status } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const PomManager = require('../page-objects/PomManager');
const { faker } = require('@faker-js/faker');


class CustomWorld {
  constructor() {
    this.browser = null;
    this.page = null;
    this.pom = null;
  }
  // Login
  async init() {
    this.browser = await chromium.launch({ headless: true });
    this.page = await this.browser.newPage();
    this.pom = new PomManager(this.page);


    const loginPage = this.pom.LoginPage;
    await loginPage.goTo();
    await loginPage.login('qaAutomationTechTask@grr.la', 'A1234567890-');
  }

  async cleanup() {
    if (this.page) await this.page.close();
    if (this.browser) await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);

Before({ timeout: 60* 1000 }, async function () {
  await this.init();
});

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        // Save screenshot in a screenshots folder with timestamp
        await this.page.screenshot({ path: `./screenshots/failure-${Date.now()}.png` });
        console.log('Screenshot taken for failed step');
    }
});

After(async function () {
  await this.cleanup();
});