@login
Feature:To test login functionality
  
  Background:
    Given I am on the SauceDemo login page

  @TC-01 @P1
  Scenario: Validate the user can log in successfully
    Then each user in the login test data should be able to log in and reach the products home page

  @TC-02 @P1
  Scenario: Validate incorrect username and password combination 
    Given I enter credentials for user "invalidUser"
    When  I click the Login button
    Then  I should see the expected login error for user "invalidUser"

  @TC-03 @P1
  Scenario: Validate the required-field validation on the login form
    Then the user should be displayed with the correct error for login without filling the mandatory fields

  @TC-04 @P1
  Scenario: Validate the Locked-out account cannot access the application
    Given I enter credentials for user "lockedOutUser"
    When  I click the Login button
    Then  I should see the expected login error for user "lockedOutUser"

  @TC-05 @P1
  Scenario: Validate Login still succeeds for the performance-glitch user despite delay
    Given I enter credentials for user "performanceGlitchUser"
    When  I click the Login button
    Then  I should land on the products home page
