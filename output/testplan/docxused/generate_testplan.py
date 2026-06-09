from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import datetime

doc = Document()

# --- Styles ---
style = doc.styles['Normal']
style.font.name = 'Calibri'
style.font.size = Pt(11)

def add_heading(doc, text, level=1, color=RGBColor(0x1F, 0x49, 0x7D)):
    h = doc.add_heading(text, level=level)
    for run in h.runs:
        run.font.color.rgb = color
        run.bold = True
    return h

def add_bullet(doc, text, level=0):
    p = doc.add_paragraph(style='List Bullet')
    p.add_run(text)
    return p

def add_table_row(table, cells, bold=False):
    row = table.add_row()
    for i, val in enumerate(cells):
        cell = row.cells[i]
        cell.text = val
        if bold:
            for para in cell.paragraphs:
                for run in para.runs:
                    run.bold = True
    return row

def shade_row(row, hex_color="1F497D"):
    for cell in row.cells:
        tc = cell._tc
        tcPr = tc.get_or_add_tcPr()
        shd = OxmlElement('w:shd')
        shd.set(qn('w:val'), 'clear')
        shd.set(qn('w:color'), 'auto')
        shd.set(qn('w:fill'), hex_color)
        tcPr.append(shd)
        for para in cell.paragraphs:
            for run in para.runs:
                run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
                run.bold = True

# ===== TITLE PAGE =====
title = doc.add_heading('TEST PLAN', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
for run in title.runs:
    run.font.color.rgb = RGBColor(0x1F, 0x49, 0x7D)

sub = doc.add_paragraph('Restful Booker API')
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
sub.runs[0].font.size = Pt(16)
sub.runs[0].bold = True

doc.add_paragraph(f'Date: {datetime.date.today().strftime("%B %d, %Y")}').alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.add_paragraph('Version: 1.0').alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.add_paragraph('Prepared by: QA Team').alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.add_page_break()

# ===== 1. OVERVIEW =====
add_heading(doc, '1. Overview')
overview_table = doc.add_table(rows=1, cols=2)
overview_table.style = 'Table Grid'
hdr = overview_table.rows[0]
shade_row(hdr, "1F497D")
hdr.cells[0].text = 'Field'
hdr.cells[1].text = 'Details'
for row_data in [
    ('Ticket / Project', 'Restful Booker API — Hotel Booking System QA'),
    ('Type', 'API Testing / Functional QA'),
    ('Priority', 'High'),
    ('Application URL', 'https://restful-booker.herokuapp.com'),
    ('API Docs', 'https://restful-booker.herokuapp.com/apidoc/index.html'),
    ('Prepared by', 'QA Team'),
    ('Date', datetime.date.today().strftime('%B %d, %Y')),
    ('Version', '1.0'),
    ('Duration', '2 Sprints'),
]:
    add_table_row(overview_table, list(row_data))
doc.add_paragraph()

# ===== 2. OBJECTIVE =====
add_heading(doc, '2. Objective')
doc.add_paragraph(
    'The goal of this test plan is to ensure the quality, functionality, and reliability of the '
    'Restful Booker API hosted at https://restful-booker.herokuapp.com. '
    'The API handles booking requests for a fictional hotel booking system.'
)
for obj in [
    'Verify all API endpoints function correctly per API documentation.',
    'Validate CRUD operations: Create, Read, Update, Delete bookings.',
    'Ensure proper authentication and authorization for protected endpoints.',
    'Validate input data handling and error responses.',
    'Assess performance under normal and peak loads.',
    'Identify and mitigate security vulnerabilities (SQL injection, XSS, etc.).',
    'Track leading and lagging indicators for experiment impact.',
    'Monitor guardrail metrics to stop bad experiments early.',
]:
    add_bullet(doc, obj)
doc.add_paragraph()

# ===== 3. SCOPE =====
add_heading(doc, '3. Scope')

add_heading(doc, '3.1 In Scope', level=2)
in_scope = [
    ('Functional Testing', 'All API endpoints — booking creation, modification, cancellation; auth/authz'),
    ('Data Validation', 'Input validation, boundary values, response data accuracy'),
    ('Error Handling', 'Error codes/messages for invalid requests; no sensitive data in errors'),
    ('Performance Testing', 'Response time under normal/peak load; throughput and scalability'),
    ('Security Testing', 'SQL injection, XSS, HTTPS compliance, access controls'),
    ('Integration Testing', 'Endpoint interactions, data consistency across endpoints'),
    ('Load Testing', 'Behavior under high concurrent user loads'),
    ('Regression Testing', 'Post bug-fix/update verification of existing functionality'),
    ('Edge Case Testing', 'Boundary and extreme value scenarios'),
    ('Concurrency Testing', 'Simultaneous multi-user CRUD operations'),
    ('Rate Limiting Testing', 'Adherence to rate-limiting rules'),
    ('CI/CD Testing', 'API behavior within CI/CD pipeline'),
    ('Compatibility Testing', 'Cross-platform: Windows/Mac/Android/iOS, multiple browsers'),
    ('Usability Testing', 'Developer-facing ease of use'),
    ('Internationalization', 'API behavior with different language settings'),
    ('Documentation Review', 'API docs accuracy vs actual behavior'),
    ('Backup & Recovery', 'Data backup and recovery procedure validation'),
    ('Third-Party Integration', 'Third-party integration smoke validation'),
]
t = doc.add_table(rows=1, cols=2)
t.style = 'Table Grid'
shade_row(t.rows[0], "1F497D")
t.rows[0].cells[0].text = 'Test Type'
t.rows[0].cells[1].text = 'Coverage'
for row in in_scope:
    add_table_row(t, list(row))
doc.add_paragraph()

add_heading(doc, '3.2 Out of Scope', level=2)
for oos in [
    'Frontend / UI testing of any booking portal (API-only scope)',
    'Database-level direct testing (no DB access)',
    'Infrastructure/server provisioning testing',
    'Non-Restful Booker third-party systems beyond integration smoke checks',
]:
    add_bullet(doc, oos)
doc.add_paragraph()

# ===== 4. TEST ENVIRONMENT =====
add_heading(doc, '4. Test Environment')

env_table = doc.add_table(rows=1, cols=3)
env_table.style = 'Table Grid'
shade_row(env_table.rows[0], "1F497D")
env_table.rows[0].cells[0].text = 'Environment'
env_table.rows[0].cells[1].text = 'URL'
env_table.rows[0].cells[2].text = 'Purpose'
for row in [
    ('QA', 'https://restful-booker.herokuapp.com/apidoc/index.html', 'Primary test execution'),
    ('Pre-Prod', 'https://restful-booker.herokuapp.com/apidoc/index.html', 'Pre-release validation'),
]:
    add_table_row(env_table, list(row))
doc.add_paragraph()

add_heading(doc, '4.1 Platform Matrix', level=2)
plat_table = doc.add_table(rows=1, cols=3)
plat_table.style = 'Table Grid'
shade_row(plat_table.rows[0], "1F497D")
plat_table.rows[0].cells[0].text = 'OS'
plat_table.rows[0].cells[1].text = 'Browser'
plat_table.rows[0].cells[2].text = 'Device'
for row in [
    ('Windows 10', 'Chrome, Firefox, Edge', 'Desktop / Laptop'),
    ('macOS', 'Safari', 'Desktop / MacBook'),
    ('Android', 'Chrome', 'Mobile'),
    ('iOS (iPhone)', 'Safari', 'Mobile'),
]:
    add_table_row(plat_table, list(row))
doc.add_paragraph()

add_heading(doc, '4.2 Dependencies', level=2)
for dep in [
    'Stack: Spring Boot, MySQL, Flagger (documentation/feature flags)',
    'Auth tokens for protected endpoint testing',
    'Test data: valid and invalid booking payloads',
    'JIRA project access for defect logging',
    'Network: Wi-Fi / wired with sufficient bandwidth for load tests',
]:
    add_bullet(doc, dep)
doc.add_paragraph()

# ===== 5. TEST STRATEGY =====
add_heading(doc, '5. Test Strategy')

add_heading(doc, '5.1 Test Design Techniques', level=2)
for tech in [
    'Equivalence Class Partition',
    'Boundary Value Analysis',
    'Decision Table Testing',
    'State Transition Testing',
    'Use Case Testing',
    'Error Guessing',
    'Exploratory Testing',
]:
    add_bullet(doc, tech)

add_heading(doc, '5.2 Execution Procedure', level=2)
steps = [
    ('Step 1 — Test Case Creation', 'Create test scenarios and test cases for all in-scope features using design techniques above. Prioritize test cases by risk and criticality.'),
    ('Step 2 — Smoke Testing', 'On build receipt, run smoke tests on key endpoints. Reject build if smoke fails; await stable build. On pass, proceed to full execution.'),
    ('Step 3 — Full Execution', 'Execute all prioritized test cases across all supported environments simultaneously with multiple test resources.'),
    ('Step 4 — Defect Reporting', 'Log defects in JIRA immediately. Send daily end-of-day defect status email to dev management.'),
    ('Step 5 — Regression & Retesting', 'After each fix, retest defects and run regression suite. Repeat cycles until quality bar met.'),
]
for title_s, desc in steps:
    p = doc.add_paragraph()
    p.add_run(title_s + ': ').bold = True
    p.add_run(desc)

add_heading(doc, '5.3 Best Practices', level=2)
for bp in [
    'Context-Driven Testing — test per application context, not generic scripts',
    'Shift-Left Testing — begin testing from early development stages',
    'Exploratory Testing — supplement scripted tests with expertise-driven exploration',
    'End-to-End Flow Testing — test multi-endpoint flows simulating real user journeys',
]:
    add_bullet(doc, bp)
doc.add_paragraph()

add_heading(doc, '5.4 Test Approach Summary', level=2)
approach_table = doc.add_table(rows=1, cols=3)
approach_table.style = 'Table Grid'
shade_row(approach_table.rows[0], "1F497D")
approach_table.rows[0].cells[0].text = 'Test Type'
approach_table.rows[0].cells[1].text = 'Execution'
approach_table.rows[0].cells[2].text = 'Tool'
for row in [
    ('Functional / API', 'Automated + Manual', 'Postman / RestAssured'),
    ('Performance / Load', 'Automated', 'JMeter / k6'),
    ('Security', 'Manual + Tool-assisted', 'OWASP ZAP / Burp Suite'),
    ('Regression', 'Automated', 'CI/CD pipeline'),
    ('Exploratory', 'Manual', 'Tester expertise'),
    ('Compatibility', 'Manual', 'BrowserStack / real devices'),
]:
    add_table_row(approach_table, list(row))
doc.add_paragraph()

# ===== 6. TEST CASES =====
add_heading(doc, '6. Test Cases')

tc_table = doc.add_table(rows=1, cols=7)
tc_table.style = 'Table Grid'
shade_row(tc_table.rows[0], "1F497D")
headers = ['TC ID', 'Title', 'Preconditions', 'Steps', 'Expected Result', 'Type', 'Priority']
for i, h in enumerate(headers):
    tc_table.rows[0].cells[i].text = h

test_cases = [
    ('TC-001', 'Create booking with valid data (POST)',
     'API accessible; valid auth token available',
     '1. POST /booking with valid JSON payload (firstname, lastname, totalprice, depositpaid, bookingdates, additionalneeds)\n2. Capture response',
     'HTTP 200; response body contains bookingid and full booking object matching input',
     'Functional', 'High'),
    ('TC-002', 'Create booking with missing mandatory fields (POST)',
     'API accessible',
     '1. POST /booking with missing "lastname" field\n2. Capture response',
     'HTTP 400 or 422; error message indicates missing required field; no bookingid returned',
     'Negative', 'High'),
    ('TC-003', 'Retrieve booking by valid ID (GET)',
     'Booking exists with known ID',
     '1. GET /booking/{id} with valid booking ID\n2. Capture response',
     'HTTP 200; response body matches stored booking data exactly',
     'Functional', 'High'),
    ('TC-004', 'Retrieve booking with non-existent ID (GET)',
     'API accessible',
     '1. GET /booking/999999 (ID that does not exist)\n2. Capture response',
     'HTTP 404; response body contains "Not Found" message',
     'Negative', 'High'),
    ('TC-005', 'Retrieve all bookings (GET)',
     'At least 1 booking exists',
     '1. GET /booking\n2. Capture response',
     'HTTP 200; response is JSON array of booking ID objects',
     'Functional', 'Medium'),
    ('TC-006', 'Update booking with valid data (PUT)',
     'Booking exists; valid auth token',
     '1. PUT /booking/{id} with updated valid payload and Authorization header\n2. Capture response',
     'HTTP 200; response reflects updated values; GET /booking/{id} returns new values',
     'Functional', 'High'),
    ('TC-007', 'Update booking without auth token (PUT)',
     'Booking exists',
     '1. PUT /booking/{id} without Authorization header\n2. Capture response',
     'HTTP 403; booking data unchanged; error message returned',
     'Security/Negative', 'High'),
    ('TC-008', 'Partial update booking (PATCH)',
     'Booking exists; valid auth token',
     '1. PATCH /booking/{id} with only "totalprice" field updated\n2. Capture response',
     'HTTP 200; only totalprice updated; all other fields unchanged',
     'Functional', 'Medium'),
    ('TC-009', 'Delete booking with valid auth (DELETE)',
     'Booking exists; valid auth token',
     '1. DELETE /booking/{id} with Authorization header\n2. GET /booking/{id}\n3. Capture both responses',
     'DELETE returns HTTP 201; subsequent GET returns HTTP 404',
     'Functional', 'High'),
    ('TC-010', 'Delete booking without auth (DELETE)',
     'Booking exists',
     '1. DELETE /booking/{id} without Authorization header\n2. Capture response',
     'HTTP 403; booking still exists on GET /booking/{id}',
     'Security/Negative', 'High'),
    ('TC-011', 'Generate auth token with valid credentials',
     'API accessible; valid username/password',
     '1. POST /auth with {"username":"admin","password":"password123"}\n2. Capture response',
     'HTTP 200; response contains "token" field with non-empty string value',
     'Functional', 'Critical'),
    ('TC-012', 'Generate auth token with invalid credentials',
     'API accessible',
     '1. POST /auth with invalid password\n2. Capture response',
     'HTTP 200 with {"reason":"Bad credentials"} OR HTTP 401; no valid token issued',
     'Security/Negative', 'High'),
    ('TC-013', 'Boundary — booking dates: checkin = checkout',
     'API accessible; valid auth token',
     '1. POST /booking with checkin date equal to checkout date\n2. Capture response',
     'API returns HTTP 400 or 422 with validation error for invalid date range OR documents expected behavior',
     'Boundary', 'Medium'),
    ('TC-014', 'Boundary — totalprice = 0',
     'API accessible; valid auth token',
     '1. POST /booking with totalprice = 0\n2. Capture response',
     'HTTP 200 booking created with totalprice = 0 OR HTTP 400 if zero is invalid — behavior documented',
     'Boundary', 'Medium'),
    ('TC-015', 'Boundary — totalprice = max integer',
     'API accessible',
     '1. POST /booking with totalprice = 2147483647\n2. Capture response',
     'HTTP 200 booking created OR HTTP 400 with overflow error; no 500 server error',
     'Boundary', 'Medium'),
    ('TC-016', 'SQL injection in firstname field',
     'API accessible',
     '1. POST /booking with firstname = "\' OR 1=1--"\n2. Capture response',
     'HTTP 400 or value stored as literal string; no DB error exposed; no unexpected data returned',
     'Security', 'Critical'),
    ('TC-017', 'XSS payload in additionalneeds field',
     'Booking exists',
     '1. POST /booking with additionalneeds = "<script>alert(1)</script>"\n2. GET /booking/{id}\n3. Capture response',
     'Value stored/returned as escaped string; no script execution; no 500 error',
     'Security', 'High'),
    ('TC-018', 'Filter bookings by firstname (GET)',
     'Bookings with firstname "John" exist',
     '1. GET /booking?firstname=John\n2. Capture response',
     'HTTP 200; all returned bookings have firstname = "John"',
     'Functional', 'Medium'),
    ('TC-019', 'Concurrent booking creation (concurrency)',
     '10 virtual users configured',
     '1. Send 10 simultaneous POST /booking requests\n2. Capture all responses',
     'All 10 requests return HTTP 200 with unique bookingids; no duplicate IDs; no 500 errors',
     'Concurrency', 'High'),
    ('TC-020', 'Response time under normal load (performance)',
     'Load tool configured (JMeter/k6)',
     '1. Send 50 concurrent GET /booking requests\n2. Measure response time',
     'All responses < 2000ms; no 5xx errors; throughput meets baseline',
     'Performance', 'High'),
    ('TC-021', 'Rate limiting enforcement',
     'Rate limit policy documented',
     '1. Send requests exceeding rate limit threshold rapidly\n2. Capture responses',
     'HTTP 429 (Too Many Requests) returned; Retry-After header present if applicable',
     'Functional', 'Medium'),
    ('TC-022', 'HTTPS enforcement',
     'HTTP (non-TLS) URL known',
     '1. Send GET /booking over plain HTTP\n2. Capture response',
     'Request redirected to HTTPS OR HTTP connection refused; no sensitive data over plain HTTP',
     'Security', 'High'),
    ('TC-023', 'API docs match actual endpoint behavior',
     'API documentation accessible',
     '1. For each documented endpoint, execute request per docs\n2. Compare documented vs actual response schema',
     'All documented fields present in response; HTTP codes match documentation',
     'Documentation', 'Medium'),
    ('TC-024', 'Regression — existing booking unaffected after unrelated update',
     '2 bookings exist: B1 and B2',
     '1. PUT /booking/B2 to update B2\n2. GET /booking/B1\n3. Compare B1 data before and after',
     'B1 data identical before and after B2 update; no cross-contamination',
     'Regression', 'High'),
]

for tc in test_cases:
    row = tc_table.add_row()
    for i, val in enumerate(tc):
        row.cells[i].text = val
doc.add_paragraph()

# ===== 7. DEFECT REPORTING PROCEDURE =====
add_heading(doc, '7. Defect Reporting Procedure')

add_heading(doc, '7.1 Defect Identification Criteria', level=2)
for c in [
    'Deviation from API documentation / requirements',
    'Unexpected HTTP status codes',
    'Incorrect response body data',
    'Performance below defined thresholds',
    'Security vulnerability identified',
    'System/server errors (5xx responses)',
]:
    add_bullet(doc, c)

add_heading(doc, '7.2 Reporting Steps', level=2)
for s in [
    'Log defect in JIRA with: summary, severity, priority, environment, steps to reproduce, expected vs actual result, screenshots/logs',
    'Assign to appropriate POC per component',
    'Send end-of-day defect status email to dev management',
    'Track fix via JIRA workflow: New → In Progress → Fixed → Retest → Closed',
]:
    add_bullet(doc, s)

add_heading(doc, '7.3 Component POC', level=2)
poc_table = doc.add_table(rows=1, cols=2)
poc_table.style = 'Table Grid'
shade_row(poc_table.rows[0], "1F497D")
poc_table.rows[0].cells[0].text = 'Component'
poc_table.rows[0].cells[1].text = 'POC'
for row in [
    ('Frontend', 'Devesh'),
    ('Backend', 'Sonal'),
    ('DevOps', 'Prajeeth'),
]:
    add_table_row(poc_table, list(row))

add_heading(doc, '7.4 Severity Levels', level=2)
sev_table = doc.add_table(rows=1, cols=2)
sev_table.style = 'Table Grid'
shade_row(sev_table.rows[0], "1F497D")
sev_table.rows[0].cells[0].text = 'Severity'
sev_table.rows[0].cells[1].text = 'Definition'
for row in [
    ('Critical (P1)', 'System crash, data loss, auth bypass, complete feature broken'),
    ('High (P2)', 'Major feature broken, security vulnerability, incorrect data'),
    ('Medium (P3)', 'Partial feature failure, workaround available'),
    ('Low (P4)', 'Minor UI issue, documentation gap, cosmetic error'),
]:
    add_table_row(sev_table, list(row))
doc.add_paragraph()

# ===== 8. TEST SCHEDULE =====
add_heading(doc, '8. Test Schedule')
sched_table = doc.add_table(rows=1, cols=3)
sched_table.style = 'Table Grid'
shade_row(sched_table.rows[0], "1F497D")
sched_table.rows[0].cells[0].text = 'Task'
sched_table.rows[0].cells[1].text = 'Duration'
sched_table.rows[0].cells[2].text = 'Dates'
for row in [
    ('Test Plan Creation', 'Sprint 1 — Week 1', 'TBD'),
    ('Test Case Creation', 'Sprint 1 — Week 1-2', 'TBD'),
    ('Test Environment Setup', 'Sprint 1 — Week 2', 'TBD'),
    ('Test Case Execution (Round 1)', 'Sprint 2 — Week 1', 'TBD'),
    ('Defect Fix & Retest', 'Sprint 2 — Week 1-2', 'TBD'),
    ('Regression Testing', 'Sprint 2 — Week 2', 'TBD'),
    ('Test Summary Report Submission', 'Sprint 2 — End', 'TBD'),
]:
    add_table_row(sched_table, list(row))
doc.add_paragraph()
doc.add_paragraph('Total Duration: 2 Sprints').runs[0].bold = True
doc.add_paragraph()

# ===== 9. TEST DELIVERABLES =====
add_heading(doc, '9. Test Deliverables')
for d in [
    'Test Plan (this document)',
    'Test Scenarios document',
    'Test Cases document (with steps and expected results)',
    'Daily Defect Status Email reports',
    'Defect Reports (JIRA)',
    'Test Execution Reports',
    'Test Summary Report',
    'Regression Test Results',
]:
    add_bullet(doc, d)
doc.add_paragraph()

# ===== 10. ENTRY AND EXIT CRITERIA =====
add_heading(doc, '10. Entry and Exit Criteria')

phases = [
    ('Requirement Analysis',
     ['Testing team receives Requirements Documents / project details'],
     ['All requirements explored and understood by testing team', 'All doubts/clarifications resolved']),
    ('Test Case Creation',
     ['Requirements signed off', 'Test plan approved by client'],
     ['Test scenarios and test cases documented', 'Peer review of test cases completed', 'Client sign-off on test cases']),
    ('Test Execution',
     ['Test Scenarios and Test Cases signed off by client', 'Application stable and deployed to test environment', 'Test data prepared'],
     ['All test cases executed', 'Test Case Reports ready', 'Defect Reports filed in JIRA']),
    ('Test Closure',
     ['Test Case Reports and Defect Reports ready', 'All P1/P2 defects resolved and retested'],
     ['Test Summary Report delivered', 'All defects in terminal state (Closed/Deferred)', 'Client approval received']),
]

for phase, entry, exit_ in phases:
    add_heading(doc, phase, level=2)
    doc.add_paragraph('Entry Criteria:').runs[0].bold = True
    for e in entry:
        p = doc.add_paragraph(style='List Bullet')
        p.add_run(e)
    doc.add_paragraph('Exit Criteria:').runs[0].bold = True
    for x in exit_:
        p = doc.add_paragraph(style='List Bullet')
        p.add_run(x)
doc.add_paragraph()

# ===== 11. TOOLS =====
add_heading(doc, '11. Tools')
tools_table = doc.add_table(rows=1, cols=2)
tools_table.style = 'Table Grid'
shade_row(tools_table.rows[0], "1F497D")
tools_table.rows[0].cells[0].text = 'Tool'
tools_table.rows[0].cells[1].text = 'Purpose'
for row in [
    ('JIRA', 'Bug tracking, test management, project management'),
    ('Postman', 'API manual testing and collection management'),
    ('RestAssured / Newman', 'API test automation'),
    ('JMeter / k6', 'Performance and load testing'),
    ('OWASP ZAP / Burp Suite', 'Security vulnerability scanning'),
    ('Mind Map Tool', 'Test scenario visualization'),
    ('Snipping Tool / Screenshots', 'Defect evidence capture'),
    ('Word / Excel', 'Documentation'),
    ('Flagger', 'Feature flag documentation'),
]:
    add_table_row(tools_table, list(row))
doc.add_paragraph()

# ===== 12. RISKS AND MITIGATIONS =====
add_heading(doc, '12. Risks and Mitigations')
risk_table = doc.add_table(rows=1, cols=4)
risk_table.style = 'Table Grid'
shade_row(risk_table.rows[0], "1F497D")
for i, h in enumerate(['Risk', 'Likelihood', 'Impact', 'Mitigation']):
    risk_table.rows[0].cells[i].text = h
for row in [
    ('Non-availability of a resource', 'Medium', 'High', 'Backup resource planning; cross-train team members'),
    ('Build URL not working / environment down', 'Medium', 'High', 'Resources assigned to other tasks; notify dev team; monitor environment'),
    ('Less time for testing', 'High', 'High', 'Ramp up resources dynamically per client needs; risk-based test prioritization'),
    ('Ambiguous/missing requirements', 'Medium', 'High', 'Shift-Left: raise clarifications early; document assumptions'),
    ('Heroku platform instability (external)', 'Low', 'High', 'Log issue; pause execution; retry after 30 min; escalate if persistent'),
    ('Concurrent test interference', 'Medium', 'Medium', 'Isolate test data per tester; use unique booking IDs per test run'),
    ('Security vulnerabilities found late', 'Medium', 'Critical', 'Include security tests in Sprint 1; use automated scanner from start'),
]:
    add_table_row(risk_table, list(row))
doc.add_paragraph()

# ===== 13. APPROVALS =====
add_heading(doc, '13. Approvals')
doc.add_paragraph(
    'Testing proceeds to next phase only after client approval of each deliverable.'
)
approval_table = doc.add_table(rows=1, cols=4)
approval_table.style = 'Table Grid'
shade_row(approval_table.rows[0], "1F497D")
for i, h in enumerate(['Document', 'Approver', 'Signature', 'Date']):
    approval_table.rows[0].cells[i].text = h
for row in [
    ('Test Plan', 'Client / Project Manager', '', ''),
    ('Test Scenarios', 'Client / Business Analyst', '', ''),
    ('Test Cases', 'Client / Project Manager', '', ''),
    ('Test Execution Report', 'Test Lead', '', ''),
    ('Test Summary Report', 'Client / Project Manager', '', ''),
]:
    add_table_row(approval_table, list(row))

# ===== SAVE =====
output_path = r'C:\Users\Arpitha R\Documents\ClaudeCodeMasterclass\output\testplan\docxused\TestPlan_RestfulBooker_API.docx'
doc.save(output_path)
print(f'Saved: {output_path}')
