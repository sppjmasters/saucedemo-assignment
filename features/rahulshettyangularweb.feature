@login
Feature: To Validate the login functionality in angular automation page

@ang
  Scenario: To validate the login functionality
    Given I am on the rahulshetty angular login page
    When I fill the name email and password with valid creds
    And I check the checkbox
    Then I make selection of gender 
    #Then I make selection on employment status
   # Then I sleect the date of birth
    #Then i click submit