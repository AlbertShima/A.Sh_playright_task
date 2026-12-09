# Author: Albert Shima
# US: TASK-002

@workflow
@TASK-002
Feature: TASK-002 Products and cart

  Background:
    When Step "0.1" : I go to application
    Then Step "0.2" : I login : as "STANDARD_USER" user

  Scenario: TASK-002 Add and remove products from the cart
    #1
    Then Step "1.1" : There are 6 products on the page
    When Step "1.2" : Add product "Sauce Labs Backpack" to the cart
    When Step "1.3" : Add product "Sauce Labs Bike Light" to the cart
    Then Step "1.4" : The cart badge shows "2"

    #2
    When Step "2.1" : Remove product "Sauce Labs Bike Light" from the cart
    Then Step "2.2" : The cart badge shows "1"

    #3
    When Step "3.1" : Open the cart
    Then Step "3.2" : The page title is "Your Cart"
    Then Step "3.3" : I should see the text "Sauce Labs Backpack"
    Then Step "3.4" : I should not see the text "Sauce Labs Bike Light"

  Scenario: TASK-002 Checkout one product
    When Step "1.1" : Add product "Sauce Labs Onesie" to the cart
    When Step "1.2" : Open the cart
    Then Step "1.3" : Click on "Checkout" button
    When Step "1.4" : Fill the "First Name" field with the value "Albert"
    When Step "1.5" : Fill the "Last Name" field with the value "Shima"
    When Step "1.6" : Fill the "Zip/Postal Code" field with the value "10115"
    Then Step "1.7" : Click on "Continue" button
    Then Step "1.8" : Click on "Finish" button
    Then Step "1.9" : I should see the text "Thank you for your order!"

  Scenario: TASK-002 Sort products
    When Step "1.1" : Sort products by "Name (Z to A)"
    Then Step "1.2" : The first product is "Test.allTheThings() T-Shirt (Red)"
    When Step "1.3" : Sort products by "Price (low to high)"
    Then Step "1.4" : The products are sorted by price "ascending"
    When Step "1.5" : Sort products by "Price (high to low)"
    Then Step "1.6" : The products are sorted by price "descending"
