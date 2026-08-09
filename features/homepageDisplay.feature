@homepageDisplay
Feature: To validate the Home Page functionality with display product image, description, and price

  Background:
    Given I am on the SauceDemo login page

  @TC-06 @P1
  Scenario: To validate product home page loads sucessfully for a loggedin user
    Given I am logged in as "standardUser"
    Then I should see 6 products on the home page
    And every product card should show a name description price image and an "Add to cart" button

  @TC-07 @P1
  Scenario: To validate the product detail view matches the catalog card
    Given I am logged in as "standardUser"
    When I open the product detail page for "Sauce Labs Backpack"
    Then the detail page should show the same name description and price as the catalog card for "Sauce Labs Backpack"
    And a "Back to products" link should return me to the catalog
