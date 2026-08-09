@hamburgerMenu
Feature: To validate the hamburger menu options
  

  Background:
    Given I am on the SauceDemo login page

  @TC-23 @P1
  Scenario: To Validate the logout returns to the login page
    Given I am logged in as "standardUser"
    When I log out via the hamburger menu
    Then I should be on the login page

  @TC-25 @P3
  Scenario: To validate the 'About' link navigates to the expected external site
    Given I am logged in as "standardUser"
    When I click the "About" link in the hamburger menu
    Then the user should be navigated to "saucelabs.com"
