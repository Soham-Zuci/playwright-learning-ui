// Generated from: features/Heroku/frames.feature
import { test } from "../../../tests/fixtures/Heroku/herokuFixture.ts";

test.describe('Heroku Nested Frames Functionality', () => {

  test('Verify nested frames content', async ({ Given, Then, And, herokuFramesPage }) => { 
    await Given('I am on the Heroku nested frames page', null, { herokuFramesPage }); 
    await Then('the "left" nested frame should display "LEFT"', null, { herokuFramesPage }); 
    await And('the "middle" nested frame should display "MIDDLE"', null, { herokuFramesPage }); 
    await And('the "right" nested frame should display "RIGHT"', null, { herokuFramesPage }); 
    await And('the bottom frame should display "BOTTOM"', null, { herokuFramesPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/Heroku/frames.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku nested frames page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then the \"left\" nested frame should display \"LEFT\"","stepMatchArguments":[{"group":{"start":4,"value":"\"left\"","children":[{"start":5,"value":"left","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":39,"value":"\"LEFT\"","children":[{"start":40,"value":"LEFT","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"And the \"middle\" nested frame should display \"MIDDLE\"","stepMatchArguments":[{"group":{"start":4,"value":"\"middle\"","children":[{"start":5,"value":"middle","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":41,"value":"\"MIDDLE\"","children":[{"start":42,"value":"MIDDLE","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And the \"right\" nested frame should display \"RIGHT\"","stepMatchArguments":[{"group":{"start":4,"value":"\"right\"","children":[{"start":5,"value":"right","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":40,"value":"\"RIGHT\"","children":[{"start":41,"value":"RIGHT","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the bottom frame should display \"BOTTOM\"","stepMatchArguments":[{"group":{"start":32,"value":"\"BOTTOM\"","children":[{"start":33,"value":"BOTTOM","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end