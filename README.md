# ClaudeCodeMasterclass

A comprehensive learning repository for test automation, featuring both **Selenium (Java)** and **Playwright (TypeScript)** frameworks alongside Claude Code / CommandCode skill demonstrations.

## 📁 Repository Structure

| Directory | Description |
|-----------|-------------|
| `Seleniumrepo/` | Enterprise-grade Selenium Java automation framework using TestNG, Maven, Allure, Docker, and CI/CD |
| `palywright_8_layer/` | 8-layer Playwright TypeScript test framework with Page Objects, fixtures, API mocking, and multi-browser support |
| `portfolio.html` | Interactive developer portfolio for Puneeth B S |
| `.claude/commands/` | Claude Code custom commands (e.g., frontend design generator) |
| `Test_Plan/` | Test plan markdowns and templates for API and functional testing |
| `output/` | Generated test plan artifacts including DOCX output and generation scripts |
| `JiraOutput/` | Jira issue tracking output (SCRUM-6) |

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
1. **Pages** — Page Objects (BasePage, LoginPage, TodoPage, DashboardPage)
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

## 🖥️ Portfolio

`portfolio.html` is a single-file interactive portfolio with dark/light theme toggle, particle effects, custom cursor, and intersection observer animations.

---

## 🛠️ Claude Code Commands

- `install-frontend_design` — Generates production-ready HTML/CSS frontends from wireframe descriptions

---

### 📧 Contact

**Puneeth B S** — gowdapuneeth1991@gmail.com
