# Test Plan: Restful Booker API — Functional, Performance & Security Validation

## 1. Overview

| Field | Value |
|-------|-------|
| **Ticket** | Restful Booker API Test Plan |
| **Type** | Test Plan |
| **Priority** | High |
| **Application URL** | https://restful-booker.herokuapp.com |
| **API Docs** | https://restful-booker.herokuapp.com/apidoc/index.html |
| **Prepared by** | QA Team |
| **Date** | 2026-06-09 |
| **Stack** | Spring Boot, MySQL |
| **Defect Tool** | JIRA |

---

## 2. Scope

### In Scope

- All CRUD operations: Create Booking (POST), Get Booking (GET), Update Booking (PUT/PATCH), Delete Booking (DELETE)
- Authentication/Authorization endpoints (token creation, protected endpoint access)
- Data validation — input field types, mandatory fields, boundary values
- Error handling — invalid requests, malformed payloads, missing auth tokens
- Security — SQL injection, XSS, HTTPS compliance, access control
- Performance — response time under normal and peak load
- Load testing — concurrent user simulation
- Rate limiting — abuse prevention checks
- Regression — after bug fixes or API updates
- Integration — data consistency across related endpoints
- CI/CD pipeline validation

### Out of Scope

- Frontend/UI testing (API-only scope)
- Third-party payment integrations (not present in Restful Booker)
- Database-level backup/recovery procedures (infrastructure team responsibility)
- Internationalization (i18n) beyond basic field validation
- Mobile app testing (API consumed directly, not via mobile app)

---

## 3. Objectives

- Verify all API endpoints conform to published API documentation
- Validate correct HTTP status codes and response bodies for all CRUD operations
- Confirm authentication tokens are required and enforced for protected endpoints
- Ensure invalid/malformed input is rejected with descriptive error messages
- Verify no sensitive data (credentials, PII) is leaked in error responses
- Confirm API is free from common security vulnerabilities (SQLi, XSS)
- Measure API response time meets acceptable thresholds under normal and peak load
- Validate rate-limiting rules are enforced
- Ensure regression suite passes after each deployment

---

## 4. Test Approach

| Attribute | Detail |
|-----------|--------|
| **Test Types** | Functional, Data Validation, Error Handling, Security, Performance, Load, Integration, Regression, Boundary, Concurrency, Ad Hoc |
| **Test Level** | System / Integration / API |
| **Manual vs Automated** | Smoke, Sanity, Exploratory → Manual; Regression, Load, Performance → Automated |
| **Design Techniques** | Equivalence Class Partition, Boundary Value Analysis, Decision Table, State Transition, Use Case, Error Guessing, Exploratory |

**Testing Phases:**

1. **Smoke Testing** — verify critical endpoints are reachable; reject build on failure
2. **Functional Testing** — full CRUD coverage once stable build confirmed
3. **Regression Testing** — re-run after every fix/update
4. **Performance/Load Testing** — concurrent request simulation
5. **Security Testing** — vulnerability scans and manual checks
6. **Exploratory Testing** — ad hoc sessions alongside scripted execution

**Best Practices Applied:**
- Context Driven Testing
- Shift Left Testing — start from dev stages, not just stable build
- End-to-End Flow Testing — multi-endpoint user journey scenarios

---

## 5. Test Environment

| Name | URL |
|------|-----|
| QA | https://restful-booker.herokuapp.com/apidoc/index.html |
| Pre-Prod | https://restful-booker.herokuapp.com/apidoc/index.html |

**Platforms & Browsers:**

| OS | Browser |
|----|---------|
| Windows 10 | Chrome, Firefox, Edge |
| macOS | Safari |
| Android | Chrome |
| iOS (iPhone) | Safari |

**Network:** Wi-Fi, Wired, Cellular (for compatibility checks)

**Dependencies:**
- Valid auth token (obtain via `POST /auth`)
- Test booking data (pre-created bookings for GET/PUT/DELETE tests)
- JIRA access for defect logging
- Load testing tool (e.g., JMeter or k6)

---

## 6. Test Cases

### Authentication

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-001 | Generate valid auth token | API is reachable | 1. POST `/auth` with valid `username` and `password`<br>2. Inspect response | HTTP 200, response body contains `token` string | Functional | High |
| TC-002 | Auth with invalid credentials | API is reachable | 1. POST `/auth` with wrong `username`/`password`<br>2. Inspect response | HTTP 200 with body `{"reason": "Bad credentials"}` | Negative | High |
| TC-003 | Auth with missing fields | API is reachable | 1. POST `/auth` with empty body<br>2. Inspect response | HTTP 400 or error body indicating missing fields | Negative | Medium |

---

### Create Booking — POST /booking

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-004 | Create booking with all valid fields | API reachable | 1. POST `/booking` with valid JSON: firstname, lastname, totalprice, depositpaid, bookingdates, additionalneeds<br>2. Inspect response | HTTP 200, response contains `bookingid` (integer) and echoes booking data | Functional | High |
| TC-005 | Create booking — missing mandatory field `firstname` | API reachable | 1. POST `/booking` omitting `firstname`<br>2. Inspect response | HTTP 400 or error message indicating missing required field | Negative | High |
| TC-006 | Create booking — missing mandatory field `bookingdates` | API reachable | 1. POST `/booking` omitting `bookingdates` object<br>2. Inspect response | HTTP 400 or error response | Negative | High |
| TC-007 | Create booking — `totalprice` as string instead of integer | API reachable | 1. POST `/booking` with `"totalprice": "abc"`<br>2. Inspect response | HTTP 400 or type validation error | Negative | Medium |
| TC-008 | Create booking — checkin date after checkout date | API reachable | 1. POST `/booking` with `checkin: "2026-12-31"`, `checkout: "2026-01-01"`<br>2. Inspect response | HTTP 400 or date validation error | Boundary | High |
| TC-009 | Create booking — `totalprice` = 0 (boundary minimum) | API reachable | 1. POST `/booking` with `"totalprice": 0`<br>2. Inspect response | HTTP 200, booking created with price 0 | Boundary | Medium |
| TC-010 | Create booking — very large `totalprice` value | API reachable | 1. POST `/booking` with `"totalprice": 999999999`<br>2. Inspect response | HTTP 200, booking created; or HTTP 400 if limit enforced | Boundary | Low |
| TC-011 | Create booking — SQL injection in `firstname` | API reachable | 1. POST `/booking` with `"firstname": "' OR '1'='1"`<br>2. Inspect response and verify no DB error leaked | HTTP 200 or 400; no DB stack trace in response | Security | Critical |
| TC-012 | Create booking — XSS payload in `additionalneeds` | API reachable | 1. POST `/booking` with `"additionalneeds": "<script>alert(1)</script>"`<br>2. Retrieve booking and inspect stored value | Value stored as literal string, not executed | Security | Critical |

---

### Get Booking — GET /booking

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-013 | Get all booking IDs | At least one booking exists | 1. GET `/booking`<br>2. Inspect response | HTTP 200, array of `{bookingid}` objects | Functional | High |
| TC-014 | Get booking by valid ID | Booking with known ID exists | 1. GET `/booking/{id}` with valid ID<br>2. Inspect response | HTTP 200, correct booking object returned | Functional | High |
| TC-015 | Get booking by non-existent ID | API reachable | 1. GET `/booking/999999`<br>2. Inspect response | HTTP 404 | Negative | High |
| TC-016 | Get booking by invalid ID (string) | API reachable | 1. GET `/booking/abc`<br>2. Inspect response | HTTP 400 or 404 | Negative | Medium |
| TC-017 | Filter bookings by firstname | Booking with known firstname exists | 1. GET `/booking?firstname=John`<br>2. Inspect response | HTTP 200, only bookings with matching firstname returned | Functional | Medium |
| TC-018 | Filter bookings by date range | Bookings within date range exist | 1. GET `/booking?checkin=2026-01-01&checkout=2026-12-31`<br>2. Inspect response | HTTP 200, bookings within range returned | Functional | Medium |

---

### Update Booking — PUT /booking/{id}

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-019 | Full update with valid data and auth token | Booking exists; valid token available | 1. PUT `/booking/{id}` with valid full payload and `Cookie: token=<token>` header<br>2. Inspect response | HTTP 200, response reflects updated data | Functional | High |
| TC-020 | Full update without auth token | Booking exists | 1. PUT `/booking/{id}` with valid payload but no auth header<br>2. Inspect response | HTTP 403 | Negative | Critical |
| TC-021 | Full update with invalid token | Booking exists | 1. PUT `/booking/{id}` with `Cookie: token=invalid123`<br>2. Inspect response | HTTP 403 | Negative | Critical |
| TC-022 | Full update with non-existent booking ID | Valid token available | 1. PUT `/booking/999999` with valid payload and token<br>2. Inspect response | HTTP 404 or 405 | Negative | High |
| TC-023 | Partial update (PATCH) — update firstname only | Booking exists; valid token | 1. PATCH `/booking/{id}` with `{"firstname": "UpdatedName"}` and auth<br>2. GET booking and verify | HTTP 200, only firstname changed; other fields unchanged | Functional | High |

---

### Delete Booking — DELETE /booking/{id}

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-024 | Delete booking with valid ID and auth token | Booking exists; valid token | 1. DELETE `/booking/{id}` with `Cookie: token=<token>`<br>2. Inspect response<br>3. GET `/booking/{id}` | HTTP 201 on delete; HTTP 404 on subsequent GET | Functional | High |
| TC-025 | Delete booking without auth token | Booking exists | 1. DELETE `/booking/{id}` with no auth<br>2. Inspect response | HTTP 403 | Negative | Critical |
| TC-026 | Delete non-existent booking | Valid token available | 1. DELETE `/booking/999999` with valid token<br>2. Inspect response | HTTP 404 or 405 | Negative | Medium |
| TC-027 | Delete same booking twice | Booking exists; valid token | 1. DELETE `/booking/{id}` — first call<br>2. DELETE `/booking/{id}` — second call<br>3. Inspect second response | Second call returns HTTP 404 or 405 | Negative | Medium |

---

### Error Handling

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-028 | Malformed JSON body on POST | API reachable | 1. POST `/booking` with `Content-Type: application/json` but body `{invalid json`<br>2. Inspect response | HTTP 400; no stack trace or internal error details exposed | Negative | High |
| TC-029 | Unsupported HTTP method on endpoint | API reachable | 1. TRACE `/booking`<br>2. Inspect response | HTTP 405 Method Not Allowed | Negative | Low |
| TC-030 | Missing Content-Type header on POST | API reachable | 1. POST `/booking` without `Content-Type` header<br>2. Inspect response | HTTP 400 or 415 Unsupported Media Type | Negative | Medium |

---

### Concurrency

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-031 | Concurrent booking creation (10 simultaneous POSTs) | API reachable | 1. Fire 10 simultaneous POST `/booking` requests with unique data<br>2. Inspect all responses | All 10 return HTTP 200 with unique `bookingid`; no duplicates | Concurrency | High |
| TC-032 | Concurrent update and delete on same booking | Booking exists; valid token | 1. Simultaneously: PUT `/booking/{id}` and DELETE `/booking/{id}`<br>2. Inspect both responses | One succeeds; other returns appropriate conflict/404 response | Concurrency | High |

---

### Performance / Load

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-033 | Response time — GET /booking under normal load | API reachable | 1. Send 1 GET `/booking` request<br>2. Measure response time | Response time < 2 seconds | Performance | High |
| TC-034 | Load test — 100 concurrent GET requests | API reachable; load tool configured | 1. Simulate 100 concurrent users hitting GET `/booking`<br>2. Measure response times and error rate | >95% requests complete in < 3s; error rate < 1% | Load | High |
| TC-035 | Load test — 50 concurrent POST /booking requests | API reachable; valid payloads ready | 1. Simulate 50 concurrent POST `/booking` requests<br>2. Measure response times | >95% requests complete in < 5s; no 5xx errors | Load | High |

---

### Rate Limiting

| TC ID | Title | Preconditions | Steps | Expected Result | Type | Priority |
|-------|-------|---------------|-------|-----------------|------|----------|
| TC-036 | Exceed rate limit on POST /auth | API reachable | 1. Send 100+ POST `/auth` requests in rapid succession<br>2. Inspect responses after threshold | HTTP 429 Too Many Requests returned after threshold | Rate Limiting | Medium |

---

## 7. Entry Criteria

- [ ] API deployed and accessible in QA environment
- [ ] API documentation reviewed and signed off
- [ ] Test cases reviewed and approved by client/stakeholder
- [ ] Auth token generation verified working
- [ ] JIRA project configured for defect logging
- [ ] Test data (pre-existing bookings) prepared
- [ ] Load testing tool configured

---

## 8. Exit Criteria

- [ ] All High/Critical test cases executed and passed
- [ ] No open P1/P2 (Critical/High) defects
- [ ] Regression suite fully executed and passed
- [ ] Security test cases passed — no Critical/High vulnerabilities open
- [ ] Load test results documented and within acceptable thresholds
- [ ] Test Summary Report submitted and approved

---

## 9. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Resource unavailability (QA team) | Medium | High | Backup resource plan; cross-train team members |
| API environment down / URL not working | Medium | High | Resources work on other tasks (doc review, test case prep) until stable |
| Insufficient time for full test coverage | High | High | Ramp up resources dynamically; prioritize High/Critical cases first |
| API documentation inaccurate or incomplete | Medium | Medium | Raise clarification with dev team (Devesh/Sonal) early; flag gaps |
| Rate limiting blocks automated test runs | Low | Medium | Use staggered request timing in automation; whitelist test IPs |
| Concurrent test data conflicts | Medium | Medium | Use isolated test data per test case; clean up after each run |
| External Heroku hosting instability | Medium | High | Schedule testing during low-traffic windows; retry on transient failures |

---

## 10. Defect Management

**Reporting Tool:** JIRA

| Field | Guideline |
|-------|-----------|
| **Severity** | Critical / High / Medium / Low |
| **Linking** | All defects linked to this test plan ticket |
| **Triage** | Daily defect triage by Test Lead |
| **Communication** | End-of-day status email to dev management with defect count and status |

**POC by Component:**

| Component | Owner |
|-----------|-------|
| Frontend | Devesh |
| Backend | Sonal |
| DevOps | Prajeeth |

**Severity Definitions:**
- **Critical** — API crash, data loss, auth bypass, security vulnerability
- **High** — Core CRUD operation broken, incorrect HTTP status codes
- **Medium** — Non-critical validation failure, minor data mismatch
- **Low** — Documentation discrepancy, cosmetic/response formatting issue

---

## 11. Test Deliverables

| Deliverable | Description |
|-------------|-------------|
| Test Plan | This document |
| Test Scenarios | High-level scenario list per endpoint |
| Test Cases | Detailed cases with steps and expected results |
| Defect Reports | JIRA tickets for all found defects |
| Test Execution Report | Daily execution status |
| Test Summary Report | Final sign-off document with pass/fail metrics |

---

## 12. Test Schedule

| Task | Duration |
|------|----------|
| Test Plan Creation | Sprint 1 — Week 1 |
| Test Case Creation | Sprint 1 — Week 1–2 |
| Test Case Execution | Sprint 1 Week 2 — Sprint 2 Week 1 |
| Defect Fix Verification / Regression | Sprint 2 — Week 1–2 |
| Summary Report Submission | Sprint 2 — End |

**Total Duration: 2 Sprints**

---

## 13. Tools

| Tool | Purpose |
|------|---------|
| JIRA | Defect tracking and test management |
| Postman / REST Assured | API functional test execution |
| JMeter / k6 | Load and performance testing |
| OWASP ZAP | Security vulnerability scanning |
| Snipping Tool / Screenshot tool | Evidence capture |
| Mind Map Tool | Test scenario visualization |
| Word / Excel | Documentation |

---

## 14. Approvals

The following documents require client sign-off before proceeding to the next phase:

- [ ] Test Plan
- [ ] Test Scenarios
- [ ] Test Cases
- [ ] Test Execution Reports
- [ ] Test Summary Report

> Testing proceeds to the next phase only after each approval is obtained.
