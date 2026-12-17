// Generated from: features/Heroku/dropdown.feature
import { test } from "../../../tests/fixtures/Heroku/herokuFixture.ts";

test.describe('Heroku Dropdown Functionality', () => {

  test.beforeEach('Background', async ({ Given, herokuDropdownPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am on the Heroku dropdown page', null, { herokuDropdownPage }); 
  });
  
  test('Verify Option 1 selection', async ({ When, Then, herokuDropdownPage }) => { 
    await When('I select the configured dropdown option 1', null, { herokuDropdownPage }); 
    await Then('the dropdown should display the expected selection for option 1', null, { herokuDropdownPage }); 
  });

  test('Verify Option 2 selection', async ({ When, Then, herokuDropdownPage }) => { 
    await When('I select the configured dropdown option 2', null, { herokuDropdownPage }); 
    await Then('the dropdown should display the expected selection for option 2', null, { herokuDropdownPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/Heroku/dropdown.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku dropdown page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I select the configured dropdown option 1","stepMatchArguments":[{"group":{"start":40,"value":"1"},"parameterTypeName":"int"}]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then the dropdown should display the expected selection for option 1","stepMatchArguments":[{"group":{"start":62,"value":"1"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":15,"pickleLine":11,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku dropdown page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I select the configured dropdown option 2","stepMatchArguments":[{"group":{"start":40,"value":"2"},"parameterTypeName":"int"}]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then the dropdown should display the expected selection for option 2","stepMatchArguments":[{"group":{"start":62,"value":"2"},"parameterTypeName":"int"}]}]},
]; // bdd-data-end