Feature: SauceDemo Shopping Cart

  Background:
    Given I am logged into SauceDemo

  Scenario: Verify adding a product to the shopping cart
    When I add the configured single product to the cart
    Then the cart badge should display the expected single product count

  Scenario: Verify multiple products in the shopping cart
    When I add all configured products to the cart
    Then the cart badge should display the expected multiple product count

  Scenario: Verify products displayed in the shopping cart
    When I add the configured single product to the cart
    And I open the shopping cart
    Then I should see the configured product in the cart

  Scenario: Verify removing a product from the shopping cart
    When I add the configured single product to the cart
    And I open the shopping cart
    And I remove the configured product from the cart
    Then the shopping cart should be empty

  Scenario: Verify continuing shopping
    When I open the shopping cart
    And I continue shopping
    Then I should be redirected to the inventory page