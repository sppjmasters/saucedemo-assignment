@footer
Feature: To Validate the footer feature 
 Background:
    Given I am on the SauceDemo login page


  @TC-26 @P3 
  Scenario: Every footer social icon navigates to its expected external domain
    Given I am logged in as "standardUser"
    Then every footer icon should navigate to its expected external domain 
