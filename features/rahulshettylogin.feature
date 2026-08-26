@login
Feature: To validate the login functionality in rahul shetty

Background:
Given I am on the rahulshetty login page

@tc1
Scenario: Validate the user logs in sucessfully 
When I login with valid creds
When I click the rahul shetty login button
Then I should be logged in sucessfully 

@tc2
Scenario: Validate the popups sucessfully 
When I login with valid creds
When I click the rahul shetty login button
Then I should be logged in sucessfully 


@tc3
Scenario: Validate the user logs in sucessfully 
When I login with valid creds
When I click the rahul shetty login button
Then I should be logged in sucessfully 





