
Feature: Heroku JavaScript Alerts Functionality

  Background:
    Given I am on the Heroku JavaScript alerts page

  Scenario: Verify JavaScript alert acceptance
    When I perform the configured action "accept" on alert button 0
    Then I should see the expected result for alert button 0 with action "accept"

  Scenario: Verify JavaScript confirm acceptance
    When I perform the configured action "accept" on alert button 1
    Then I should see the expected result for alert button 1 with action "accept"

  Scenario: Verify JavaScript confirm dismissal
    When I perform the configured action "dismiss" on alert button 1
    Then I should see the expected result for alert button 1 with action "dismiss"

  Scenario: Verify JavaScript prompt handling
    When I perform the configured action "prompt" on alert button 2
    Then I should see the expected result for alert button 2 with action "prompt"
