
Feature: Heroku File Download Functionality

  Background:
    Given I am on the Heroku File Download page
    
  Scenario: Verify downloading sample.pdf
    When I download the file "sample.pdf"
    Then the downloaded filename should be "sample.pdf"
