
Feature: SauceDemo Checkout

  Background:
    Given I am logged into SauceDemo
    And I have products in my shopping cart

  Scenario: Verify checkout information page
    When I proceed to checkout
    Then I should see the checkout information page

  Scenario: Verify checkout with empty customer details
    When I proceed to checkout
    And I continue without entering customer details
    Then I should see the required first name validation message

  Scenario: Verify checkout with missing last name
    When I proceed to checkout
    And I enter customer details with missing last name
    And I continue to checkout overview
    Then I should see the required last name validation message

  Scenario: Verify checkout with missing postal code
    When I proceed to checkout
    And I enter customer details with missing postal code
    And I continue to checkout overview
    Then I should see the required postal code validation message

  Scenario: Verify successful checkout information submission
    When I proceed to checkout
    And I enter valid customer details
    And I continue to checkout overview
    Then I should see the checkout overview page

  Scenario: Verify checkout price calculation
    When I proceed to checkout
    And I enter valid customer details
    And I continue to checkout overview
    Then the subtotal tax and total should be calculated correctly

  Scenario: Verify successful order completion
    When I proceed to checkout
    And I enter valid customer details
    And I continue to checkout overview
    And I finish the order
    Then I should see the order confirmation page
