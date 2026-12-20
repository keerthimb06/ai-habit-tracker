# AI Habit Tracker - Testing Documentation

**Developer:** Keerthi M B

## 1. Testing Objective

The objective of testing is to verify application functionality,
API reliability, authentication, database operations, frontend
integration, and AI-generated responses.

## 2. Testing Environment

| Component | Environment |
|-----------|-------------|
| Operating System | Windows |
| Frontend | React.js and Vite |
| Backend | Node.js and Express.js |
| Database | MongoDB Atlas |
| API Testing Tool | Postman |
| AI Service | Google Gemini AI |
| Development Tool | Visual Studio Code |
| AI Development Assistant | Code0 |

## 3. Testing Approach

- Functional testing
- REST API testing
- Authentication testing
- Database integration testing
- Negative testing
- Frontend integration testing
- AI response validation
- Manual end-to-end testing

## 4. Test Cases

| ID | Test Scenario | Expected Result | Actual Result | Status |
|----|---------------|-----------------|---------------|--------|
| TC-01 | Backend health check | API returns healthy status | Status returned as ok | Pass |
| TC-02 | Register valid user | User account created | Registration successful | Pass |
| TC-03 | Login with valid credentials | JWT token returned | Authentication successful | Pass |
| TC-04 | Retrieve current user | Authenticated user returned | User details retrieved | Pass |
| TC-05 | Create habit | Habit saved in database | Python habit created | Pass |
| TC-06 | Mark habit complete | Completion record created | Completion recorded | Pass |
| TC-07 | Weekly AI report | Personalized report generated | Correct completion count returned | Pass |
| TC-08 | AI habit suggestions | Structured suggestions returned | Four AI-generated suggestions returned | Pass |
| TC-09 | AI recovery plan | Three-day recovery plan returned | Personalized plan generated | Pass |
| TC-10 | AI chat analysis | Answer based on habit data | Correct completion count and weekday returned | Pass |
| TC-11 | Morning motivation | Personalized message returned | Today's completion recognized | Pass |
| TC-12 | Frontend connectivity | Backend accessible from browser | Health response received | Pass |
| TC-13 | Login from frontend | Dashboard displayed | Not yet tested | Pending |
| TC-14 | Register from frontend | Account created | Not yet tested | Pending |
| TC-15 | Update habit from frontend | Habit updated | Not yet tested | Pending |
| TC-16 | Delete habit from frontend | Habit removed | Not yet tested | Pending |
| TC-17 | Archive habit | Habit archived | Not yet verified | Pending |
| TC-18 | Unmark habit completion | Completion removed | Not yet verified | Pending |
| TC-19 | Heatmap visualization | Correct activity displayed | Not yet verified | Pending |
| TC-20 | Dashboard statistics | Correct statistics displayed | Not yet verified | Pending |
| TC-21 | Incorrect password | Authentication rejected | Not yet tested | Pending |
| TC-22 | Missing JWT token | Unauthorized response | Not yet tested | Pending |
| TC-23 | Invalid habit data | Validation error returned | Not yet tested | Pending |
| TC-24 | Nonexistent habit ID | Appropriate error returned | Not yet tested | Pending |
| TC-25 | Cross-user habit access | Access denied | Not yet tested | Pending |
| TC-26 | Duplicate email registration | Registration rejected | Not yet tested | Pending |
| TC-27 | Frontend logout | Session removed | Not yet tested | Pending |
| TC-28 | Frontend AI integration | AI response displayed | Not yet tested | Pending |
| TC-29 | Refresh authenticated page | Session handled correctly | Not yet tested | Pending |
| TC-30 | Missing Gemini API key | Graceful error or fallback response | Not yet tested | Pending |

## 5. Issues Identified and Resolved

### BUG-01: Backend Port Conflict

- Error: EADDRINUSE on port 8000.
- Cause: Another backend process was occupying the port.
- Resolution: Identified the process using netstat, terminated
  the conflicting Node.js process, and restarted the server.
- Status: Resolved.

### BUG-02: Duplicate Frontend Server

- Error: Vite command-lock detected an existing development process.
- Cause: Multiple attempts to start the same frontend server.
- Resolution: Identified the existing Node.js process and avoided
  running duplicate development servers.
- Status: Resolved.

### BUG-03: HTTP/HTTPS Protocol Mismatch

- Error: ERR_SSL_PROTOCOL_ERROR.
- Cause: HTTPS was used to access the local HTTP backend.
- Resolution: Corrected the request URL to use HTTP.
- Verification: Backend health response received successfully.
- Status: Resolved.

## 6. AI Response Validation

The AI-generated responses were validated against existing habit data.

| Feature | Observed Result |
|---------|-----------------|
| Weekly report | Correctly identified one completion out of seven days |
| Habit suggestions | Generated four personalized suggestions |
| Recovery plan | Generated a structured three-day plan |
| Chat analysis | Correctly identified one completion on Sunday |
| Morning motivation | Recognized that today's habit was completed |

## 7. Known Limitations

- Weekly report calculations may not account for the creation
  date of newly registered habits.
- Recovery plans can be generated without a broken streak.
- AI-generated recommendations may vary.
- Gemini API availability affects AI functionality.
- Authentication tokens are stored in localStorage.
- Full automated and production security testing is not completed.

## 8. Code0-Assisted Testing

Code0-assisted testing activities are documented separately in:

[Code0 Development Experience](CODE0-USAGE.md)

The OpenRouter provider limit temporarily blocked additional
Code0-assisted development activities.

Independent manual testing continued using Postman and browser
developer tools.

Only completed and independently verified Code0 activities
will be recorded as successful.

## 9. Test Evidence

Application screenshots and supporting test evidence are
maintained in the following directories:

- screenshots/
- code0-evidence/

## 10. Current Test Summary

- Total planned test cases: 30
- Passed: 12
- Pending verification: 18
- Failed confirmed functionality tests: 0

## 11. Conclusion

The core backend functionality, Gemini AI integration, and basic
frontend-backend communication have been verified successfully.

Additional frontend, negative, security, and integration testing
is required before final submission.

The application provides a functional foundation for habit
management, progress monitoring, and personalized AI assistance.