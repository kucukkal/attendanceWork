Feature: Login
  @login
  Scenario: Successful login
    Given I am on the login page
    When I login with a valid user
    Then I should see the home page
