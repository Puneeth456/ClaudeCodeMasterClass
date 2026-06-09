# Test Plan: SCRUM-2 — Restful Booker API Test Plan (Tota-1)

## 1. Overview
- **Ticket:** SCRUM-2 — Tota-1
- **Project:** Jaanu (SCRUM)
- **Type:** Task
- **Status:** In Progress
- **Priority:** Not specified
- **Sprint:** SCRUM Sprint 0 (Active — ends 2026-06-23)
- **Due Date:** 2026-06-19
- **Reporter:** Puneeth Gowda B S
- **Assignee:** Unassigned
- **Prepared by:** QA Team
- **Date:** 2026-06-09
- **Source:** Jira attachment — `Test Plan - Template.docx` (SCRUM-2)
- **System Under Test:** Restful Booker API — https://restful-booker.herokuapp.com
- **Stack:** Spring Boot, MySQL, Flagger (documentation)
- **Subtasks:** SCRUM-4 — Subtask 2.1 (To Do)

---

## 2. Scope

### In Scope
- All CRUD operations: POST (Create Booking), GET (Read Booking), PUT (Update Booking), DELETE (Delete Booking)
- Token-based authentication and authorization (`/auth` endpoint)
- Input data validation — invalid characters, missing mandatory fields, wrong data types
- Boundary value testing for all numeric and date fields
- Error handling — correct HTTP status codes and error message structure
- Security: SQL injection, XSS, HTTPS-only enforcement, access control
- Performance testing under normal and peak concurrent loads
- Concurrency: simultaneous booking create/update/delete
- Integration between CRUD endpoints (end-to-end booking lifecycle)
- Rate limiting adherence
- Regression testing after fixes or new deployments
- CI/CD pipeline validation
- API documentation accuracy review

### Out of Scope
- Frontend/UI testing (API-level only)
- Third-party payment processing internals
- Database-level backup/restore procedures (functional validation only)
- Locale-specific internationalization beyond standard input characters
- Load testing beyond 2-sprint team capacity

---

## 3. Objectives
- Verify all booking CRUD endpoints return correct HTTP status codes and response payloads
- Confirm `/auth` token generation works with valid credentials and rejects invalid ones
- Confirm PUT and DELETE endpoints enforce token-based authorization (403 without valid token)
- Validate all input fields reject malformed/missing data with correct error responses
- Verify boundary values (min/max price, same-day checkin/checkout, date ordering) behave correctly
- Confirm no sensitive data (tokens, stack traces, DB errors) appears in any error response
- Verify API handles concurrent modifications without data corruption or race conditions
- Confirm API meets response time SLA under normal load (<2s) and degraded performance under peak is bounded
- Ensure full regression suite passes after each sprint deployment

---

## 4. Test Approach

- **Test Types:** Functional, Negative/Error, Boundary Value, Security, Performance, Concurrency, Integration, Regression, Smoke, Exploratory
- **Test Level:** System / API Integration
- **Test Design Techniques:**
  - Equivalence Class Partitioning
  - Boundary Value Analysis
  - Decision Table Testing
  - State Transition Testing
  - Use Case Testing
  - Error Guessing
  - Exploratory Testing
- **Manual vs Automated:**
  - **Automated:** Smoke, regression, CRUD functional, boundary, security scanning (OWASP ZAP), load/performance (JMeter/k6), CI/CD pipeline tests
  - **Manual:** Exploratory, usability, ad hoc, documentation review, concurrency edge cases

---

## 5. Test Environment

| Name     | URL                                                          |
|----------|--------------------------------------------------------------|
| QA       | https://restful-booker.herokuapp.com/apidoc/index.html       |
| Pre-Prod | https://restful-booker.herokuapp.com/apidoc/index.html       |

**OS / Browser Matrix:**
| OS | Browsers |
|----|---------|
| Windows 10 | Chrome, Firefox, Edge |
| macOS | Safari |
| Android | Chrome (mobile) |
| iOS (iPhone) | Safari (mobile) |

**Dependencies:**
- Valid auth token generated via POST `/auth`
- Pre-seeded booking records for GET/PUT/DELETE tests
- HTTPS with valid certificate
- Network: Wi-Fi / wired for functional; controlled bandwidth for load tests

**Tools:**
| Tool | Purpose |
|------|---------|
| Postman / Newman | API functional test execution |
| JMeter / k6 | Load and performance testing |
| OWASP ZAP | Security vulnerability scanning |
| JIRA | Bug tracking (project: SCRUM) |
| Mind map tool | Test scenario visualization |
| Snipping tool | Screenshot capture |
| Word / Excel | Documentation and reporting |

---

## 6. Test Cases

### 6.1 Authentication — POST /auth

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-001 | Generate token with valid credentials | API accessible | 1. POST `/auth` with `{"username":"admin","password":"password123"}` | 200 OK; response body contains `"token"` string | Functional | High |
| TC-002 | Auth rejected with wrong password | API accessible | 1. POST `/auth` with `{"username":"admin","password":"wrong"}` | 200 OK; body contains `{"reason":"Bad credentials"}` | Negative | High |
| TC-003 | Auth rejected with empty body | API accessible | 1. POST `/auth` with `{}` | 200 OK; body contains `reason` error field | Negative | High |
| TC-004 | Auth rejected with missing username field | API accessible | 1. POST `/auth` with `{"password":"password123"}` only | 200 OK; body contains error reason | Negative | Medium |

---

### 6.2 Create Booking — POST /booking

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-005 | Create booking with all valid fields | API accessible | 1. POST `/booking` with valid `firstname`, `lastname`, `totalprice`, `depositpaid`, `bookingdates.checkin`, `bookingdates.checkout`, `additionalneeds` | 200/201; response contains `bookingid` (integer) and echoes all input fields | Functional | High |
| TC-006 | Create booking missing `firstname` | API accessible | 1. POST `/booking` without `firstname` | 400 or 500; error response returned, no booking created | Negative | High |
| TC-007 | Create booking missing `bookingdates` | API accessible | 1. POST `/booking` without `bookingdates` object | 400 or 500; error response returned | Negative | High |
| TC-008 | Create booking with `totalprice` = 0 (min boundary) | API accessible | 1. POST `/booking` with `"totalprice": 0` | 200/201; booking created with price 0 | Boundary | Medium |
| TC-009 | Create booking with `totalprice` = negative value | API accessible | 1. POST `/booking` with `"totalprice": -1` | 400; error returned or booking rejected | Boundary | Medium |
| TC-010 | Create booking with `checkin` == `checkout` (same day) | API accessible | 1. POST `/booking` with identical checkin and checkout dates | Consistent behavior per API contract; no 500 error | Boundary | Medium |
| TC-011 | Create booking with `checkin` after `checkout` | API accessible | 1. POST `/booking` with checkin date > checkout date | 400; error indicating invalid date range | Negative | High |
| TC-012 | Create booking with SQL injection in `firstname` | API accessible | 1. POST `/booking` with `"firstname": "' OR 1=1--"` | 400 or booking stored literally; no DB error or stack trace exposed | Security | High |
| TC-013 | Create booking with XSS payload in `additionalneeds` | API accessible | 1. POST `/booking` with `"additionalneeds": "<script>alert(1)</script>"` | Value returned as literal string; no script execution | Security | High |
| TC-014 | Create booking with `firstname` > 500 characters | API accessible | 1. POST `/booking` with 501-char string in `firstname` | 400 or graceful handling; no 500 server error | Boundary | Medium |

---

### 6.3 Read Booking — GET /booking and GET /booking/:id

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-015 | Get all booking IDs | Bookings exist | 1. GET `/booking` | 200 OK; JSON array of `{"bookingid": N}` objects | Functional | High |
| TC-016 | Get booking by valid ID | TC-005 booking exists | 1. GET `/booking/{bookingid}` with valid ID | 200 OK; correct booking data returned with all fields | Functional | High |
| TC-017 | Get booking with non-existent ID | API accessible | 1. GET `/booking/999999` | 404 Not Found | Negative | High |
| TC-018 | Get booking with non-numeric ID | API accessible | 1. GET `/booking/abc` | 404 or 400; no 500 error | Negative | Medium |
| TC-019 | Filter bookings by `firstname` | Bookings with that name exist | 1. GET `/booking?firstname=John` | 200; filtered list containing only matching bookings | Functional | Medium |
| TC-020 | Filter bookings by `checkin` date | Bookings with that date exist | 1. GET `/booking?checkin=2024-01-01` | 200; bookings with checkin on or after date returned | Functional | Medium |
| TC-021 | Filter with no-match criteria | API accessible | 1. GET `/booking?firstname=XYZNOTEXIST` | 200; empty array `[]` returned | Negative | Low |

---

### 6.4 Update Booking — PUT /booking/:id and PATCH /booking/:id

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-022 | Full update booking with valid token (PUT) | Booking exists; valid token obtained | 1. PUT `/booking/{id}` with `Cookie: token=<token>` and full valid body | 200 OK; response echoes updated booking data | Functional | High |
| TC-023 | PUT without auth token | Booking exists | 1. PUT `/booking/{id}` with no auth header or cookie | 403 Forbidden | Functional | High |
| TC-024 | PUT with expired/invalid token | Booking exists | 1. PUT `/booking/{id}` with `Cookie: token=INVALID123` | 403 Forbidden | Negative | High |
| TC-025 | Partial update (PATCH) with valid token | Booking exists; valid token obtained | 1. PATCH `/booking/{id}` with only `{"firstname": "Updated"}` | 200 OK; only `firstname` changed, other fields unchanged | Functional | Medium |
| TC-026 | PUT non-existent booking ID | Valid token obtained | 1. PUT `/booking/999999` with valid token and full body | 404 Not Found | Negative | High |
| TC-027 | PUT with invalid date range | Booking exists; valid token | 1. PUT `/booking/{id}` with `checkin` > `checkout` | 400; error message returned | Negative | Medium |

---

### 6.5 Delete Booking — DELETE /booking/:id

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-028 | Delete booking with valid token | Booking exists; valid token obtained | 1. DELETE `/booking/{id}` with `Cookie: token=<token>` | 201 Created (Restful Booker returns 201 on delete) | Functional | High |
| TC-029 | Verify booking removed after DELETE | TC-028 passed | 1. GET `/booking/{id}` for just-deleted booking | 404 Not Found | Functional | High |
| TC-030 | Delete without auth token | Booking exists | 1. DELETE `/booking/{id}` with no auth | 403 Forbidden | Functional | High |
| TC-031 | Delete non-existent booking ID | Valid token obtained | 1. DELETE `/booking/999999` with valid token | 404 Not Found | Negative | Medium |
| TC-032 | Delete already-deleted booking (idempotency) | TC-028 passed | 1. DELETE same `bookingid` again with valid token | 404 Not Found | Negative | Medium |

---

### 6.6 End-to-End Lifecycle

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-033 | Full CRUD lifecycle for single booking | API accessible | 1. POST `/auth` → capture token<br>2. POST `/booking` → capture `bookingid`<br>3. GET `/booking/{id}` → verify created data<br>4. PUT `/booking/{id}` with token → update fields<br>5. GET `/booking/{id}` → verify updated data<br>6. DELETE `/booking/{id}` with token<br>7. GET `/booking/{id}` → verify 404 | Each step returns expected result; final GET returns 404 | Integration | High |

---

### 6.7 Performance & Concurrency

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-034 | Single GET /booking response time | API accessible | 1. Send 1 GET request; measure response time | Response received in < 2 seconds | Performance | Medium |
| TC-035 | 50 concurrent POST /booking requests | JMeter/k6 configured | 1. Send 50 simultaneous POST `/booking` requests | All return 200/201; no duplicate `bookingid` values; no 500 errors | Concurrency | Medium |
| TC-036 | Concurrent PUT on same booking ID | Booking exists; token obtained | 1. Send 10 simultaneous PUT requests to same `bookingid` with different data | Last-write-wins or conflict handling; no data corruption or missing fields | Concurrency | High |
| TC-037 | Peak load — 200 concurrent mixed CRUD users | Load tool configured | 1. Ramp to 200 concurrent users performing mixed GET/POST/PUT/DELETE | Error rate < 5%; average response time < 3 seconds | Performance | Medium |

---

### 6.8 Security

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-038 | API enforces HTTPS | Network access | 1. Attempt HTTP request to port 80 | Redirect to HTTPS or connection refused; no data over plain HTTP | Security | High |
| TC-039 | No sensitive data in error responses | API accessible | 1. Send 5 malformed requests of different types; inspect all responses | No stack traces, DB schema info, auth tokens, or internal paths in any error body | Security | High |
| TC-040 | Rate limiting enforced | API accessible | 1. Send 150 rapid sequential requests to same endpoint within 60 seconds | 429 Too Many Requests returned after threshold is exceeded | Security | Medium |
| TC-041 | Token from user A cannot delete user B's booking | Two bookings; two tokens | 1. Create booking A with token A<br>2. Attempt DELETE `/booking/{A_id}` using token B | 403 Forbidden; booking A not deleted | Security | High |

---

## 7. Entry Criteria
- [ ] All CRUD API endpoints deployed to QA environment
- [ ] QA environment accessible at target URL and returning 200 on `/booking`
- [ ] POST `/auth` smoke test passes (token returned)
- [ ] Seed test data (existing bookings) prepared for GET/PUT/DELETE tests
- [ ] Valid auth tokens generated and available for test execution
- [ ] SCRUM-2 test cases signed off by Puneeth Gowda B S
- [ ] JIRA project SCRUM configured for defect logging and linked to this ticket

---

## 8. Exit Criteria
- [ ] All TC-001 through TC-041 High/Critical priority cases passed
- [ ] Zero open P1/P2 defects linked to SCRUM-2
- [ ] Performance test: error rate < 5% under 200 concurrent users
- [ ] Regression suite passed on final sprint build
- [ ] SCRUM-4 (Subtask 2.1) completed and verified
- [ ] Test Summary Report submitted and approved
- [ ] All deliverables approved by client before sprint close (2026-06-23)

---

## 9. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Restful Booker on Heroku — cold-start latency skews perf tests | Medium | High | Warm up environment with 5 warm-up requests before each performance test run |
| Auth token expires mid-test run | Medium | High | Auto-refresh token logic in all automated test scripts |
| Shared public test environment — data pollution from other users | High | High | Use unique identifiable prefixes per run; clean up after each test |
| Non-availability of resource | Medium | Medium | Backup resource plan per POC matrix (Devesh/Sonal/Prajeeth) |
| Sprint deadline pressure (due 2026-06-19, sprint ends 2026-06-23) | Medium | High | Prioritize High/Critical TCs first; defer Low-priority to regression sprint |
| Build URL not working | Low | High | Team switches to test case creation or automation work until resolved |
| API documentation out of sync with implementation | Medium | Medium | Documentation review executed at test plan kickoff, not after TC execution |

---

## 10. Defect Management

Log all defects in **JIRA** under project **SCRUM**, linked to **SCRUM-2**.

**Component POC Matrix (from ticket):**

| Component | POC |
|-----------|-----|
| Frontend | Devesh |
| Backend | Sonal |
| DevOps | Prajeeth |

**Severity Levels:**
- **Critical:** API down, data loss, auth bypass, security breach
- **High:** Wrong data returned, CRUD operation failure, 500 errors
- **Medium:** Incorrect error codes, minor performance degradation
- **Low:** Documentation mismatch, cosmetic response formatting

**Defect Lifecycle:** New → Assigned → In Fix → Retest → Closed

**Reporting:** EOD status email to dev management with defect count, severity breakdown, and blockers — sent daily during active test execution.

---

## 11. Test Schedule

| Task | Target Dates |
|------|-------------|
| Test Plan Creation | Sprint 0 — Week 1 (by 2026-06-09) |
| Test Case Creation | Sprint 0 — Week 1–2 |
| Test Case Execution | Sprint 0 — Week 2 (by 2026-06-19 due date) |
| Defect Reporting & Retesting | Sprint 0 — Week 2 through sprint end |
| Summary Report Submission | By 2026-06-23 (sprint close) |

**Total duration: 2 Sprints**

---

## 12. Test Deliverables

| Deliverable | Status |
|-------------|--------|
| Test Plan (this document) | In Progress |
| Test Scenarios document | Pending |
| Test Cases document (TC-001 to TC-041) | Pending |
| Defect Reports (JIRA — SCRUM project) | Ongoing |
| Test Execution Report | Pending |
| Test Summary Report | Pending |

> All documents require **client approval** before advancing to next phase.

---

## 13. Approvals

- [ ] Test Plan — approved by client
- [ ] Test Scenarios — approved by client
- [ ] Test Cases — approved by client
- [ ] Test Reports — approved by client

Testing proceeds to next phase **only after explicit approval** of each deliverable.

---

*Generated from Jira ticket SCRUM-2 (attachment: Test Plan - Template.docx) — Project Jaanu — 2026-06-09*
