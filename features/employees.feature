Feature: Employee page

Scenario: Add employees and verify they appear
    Given I am on the employee page
    When I add two employees with all fields completed
    Then both employees should appear in the employees list