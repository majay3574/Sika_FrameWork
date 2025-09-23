Feature: Google Search Functionality
    As a user
    I want to search on Google
    So that I can find information I need

    Scenario: Search on Google
        Given user navigates to Google homepage
        When user enters "Playwright with Cucumber" in search box
        And user clicks on search button
        Then user should see search results

    Scenario: Search with different query
        Given user navigates to Google homepage
        When user enters "TypeScript automation testing" in search box
        And user clicks on search button
        Then user should see search results
