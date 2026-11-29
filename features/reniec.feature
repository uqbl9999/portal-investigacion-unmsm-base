Feature: Existing coauthor validation behavior

  Scenario: Reject an unknown DNI
    Given the professor is on the registration system
    And they have entered the National ID "00000000" in the co-authors section
    When the system requests validation from the external API
    Then the portal must display the error message "The entered ID does not exist in the national registry"
    And the "Save" button must remain disabled

  Scenario: Save a draft when the upstream service is unavailable
    Given the professor is on the registration system
    And they have entered the National ID "12345678" in the co-authors section
    And the RENIEC external service is currently down
    When the system requests validation from the external API
    Then the portal must display the warning message "Validation service temporarily unavailable"
    And the article status must be updated to "Draft Pending Validation"
