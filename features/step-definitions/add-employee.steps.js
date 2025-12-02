const { Given, When, Then } = require('@cucumber/cucumber');
const { faker } = require('@faker-js/faker');
const { expect } = require('@playwright/test');

Given('I am on the employee page', {timeout: 30 * 1000}, async function () {
// Navigate to employee page
await this.page.locator("[title='Employees']").click();
await this.page.waitForLoadState('networkidle');
});

When('I add two employees with all fields completed', {timeout: 60 * 1000}, async function () {
// Generate employees
this.employee1 = await this.pom.EmployeePage.generateEmployee();
this.employee2 = await this.pom.EmployeePage.generateEmployee();

// Add first employee
await this.pom.EmployeePage.addEmployeeButton.click();
await this.pom.EmployeePage.addEmployeeToForm(this.employee1, 10);

// Add second employee
await this.pom.EmployeePage.addNewEmployeeButton.click();
await this.pom.EmployeePage.addEmployeeToForm(this.employee2, 15);
})

Then('both employees should appear in the employees list', {timeout: 60 * 1000}, async function () {
// Get full name and job as a string
const emp1Text = `${this.employee1.firstName} ${this.employee1.lastName}${this.employee1.jobTitle}`;
const emp2Text = `${this.employee2.firstName} ${this.employee2.lastName}${this.employee2.jobTitle}`;

// Find employee cards that match the full name and job string
const emp1Card = this.pom.EmployeePage.employeeCard.filter({ hasText: emp1Text });
const emp2Card = this.pom.EmployeePage.employeeCard.filter({ hasText: emp2Text });
await expect(emp1Card).toBeVisible({ timeout: 15000 });
await expect(emp2Card).toBeVisible({ timeout: 15000 });
});