# Application Testing and Debugging

**Project:** AI Habit Tracker  
**Developer:** Keerthi M B  
**Testing Approach:** Manual functional, integration, negative,
and regression testing.

## 1. Testing Objectives

- Validate major application workflows.
- Verify frontend and backend communication.
- Test REST API responses.
- Verify MongoDB database operations.
- Evaluate authentication and input validation.
- Verify AI-powered features and error handling.
- Identify defects and document their resolution.

## 2. Testing Environment

| Component | Configuration |
|---|---|
| Operating System | Windows |
| Frontend | React.js and Vite |
| Backend | Node.js and Express.js |
| Database | MongoDB Atlas |
| API Testing | Postman |
| Browser Testing | Browser Developer Tools |
| AI Development Tool | Code0 |
| AI Integration | Google Gemini |
| Frontend URL | http://localhost:5173 |
| Backend URL | http://localhost:8000 |

## 3. Functional Test Results

| ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-01 | Backend server startup | Server starts successfully | Server running on port 8000 | PASS |
| TC-02 | MongoDB connection | Successful database connection | Connection established | PASS |
| TC-03 | Backend health endpoint | Healthy response | Status returned as ok | PASS |
| TC-04 | Frontend startup | Application loads | Application available | PASS |
| TC-05 | Frontend-backend communication | Successful API communication | Health response received | PASS |
| TC-06 | User authentication | Authenticated access | Protected API access successful | PASS |
| TC-07 | Invalid JWT token | Authorization rejected | Token invalid message returned | PASS |
| TC-08 | Create Python habit | Habit stored successfully | Habit document returned | PASS |
| TC-09 | Retrieve habits | User habit list returned | 200 OK | PASS |
| TC-10 | Mark habit complete | Completion record stored | Habit log returned | PASS |
| TC-11 | Generate weekly report | Personalized report generated | AI report returned | PASS |
| TC-12 | Generate habit suggestions | Suggestions returned | Four AI suggestions returned | PASS |
| TC-13 | Generate recovery plan | Recovery guidance returned | Three-day plan returned | PASS |
| TC-14 | AI chatbot analysis | Habit analysis returned | Personalized response received | PASS |
| TC-15 | Morning motivation | Motivation generated | Personalized message returned | PASS |
| TC-16 | Database seeding | Sample data inserted | Eight habits and 501 logs created | PASS |
| TC-17 | Missing Gemini API key | Informative failure response | ok: false with message | PASS |
| TC-18 | Valid JSON parsing | JSON parsed successfully | Parsed suggestions object | PASS |
| TC-19 | Invalid JSON parsing | Parsing error raised | SyntaxError caught by test | PASS |
| TC-20 | Non-array reorder input | Validation error | Validation message returned | PASS |
| TC-21 | Empty reorder array | 400 Bad Request | 400 Bad Request | PASS |
| TC-22 | Nonexistent habit ID | 400 Bad Request | 400 Bad Request | PASS |
| TC-23 | Create DSA habit | Habit stored successfully | Habit document returned | PASS |
| TC-24 | Valid habit reordering | Successful reorder | Developer reported completion | REPORTED PASS |
| TC-25 | Reorder persistence | Updated order retrieved | Developer reported completion | REPORTED PASS |

PASS indicates that the observed behavior matched the expected
behavior for the scenario tested.

REPORTED PASS indicates developer-reported completion without
a separately reviewed API response in the testing record.

## 4. Additional Test Scenarios

The following scenarios require further verification and are
not included in the confirmed pass results.

| ID | Scenario | Expected Result | Status |
|---|---|---|---|
| TC-26 | Registration with duplicate email | Duplicate registration rejected | Not executed |
| TC-27 | Invalid login password | Authentication rejected | Not verified |
| TC-28 | Missing authentication token | 401 Unauthorized | Not verified |
| TC-29 | Habit creation without name | 400 Bad Request | Not verified |
| TC-30 | Update habit | Changes persisted | Not verified |
| TC-31 | Delete habit | Habit and associated logs removed | Not verified |
| TC-32 | Archive and restore habit | Archive state updated | Not verified |
| TC-33 | Cross-user habit access | Unauthorized resource access prevented | Not verified |
| TC-34 | Duplicate IDs in reorder request | Validation error | Not verified |
| TC-35 | Malformed ObjectId in reorder request | Validation error | Not verified |
| TC-36 | Gemini API rate limiting | Appropriate failure handling | Not verified |
| TC-37 | Concurrent database updates | Consistent data | Not verified |

## 5. Defects and Debugging

### BUG-01: Invalid Habit Reorder Accepted

**Endpoint:** PUT /api/habits/reorder

**Description:**

The original controller accepted an empty reorder array and
returned a successful response without performing meaningful
updates.

**Before Fix:** 200 OK with "Reordered"

**Expected Behavior:** 400 Bad Request

**Root Cause:**

The controller checked whether the input was an array but did
not check whether it contained any elements.

**Resolution:**

Additional validation was implemented for non-empty arrays,
ObjectId formats, duplicate IDs, and habit ownership.

**Regression Result:** PASS

The updated endpoint returned 400 Bad Request for empty
arrays and nonexistent habit IDs.

**Evidence:**

![Before fix](code0-evidence/05-reorder-before-fix.png)

![After fix](code0-evidence/12-empty-reorder-regression.png)

![Nonexistent habit](code0-evidence/13-nonexistent-habit-test.png)

### BUG-02: MongoDB Connectivity Failure

**Description:**

MongoDB connections intermittently failed with TLS errors and
MongooseServerSelectionError.

**Diagnostic Process:**

- Verified network connectivity to MongoDB.
- Executed an independent Mongoose connection and ping test.
- Tested IPv4 connection configuration.

**Resolution:**

Updated backend/config/db.js to use the Mongoose connection
option family: 4.

**Result:**

MongoDB connectivity was restored in the local environment.

The underlying network cause was not conclusively established.
The IPv4 configuration was a successful local workaround.

### BUG-03: Backend Port Conflict

**Description:**

The backend failed to start with EADDRINUSE because port 8000
was occupied by another process.

**Resolution:**

Identified the listening process using netstat and stopped the
conflicting backend process before restarting the application.

**Result:** Backend started successfully.

### BUG-04: Frontend-Backend Protocol Mismatch

**Description:**

An HTTPS request to the local HTTP backend produced
ERR_SSL_PROTOCOL_ERROR.

**Resolution:**

Used the correct HTTP backend URL for local development.

**Result:** Frontend-backend connectivity established.

## 6. AI Service Verification

The following terminal tests were performed:

- Missing Gemini API key.
- Valid JSON response parsing.
- Invalid JSON response parsing.

The tests confirmed the behavior of the AI service utilities
under the selected scenarios.

![Missing API key](code0-evidence/08-ai-service-missing-key-test.png)

![JSON validation](code0-evidence/09-ai-json-validation.png)

## 7. Code0-Assisted Testing

Code0 assisted with controller review, validation defect
identification, AI service analysis, and API test generation.

Selected recommendations were independently evaluated through
manual testing.

Detailed development activities are documented in
[CODE0-USAGE.md](CODE0-USAGE.md).

## 8. Testing Summary

| Category | Count |
|---|---:|
| Total documented scenarios | 37 |
| Observed passes | 23 |
| Developer-reported passes | 2 |
| Not executed or independently verified | 12 |

This assessment does not represent exhaustive test coverage.
No automated test suite or comprehensive security testing
was completed.

## 9. Known Limitations

- Gemini AI features depend on external service availability.
- AI-generated recommendations may vary.
- Weekly reports may not fully account for newly created habits.
- Recovery plans may be generated without a broken streak.
- Reorder operations are not protected by a database transaction.
- JWT tokens are stored in browser localStorage.
- Comprehensive automated, concurrency, and security testing
  remain future improvements.

## 10. Conclusion

The application was manually tested across major MERN workflows,
MongoDB operations, AI features, and selected negative scenarios.

Identified defects were investigated and addressed, with
regression verification performed for habit reorder validation.

Remaining limitations and unverified scenarios are documented
transparently.