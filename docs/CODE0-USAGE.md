# AI Development Experience - Code0

**Project:** AI Habit Tracker
**Developer:** Keerthi M B

## 1. Introduction

AI Habit Tracker is a full-stack MERN application designed to
help users manage habits, track progress, and receive personalized
AI-powered recommendations.

Code0 is the designated AI-assisted development tool for this
technical assessment.

The intended use of Code0 includes application architecture
review, code quality analysis, debugging, validation, frontend
integration, and test case preparation.

## 2. Development Environment

| Component | Technology |
|-----------|------------|
| Code Editor | Visual Studio Code |
| AI Development Extension | Code0 |
| AI Provider | OpenRouter |
| Frontend | React.js |
| Backend | Node.js and Express.js |
| Database | MongoDB Atlas |
| API Testing | Postman |

## 3. Code0 Development Activities

### Activity 1: Application Architecture Review

**Objective:**

Review the MERN application structure and identify opportunities
to improve separation of concerns and maintainability.

**Files involved:**

- backend/server.js
- backend/controllers/
- backend/models/
- backend/routes/
- backend/middleware/
- frontend/src/api/

**Prompt:**

Review the architecture of my MERN AI Habit Tracker. Analyze the
models, controllers, routes, authentication middleware, frontend
API configuration and database integration. Identify structural
issues and suggest maintainability improvements without changing
existing functionality.

**Independent verification:**

- Review module imports and dependencies.
- Check separation between controllers, routes and models.
- Verify MongoDB integration and middleware configuration.

**Code0 outcome:** Pending successful execution.

**Status:** Awaiting provider availability.

---

### Activity 2: Backend Validation and Authentication Review

**Objective:**

Identify missing validations, inappropriate HTTP responses,
authentication issues, and potential unauthorized access.

**Files involved:**

- backend/controllers/authController.js
- backend/controllers/habitController.js
- backend/controllers/logController.js
- backend/middleware/auth.js
- backend/middleware/errorHandler.js

**Prompt:**

Review the backend controllers and authentication middleware.
Identify missing input validations, incorrect HTTP status codes,
unauthorized access risks and common error-handling issues.
Explain each finding and recommend minimal fixes.

**Independent verification:**

- Test authentication using Postman.
- Verify valid and invalid login requests.
- Check missing-token handling.
- Validate user-specific data access.

**Code0 outcome:** Pending successful execution.

**Status:** Planned.

---

### Activity 3: Frontend and Backend Integration

**Objective:**

Review frontend API communication and identify issues related
to authentication and API error handling.

**Files involved:**

- frontend/src/api/axios.js
- frontend/src/context/
- frontend/src/pages/
- frontend/.env
- backend/server.js

**Prompt:**

Review the React Axios configuration and authentication context.
Verify API connectivity, JWT handling, unauthorized responses,
loading states and API error handling. Identify potential bugs
and recommend improvements.

**Independent verification:**

- Verify frontend and backend server availability.
- Test the backend health endpoint.
- Validate browser API requests.
- Test authenticated frontend operations.

**Manual development findings:**

A protocol mismatch caused an ERR_SSL_PROTOCOL_ERROR when
HTTPS was used to access the local HTTP backend.

The URL was corrected to HTTP, and successful connectivity
was independently verified through browser developer tools.

This resolution was completed through manual debugging and
is not attributed to Code0.

**Code0 outcome:** Pending successful execution.

**Status:** Planned.

---

### Activity 4: AI Integration and Error Handling Review

**Objective:**

Analyze the Gemini AI integration, response formatting,
fallback mechanisms, and habit calculation logic.

**Files involved:**

- backend/controllers/aiController.js
- backend/utils/aiService.js
- backend/utils/dateHelpers.js
- backend/models/AIInsight.js

**Prompt:**

Review the AI controller and AI service. Check Gemini error
handling, JSON parsing, fallback suggestions, habit completion
calculations, missing API key handling and streak calculations.
Identify edge cases and propose minimal corrections.

**Independent verification:**

The following endpoints were manually tested using Postman:

- Weekly Report
- Suggest Habits
- Recovery Plan
- Chat Analysis
- Morning Motivation

All five returned successful responses for the tested scenarios.

**Code0 outcome:** Pending successful execution.

**Status:** Planned.

---

### Activity 5: Test Case Preparation and Debugging

**Objective:**

Develop test scenarios that cover major workflows,
negative conditions, edge cases, and database operations.

**Prompt:**

Generate functional, negative, boundary-value and integration
test cases for my MERN AI Habit Tracker. Cover authentication,
habit CRUD, completion tracking, streak calculations, MongoDB
operations and AI endpoints. Provide test inputs, expected
results and relevant HTTP status codes.

**Independent verification:**

- Execute API requests using Postman.
- Compare responses with expected results.
- Check MongoDB-backed application operations.
- Validate frontend workflows.
- Record observed results and limitations.

Manual test cases are documented in TESTING.md.

**Code0 outcome:** Pending successful execution.

**Status:** Planned.

## 4. Tool-Related Limitation

During an attempted Code0 interaction, the OpenRouter provider
reported that its daily free-model request limit had been reached.

This temporarily prevented the successful completion of further
Code0-assisted development activities.

Independent development and manual testing continued while the
provider limitation remained unresolved.

The reported restriction is documented transparently rather
than attributing manually completed work to Code0.

## 5. Evidence

Evidence of actual Code0 interactions will be stored in:

code0-evidence/

Evidence may include:

- Submitted prompts
- Code0 responses
- Recommended code changes
- Independent verification results
- Screenshots of tool limitations

## 6. Responsible AI Usage

AI-generated recommendations must be independently reviewed
before implementation.

The developer remains responsible for:

- Understanding the application architecture.
- Reviewing generated code.
- Validating application functionality.
- Identifying and correcting errors.
- Protecting credentials and user data.
- Reporting actual development and testing results.

## 7. Conclusion

Code0 has been selected for architecture analysis, code review,
debugging, integration validation and test preparation.

Provider restrictions have temporarily limited its use.
Completed activities and outcomes will be updated after
successful Code0 interactions and independent verification.