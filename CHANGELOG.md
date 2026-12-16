# CHANGELOG

All notable changes to the **STARRATE (Case Study No. 57)** project are documented in this file.

## [1.3.0] — Persistent Stored Reviews & Real Review Counts/Averages (2026-12-16)

### Added
- Created `src/utils/reviewsStorage.js` implementing safe `localStorage` read/write/reset (`starrate_reviews_v1`) with JSON schema validation and real `calculateReviewStats` (`reviewCount` and `averageRating`).
- Added **Reset Saved Reviews** button and real stored count/average summary inside `ProductReviewsList`.

### Changed
- Removed placeholder hardcoded `reviewCount` and `averageRating` values from `src/data/products.js`; all 6 `ProductCard`s now display real review counts (`reviews.length`) and real averages computed directly from their stored reviews.
- Updated `src/test/App.test.jsx`, `src/test/ReactFiberInspection.test.jsx`, and `src/test/setup.js` to verify `localStorage` persistence across reloads, corrupted-JSON fallback, and real count/average updates.

## [1.2.0] — Expanded 6-Product Furniture Catalog (2026-12-16)

### Added
- Expanded `src/data/products.js` with 4 new artisan furniture products (*Burma Teak Open Bookshelf* `4.8 -> 5.0`, *Cane & Ashwood Sideboard* `4.1 -> 4.0`, *Sheesham Platform Bedside Table* `2.9 -> 3.0`, and *Bentwood Brass Floor Lamp* `2.4 -> 2.5`) and 2 seeded verified customer reviews per item.
- Added 4 custom inline SVG furniture illustrations (`bookshelf`, `sideboard`, `nightstand`, `lamp`) in `src/components/ProductCard.jsx`.
- Added 6-product nearest-half-star catalog verification in `src/test/App.test.jsx` (32 total passing tests).

## [1.1.0] — Per-Card Customer Reviews Feed (2026-12-16)

### Added
- Seeded realistic initial customer reviews for both furniture items in `src/data/products.js`.
- Created `ProductReviewsList` (`src/components/ProductReviewsList.jsx` and `src/components/ProductReviewsList.css`) displaying per-product customer reviews with read-only `StarRating`, `"New Review"` badges, and live-count product filter tabs.
- Connected `reviewsByProduct` state in `src/App.jsx` via functional state updates so newly submitted reviews immediately appear in that card's review feed and persist when switching between cards.
- Added integration test coverage in `src/test/App.test.jsx` (31 total passing tests).

## [1.0.0] — Stage 10: Final Handover & GitHub Submission Readiness (2026-12-06)

### Changed
- Finalized `package.json` version `1.0.0` and academic description metadata.
- Completed all 10 workflow stages in `IMPLEMENTATION_PLAN.md` with clean Git commit history ready for GitHub submission.

## [0.8.0] — Stage 9: Evidence and Final Quality Checks (2026-12-06)

### Added
- Added `src/test/ReactFiberInspection.test.jsx` inspecting live committed React 19 Fiber nodes (`fiberRoot.current`) to verify `StarRating` props (`value`, `readOnly`, `onChange`) and local hook state (`hoverValue`) alongside `ReviewForm` lifted state (`rating`) across hover, mouse-leave, click, and clear transitions.
- Added `docs/screenshots/README.md` documenting the exact 6-image viva screenshot capture guide and honest Chrome DevTools MCP `DevToolsActivePort` environment note (zero fabricated screenshots).
- Verified production build (`vite build`), all 30 tests across 5 suites, `oxlint`, `npm audit` (`0` vulnerabilities), debug-code scan, secrets scan, and file path integrity.

## [0.7.0] — Stage 8: Academic Documentation and Viva Preparation (2026-12-06)

### Added
- Replaced template `README.md` with complete academic documentation under exact title **Case Study No. 57 – STARRATE – REUSABLE STAR-RATING COMPONENT FOR A PRODUCT-REVIEW SECTION**.
- Documented system architecture, component responsibilities, props vs. state, lifting state up, what breaks when `StarRating` stores selected state locally, functional state updates (`setValue(v => v + 1)`), all 3 analytical questions, React Developer Tools inspection guide, screenshots checklist, setup/build/testing commands, 3-minute demonstration script, and 18 viva Q&As.
- Initialized `docs/screenshots/` directory for Stage 9 evidence capture.

## [0.6.0] — Stage 7: Functional and Edge-Case Testing (2026-12-06)

### Added
- Added comprehensive 12-scenario functional, boundary, keyboard, and security edge-case suite (`src/test/Stage7EdgeCases.test.jsx`), bringing total automated coverage to 29 passing tests across 4 test files.
- Hardened `StarRating` hover clamping when `max` shrinks dynamically, `ReviewForm` against invalid `maxStars` values, and `ProductCard` against `NaN`/missing/negative `averageRating` and `reviewCount` values.

## [0.5.0] — Stage 6: Styling and Responsive Design (2026-12-06)

### Added
- Added Scandinavian furniture-store CSS custom properties (`src/index.css`) with verified WCAG 2.1 AA/AAA contrast ratios (`6.94:1`–`16.81:1` text; `5.19:1`–`7.09:1` star SVG strokes) and `prefers-reduced-motion` support.
- Built responsive mobile (`<768px`), tablet (`>=768px` 2-column catalog), and desktop (`>=1080px` sticky showroom split) layouts (`src/App.css`, `src/App.jsx`).
- Refined visible `:hover`, `:active`, `:focus-visible`, `--selected`, and dashed `:disabled` states plus `44×44px` (`2.75rem`) interactive star button tap targets (`StarRating.css`, `ReviewForm.css`, `ProductCard.css`).

## [0.4.0] — Stage 5: Product Cards and Integration (2026-12-06)

### Added
- Created static furniture product catalog (`src/data/products.js`) featuring *Nordic Oak Lounge Chair* (`4.4` raw -> `4.5` half-star average) and *Walnut Minimalist Coffee Table* (`3.6` raw -> `3.5` half-star average).
- Implemented `ProductCard` (`src/components/ProductCard.jsx`, `src/components/ProductCard.css`) using `StarRating` in `readOnly` mode alongside bespoke local inline SVG furniture illustrations.
- Integrated `STARRATE` header, two `ProductCard` components, and `ReviewForm` inside `src/App.jsx`.
- Expanded `src/test/App.test.jsx` with integration tests verifying half-star averages, non-interactive read-only behaviour, and strict isolation between interactive form rating changes and product card average ratings.

## [0.3.0] — Stage 4: ReviewForm and State Lifting (2026-12-06)

### Added
- Created `ReviewForm` component (`src/components/ReviewForm.jsx`) owning lifted `rating` (`useState(0)`) and `comment` (`useState('')`) state.
- Displayed live selected rating text (`"X out of 5"` when selected, `"No rating selected"` when `0`).
- Implemented live character counter and 20-character trimmed minimum validation (`comment.trim().length >= 20`).
- Kept `Submit Review` button disabled until both rating (`>= 1`) and comment (`>= 20` trimmed characters) are valid.
- Added submitted review confirmation section displaying a read-only `StarRating`, rating score, review badge (`setSubmissionCount((prevCount) => prevCount + 1)`), and review text, followed by clean form reset.
- Added styles (`src/components/ReviewForm.css`) and validation/state-lifting tests (`src/test/ReviewForm.test.jsx`).

## [0.2.0] — Stage 3: Core StarRating Component (2026-12-06)

### Added
- Created reusable `StarRating` component (`src/components/StarRating.jsx`) supporting `max` (default `5`), `value`, `onChange`, and `readOnly` (default `false`).
- Implemented child-local hover preview state (`hoverValue`) without duplicating parent-owned selected `value`.
- Implemented clear-on-second-click behaviour (`selectedWholeRating === starNumber ? 0 : starNumber`).
- Rendered accessible `<button type="button">` star controls with `aria-label="Rate X out of Y"`, `aria-pressed`, and full keyboard (`Tab`, `Enter`, `Space`) support in interactive mode.
- Implemented non-interactive read-only mode (`role="img"`) with nearest-half-star rounding (`Math.round(value * 2) / 2`) and crisp geometric half-star SVG polygons.
- Added defensive prop normalization for `max` and `value` edge cases (`NaN`, negative, out-of-range, omitted `onChange`).
- Added base styles (`src/components/StarRating.css`) and 13 focused unit/component tests (`src/test/StarRating.test.jsx`).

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
