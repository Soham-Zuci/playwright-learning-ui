// Generated from: features/SauceDemo/authentication.feature
import { test } from "../../../tests/fixtures/SauceDemo/sauceFixture.ts";

test.describe('SauceDemo Authentication', () => {

  test.beforeEach('Background', async ({ Given, sauceLoginPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am on the SauceDemo login page', null, { sauceLoginPage }); 
  });
  
  test('Verify successful login with valid credentials', async ({ When, Then, sauceLoginPage }) => { 
    await When('I log in with username "standard_user" and password "secret_sauce"', null, { sauceLoginPage }); 
    await Then('I should be redirected to the SauceDemo inventory page', null, { sauceLoginPage }); 
  });

  test('Verify login with invalid username', async ({ When, Then, sauceLoginPage }) => { 
    await When('I log in with username "invalid_user" and password "wrong_password"', null, { sauceLoginPage }); 
    await Then('I should see the login error message "Username and password do not match"', null, { sauceLoginPage }); 
  });

  test('Verify login with invalid password', async ({ When, Then, sauceLoginPage }) => { 
    await When('I log in with username "standard_user" and password "wrong_password"', null, { sauceLoginPage }); 
    await Then('I should see the login error message "Username and password do not match"', null, { sauceLoginPage }); 
  });

  test('Verify login with locked out user', async ({ When, Then, sauceLoginPage }) => { 
    await When('I log in with username "locked_out_user" and password "secret_sauce"', null, { sauceLoginPage }); 
    await Then('I should see the login error message "Sorry, this user has been locked out."', null, { sauceLoginPage }); 
  });

  test('Verify login with empty username', async ({ When, Then, sauceLoginPage }) => { 
    await When('I log in with username "" and password "secret_sauce"', null, { sauceLoginPage }); 
    await Then('I should see the login error message "Username is required"', null, { sauceLoginPage }); 
  });

  test('Verify login with empty password', async ({ When, Then, sauceLoginPage }) => { 
    await When('I log in with username "standard_user" and password ""', null, { sauceLoginPage }); 
    await Then('I should see the login error message "Password is required"', null, { sauceLoginPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/SauceDemo/authentication.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the SauceDemo login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I log in with username \"standard_user\" and password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":23,"value":"\"standard_user\"","children":[{"start":24,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":52,"value":"\"secret_sauce\"","children":[{"start":53,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the SauceDemo inventory page","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":11,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the SauceDemo login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I log in with username \"invalid_user\" and password \"wrong_password\"","stepMatchArguments":[{"group":{"start":23,"value":"\"invalid_user\"","children":[{"start":24,"value":"invalid_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"wrong_password\"","children":[{"start":52,"value":"wrong_password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then I should see the login error message \"Username and password do not match\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Username and password do not match\"","children":[{"start":38,"value":"Username and password do not match","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":15,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the SauceDemo login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When I log in with username \"standard_user\" and password \"wrong_password\"","stepMatchArguments":[{"group":{"start":23,"value":"\"standard_user\"","children":[{"start":24,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":52,"value":"\"wrong_password\"","children":[{"start":53,"value":"wrong_password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then I should see the login error message \"Username and password do not match\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Username and password do not match\"","children":[{"start":38,"value":"Username and password do not match","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":25,"pickleLine":19,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the SauceDemo login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I log in with username \"locked_out_user\" and password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":23,"value":"\"locked_out_user\"","children":[{"start":24,"value":"locked_out_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":54,"value":"\"secret_sauce\"","children":[{"start":55,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then I should see the login error message \"Sorry, this user has been locked out.\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Sorry, this user has been locked out.\"","children":[{"start":38,"value":"Sorry, this user has been locked out.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":30,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the SauceDemo login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"When I log in with username \"\" and password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":23,"value":"\"\"","children":[{"start":24,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":39,"value":"\"secret_sauce\"","children":[{"start":40,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then I should see the login error message \"Username is required\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Username is required\"","children":[{"start":38,"value":"Username is required","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":35,"pickleLine":27,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the SauceDemo login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"When I log in with username \"standard_user\" and password \"\"","stepMatchArguments":[{"group":{"start":23,"value":"\"standard_user\"","children":[{"start":24,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":52,"value":"\"\"","children":[{"start":53,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then I should see the login error message \"Password is required\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Password is required\"","children":[{"start":38,"value":"Password is required","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end