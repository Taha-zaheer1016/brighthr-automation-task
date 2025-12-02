const {expect} = require('@playwright/test')

class LoginPage {
    constructor(page) {
        this.page = page;
        // Locators
        this.emailInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login')
    }

// Navigate to login page
async goTo() {
    await this.page.goto("https://sandbox-login.brighthr.com/login/");
}
    
// Login successfully
async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
    await expect(this.page).toHaveURL('https://sandbox-app.brighthr.com/dashboard', { timeout: 15000 });
}

}

module.exports = LoginPage;