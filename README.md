# Case Study No. 57 – STARRATE – REUSABLE STAR-RATING COMPONENT FOR A PRODUCT-REVIEW SECTION

**Programme:** Master of Computer Applications (MCA) — Semester I  
**Course:** Full Stack Development I  
**Case Study:** No. 57 — STARRATE  
**Technology Stack:** React 19 (JavaScript / JSX), Vite 8, Modern CSS, Vitest, React Testing Library

---

## 1. Project Overview

**STARRATE** is a focused React component-architecture demonstration built for an online solid-wood furniture store (*Crafted Living Furniture Studio*). It solves a classic UI engineering problem: instead of writing separate star-rating components for interactive customer forms and static catalog cards, a single reusable `StarRating` component is configured through props to serve **both** roles:

1. **Interactive Mode (`readOnly={false}`):** Used inside `ReviewForm` so customers can preview 1–5 star ratings on hover, select or clear a rating by clicking, and navigate stars via keyboard (`Tab`, `Enter`, `Space`) using accessible `<button>` elements.
2. **Read-Only Mode (`readOnly={true}`):** Used on two `ProductCard` components (and inside the post-submission confirmation summary) to render non-interactive average store ratings rounded to the nearest half-star (`0.5`).

---

## 2. Project Structure

```text
starrate/
├── index.html                        # HTML entry point
├── package.json                      # Scripts and dependencies
├── vite.config.js                    # Vite + Vitest (jsdom) configuration
├── .oxlintrc.json                    # Static linter rules (React Hooks & Fast Refresh)
├── README.md                         # Project documentation, analytical & viva guide
├── IMPLEMENTATION_PLAN.md            # Ten-stage workflow tracker
├── CHANGELOG.md                      # Stage-by-stage change history
├── public/
│   └── favicon.svg                   # Local vector star icon
├── docs/
│   └── screenshots/
│       └── README.md                 # Screenshot capture checklist & honest status note
└── src/
    ├── main.jsx                      # React root mount
    ├── index.css                     # Design tokens, typography, reduced-motion rules
    ├── App.jsx                       # Top-level page layout & product selection state
    ├── App.css                       # Responsive mobile, tablet & desktop showroom layout
    ├── data/
    │   └── products.js               # Static 6-product furniture catalog & seeded reviews
    ├── utils/
    │   └── reviewsStorage.js         # Safe localStorage persistence & live review stats
    ├── components/
    │   ├── StarRating.jsx            # Reusable interactive & read-only half-star component
    │   ├── StarRating.css            # Star fill, preview, hover, focus-visible & selected styles
    │   ├── ReviewForm.jsx            # Owns rating & comment state, validation, submission
    │   ├── ReviewForm.css            # Form controls, disabled/enabled CTA & confirmation card
    │   ├── ProductCard.jsx           # Furniture showcase card with local SVG & read-only stars
    │   ├── ProductCard.css           # Card layout and active review-target indicator
    │   ├── ProductReviewsList.jsx    # Per-card customer reviews feed & product filter tabs
    │   └── ProductReviewsList.css    # Reviews list, filter pills & new-review badge styles
    └── test/
        ├── setup.js                  # Registers @testing-library/jest-dom and DOM cleanup
        ├── StarRating.test.jsx       # 13 unit & component tests for StarRating
        ├── ReviewForm.test.jsx       # 4 state-lifting & form-validation tests
        ├── App.test.jsx              # 6 catalog integration, review feed & isolation tests
        ├── Stage7EdgeCases.test.jsx  # 8 end-to-end 12-scenario & boundary/XSS tests
        └── ReactFiberInspection.test.jsx # 1 live React 19 Fiber props & hooks check
```

---

## 3. Architecture Explanation

The application follows React's **unidirectional data flow** ("props down, events up"):

```mermaid
flowchart TD
    App["App (selectedProductId + static PRODUCTS)"]
    PC1["ProductCard #1 (Nordic Oak Chair — raw 4.4)"]
    PC2["ProductCard #2 (Walnut Coffee Table — raw 3.6)"]
    SR_RO1["StarRating (value=4.4, readOnly=true → 4.5 stars)"]
    SR_RO2["StarRating (value=3.6, readOnly=true → 3.5 stars)"]
    RF["ReviewForm (owns rating, comment, submittedReview, submissionCount)"]
    SR_INT["StarRating (max=5, value=rating, onChange=setRating, readOnly=false — owns hoverValue)"]
    SR_SUB["StarRating (Submitted Confirmation — readOnly=true)"]

    App --> PC1
    App --> PC2
    App --> RF
    PC1 --> SR_RO1
    PC2 --> SR_RO2
    RF -->|"value={rating}, onChange={setRating}"| SR_INT
    RF -.->|"After valid submit"| SR_SUB
```

### Key Architectural Principles
- **Single Source of Truth:** Every piece of mutable data lives in exactly one component. `ReviewForm` owns the selected `rating`; `StarRating` owns only transient `hoverValue`.
- **Controlled Component Pattern:** `StarRating` receives `value` and `onChange` from `ReviewForm`, behaving just like a controlled `<input>` element.
- **Draft State Isolation & Real Stored Averages:** Hovering or clicking draft stars inside `ReviewForm` never mutates `ProductCard` ratings; only a confirmed review submission saves to `localStorage` and recalculates that card's real review count and average rating.
- **Zero External Asset Fragility:** All furniture illustrations and star icons (including exact `0.5` left-half polygons) are rendered with deterministic inline SVGs.

---

## 4. Component Responsibility Breakdown

### `App` (`src/App.jsx`)
- Renders the **STARRATE** header, the six-item furniture catalog grid, the per-card `ProductReviewsList` feed, the `ReviewForm` panel, and the footer.
- Holds `selectedProductId` and `reviewsByProduct` (`useState`, hydrated from `localStorage` via `reviewsStorage.js`), derives real `reviewCount` and `averageRating` directly from each product's stored reviews list, and supports one-click reset back to initial demo reviews.

### `StarRating` (`src/components/StarRating.jsx`)
- **Accepted Props:**
  - `max` *(number, default `5`)* — Total stars rendered.
  - `value` *(number, default `0`)* — Controlled selected rating (interactive) or raw average rating (read-only).
  - `onChange` *(function)* — Callback invoked with the new rating (`1..max`, or `0` when clearing).
  - `readOnly` *(boolean, default `false`)* — Switches between interactive buttons and non-interactive display.
- **Local State:** Owns **only** `const [hoverValue, setHoverValue] = useState(0)`.
- **Interactive Mode (`readOnly === false`):**
  - Renders `max` `<button type="button">` elements with `aria-label="Rate X out of Y"` and `aria-pressed`.
  - Previews `hoverValue` on `onMouseEnter` and restores `value` on `onMouseLeave`.
  - Clicking the already-selected star (`selectedWholeRating === starNumber`) calls `onChange(0)` to clear the rating.
- **Read-Only Mode (`readOnly === true`):**
  - Rounds `value` to the nearest half-star via `Math.round(value * 2) / 2`.
  - Renders a non-interactive `<div role="img" aria-label="Rated X out of Y stars">` with full, half, and empty SVG polygons.

### `ReviewForm` (`src/components/ReviewForm.jsx`)
- Owns `rating` (`useState(0)`), `comment` (`useState('')`), `submittedReview` (`useState(null)`), and `submissionCount` (`useState(0)`).
- Displays the selected rating as text (`"4 out of 5"` when selected; `"No rating selected"` when `0`).
- Validates trimmed comment length (`comment.trim().length >= 20`) with a live character counter.
- Keeps **Submit Review** `disabled` until `rating >= 1` **and** trimmed comment length `>= 20`.
- Displays a `Submitted review confirmation` section after valid submission and resets `rating` and `comment`.

### `ProductCard` (`src/components/ProductCard.jsx`)
- Displays furniture category, custom inline SVG artwork (`chair`, `table`, `bookshelf`, `sideboard`, `nightstand`, `lamp`), title, price, wood/fabric details, review count, and a read-only `<StarRating value={product.averageRating} readOnly />` across six distinct raw averages (`4.8 → 5.0`, `4.4 → 4.5`, `4.1 → 4.0`, `3.6 → 3.5`, `2.9 → 3.0`, and `2.4 → 2.5` stars).

---

## 5. Props vs. State Explanation

| Aspect | Props (`max`, `value`, `onChange`, `readOnly`) | State (`hoverValue`, `rating`, `comment`) |
| :--- | :--- | :--- |
| **Definition** | Read-only configuration inputs passed from a parent component to a child component. | Mutable data managed inside a component via `useState` that triggers a re-render when updated. |
| **Mutability** | **Immutable** inside the receiving child (`StarRating` must never assign `value = 4`). | **Mutable** only through its setter (`setHoverValue`, `setRating`, `setComment`). |
| **Role in `StarRating`** | Configures *how many* stars exist (`max`), *what rating* is currently selected (`value`), *how* to notify the parent (`onChange`), and *whether* interaction is allowed (`readOnly`). | Tracks transient pointer position (`hoverValue`) while hovering over stars. |
| **Role in `ReviewForm`** | Receives `productName` and `maxStars` from `App`. | Owns the form's authoritative `rating`, `comment`, `submittedReview`, and `submissionCount`. |

---

## 6. Lifting State Up & What Breaks If `StarRating` Stores Selected State Locally (Required Task 4)

### Why We Lift `rating` Up into `ReviewForm`
When multiple UI elements need to read, validate, or reset the same piece of data, React requires **lifting state up** to their closest common ancestor (`ReviewForm`). In `ReviewForm`, four separate parts depend on `rating`:
1. The `<StarRating value={rating} onChange={setRating} />` control itself.
2. The text badge displaying `"4 out of 5"` (`selected-rating-text`).
3. The Submit button's disabled condition (`!(rating >= 1 && comment.trim().length >= 20)`).
4. The `handleSubmit` handler that packages `{ rating, comment }` into the submitted review and resets `setRating(0)`.

### What Breaks If `StarRating` Stores Selected Value in Its Own `useState`?
Suppose a developer mistakenly wrote `const [selected, setSelected] = useState(value)` inside `StarRating` instead of reading `value` directly from props:

1. **Form Reset Breaks After Submission:** When the user submits a review and `ReviewForm` calls `setRating(0)`, `StarRating`'s internal `selected` state ignores the updated `value={0}` prop (`useState(initialValue)` only reads its argument on the initial mount!). The form text says `"No rating selected"`, yet `StarRating` still displays **4 gold stars** on screen—a classic **split-brain UI bug**.
2. **Parent Text & Submit Validation Fall Out of Sync:** If `StarRating` updates only its own internal state without delegating control to `ReviewForm`, `ReviewForm` never knows a rating was chosen (or cleared): `"No rating selected"` never updates to `"4 out of 5"`, and the **Submit Review** button stays permanently disabled.
3. **Programmatic / External Updates Fail:** Any parent action (such as a "Clear Form" button or loading a saved draft rating) cannot update the visual stars because child state shadows the parent prop.
4. **Violates Single Source of Truth:** Duplicating `rating` in both parent and child creates two competing states that inevitably diverge during edge cases like clear-on-second-click.

---

## 7. Functional State Update Explanation (`setValue(v => v + 1)`)

In React, state updates scheduled with `useState` setters are **batched and asynchronous**. Within a single render's event handler, a state variable like `submissionCount` is a fixed constant captured by JavaScript closure from that render snapshot.

- **Direct value form (`setCount(count + 1)`):** Reads `count` from the current render closure. If called twice in the same handler (`setCount(count + 1); setCount(count + 1)`), both calls compute `0 + 1` and result in `1` instead of `2`. It can also overwrite newer updates inside asynchronous callbacks or timers (**stale closure bug**).
- **Functional update form (`setCount(prev => prev + 1)`):** Passes an updater function to React's state queue. React calls this function with the **most recent pending state (`prev`)**, guaranteeing accurate sequential increments even across batched updates or async handlers.
- **Where used in STARRATE:** In `src/components/ReviewForm.jsx`, `setSubmissionCount((prevCount) => prevCount + 1)` safely increments the submitted review counter whenever a new review is recorded.

---

## 8. Analytical Questions & Answers

### Question 1: Why should hover state stay inside `StarRating` while the selected value lives in the parent?
**Answer:**  
Hover preview (`hoverValue`) is purely **ephemeral visual feedback** localized to `StarRating`: no sibling or parent element (`"4 out of 5"` text, character counter, or Submit button validation) should change just because the user's cursor passed over a star. Keeping `hoverValue` inside `StarRating` encapsulates UI mechanics, avoids unnecessary re-renders of the entire `ReviewForm` on every mouse movement, and keeps parent logic clean. Conversely, the **selected rating** represents committed user input required by `ReviewForm` to display `"X out of 5"`, enable the Submit button, include the score in the submitted review, and reset the form to `0` after submission—so it must live in `ReviewForm`.

### Question 2: Explain props versus state using this component.
**Answer:**  
In `StarRating`, **`max`, `value`, `onChange`, and `readOnly` are props**: they are passed in from `ReviewForm` or `ProductCard` and treated as immutable configuration by `StarRating`. For example, `ProductCard` passes `value={4.4}` and `readOnly={true}` to render a static 4.5-star display, while `ReviewForm` passes `value={rating}` and `onChange={setRating}` to make it interactive. By contrast, **`hoverValue` inside `StarRating` and `rating` / `comment` inside `ReviewForm` are state**: they change over time in response to user events (`onMouseEnter`, `onMouseLeave`, `onClick`, `onChange`) and trigger React re-renders of the component that owns them (and its children receiving updated props).

### Question 3: Why is the functional update form, for example `setValue(v => v + 1)`, sometimes necessary?
**Answer:**  
Whenever the next state depends on the **previous state**, `setValue(v => v + 1)` is necessary because React batches state updates and closures capture state values from the render in which the function was created. If multiple updates occur in one event cycle (e.g., two rapid increments) or inside an asynchronous callback (`setTimeout`, `Promise`, event listener), referencing `value + 1` directly reads a stale snapshot and loses updates. Passing `v => v + 1` instructs React to compute the next value from the latest queued state at execution time, preventing race conditions and lost increments.

---

## 9. React Developer Tools Inspection Guide (Required Task 3)

To observe props and state live using **React Developer Tools**:

1. Start the app (`npm run dev`), open `http://localhost:5173` in Chrome/Firefox with the **React Developer Tools** extension installed, and open **DevTools → Components**.
2. Expand the component tree:
   `App` → `ReviewForm` → `StarRating` (interactive) and `App` → `ProductCard` → `StarRating` (read-only).
3. **Initial State:**
   - Select `ReviewForm`: under *hooks*, observe `State: 0` (`rating`) and `State: ""` (`comment`).
   - Select interactive `StarRating`: under *props*, observe `{ max: 5, value: 0, readOnly: false, onChange: ƒ bound dispatchSetState() }`; under *hooks*, observe `State: 0` (`hoverValue`).
4. **On Mouse Hover (e.g., hovering Star 4):**
   - Interactive `StarRating`'s local hook updates to `State: 4` (`hoverValue`), while its `value` prop remains `0` and `ReviewForm`'s `rating` state remains `0`.
5. **On Click (clicking Star 4):**
   - `StarRating` calls `onChange(4)` (`setRating`).
   - `ReviewForm`'s `rating` hook updates to `4`, passing `value: 4` down into `StarRating`'s props and rendering `"4 out of 5"`.
6. **On Second Click (clicking Star 4 again):**
   - `StarRating` detects `selectedWholeRating === 4` and calls `onChange(0)` + `setHoverValue(0)`.
   - `ReviewForm`'s `rating` hook returns to `0`, `StarRating` receives `value: 0`, and Submit becomes disabled again.
7. **On ProductCard's `StarRating`:**
   - Observe `{ value: 4.4, readOnly: true }` on Card 1 and `{ value: 3.6, readOnly: true }` on Card 2—neither changes when interacting with `ReviewForm`.

---

## 10. Screenshots Checklist (`docs/screenshots/`)

The following visual states are verified and cataloged in `docs/screenshots/` during Stage 9 quality checks:
- [ ] Full page layout showing **STARRATE** header, both furniture `ProductCard`s (`4.5` and `3.5` half-star averages), and `ReviewForm` in initial disabled state.
- [ ] Hover preview state over interactive stars inside `ReviewForm`.
- [ ] Selected rating state (`"4 out of 5"`) with comment below 20 characters (Submit still disabled).
- [ ] Valid rating + `>= 20`-character comment enabling the **Submit Review** button.
- [ ] Post-submission confirmation card displaying read-only stars alongside reset form state.
- [ ] Clear-on-second-click returning rating text to `"No rating selected"`.
- [ ] React Developer Tools Components tree showing `ReviewForm` state vs. `StarRating` props and local `hoverValue` state.

---

## 11. Setup, Run & Build Instructions

### Prerequisites
- **Node.js** `>= 18.0.0` (tested on `v26.12.0`)
- **npm** `>= 9.0.0` (tested on `11.20.0`)

### Commands
```bash
# 1. Navigate into the dedicated project directory
cd starrate

# 2. Install dependencies
npm install

# 3. Start the local development server (http://localhost:5173)
npm run dev

# 4. Run static code analysis (Oxlint — React Hooks & Fast Refresh rules)
npm run lint

# 5. Create an optimized production bundle in dist/
npm run build

# 6. Preview the production bundle locally
npm run preview
```

---

## 12. Testing Instructions

Automated unit, component, integration, accessibility, and edge-case tests are implemented with **Vitest**, **React Testing Library**, **`@testing-library/user-event`**, and **`jsdom`**.

```bash
# Run the complete automated test suite once (CI mode)
npm test

# Run Vitest in interactive watch mode during development
npm run test:watch
```

### Automated Test Suites (32 Tests Across 5 Files)
- **`src/test/StarRating.test.jsx` (13 tests):** Default props, controlled `value` ownership, local hover preview & mouse-leave restore, click selection, clear-on-second-click, keyboard `Tab`/`Enter`/`Space`, read-only lock, 5 half-star rounding cases, custom `max`, and invalid prop clamping.
- **`src/test/ReviewForm.test.jsx` (4 tests):** Initial disabled state, lifted state synchronization, 20-character trimmed comment validation, submit gating, and confirmation card + reset.
- **`src/test/App.test.jsx` (6 tests):** Header & 6 furniture cards (`5.0`, `4.5`, `4.0`, `3.5`, `3.0`, and `2.5` read-only averages), non-interactive read-only cards, strict state isolation from `ReviewForm`, switching reviewed furniture items, and per-card customer review feed persistence.
- **`src/test/Stage7EdgeCases.test.jsx` (8 tests):** End-to-end verification of all 12 mandatory scenarios, programmatic `submit` blocking when invalid, malformed prop resilience (`NaN`, `null`, `Infinity`, strings), and XSS/HTML escaping in submitted comments.
- **`src/test/ReactFiberInspection.test.jsx` (1 test):** Walks the committed React 19 Fiber tree (`fiberRoot.current`) to verify live `memoizedProps` and `useState` hook values across hover, mouse-leave, click, and second-click clear.

---

## 13. Viva Demonstration Script (3-Minute Live Walkthrough)

1. **Show Reusability on Load (30s):** Point to the **STARRATE** showroom page. Highlight the two furniture cards (*Nordic Oak Lounge Chair* with raw `4.4 → 4.5` stars and *Walnut Minimalist Coffee Table* with raw `3.6 → 3.5` stars). Click the product card stars to show they are `readOnly` and cannot be modified.
2. **Demonstrate Local Hover vs. Lifted Selection (45s):** Open **React DevTools → Components**. Hover across stars 1 to 5 in `ReviewForm`: show that `StarRating`'s local `hoverValue` hook updates while `ReviewForm`'s `rating` stays `0` and text still reads `"No rating selected"`. Move the mouse away to show it restores `0`.
3. **Select & Clear Rating + Keyboard Support (45s):** Click Star 4 (`"4 out of 5"` appears; `ReviewForm` state becomes `4`). Click Star 4 a second time to show it clears back to `"No rating selected"`. Press `Tab` to focus `"Rate 5 out of 5"` (showing the `:focus-visible` ring and `aria-label`) and press `Enter` to select `5 out of 5`.
4. **Demonstrate 20-Character Validation & Persistent Submission (45s):** Show that **Submit Review** is still disabled. Type a 15-character comment (`"Nice oak chair."`)—button stays disabled (`"5 more characters needed"`). Expand to `"Solid white oak frame and supportive cushions!"` (`>= 20` characters)—button enables. Click **Submit Review**: point out the green confirmation card, the new saved entry in **Customer Reviews**, the card's real review count incrementing (`3 reviews → 4 reviews`), and refresh the browser to show `localStorage` persistence.
5. **Run Test Suite (15s):** Run `npm test` in the terminal to show all **32 automated tests** passing in ~1.5 seconds.

---

## 14. Viva Voce Questions & Answers (18 Questions)

1. **Q: What makes `StarRating` a reusable component in this project?**  
   **A:** Instead of hardcoding behavior for one screen, `StarRating` is parameterized via props (`max`, `value`, `onChange`, `readOnly`). Passing `readOnly={true}` renders half-star catalog averages on `ProductCard`, while passing `value={rating}` and `onChange={setRating}` renders an interactive input inside `ReviewForm`.

2. **Q: Why does `StarRating` use default parameters `{ max = 5, value = 0, onChange, readOnly = false }`?**  
   **A:** Default prop values make the component ergonomic and safe to use in the most common case (a 5-star interactive control) without forcing callers to pass `max={5}` and `readOnly={false}` every time.

3. **Q: What is a controlled component in React, and how is `StarRating` controlled?**  
   **A:** A controlled component does not hold its own authoritative value in state; instead, it receives its current value via a prop (`value`) and requests changes via a callback prop (`onChange`). `ReviewForm` owns `rating` and passes `value={rating}` and `onChange={setRating}` to `StarRating`.

4. **Q: How does clicking the currently selected star clear the rating?**  
   **A:** Inside `handleStarClick(starNumber)`, the component compares the clicked `starNumber` with `selectedWholeRating`. If they are equal (`selectedWholeRating === starNumber`), it computes `nextRating = 0`, resets `setHoverValue(0)`, and calls `onChange(0)`.

5. **Q: Why do we also call `setHoverValue(0)` when clearing a star on the second click?**  
   **A:** Because the user's cursor is still positioned over that star button at the moment of the second click. Without resetting `hoverValue` to `0`, `hoverValue` would continue previewing those stars as filled until the mouse moved outside the group.

6. **Q: How are average ratings rounded to the nearest half-star in read-only mode?**  
   **A:** Using the formula `Math.round(value * 2) / 2`. Multiplying by `2` converts halves into whole integers (`4.4 * 2 = 8.8`), `Math.round(8.8)` rounds to `9`, and dividing by `2` yields `4.5`. Similarly, `3.6 * 2 = 7.2 → 7 / 2 = 3.5`.

7. **Q: How does STARRATE render a crisp half-star without external icon libraries or duplicate SVG ID bugs?**  
   **A:** Each star is an inline `24×24` `<svg>`. Because the 5-pointed star polygon is vertically symmetric along `x = 12`, a half-star simply renders a second `<polygon>` using only the left-half coordinates (`12,2 → 8.91,8.26 → 2,9.27 → 7,14.14 → 5.82,21.02 → 12,17.77`) over the neutral star track—requiring zero `<linearGradient>` IDs.

8. **Q: Why must every interactive star button explicitly specify `type="button"`?**  
   **A:** Inside an HTML `<form>`, a `<button>` without a `type` attribute defaults to `type="submit"`. Omitting `type="button"` would cause clicking a star or pressing `Enter` on a star to accidentally trigger form submission.

9. **Q: How do screen-reader and keyboard-only users interact with `StarRating`?**  
   **A:** In interactive mode, each star is a native `<button type="button">` with `aria-label="Rate X out of Y"` and `aria-pressed={isSelected}`. Keyboard users press `Tab` / `Shift+Tab` to move focus (with a visible `:focus-visible` outline) and `Enter` or `Space` to select or clear a rating.

10. **Q: Why does read-only mode render `<div role="img" aria-label="Rated 4.5 out of 5 stars">` instead of five `<button>` elements?**  
    **A:** Average ratings on `ProductCard` are informational, not interactive controls. Rendering non-interactive `<span aria-hidden="true">` icons inside a single `role="img"` container prevents keyboard users from having to tab through 10 dead controls across product cards while giving screen readers one clear summary announcement.

11. **Q: Why do we validate `comment.trim().length >= 20` instead of `comment.length >= 20`?**  
    **A:** Using `.trim()` strips leading and trailing whitespace so a user cannot bypass the 20-character review rule by pressing the spacebar 20 times.

12. **Q: Why do we check `if (!isSubmitEnabled) return` inside `handleSubmit` even though the Submit button has `disabled={!isSubmitEnabled}`?**  
    **A:** Defense in depth: a user or script could remove the `disabled` attribute in browser DevTools or dispatch a synthetic `submit` event on the `<form>`. Guarding `handleSubmit` guarantees invalid data is never accepted.

13. **Q: Why does changing the rating in `ReviewForm` not alter the ratings on the two `ProductCard`s?**  
    **A:** `ProductCard`s read static `product.averageRating` (`4.4` and `3.6`) from `PRODUCTS` with `readOnly={true}`, whereas `ReviewForm` manages its own independent `rating` state via `useState(0)`. Their states are completely isolated.

14. **Q: Why did we pass `key={selectedProduct.id}` to `<ReviewForm />` in `App.jsx`?**  
    **A:** In React, changing a component's `key` instructs React to unmount the previous instance and mount a fresh instance, cleanly resetting draft `rating`, `comment`, and previous confirmation messages when switching from reviewing the Chair to the Coffee Table.

15. **Q: What does the `useId()` hook do in `ReviewForm.jsx`?**  
    **A:** `useId()` generates unique, deterministic accessibility IDs linking `<label htmlFor={commentInputId}>` and `aria-describedby={commentHelpId}` to the `<textarea>`, avoiding hardcoded ID collisions if multiple forms are rendered on one page.

16. **Q: How does React protect the submitted review section against Cross-Site Scripting (XSS)?**  
    **A:** React automatically escapes string expressions rendered inside JSX (`{submittedReview.comment}`) into text nodes rather than parsing raw HTML, neutralizing injected tags like `<script>` or `<img onerror=...>`.

17. **Q: What is the difference between `fireEvent` and `userEvent` in React Testing Library?**  
    **A:** `fireEvent` dispatches a single low-level DOM event, whereas `userEvent` simulates complete real browser interaction sequences (such as `pointerOver`, `mouseEnter`, `focus`, `pointerDown`, and `click`, or keystrokes into focused elements), catching realistic UI bugs.

18. **Q: What happens if invalid props such as `max={-2}` or `value={NaN}` are passed to `StarRating`?**  
    **A:** `normalizeMax` falls back to `5` when `max` is not a finite number `>= 1`, and `normalizeValue` falls back to `0` (and clamps valid numbers to `[0, safeMax]`), ensuring `Array.from` never throws a `RangeError` and the UI never displays `NaN`.
