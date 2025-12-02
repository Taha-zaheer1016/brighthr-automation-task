const {expect} = require('@playwright/test')
const { faker } = require('@faker-js/faker');

class EmployeePage {
    constructor(page){
        this.page = page;
        // Locators
        this.addEmployeeButton = this.page.locator('text=Add Employee');
        this.addNewEmployeeButton = this.page.getByRole('button', { name: 'Add another employee' }); 
        this.firstNameInput = this.page.locator('#firstName');
        this.lastNameInput = this.page.locator('#lastName');
        this.emailAddressInput = this.page.locator('#email');
        this.phoneNumberInput = this.page.locator('#phoneNumber');
        this.startDateInput = this.page.getByTestId('input-selector');
        this.jobTitleInput = this.page.locator('#jobTitle');
        this.saveEmployeeButton = this.page.locator("button[type='submit']");
        this.employeeCard = this.page.locator('div.flex.items-center.justify-between.py-2.bg-white.border.border-gray-200.rounded-lg.shadow-md');
    }

// Generate employees method
async generateEmployee() {
    return {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: faker.internet.email(),
            phone: faker.phone.number("07#########"),
            jobTitle: faker.person.jobTitle()
        };
    };

// Enter first name method
async enterFirstName(firstName) {
    await this.firstNameInput.fill(firstName);
}

// Enter last name method
async enterLastName(lastName) {
    await this.lastNameInput.fill(lastName);
}

// Enter email address method
async enterEmailAddress(emailAddress) {
    await this.emailAddressInput.fill(emailAddress);
}

// Enter phone number method
async enterPhoneNumber(phoneNumber) {
    await this.phoneNumberInput.fill(phoneNumber);
}

// Enter job title method
async enterJobTitle(jobTitle) {
    await this.jobTitleInput.fill(jobTitle);
}

// Select start date from calendar method
async selectStartDate(dayNumber) {
await this.page.getByTestId('input-selector').click();
const daypicker = this.page.getByTestId('daypicker-panel');
await daypicker.waitFor({ state: 'visible' });
await daypicker.getByText(dayNumber).first().click();
}

// Enter and save employee details method
async addEmployeeToForm(employee, startDate){

// Enter employee details 
await this.enterFirstName(employee.firstName);
await this.enterLastName(employee.lastName);
await this.enterEmailAddress(employee.email);
await this.enterPhoneNumber(employee.phone);
await this.enterJobTitle(employee.jobTitle);
await this.selectStartDate(startDate);

// Save employee
await this.saveEmployeeButton.click();
}


}

module.exports = EmployeePage;