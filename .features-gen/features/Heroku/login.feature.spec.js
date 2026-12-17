// Generated from: features/Heroku/login.feature
import { test } from "../../../tests/fixtures/Heroku/herokuFixture.ts";

test.describe('Heroku Login Functionality', () => {

  test('Verify successful login', async ({ Given, When, Then, herokuLoginPage }) => { 
    await Given('I am on the Heroku login page', null, { herokuLoginPage }); 
    await When('I log in with valid credentials', null, { herokuLoginPage }); 
    await Then('I should see the expected login result', null, { herokuLoginPage }); 
  });

  test('Verify unsuccessful login', async ({ Given, When, Then, herokuLoginPage }) => { 
    await Given('I am on the Heroku login page', null, { herokuLoginPage }); 
    await When('I log in with invalid credentials', null, { herokuLoginPage }); 
    await Then('I should see the expected login failure', null, { herokuLoginPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/Heroku/login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I log in with valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then I should see the expected login result","stepMatchArguments":[]}]},
  {"pwTestLine":12,"pickleLine":9,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku login page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I log in with invalid credentials","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then I should see the expected login failure","stepMatchArguments":[]}]},
]; // bdd-data-end