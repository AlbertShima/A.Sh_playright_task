# Author: Albert Shima
# US: TASK-001

@workflow
@smoke
@TASK-001
Feature: TASK-001 Login

  Scenario: TASK-001 Login with a valid user
    #1
    When Step "1.1" : I go to application
    Then Step "1.2" : I login : as "STANDARD_USER" user

    #2
    Then Step "2.1" : The page URL should contain "inventory.html"
    Then Step "2.2" : The page title is "Products"

    #3
    Then Step "3.1" : I logout

  Scenario: TASK-001 Locked user cannot login
    When Step "1.1" : I go to application
    Then Step "1.2" : I login : as "LOCKED_USER" user
    Then Step "1.3" : The login error "this user has been locked out" is displayed

  Scenario Outline: TASK-001 Login validation - <case>
    When Step "1.1" : I go to application
    When Step "1.2" : Fill the "Username" field with the value "<username>"
    When Step "1.3" : Fill the "Password" field with the value "<password>"
    Then Step "1.4" : Click on "Login" button
    Then Step "1.5" : The login error "<error>" is displayed

    Examples:
      | case           | username      | password     | error                                 |
      | empty username |               | secret_sauce | Username is required                  |
      | empty password | standard_user |              | Password is required                  |
      | wrong password | standard_user | wrong        | Username and password do not match    |
