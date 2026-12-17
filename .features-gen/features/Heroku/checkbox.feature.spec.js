// Generated from: features/Heroku/checkbox.feature
import { test } from "../../../tests/fixtures/Heroku/herokuFixture.ts";

test.describe('Heroku Checkbox Functionality', () => {

  test.beforeEach('Background', async ({ Given, herokuCheckboxPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am on the Heroku checkbox page', null, { herokuCheckboxPage }); 
  });
  
  test('Verify checking an unchecked checkbox', async ({ Given, When, Then, herokuCheckboxPage }) => { 
    await Given('checkbox 1 is in its initial state', null, { herokuCheckboxPage }); 
    await When('I perform the configured action on checkbox 1', null, { herokuCheckboxPage }); 
    await Then('checkbox 1 should have its expected final state', null, { herokuCheckboxPage }); 
  });

  test('Verify unchecking a checked checkbox', async ({ Given, When, Then, herokuCheckboxPage }) => { 
    await Given('checkbox 2 is in its initial state', null, { herokuCheckboxPage }); 
    await When('I perform the configured action on checkbox 2', null, { herokuCheckboxPage }); 
    await Then('checkbox 2 should have its expected final state', null, { herokuCheckboxPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/Heroku/checkbox.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku checkbox page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given checkbox 1 is in its initial state","stepMatchArguments":[{"group":{"start":9,"value":"1"},"parameterTypeName":"int"}]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When I perform the configured action on checkbox 1","stepMatchArguments":[{"group":{"start":44,"value":"1"},"parameterTypeName":"int"}]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then checkbox 1 should have its expected final state","stepMatchArguments":[{"group":{"start":9,"value":"1"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":16,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku checkbox page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"Given checkbox 2 is in its initial state","stepMatchArguments":[{"group":{"start":9,"value":"2"},"parameterTypeName":"int"}]},{"pwStepLine":18,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When I perform the configured action on checkbox 2","stepMatchArguments":[{"group":{"start":44,"value":"2"},"parameterTypeName":"int"}]},{"pwStepLine":19,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then checkbox 2 should have its expected final state","stepMatchArguments":[{"group":{"start":9,"value":"2"},"parameterTypeName":"int"}]}]},
]; // bdd-data-end