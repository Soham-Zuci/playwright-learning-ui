
Feature: SauceDemo Product Inventory

  Background:
    Given I am logged into SauceDemo

  Scenario: Verify inventory page is displayed
    Then I should see the inventory page

  Scenario: Verify six products are displayed
    Then I should see 6 products displayed

  Scenario: Verify product names are displayed
    Then every product should have a name

  Scenario: Verify product prices are displayed
    Then every product should have a price
  
  Scenario: Verify all product details against expected data
    Then all products should match the expected inventory data

  Scenario: Sort products by name A to Z
    When I sort products by "az"
    Then products should be displayed in ascending alphabetical order

  Scenario: Sort products by name Z to A
    When I sort products by "za"
    Then products should be displayed in descending alphabetical order

  Scenario: Sort products by price low to high
    When I sort products by "lohi"
    Then products should be displayed from lowest to highest price

  Scenario: Sort products by price high to low
    When I sort products by "hilo"
    Then products should be displayed from highest to lowest price  

  Scenario: Verify product details for all inventory products
    When I inspect the details of every inventory product
    Then all product details should match the expected inventory data
    And all product images should be loaded