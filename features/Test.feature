# Feature: Login functionality

#   @login
#   Scenario: Successful login
#     Given I am on the login page
#     When I enter valid username and password
#     And I click on the login button
#     Then I should see the home page

#   @invalidLogin
#   Scenario: Unsuccessful login
#     Given I am on the login page
#     When I enter invalid username and password
#     And I click on the login button
#     Then I should see an error message

Feature: Login functionality

  @login @smoke
  Scenario Outline: Login with different credentials
    Given I am on the login page
    When I enter username "<username>" and password "<password>"
    And I click on the login button
    Then I should see the dashboard

    Examples:
      | username              | password          |
      | rahulshettyacademy    | Learning@830$3mK2 |
      | rahulshettyacademy    | wrongpassword     |
      | wronguser             | wrongpassword     |