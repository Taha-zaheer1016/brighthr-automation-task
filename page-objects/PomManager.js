const LoginPage = require('./LoginPage');
const EmployeePage = require('./EmployeePage');

class PomManager {
    constructor(page) {
        this.page = page;
        
        // Reference page objects
        this.LoginPage = new LoginPage(page);
        this.EmployeePage = new EmployeePage(page);
        // Add more pages here as project grows
    }
}

module.exports = PomManager;