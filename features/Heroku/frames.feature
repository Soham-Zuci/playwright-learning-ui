
Feature: Heroku Nested Frames Functionality

  Scenario: Verify nested frames content
    Given I am on the Heroku nested frames page
    Then the "left" nested frame should display "LEFT"
    And the "middle" nested frame should display "MIDDLE"
    And the "right" nested frame should display "RIGHT"
    And the bottom frame should display "BOTTOM"
