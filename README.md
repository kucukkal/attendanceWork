Attendance Automation Framework – README
This document describes the Attendance Automation Framework built using Playwright with JavaScript. The framework is designed to demonstrate scalable, enterprise-grade test automation practices.
Overview
This project is an end-to-end test automation framework built using Playwright with JavaScript to validate an Attendance Management web application. It emphasizes stability, speed, and real business validation using API-based authentication and reusable test architecture.
Key Features
- End-to-End UI Automation using Playwright
- API-based Authentication and Token Injection
- Page Object Model (POM) architecture
- Reusable fixtures for session and test data
- Dynamic table handling and iframe support
- File download validation
- Cross-browser testing support
- CI/CD-ready reporting with screenshots, videos, and traces
Tech Stack
- JavaScript (Node.js)
- Playwright
- Page Object Model (POM)
- API Authentication
- GitHub Actions compatible CI/CD
Project Structure
attendance-project/
├── playwright.config.js
├── package.json
├── README.md
├── src/
│   ├── pages/
│   ├── fixtures/
│   └── utils/
├── tests/
├── test-data/
├── reports/
└── test-results/
Authentication Strategy
Instead of UI-based login for every test, the framework authenticates through backend APIs, retrieves a session token, injects it into the browser context, and navigates directly to authenticated pages. This improves speed and reliability.
Running Tests
1. Install dependencies: npm install
2. Install Playwright browsers: npx playwright install
3. Run all tests: npx playwright test
4. Run in headed mode: npx playwright test --headed
Reporting
Playwright automatically generates HTML reports, screenshots, videos, and traces after execution. Reports can be viewed using: npx playwright show-report
CI/CD Readiness
The framework supports headless execution, parallel runs, cross-browser testing, and artifact collection, making it suitable for CI/CD pipelines.
Author
Mustafa
Senior Quality Engineer
Specializing in Playwright automation, enterprise testing, and regulated systems.
<img width="432" height="641" alt="image" src="https://github.com/user-attachments/assets/c7cc658b-fc9f-4b46-8b94-5834d9f7bca2" />
