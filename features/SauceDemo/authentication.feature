
Feature: SauceDemo Authentication

  Background:
    Given I am on the SauceDemo login page

  Scenario: Verify successful login with valid credentials
    When I log in with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the SauceDemo inventory page

  Scenario: Verify login with invalid username
    When I log in with username "invalid_user" and password "wrong_password"
    Then I should see the login error message "Username and password do not match"

  Scenario: Verify login with invalid password
    When I log in with username "standard_user" and password "wrong_password"
    Then I should see the login error message "Username and password do not match"

  Scenario: Verify login with locked out user
    When I log in with username "locked_out_user" and password "secret_sauce"
    Then I should see the login error message "Sorry, this user has been locked out."

  Scenario: Verify login with empty username
    When I log in with username "" and password "secret_sauce"
    Then I should see the login error message "Username is required"

  Scenario: Verify login with empty password
    When I log in with username "standard_user" and password ""
    Then I should see the login error message "Password is required"
