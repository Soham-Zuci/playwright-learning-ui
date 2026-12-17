// Generated from: features/Heroku/download.feature
import { test } from "../../../tests/fixtures/Heroku/herokuFixture.ts";

test.describe('Heroku File Download Functionality', () => {

  test.beforeEach('Background', async ({ Given, herokuDownloadPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am on the Heroku File Download page', null, { herokuDownloadPage }); 
  });
  
  test('Verify downloading sample.pdf', async ({ When, Then, downloadedFileName, herokuDownloadPage }) => { 
    await When('I download the file "sample.pdf"', null, { downloadedFileName, herokuDownloadPage }); 
    await Then('the downloaded filename should be "sample.pdf"', null, { downloadedFileName }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/Heroku/download.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I am on the Heroku File Download page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I download the file \"sample.pdf\"","stepMatchArguments":[{"group":{"start":20,"value":"\"sample.pdf\"","children":[{"start":21,"value":"sample.pdf","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then the downloaded filename should be \"sample.pdf\"","stepMatchArguments":[{"group":{"start":34,"value":"\"sample.pdf\"","children":[{"start":35,"value":"sample.pdf","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end