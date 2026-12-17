// Generated from: features/SauceDemo/checkout.feature
import { test } from "../../../tests/fixtures/SauceDemo/sauceFixture.ts";

test.describe('SauceDemo Checkout', () => {

  test.beforeEach('Background', async ({ Given, And, sauceCartPage, sauceInventoryPage, sauceLoginPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am logged into SauceDemo', null, { sauceLoginPage }); 
    await And('I have products in my shopping cart', null, { sauceCartPage, sauceInventoryPage }); 
  });
  
  test('Verify checkout information page', async ({ When, Then, sauceCartPage, sauceCheckout }) => { 
    await When('I proceed to checkout', null, { sauceCartPage }); 
    await Then('I should see the checkout information page', null, { sauceCheckout }); 
  });

  test('Verify checkout with empty customer details', async ({ When, Then, And, sauceCartPage, sauceCheckout }) => { 
    await When('I proceed to checkout', null, { sauceCartPage }); 
    await And('I continue without entering customer details', null, { sauceCheckout }); 
    await Then('I should see the required first name validation message', null, { sauceCheckout }); 
  });

  test('Verify checkout with missing last name', async ({ When, Then, And, sauceCartPage, sauceCheckout }) => { 
    await When('I proceed to checkout', null, { sauceCartPage }); 
    await And('I enter customer details with missing last name', null, { sauceCheckout }); 
    await And('I continue to checkout overview', null, { sauceCheckout }); 
    await Then('I should see the required last name validation message', null, { sauceCheckout }); 
  });

  test('Verify checkout with missing postal code', async ({ When, Then, And, sauceCartPage, sauceCheckout }) => { 
    await When('I proceed to checkout', null, { sauceCartPage }); 
    await And('I enter customer details with missing postal code', null, { sauceCheckout }); 
    await And('I continue to checkout overview', null, { sauceCheckout }); 
    await Then('I should see the required postal code validation message', null, { sauceCheckout }); 
  });

  test('Verify successful checkout information submission', async ({ When, Then, And, sauceCartPage, sauceCheckout }) => { 
    await When('I proceed to checkout', null, { sauceCartPage }); 
    await And('I enter valid customer details', null, { sauceCheckout }); 
    await And('I continue to checkout overview', null, { sauceCheckout }); 
    await Then('I should see the checkout overview page', null, { sauceCheckout }); 
  });

  test('Verify checkout price calculation', async ({ When, Then, And, sauceCartPage, sauceCheckout }) => { 
    await When('I proceed to checkout', null, { sauceCartPage }); 
    await And('I enter valid customer details', null, { sauceCheckout }); 
    await And('I continue to checkout overview', null, { sauceCheckout }); 
    await Then('the subtotal tax and total should be calculated correctly', null, { sauceCheckout }); 
  });

  test('Verify successful order completion', async ({ When, Then, And, sauceCartPage, sauceCheckout }) => { 
    await When('I proceed to checkout', null, { sauceCartPage }); 
    await And('I enter valid customer details', null, { sauceCheckout }); 
    await And('I continue to checkout overview', null, { sauceCheckout }); 
    await And('I finish the order', null, { sauceCheckout }); 
    await Then('I should see the order confirmation page', null, { sauceCheckout }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/SauceDemo/checkout.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And I have products in my shopping cart","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then I should see the checkout information page","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And I have products in my shopping cart","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And I continue without entering customer details","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then I should see the required first name validation message","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":17,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And I have products in my shopping cart","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And I enter customer details with missing last name","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And I continue to checkout overview","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then I should see the required last name validation message","stepMatchArguments":[]}]},
  {"pwTestLine":29,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And I have products in my shopping cart","isBg":true,"stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"When I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"And I enter customer details with missing postal code","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"And I continue to checkout overview","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then I should see the required postal code validation message","stepMatchArguments":[]}]},
  {"pwTestLine":36,"pickleLine":29,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And I have products in my shopping cart","isBg":true,"stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":30,"keywordType":"Action","textWithKeyword":"When I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"And I enter valid customer details","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"And I continue to checkout overview","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"Then I should see the checkout overview page","stepMatchArguments":[]}]},
  {"pwTestLine":43,"pickleLine":35,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And I have products in my shopping cart","isBg":true,"stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"And I enter valid customer details","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"And I continue to checkout overview","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":39,"keywordType":"Outcome","textWithKeyword":"Then the subtotal tax and total should be calculated correctly","stepMatchArguments":[]}]},
  {"pwTestLine":50,"pickleLine":41,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And I have products in my shopping cart","isBg":true,"stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"When I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":43,"keywordType":"Action","textWithKeyword":"And I enter valid customer details","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"And I continue to checkout overview","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"And I finish the order","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":46,"keywordType":"Outcome","textWithKeyword":"Then I should see the order confirmation page","stepMatchArguments":[]}]},
]; // bdd-data-end