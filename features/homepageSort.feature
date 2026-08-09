@homepageSort
Feature: To validate the Home Page - Sort


  Background:
    Given I am on the SauceDemo login page

  @TC-09 @P2
  Scenario: Validate the sorting by price reorders the product list correctly for every option
    Given I am logged in as "standardUser"
    Then the products should be correctly sorted for every price sort option
