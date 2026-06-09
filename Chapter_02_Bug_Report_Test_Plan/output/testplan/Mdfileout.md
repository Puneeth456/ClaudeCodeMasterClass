# Test Plan: Restful Booker API — Functional, Security & Performance Validation

## 1. Overview
- **Ticket:** Restful Booker API — Full Test Coverage
- **Type:** Story
- **Priority:** High
- **Prepared by:** QA Team
- **Date:** 2026-06-09
- **System Under Test:** Restful Booker API — https://restful-booker.herokuapp.com
- **Stack:** Spring Boot, MySQL, Flagger (documentation)

---

## 2. Scope

### In Scope
- All CRUD operations: POST (Create), GET (Read), PUT (Update), DELETE (Delete) on booking endpoints
- Authentication and authorization (token-based access)
- Input data validation and boundary value testing
- Error handling and error response structure
- Security: SQL injection, XSS, HTTPS compliance, access control
- Performance under normal and peak load
- Concurrency: simultaneous booking modifications
- Integration between endpoints (e.g., create → read → update → delete flow)
- Rate limiting behavior
- Regression after any bug fix or deployment
- CI/CD pipeline validation
- API documentation accuracy review

### Out of Scope
- UI / frontend testing (API only)
- Third-party payment gateway internals
- Database-level backup/recovery implementation (only functional validation)
- Internationalization (i18n) locale-specific behavior beyond basic ASCII input
- Load testing beyond 2-sprint capacity

---

## 3. Objectives
- Verify all booking CRUD endpoints return correct status codes and response bodies
- Confirm authentication tokens are required for protected endpoints (PUT, DELETE)
- Validate all input fields reject invalid/malformed data with appropriate error codes
- Confirm boundary values for numeric and date fields are handled without crashes
- Verify no sensitive data (passwords, tokens) leaked in error responses
- Confirm API is resilient to concurrent modifications (no race conditions / data corruption)
- Validate API meets response time SLA under normal load
- Ensure regression suite passes after each deployment cycle

---

## 4. Test Approach

- **Test Types:** Functional, Negative, Boundary Value, Security, Performance, Integration, Concurrency, Regression, Exploratory
- **Test Level:** System / API (Integration layer)
- **Test Design Techniques:**
  - Equivalence Class Partitioning
  - Boundary Value Analysis
  - Decision Table Testing
  - State Transition Testing
  - Use Case Testing
  - Error Guessing
  - Exploratory Testing
- **Manual vs Automated:**
  - Manual: exploratory, usability, ad hoc, documentation review
  - Automated: regression, smoke, CRUD functional, boundary, security scanning, load/performance

---

## 5. Test Environment

| Name     | URL                                                        |
|----------|------------------------------------------------------------|
| QA       | https://restful-booker.herokuapp.com/apidoc/index.html     |
| Pre-Prod | https://restful-booker.herokuapp.com/apidoc/index.html     |

- **OS / Browser Matrix:**
  - Windows 10 — Chrome, Firefox, Edge
  - macOS — Safari
  - Android — Chrome (mobile)
  - iOS (iPhone) — Safari (mobile)

- **Dependencies:**
  - Valid auth token (via `/auth` endpoint)
  - Prepopulated test bookings for GET/PUT/DELETE tests
  - Network: HTTPS with valid certificate
  - Tools: JIRA, Postman/Newman, JMeter or k6 (load), OWASP ZAP (security)

---

## 6. Test Cases

### 6.1 Authentication

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-001 | Generate auth token with valid credentials | API accessible | 1. POST `/auth` with `{"username":"admin","password":"password123"}` | 200 OK, body contains `token` string | Functional | High |
| TC-002 | Auth fails with invalid credentials | API accessible | 1. POST `/auth` with wrong password | 200 OK, body contains `{"reason":"Bad credentials"}` | Negative | High |
| TC-003 | Auth fails with missing fields | API accessible | 1. POST `/auth` with empty body `{}` | 200 OK, body contains `reason` field indicating error | Negative | High |

---

### 6.2 Create Booking (POST /booking)

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-004 | Create booking with all valid fields | API accessible | 1. POST `/booking` with valid `firstname`, `lastname`, `totalprice`, `depositpaid`, `bookingdates`, `additionalneeds` | 200/201, response body contains `bookingid` and echoes booking data | Functional | High |
| TC-005 | Create booking missing mandatory field `firstname` | API accessible | 1. POST `/booking` omitting `firstname` | 400 or 500, error message returned | Negative | High |
| TC-006 | Create booking missing mandatory field `bookingdates` | API accessible | 1. POST `/booking` omitting `bookingdates` | 400 or 500, error message returned | Negative | High |
| TC-007 | Create booking with `totalprice` = 0 (boundary min) | API accessible | 1. POST `/booking` with `totalprice: 0` | 200/201, booking created successfully | Boundary | Medium |
| TC-008 | Create booking with `totalprice` = negative value | API accessible | 1. POST `/booking` with `totalprice: -1` | 400, error returned or booking rejected | Boundary | Medium |
| TC-009 | Create booking with `checkin` date = `checkout` date | API accessible | 1. POST `/booking` with same checkin and checkout | 400 or 200 depending on API rules; validate consistency with docs | Boundary | Medium |
| TC-010 | Create booking with `checkin` after `checkout` | API accessible | 1. POST `/booking` with checkin > checkout | 400, error indicating invalid date range | Negative | High |
| TC-011 | Create booking with SQL injection in `firstname` | API accessible | 1. POST `/booking` with `firstname: "' OR 1=1--"` | 400 or booking created literally; no DB error exposed | Security | High |
| TC-012 | Create booking with XSS payload in `additionalneeds` | API accessible | 1. POST `/booking` with `additionalneeds: "<script>alert(1)</script>"` | Value stored/returned as literal string, not executed | Security | High |
| TC-013 | Create booking with extremely long `firstname` (>500 chars) | API accessible | 1. POST `/booking` with 500-char string in `firstname` | 400 or graceful truncation; no 500 server error | Boundary | Medium |

---

### 6.3 Get Booking (GET /booking / GET /booking/:id)

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-014 | Get all booking IDs | API accessible | 1. GET `/booking` | 200 OK, JSON array of `bookingid` objects | Functional | High |
| TC-015 | Get booking by valid ID | Booking TC-004 created | 1. GET `/booking/{id}` with valid `bookingid` | 200 OK, correct booking data returned | Functional | High |
| TC-016 | Get booking by non-existent ID | API accessible | 1. GET `/booking/999999` | 404 Not Found | Negative | High |
| TC-017 | Get booking by invalid ID format (string) | API accessible | 1. GET `/booking/abc` | 404 or 400, no server crash | Negative | Medium |
| TC-018 | Filter bookings by firstname | Bookings exist | 1. GET `/booking?firstname=John` | 200, filtered list returned | Functional | Medium |
| TC-019 | Filter bookings by checkin date | Bookings exist | 1. GET `/booking?checkin=2024-01-01` | 200, bookings with checkin >= date returned | Functional | Medium |
| TC-020 | Filter with non-matching criteria | API accessible | 1. GET `/booking?firstname=ZZZNOMATCH` | 200, empty array `[]` | Negative | Low |

---

### 6.4 Update Booking (PUT /booking/:id)

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-021 | Full update booking with valid token | Booking exists, token obtained | 1. PUT `/booking/{id}` with `Cookie: token=<token>` and full valid body | 200 OK, updated booking returned | Functional | High |
| TC-022 | Full update booking without auth token | Booking exists | 1. PUT `/booking/{id}` with no auth header | 403 Forbidden | Functional | High |
| TC-023 | Full update with invalid/expired token | Booking exists | 1. PUT `/booking/{id}` with `Cookie: token=INVALID` | 403 Forbidden | Negative | High |
| TC-024 | Partial update booking (PATCH) with valid token | Booking exists, token obtained | 1. PATCH `/booking/{id}` with only `firstname` changed | 200 OK, only patched field changed | Functional | Medium |
| TC-025 | Update non-existent booking ID | Token obtained | 1. PUT `/booking/999999` with valid token and body | 404 Not Found | Negative | High |
| TC-026 | Update with `checkin` after `checkout` | Booking exists, token obtained | 1. PUT `/booking/{id}` with invalid date range | 400, error message returned | Negative | Medium |

---

### 6.5 Delete Booking (DELETE /booking/:id)

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-027 | Delete booking with valid token | Booking exists, token obtained | 1. DELETE `/booking/{id}` with `Cookie: token=<token>` | 201 Created (API returns 201 on delete) | Functional | High |
| TC-028 | Verify booking deleted — GET after DELETE | TC-027 passed | 1. GET `/booking/{id}` for deleted booking | 404 Not Found | Functional | High |
| TC-029 | Delete booking without auth token | Booking exists | 1. DELETE `/booking/{id}` with no auth | 403 Forbidden | Functional | High |
| TC-030 | Delete non-existent booking | Token obtained | 1. DELETE `/booking/999999` with valid token | 404 Not Found | Negative | Medium |
| TC-031 | Delete already-deleted booking | TC-027 passed | 1. DELETE same `bookingid` again | 404 Not Found | Negative | Medium |

---

### 6.6 End-to-End Flow

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-032 | Full CRUD lifecycle | API accessible | 1. POST `/auth` → get token<br>2. POST `/booking` → get id<br>3. GET `/booking/{id}` → verify<br>4. PUT `/booking/{id}` → update<br>5. GET `/booking/{id}` → verify update<br>6. DELETE `/booking/{id}`<br>7. GET `/booking/{id}` → verify 404 | Each step returns expected result in sequence | Integration | High |

---

### 6.7 Performance & Concurrency

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-033 | Response time for GET all bookings under normal load | API accessible | 1. Send 1 request, measure response time | Response < 2s | Performance | Medium |
| TC-034 | 50 concurrent POST booking requests | API accessible, JMeter/k6 configured | 1. Send 50 concurrent POST `/booking` requests | All return 200/201, no 500 errors, no duplicate IDs | Concurrency | Medium |
| TC-035 | Concurrent PUT on same booking ID | Booking exists, token obtained | 1. Send 10 simultaneous PUT requests to same ID with different data | Last-write-wins or conflict handling; no data corruption | Concurrency | High |
| TC-036 | API under peak load (200 concurrent users) | Load tool configured | 1. Ramp to 200 concurrent users performing mixed CRUD | <5% error rate, avg response < 3s | Performance | Medium |

---

### 6.8 Security

| TC ID  | Title | Preconditions | Steps | Expected Result | Type | Priority |
|--------|-------|---------------|-------|-----------------|------|----------|
| TC-037 | API enforces HTTPS only | Network access | 1. Send request over HTTP (port 80) | Redirect to HTTPS or connection refused | Security | High |
| TC-038 | No sensitive data in error responses | API accessible | 1. Send malformed requests, inspect all error responses | No stack traces, DB errors, or token values exposed | Security | High |
| TC-039 | Rate limiting enforced | API accessible | 1. Send 100 rapid requests in quick succession | 429 Too Many Requests after threshold | Security | Medium |
| TC-040 | Authorization: user cannot delete another user's booking | Two bookings, two tokens | 1. Create booking A with token A<br>2. Attempt DELETE with token B | 403 Forbidden | Security | High |

---

## 7. Entry Criteria
- [ ] All CRUD API endpoints deployed to QA environment
- [ ] QA environment stable and accessible at target URL
- [ ] Auth endpoint functional (smoke test passed)
- [ ] Test data (seed bookings) prepared
- [ ] Auth tokens generated and available for test execution
- [ ] Test cases reviewed and signed off by client/stakeholder
- [ ] JIRA project configured for defect logging

---

## 8. Exit Criteria
- [ ] All High/Critical test cases (TC-001 to TC-032, TC-037–TC-040) passed
- [ ] Zero open P1/P2 defects
- [ ] Performance test: <5% error rate under peak load
- [ ] Regression suite passed after final build
- [ ] Test Summary Report submitted and approved
- [ ] Defect report shared with development team

---

## 9. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Restful Booker hosted on Heroku — may have cold-start latency | Medium | High | Warm up environment before test run; use Pre-Prod for load tests |
| Auth token expiry mid-test run | Medium | High | Auto-refresh token logic in test scripts |
| Concurrent test pollution (shared state in public test env) | High | High | Use unique test data per run; clean up after each test |
| Resource non-availability (team member unavailable) | Medium | Medium | Backup resource plan per defect POC matrix (Devesh/Sonal/Prajeeth) |
| Less time for testing (sprint constraints) | Medium | High | Prioritize High/Critical TCs first; defer Low to regression sprint |
| Build URL not working | Low | High | Team works on test case creation or automation while build is restored |
| API documentation out of sync with implementation | Medium | Medium | Documentation review (TC scope item) run at test plan start |

---

## 10. Defect Management

- Log all defects in **JIRA**
- Link each defect to this test plan ticket
- Assign by component:

| Component | POC |
|-----------|-----|
| Frontend | Devesh |
| Backend | Sonal |
| DevOps | Prajeeth |

- **Severity Levels:**
  - **Critical:** API down, data loss, auth bypass
  - **High:** Wrong data returned, security vulnerability, CRUD operation fails
  - **Medium:** Incorrect error codes, performance degradation
  - **Low:** Documentation mismatch, minor UX issues

- **Process:** New → Assigned → In Fix → Retest → Closed
- **EOD Status Email:** Defect count, severity breakdown, and blockers sent to dev management daily during active test cycle

---

## 11. Test Schedule

| Task | Duration |
|------|----------|
| Test Plan Creation | Sprint 1 — Week 1 |
| Test Case Creation | Sprint 1 — Week 1–2 |
| Test Case Execution | Sprint 1–2 |
| Defect Reporting & Retesting | Sprint 2 |
| Summary Report Submission | Sprint 2 — End |

Total: **2 Sprints**

---

## 12. Test Deliverables

- Test Plan (this document)
- Test Scenarios document
- Test Cases document (TC-001 to TC-040+)
- Defect Reports (JIRA)
- Test Execution Report
- Test Summary Report

All documents require **client sign-off** before proceeding to next phase.

---

## 13. Tools

| Tool | Purpose |
|------|---------|
| JIRA | Bug tracking, test management |
| Postman / Newman | API functional test execution |
| JMeter / k6 | Load and performance testing |
| OWASP ZAP | Security scanning |
| Mind map tool | Test scenario visualization |
| Snipping tool | Screenshot capture for defects |
| Word / Excel | Documentation and reporting |

---

## 14. Approvals

The following documents require client approval before advancing:
- [ ] Test Plan
- [ ] Test Scenarios
- [ ] Test Cases
- [ ] Test Reports

> Testing proceeds to the next phase **only after explicit approval** of each deliverable.
