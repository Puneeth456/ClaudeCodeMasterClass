# ClaudeCodeMasterclass

A comprehensive learning repository for test automation and AI-powered QA, featuring **Selenium (Java)**, **Playwright (TypeScript)**, and a **live QA portfolio website** — by **Puneeth B S**, Senior Quality Analyst.

🌐 **Live Portfolio:** https://qa-portfolio-lilac.vercel.app

---

## 📁 Repository Structure

| Directory | Description |
|-----------|-------------|
| `qa-portfolio/` | **React + TypeScript QA portfolio website** — deployed on Vercel |
| `Seleniumrepo/` | Enterprise-grade Selenium Java automation framework using TestNG, Maven, Allure, Docker, and CI/CD |
| `palywright_8_layer/` | 8-layer Playwright TypeScript test framework with Page Objects, fixtures, API mocking, and multi-browser support |
| `Chapter_01/` | Core Java basics — standalone Java class (`mytest.java`) and interactive developer portfolio (`portfolio.html`) |
| `Chapter_02_Bug_Report_Test_Plan/` | Bug reporting & test planning — Restful Booker API test plans, Jira output, and generated artifacts |
| `Chapter_03_Explore/` | Selenium/Playwright exploration — Page Object Model design for SauceDemo (Swag Labs) |
| `Chapter_04_QA_Portfolio/` | QA portfolio source documents — prompts, personal information, agenda |

---

## 🌐 QA Portfolio Website (`qa-portfolio/`)

**Live:** https://qa-portfolio-lilac.vercel.app

**Tech:** React 18, TypeScript, Vite, Tailwind CSS, react-github-calendar, Vercel

**Sections:**
- Hero — Name, title, stats, CTAs
- About — 8+ years experience, expertise cards
- AI Expertise — 12 AI/ML keywords (CrewAI, LangChain, RAG, MCP, LLM Evals, N8N, etc.)
- Automation Projects — Playwright TS, Selenium Java, Software Testing repos
- AI Agents — 6 AI agent projects (RCA bot, Screenshot agent, Self-Healing Playwright, etc.)
- AI Tools — dflaky.com, evaldog.com, QASKILLS.SH, migration tools
- Brand Camp — GitHub contribution calendar, streak stats, top languages
- Contact — LinkedIn, GitHub, email

**Quick start:**
```bash
cd qa-portfolio
npm install
npm run dev
```

**Deploy to Vercel:**
```bash
npx vercel --prod --scope <your-team>
```

> 📄 See [`qa-portfolio/prompt.md`](qa-portfolio/prompt.md) for all prompts used to build and deploy this site.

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

**Quick start:**
```bash
cd Seleniumrepo
mvn clean test -Plocal
```

---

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
- `portfolio.html` — Interactive developer portfolio with dark/light theme

### Chapter 02 — Bug Reports & Test Plans
- `Input_Test_Plan/` — Restful Booker API test plan markdown and DOCX template
- `JiraOutput/` — Jira issue tracking output (SCRUM-6)
- `output/testplan/` — Generated test plan artifacts

### Chapter 03 — Selenium/Playwright Exploration
- `pom.md` — Page Object Model guide for SauceDemo login page with Playwright TypeScript implementation

### Chapter 04 — QA Portfolio
- `Myinformation.md` — Personal information and portfolio requirements
- `Agenda_Prompt.md` — Portfolio build prompt used with Claude Code
- `prompt.md` — All Claude Code session prompts used to build this project

---

## 🛠️ Claude Code Plugins & Tools Used

| Tool | Purpose |
|------|---------|
| ECC (everything-claude-code) | 271 skills, 67 agents installed globally |
| Caveman mode | Token compression (~75% reduction) |
| `install-frontend_design` skill | Frontend HTML/CSS generation |
| `playwright-e2e` skill | Playwright test patterns |
| `test-plan` skill | Formal test plan generation |
| `bug_report` skill | Structured bug report creation |

---

### 📧 Contact

**Puneeth B S** — Senior Quality Analyst  
GitHub: [Puneeth456](https://github.com/Puneeth456)  
LinkedIn: [puneeth-b-s-b5478a18b](https://www.linkedin.com/in/puneeth-b-s-b5478a18b/)  
Email: gowdapuneeth1991@gmail.com
