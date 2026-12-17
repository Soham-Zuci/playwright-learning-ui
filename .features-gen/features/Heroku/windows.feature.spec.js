// Generated from: features/Heroku/windows.feature
import { test } from "../../../tests/fixtures/Heroku/herokuFixture.ts";

test.describe('Heroku New Window Functionality', () => {

  test('Verify new window opens successfully', async ({ Given, When, Then, And, herokuWindowsPage, newWindow }) => { 
    await Given('I am on the Heroku Windows page', null, { herokuWindowsPage }); 
    await When('I open the new browser window', null, { herokuWindowsPage, newWindow }); 
    await Then('the new window should display the expected URL', null, { newWindow }); 
    await And('the new window should display the heading "New Window"', null, { newWindow }); 
    await And('the original window should remain available', null, { herokuWindowsPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/Heroku/windows.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku Windows page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I open the new browser window","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the new window should display the expected URL","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And the new window should display the heading \"New Window\"","stepMatchArguments":[{"group":{"start":42,"value":"\"New Window\"","children":[{"start":43,"value":"New Window","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the original window should remain available","stepMatchArguments":[]}]},
]; // bdd-data-end