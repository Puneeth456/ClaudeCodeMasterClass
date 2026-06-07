# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Run all tests (default: local, Chrome, non-headless)
mvn test

# Run a single test class
mvn test -Dtest=TestVWOLogin_PF

# Run with a specific browser
mvn test -Dbrowser=firefox

# Run headless (for CI environments)
mvn test -Dheadless=true

# Run a specific TestNG suite file
mvn clean test -Dsurefire.suiteXmlFiles=testng_vwo_retry_prop_improved_pom_part4.xml

# Profiles: ci (headless, 8 threads), remote (Selenoid grid), smoke, regression
mvn test -Pci
mvn test -Premote
mvn test -Psmoke
mvn test -Pregression

# Generate Allure report
mvn allure:report
```

## Architecture

Java 17 / Maven project. Tests use TestNG 7.10.2 with Allure 2.29.0 reporting and run in parallel (ThreadLocal driver management).

**Layer structure:**

- `src/main/java/.../base/CommonToAll.java` — Base page class with wrapped Selenium actions (click, input, getText, waitFor, etc.)
- `src/main/java/.../driver/DriverManager.java` — Thread-safe WebDriver factory using ThreadLocal; reads `browser`, `headless`, `execution_mode` from config
- `src/main/java/.../pages/POM/` — Page Object Model pages (locators as private `By` fields, public action methods)
- `src/main/java/.../pages/PF/` — Page Factory pages (locators via `@FindBy` annotations)
- `src/main/java/.../utils/PropertiesReader.java` — Reads `src/main/resources/data.properties` for URLs, credentials, config flags
- `src/main/java/.../utils/WaitHelpers.java` — Explicit wait helpers
- `src/test/java/.../baseTest/CommonToAllTest.java` — Base test class: `@BeforeMethod` sets up driver via DriverManager, `@AfterMethod` takes failure screenshots and quits
- `src/test/java/.../listeners/` — RetryAnalyzer (3 retries), RetryListener (IAnnotationTransformer), ScreenshotListener (ITestListener)
- `src/test/java/.../tests/` — Test classes per application (vwo/, TTABank/, orangeHRM/, etc.)

**Config:** `src/main/resources/data.properties` holds all environment-specific values (browser, URLs, credentials, headless flag, remote_url).

**TestNG suites:** XML files in the project root select which tests/listeners to include and set thread counts.

**Parallel execution:** `parallel="methods"` mode; 4 threads by default, 8 for CI/remote profiles. DriverManager uses ThreadLocal to isolate WebDriver instances per thread.

## CI/CD

- GitHub Actions (`.github/workflows/ci.yml`): headless Chrome, Maven cache, Allure report deployed to GitHub Pages on push to main/master
- GitLab CI (`.gitlab-ci.yml`): Docker image `maven:3.9.6-eclipse-temurin-17`, nightly regression schedule
- Docker Compose (`docker-compose.yml`): Selenoid grid + UI for remote execution; activate with `mvn test -Premote`

## Key Patterns

- All page classes extend `CommonToAll`; all test classes extend `CommonToAllTest`
- Never instantiate WebDriver directly — always use `DriverManager.getDriver()`
- Credentials and URLs come from `PropertiesReader.readKey("key")`, not hardcoded
- Page Factory pages require `PageFactory.initElements(driver, this)` in constructor
- TestNG listeners are registered in the suite XML, not via `@Listeners` annotation
