// Generated from: features/Heroku/alerts.feature
import { test } from "../../../tests/fixtures/Heroku/herokuFixture.ts";

test.describe('Heroku JavaScript Alerts Functionality', () => {

  test.beforeEach('Background', async ({ Given, herokuAlertsPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am on the Heroku JavaScript alerts page', null, { herokuAlertsPage }); 
  });
  
  test('Verify JavaScript alert acceptance', async ({ When, Then, herokuAlertsPage }) => { 
    await When('I perform the configured action "accept" on alert button 0', null, { herokuAlertsPage }); 
    await Then('I should see the expected result for alert button 0 with action "accept"', null, { herokuAlertsPage }); 
  });

  test('Verify JavaScript confirm acceptance', async ({ When, Then, herokuAlertsPage }) => { 
    await When('I perform the configured action "accept" on alert button 1', null, { herokuAlertsPage }); 
    await Then('I should see the expected result for alert button 1 with action "accept"', null, { herokuAlertsPage }); 
  });

  test('Verify JavaScript confirm dismissal', async ({ When, Then, herokuAlertsPage }) => { 
    await When('I perform the configured action "dismiss" on alert button 1', null, { herokuAlertsPage }); 
    await Then('I should see the expected result for alert button 1 with action "dismiss"', null, { herokuAlertsPage }); 
  });

  test('Verify JavaScript prompt handling', async ({ When, Then, herokuAlertsPage }) => { 
    await When('I perform the configured action "prompt" on alert button 2', null, { herokuAlertsPage }); 
    await Then('I should see the expected result for alert button 2 with action "prompt"', null, { herokuAlertsPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/Heroku/alerts.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku JavaScript alerts page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I perform the configured action \"accept\" on alert button 0","stepMatchArguments":[{"group":{"start":32,"value":"\"accept\"","children":[{"start":33,"value":"accept","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":57,"value":"0"},"parameterTypeName":"int"}]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then I should see the expected result for alert button 0 with action \"accept\"","stepMatchArguments":[{"group":{"start":50,"value":"0"},"parameterTypeName":"int"},{"group":{"start":64,"value":"\"accept\"","children":[{"start":65,"value":"accept","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":15,"pickleLine":11,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku JavaScript alerts page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I perform the configured action \"accept\" on alert button 1","stepMatchArguments":[{"group":{"start":32,"value":"\"accept\"","children":[{"start":33,"value":"accept","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":57,"value":"1"},"parameterTypeName":"int"}]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then I should see the expected result for alert button 1 with action \"accept\"","stepMatchArguments":[{"group":{"start":50,"value":"1"},"parameterTypeName":"int"},{"group":{"start":64,"value":"\"accept\"","children":[{"start":65,"value":"accept","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":15,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku JavaScript alerts page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When I perform the configured action \"dismiss\" on alert button 1","stepMatchArguments":[{"group":{"start":32,"value":"\"dismiss\"","children":[{"start":33,"value":"dismiss","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":58,"value":"1"},"parameterTypeName":"int"}]},{"pwStepLine":22,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then I should see the expected result for alert button 1 with action \"dismiss\"","stepMatchArguments":[{"group":{"start":50,"value":"1"},"parameterTypeName":"int"},{"group":{"start":64,"value":"\"dismiss\"","children":[{"start":65,"value":"dismiss","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":25,"pickleLine":19,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku JavaScript alerts page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I perform the configured action \"prompt\" on alert button 2","stepMatchArguments":[{"group":{"start":32,"value":"\"prompt\"","children":[{"start":33,"value":"prompt","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":57,"value":"2"},"parameterTypeName":"int"}]},{"pwStepLine":27,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then I should see the expected result for alert button 2 with action \"prompt\"","stepMatchArguments":[{"group":{"start":50,"value":"2"},"parameterTypeName":"int"},{"group":{"start":64,"value":"\"prompt\"","children":[{"start":65,"value":"prompt","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end