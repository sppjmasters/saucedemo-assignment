@checkoutCart
Feature: To validate the checkout Cart

  Background:
    Given I am on the SauceDemo login page

  @TC-11 @P1
  Scenario: Validate the adding a single product updates the cart icon
    Given I am logged in as "standardUser"
    When I add "Sauce Labs Backpack" to the cart
    Then the cart icon should show "1"
    And the "Sauce Labs Backpack" button should now be updated to "Remove"
    Then I remove "Sauce Labs Backpack" from the home page

  @TC-12 @P1
  Scenario Outline: Validate the cart accurately tracks multiple line items
    Given I am logged in as "standardUser"
    When I have added "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    And I open the cart
    Then the cart icon should show "2"
    And the cart should list exactly these products "<Product1>" and "<Product2>"
    When I remove "<Product2>" from the cart page
   When I remove "<Product1>" from the cart page

    Examples:
      | Product1            | Product2            |
      | Sauce Labs Backpack | Sauce Labs Bike Light |

  @TC-13 @P1
  Scenario: Validate the removing items updates the cart from both the home page and the cart page
    Given I am logged in as "standardUser"
    And I have added "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    When I remove "Sauce Labs Backpack" from the home page
    Then the cart icon should show "1"
    When I open the cart
    And I remove "Sauce Labs Bike Light" from the cart page
    Then the cart icon should show "0"

  @TC-14 @P1
  Scenario: Validate the "Continue Shopping" returns to the home page
    Given I am logged in as "standardUser"
    And I have added "Sauce Labs Backpack" to the cart
    When I open the cart
    And I click "Continue Shopping"
    Then I should be back on the products home page

  @TC-15 @P1
  Scenario: Validate "Checkout" navigates to the checkout information page
    Given I am logged in as "standardUser"
    And I have added "Sauce Labs Backpack" to the cart
    When I open the cart
    And I click "Checkout"
    Then I should be on the "Checkout: Your Information" page

  @TC-16 @P2
  Scenario: Validate the user is able to see the added product even after he logsout and logsin
    Given I am logged in as "standardUser"
    When I add "Sauce Labs Backpack" to the cart
    Then the cart icon should show "1"
    And the "Sauce Labs Backpack" button should now be updated to "Remove"
    When I log out via the hamburger menu
    Then I should be on the login page
    Then I am logged in as "standardUser"
    Then the cart icon should show "1"
    And the "Sauce Labs Backpack" button should now be updated to "Remove"
    When I remove "Sauce Labs Backpack" from the home page
