
Feature: Heroku New Window Functionality

  Scenario: Verify new window opens successfully
    Given I am on the Heroku Windows page
    When I open the new browser window
    Then the new window should display the expected URL
    And the new window should display the heading "New Window"
    And the original window should remain available
