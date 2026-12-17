
Feature: Heroku Dropdown Functionality

  Background:
    Given I am on the Heroku dropdown page

  Scenario: Verify Option 1 selection
    When I select the configured dropdown option 1
    Then the dropdown should display the expected selection for option 1

  Scenario: Verify Option 2 selection
    When I select the configured dropdown option 2
    Then the dropdown should display the expected selection for option 2
 