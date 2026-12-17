
Feature: Heroku Checkbox Functionality

  Background:
    Given I am on the Heroku checkbox page

  Scenario: Verify checking an unchecked checkbox
    Given checkbox 1 is in its initial state
    When I perform the configured action on checkbox 1
    Then checkbox 1 should have its expected final state

  Scenario: Verify unchecking a checked checkbox
    Given checkbox 2 is in its initial state
    When I perform the configured action on checkbox 2
    Then checkbox 2 should have its expected final state
 