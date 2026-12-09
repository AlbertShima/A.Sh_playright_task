# Author: Albert Shima
# System under test: https://www.saucedemo.com
# Login is NOT done here: the "setup" project logs in once per user and saves storageState.
# The user is chosen by tag: @problem_user, otherwise standard_user.

@ui
@CHECKOUT-001
Feature: CHECKOUT-001 Checkout overview totals agree with the item prices

  Scenario Outline: CHECKOUT-001 Checkout as <user>: item total, tax and total agree with the item prices
    #1 Add two items
    When Step "1.1" : I open the inventory page
    When Step "1.2" : I add the first 2 products to the cart
    Then Step "1.3" : The cart badge shows "2"

    #2 Go to the checkout overview
    When Step "2.1" : I open the cart and click Checkout
    When Step "2.2" : I submit the checkout information of a new customer
    Then Step "2.3" : The checkout overview page is displayed

    #3 Totals are calculated by the test from the catalogue prices
    Then Step "3.1" : The overview lists the prices of the added products
    Then Step "3.2" : Item total equals the sum of the item prices
    Then Step "3.3" : Tax equals the configured tax rate of the item total
    Then Step "3.4" : Total equals item total plus tax

    @smoke
    Examples: Standard user
      | user          |
      | standard_user |

    # KNOWN DEFECT: problem_user cannot complete checkout.
    # @fail = expected to fail: shown as a known failure in the report, the suite stays green.
    # If the bug gets fixed the scenario "unexpectedly passes" and turns red, so the tag must be removed.
    @regression @problem_user @fail
    Examples: Problem user (known defect)
      | user         |
      | problem_user |
