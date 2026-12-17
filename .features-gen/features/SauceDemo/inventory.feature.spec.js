// Generated from: features/SauceDemo/inventory.feature
import { test } from "../../../tests/fixtures/SauceDemo/sauceFixture.ts";

test.describe('SauceDemo Product Inventory', () => {

  test.beforeEach('Background', async ({ Given, sauceLoginPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am logged into SauceDemo', null, { sauceLoginPage }); 
  });
  
  test('Verify inventory page is displayed', async ({ Then, sauceInventoryPage }) => { 
    await Then('I should see the inventory page', null, { sauceInventoryPage }); 
  });

  test('Verify six products are displayed', async ({ Then, sauceInventoryPage }) => { 
    await Then('I should see 6 products displayed', null, { sauceInventoryPage }); 
  });

  test('Verify product names are displayed', async ({ Then, sauceInventoryPage }) => { 
    await Then('every product should have a name', null, { sauceInventoryPage }); 
  });

  test('Verify product prices are displayed', async ({ Then, sauceInventoryPage }) => { 
    await Then('every product should have a price', null, { sauceInventoryPage }); 
  });

  test('Verify all product details against expected data', async ({ Then, sauceInventoryPage }) => { 
    await Then('all products should match the expected inventory data', null, { sauceInventoryPage }); 
  });

  test('Sort products by name A to Z', async ({ When, Then, sauceInventoryPage }) => { 
    await When('I sort products by "az"', null, { sauceInventoryPage }); 
    await Then('products should be displayed in ascending alphabetical order', null, { sauceInventoryPage }); 
  });

  test('Sort products by name Z to A', async ({ When, Then, sauceInventoryPage }) => { 
    await When('I sort products by "za"', null, { sauceInventoryPage }); 
    await Then('products should be displayed in descending alphabetical order', null, { sauceInventoryPage }); 
  });

  test('Sort products by price low to high', async ({ When, Then, sauceInventoryPage }) => { 
    await When('I sort products by "lohi"', null, { sauceInventoryPage }); 
    await Then('products should be displayed from lowest to highest price', null, { sauceInventoryPage }); 
  });

  test('Sort products by price high to low', async ({ When, Then, sauceInventoryPage }) => { 
    await When('I sort products by "hilo"', null, { sauceInventoryPage }); 
    await Then('products should be displayed from highest to lowest price', null, { sauceInventoryPage }); 
  });

  test('Verify product details for all inventory products', async ({ When, Then, And, inspectedProducts, sauceInventoryPage }) => { 
    await When('I inspect the details of every inventory product', null, { inspectedProducts, sauceInventoryPage }); 
    await Then('all product details should match the expected inventory data', null, { inspectedProducts }); 
    await And('all product images should be loaded', null, { inspectedProducts }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/SauceDemo/inventory.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should see the inventory page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I should see 6 products displayed","stepMatchArguments":[{"group":{"start":13,"value":"6"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":18,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then every product should have a name","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then every product should have a price","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":19,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then all products should match the expected inventory data","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When I sort products by \"az\"","stepMatchArguments":[{"group":{"start":19,"value":"\"az\"","children":[{"start":20,"value":"az","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then products should be displayed in ascending alphabetical order","stepMatchArguments":[]}]},
  {"pwTestLine":35,"pickleLine":26,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When I sort products by \"za\"","stepMatchArguments":[{"group":{"start":19,"value":"\"za\"","children":[{"start":20,"value":"za","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then products should be displayed in descending alphabetical order","stepMatchArguments":[]}]},
  {"pwTestLine":40,"pickleLine":30,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"When I sort products by \"lohi\"","stepMatchArguments":[{"group":{"start":19,"value":"\"lohi\"","children":[{"start":20,"value":"lohi","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"Then products should be displayed from lowest to highest price","stepMatchArguments":[]}]},
  {"pwTestLine":45,"pickleLine":34,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":35,"keywordType":"Action","textWithKeyword":"When I sort products by \"hilo\"","stepMatchArguments":[{"group":{"start":19,"value":"\"hilo\"","children":[{"start":20,"value":"hilo","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":47,"gherkinStepLine":36,"keywordType":"Outcome","textWithKeyword":"Then products should be displayed from highest to lowest price","stepMatchArguments":[]}]},
  {"pwTestLine":50,"pickleLine":38,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am logged into SauceDemo","isBg":true,"stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When I inspect the details of every inventory product","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then all product details should match the expected inventory data","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"And all product images should be loaded","stepMatchArguments":[]}]},
]; // bdd-data-end