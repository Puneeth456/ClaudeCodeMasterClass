# ClaudeCodeMasterclass

A comprehensive learning repository for test automation, featuring **Selenium (Java)** and **Playwright (TypeScript)** frameworks, organized into structured learning chapters.

## 📁 Repository Structure

| Directory | Description |
|-----------|-------------|
| `Seleniumrepo/` | Enterprise-grade Selenium Java automation framework using TestNG, Maven, Allure, Docker, and CI/CD |
| `palywright_8_layer/` | 8-layer Playwright TypeScript test framework with Page Objects, fixtures, API mocking, and multi-browser support |
| `Chapter_01/` | Core Java basics — standalone Java class (`mytest.java`) and interactive developer portfolio (`portfolio.html`) |
| `Chapter_02_Bug_Report_Test_Plan/` | Bug reporting & test planning — Restful Booker API test plans, Jira output, and generated artifacts |
| `Chapter_03_Explore/` | Selenium/Playwright exploration — Page Object Model design for SauceDemo (Swag Labs) |
| `Chapter_04_QA_Portfolio/` | QA portfolio documents — agenda and personal information |

---

## 🧪 Seleniumrepo — Java Automation Framework

**Tech:** Java 17, Selenium 4.27.0, TestNG 7.10.2, Allure 2.29.0, Log4j 2.24.3, AssertJ 3.27.3, Apache POI 5.3.0

**Features:**
- Page Object Model (POM) and Page Factory patterns
- Thread-safe `DriverManager` with ThreadLocal
- Selenoid-based remote execution via Docker
- Retry analyzer, screenshot capture on failure
- Data-driven testing via Excel (Apache POI)
- CI/CD: GitHub Actions, GitLab CI
- Tested apps: VWO, OrangeHRM, TTA Bank, Katalon Studio, IDrive

**Quick start:**
```bash
cd Seleniumrepo
mvn clean test -Plocal
```

## 🎭 Playwright 8-Layer Framework

**Tech:** Playwright ^1.60.0, TypeScript ^5.7.0, dotenv

**8 layers:**
1. **Pages** — Page Objects (BasePage, LoginPage, TodoPage, DashboardPage, TTALoginPage)
2. **Fixtures** — Custom test fixtures with page injection
3. **API** — Route interception and mocking helpers
4. **Data** — Type-safe test data factories
5. **Utils** — Retry assertions, helper functions
6. **Setup** — Global auth setup with storage state
7. **E2E Tests** — Auth, CRUD, filtering, and API mock tests
8. **Playwright config** — Multi-browser (Chromium, Firefox, WebKit, mobile)

**Quick start:**
```bash
cd palywright_8_layer
npm install
npx playwright test
```

---

## 📚 Chapter Breakdown

### Chapter 01 — Core Java & Portfolio
- `mytest.java` — Simple standalone Java program
- `portfolio.html` — Interactive developer portfolio with dark/light theme, particle effects, and custom cursor

### Chapter 02 — Bug Reports & Test Plans
- `Input_Test_Plan/` — Restful Booker API test plan markdown and DOCX template
- `JiraOutput/` — Jira issue tracking output (SCRUM-6)
- `output/testplan/` — Generated test plan artifacts and DOCX generation scripts

### Chapter 03 — Selenium/Playwright Exploration
- `pom.md` — Page Object Model guide for SauceDemo login page with Playwright TypeScript implementation

### Chapter 04 — QA Portfolio
- `Agenda.md` — QA portfolio agenda document
- `Myinformation.md` — Personal information document

---

## 🛠️ Claude Code Commands

- `install-frontend_design` — Generates production-ready HTML/CSS frontends from wireframe descriptions

---

### 📧 Contact

**Puneeth B S** — gowdapuneeth1991@gmail.com
