# Code0 AI-Assisted Development Experience

**Project:** AI Habit Tracker  
**Developer:** Keerthi M B  
**AI Development Tool:** Code0 VS Code Extension  
**AI Provider:** OpenRouter  
**Repository:** https://github.com/keerthimb06/ai-habit-tracker

## 1. Introduction

Code0 was used during the development and refinement of the
MERN-based AI Habit Tracker application to assist with code
review, validation improvements, debugging, and test case
generation.

AI-generated recommendations were evaluated against the
existing implementation before making changes. Manual testing
was performed using Postman and the Node.js terminal.

## 2. Development Activity 1 — Backend Controller Review

### Objective

Review the habit management controller for validation issues,
authorization weaknesses, runtime errors, and inconsistent
HTTP responses.

### File Reviewed

`backend/controllers/habitController.js`

### How Code0 Helped

Code0 identified several potential improvements:

- Insufficient input validation.
- Acceptance of empty habit reorder arrays.
- Missing validation of habit IDs during reordering.
- Silent success for nonexistent or inaccessible habit IDs.
- Potential partial updates during database failures.
- Repeated error-handling logic.

### Independent Verification

The recommendations were compared with the existing controller,
Mongoose schema, and authentication middleware.

A Postman request to the reorder endpoint demonstrated that
the original implementation could return 200 OK with a
"Reordered" message for an invalid request.

### Outcome

The review identified a meaningful validation defect that
required correction. Other recommendations were evaluated
against the existing schema and API conventions.

### Evidence

![Before fix](code0-evidence/05-reorder-before-fix.png)

## 3. Development Activity 2 — Reorder Validation Fix

### Objective

Improve the reliability of the habit reorder endpoint based
on findings from the Code0 review.

### Implementation

The reorder controller was updated to validate:

- Non-empty arrays.
- Valid MongoDB ObjectId formats.
- Duplicate habit IDs.
- Existence and ownership of submitted habits before updating.

Database updates remain scoped to the authenticated user.

### Independent Verification

Postman was used to verify invalid input scenarios and
regression behavior.

| Scenario | Expected | Observed |
|---|---|---|
| Non-array input | Validation error | Validation error returned |
| Empty array | 400 Bad Request | 400 Bad Request |
| Nonexistent habit ID | 400 Bad Request | 400 Bad Request |

Valid reordering and subsequent retrieval were also manually
performed by the developer.

### Outcome

Invalid requests no longer receive a misleading success
response. Valid habit reordering remains supported.

The implementation does not use a MongoDB transaction, so
partial updates during database failures remain a limitation.

### Evidence

![After fix](code0-evidence/06-reorder-after-fix.png)

![Empty array regression](code0-evidence/12-empty-reorder-regression.png)

![Nonexistent habit](code0-evidence/13-nonexistent-habit-test.png)

![Reorder persistence](code0-evidence/15-reorder-persistence-test.png)

## 4. Development Activity 3 — AI Service Review

### Objective

Evaluate error handling and response parsing in the Gemini AI
integration.

### File Reviewed

`backend/utils/aiService.js`

### How Code0 Helped

Code0 suggested checking for missing response text and
considering temperature validation.

The existing implementation was reviewed to determine which
recommendations were necessary and which overlapped with
existing functionality.

### Independent Verification

Node.js terminal tests were executed for:

| Scenario | Actual Result | Status |
|---|---|---|
| Missing Gemini API key | Informative failure response | PASS |
| Valid JSON | Successfully parsed | PASS |
| Invalid JSON | SyntaxError caught by test | PASS |

### Outcome

The tested functionality handled missing API configuration and
JSON parsing as expected. No unnecessary code modifications
were introduced for these scenarios.

### Evidence

![Code0 AI review](code0-evidence/07-code0-ai-service-review.png)

![Missing API key test](code0-evidence/08-ai-service-missing-key-test.png)

![JSON validation](code0-evidence/09-ai-json-validation.png)

## 5. Development Activity 4 — API Test Case Generation

### Objective

Use Code0 to assist with preparing positive, negative,
authentication, and input validation test scenarios.

### How Code0 Helped

Code0 generated six API test scenarios covering endpoints
related to authentication, habit creation, habit retrieval,
and habit reordering.

The generated scenarios included request methods, request
bodies, expected HTTP status codes, and expected responses.

### Independent Verification

Selected scenarios were executed manually using Postman.
Expected responses were compared with actual API responses.

The generated scenarios were adapted where necessary to match
the updated controller implementation.

### Outcome

The testing process provided structured verification of
validation behavior and helped identify regression scenarios.

Generated test cases that were not executed are not considered
passed.

### Evidence

![Code0 test generation](code0-evidence/10-code0-api-test-generation.png)

![Invalid reorder test](code0-evidence/11-invalid-reorder-test.png)

## 6. Tool Limitations and Independent Development

During initial Code0 usage, workspace access limitations and
OpenRouter free-model usage limits interrupted the review.

Relevant source code was subsequently provided directly for
focused analysis.

MongoDB connectivity and local server port conflicts were
troubleshot separately through terminal diagnostics.

The MongoDB connection configuration was updated to use IPv4
after an independent connection test succeeded.

These troubleshooting activities are not attributed to Code0.

## 7. Responsible AI Usage

- AI recommendations were reviewed before implementation.
- Selected scenarios were independently tested.
- API keys, database credentials, and JWT secrets were not
  included in public documentation.
- Unnecessary recommendations were not implemented blindly.
- Untested scenarios were not represented as successful tests.

## 8. Conclusion

Code0 assisted with identifying a validation defect, reviewing
backend code, evaluating AI service behavior, and generating
structured API test scenarios.

Independent verification ensured that the selected improvements
were appropriate for the application and that observed results
were documented accurately.