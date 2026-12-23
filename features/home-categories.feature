Feature: Demoblaze home page

  @smoke
  Scenario: Product categories are displayed on the home page
    Given the user launches the Demoblaze home page
    Then the page title should match the test data
    And the categories header should be displayed
    And the product categories from the test data should be displayed
