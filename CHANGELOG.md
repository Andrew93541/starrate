# CHANGELOG

All notable changes to the **STARRATE (Case Study No. 57)** project are documented in this file.

## [0.1.0] — Stage 2: Project Setup (2026-12-06)

### Added
- Initialized Vite + React (JavaScript) project inside dedicated `starrate/` directory with Git (`main` branch).
- Configured `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, and `@testing-library/jest-dom` for unit, component, and integration testing.
- Added npm scripts: `dev`, `build`, `lint`, `test`, `test:watch`, and `preview`.
- Created minimal starter application shell (`src/App.jsx`, `src/index.css`, `src/App.css`, `index.html`, custom star `public/favicon.svg`) without premature UI implementation.
- Added setup smoke test (`src/test/App.test.jsx`) and test setup (`src/test/setup.js`).
- Created `IMPLEMENTATION_PLAN.md` and `CHANGELOG.md` for stage-by-stage tracking.

### Removed
- Removed unused default Vite template assets (`src/assets/*`, `public/icons.svg`).
