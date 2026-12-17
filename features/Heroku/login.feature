
Feature: Heroku Login Functionality

  Scenario: Verify successful login
    Given I am on the Heroku login page
    When I log in with valid credentials
    Then I should see the expected login result

  Scenario: Verify unsuccessful login
    Given I am on the Heroku login page
    When I log in with invalid credentials
    Then I should see the expected login failure

