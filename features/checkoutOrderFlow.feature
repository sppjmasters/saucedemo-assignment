@checkoutOrderFlow
Feature: To validate the Checkout Order Flow feature

  Background:
    Given I am on the SauceDemo login page

  @TC-18 @P1
  Scenario: Validate the full checkout flow completes end-to-end
    Given I am logged in as "standardUser"
    And I have added "Sauce Labs Backpack" to the cart
    When I proceed to checkout
    And I fill in the checkout information with valid details
    And I continue to the order overview
    And I click Finish
    Then I should see the order confirmation "Thank you for your order!"

  @TC-18 @P1
  Scenario: Validate the checkout information form requires all fields
    Given I am logged in as "standardUser"
    And I have added "Sauce Labs Backpack" to the cart
    And I proceed to checkout
    Then the checkout form should show the correct error for every required-field case in the test data

  @TC-19 @P1
  Scenario: Validate the checkout total calculation to the sum of item prices plus tax
    Given I am logged in as "standardUser"
    And I have added "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    And I proceed to checkout
    And I fill in the checkout information with valid details
    When I continue to the order overview
    Then the displayed total should equal the item total plus tax

  @TC-20 @P1
  Scenario: Validate Cancel on the checkout information page returns to the cart with items 
    Given I am logged in as "standardUser"
    And I have added "Sauce Labs Backpack" to the cart
    And I proceed to checkout
    When I cancel the checkout information page
    Then I should be on the "Your Cart" page
    And the cart should contain 1 item

  @TC-21 @P1
  Scenario: Validate the checkout flow is sucessfull to slow responses for the performance-glitch user
    Given I am logged in as "performanceGlitchUser"
    And I have added "Sauce Labs Backpack" to the cart
    When I proceed to checkout
    And I fill in the checkout information with valid details
    And I continue to the order overview
    And I click Finish
    Then I should see the order confirmation "Thank you for your order!"
