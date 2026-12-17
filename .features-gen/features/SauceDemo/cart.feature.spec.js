// Generated from: features/SauceDemo/cart.feature
import { test } from "../../../tests/fixtures/SauceDemo/sauceFixture.ts";

test.describe('SauceDemo Shopping Cart', () => {

  test.beforeEach('Background', async ({ Given, sauceLoginPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am logged into SauceDemo', null, { sauceLoginPage }); 
  });
  
  test('Verify adding a product to the shopping cart', async ({ When, Then, sauceCartPage, sauceInventoryPage }) => { 
    await When('I add the configured single product to the cart', null, { sauceInventoryPage }); 
    await Then('the cart badge should display the expected single product count', null, { sauceCartPage }); 
  });

  test('Verify multiple products in the shopping cart', async ({ When, Then, sauceCartPage, sauceInventoryPage }) => { 
    await When('I add all configured products to the cart', null, { sauceInventoryPage }); 
    await Then('the cart badge should display the expected multiple product count', null, { sauceCartPage }); 
  });

  test('Verify products displayed in the shopping cart', async ({ When, Then, And, sauceCartPage, sauceInventoryPage }) => { 
    await When('I add the configured single product to the cart', null, { sauceInventoryPage }); 
    await And('I open the shopping cart', null, { sauceCartPage }); 
    await Then('I should see the configured product in the cart', null, { sauceCartPage }); 
  });

  test('Verify removing a product from the shopping cart', async ({ When, Then, And, sauceCartPage, sauceInventoryPage }) => { 
    await When('I add the configured single product to the cart', null, { sauceInventoryPage }); 
    await And('I open the shopping cart', null, { sauceCartPage }); 
    await And('I remove the configured product from the cart', null, { sauceCartPage }); 
    await Then('the shopping cart should be empty', null, { sauceCartPage }); 
  });

  test('Verify continuing shopping', async ({ When, Then, And, sauceCartPage }) => { 
    await When('I open the shopping cart', null, { sauceCartPage }); 
    await And('I continue shopping', null, { sauceCartPage }); 
    await Then('I should be redirected to the inventory page', null, { sauceCartPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/SauceDemo/cart.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When I add the configured single product to the cart","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then the cart badge should display the expected single product count","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I add all configured products to the cart","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then the cart badge should display the expected multiple product count","stepMatchArguments":[]}]},
  {"pwTestLine":20,"pickleLine":14,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When I add the configured single product to the cart","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"And I open the shopping cart","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then I should see the configured product in the cart","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":19,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I add the configured single product to the cart","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And I open the shopping cart","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"And I remove the configured product from the cart","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then the shopping cart should be empty","stepMatchArguments":[]}]},
  {"pwTestLine":33,"pickleLine":25,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When I open the shopping cart","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"And I continue shopping","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]}]},
]; // bdd-data-end