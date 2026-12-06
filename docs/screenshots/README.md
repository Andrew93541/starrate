# Screenshots & React DevTools Evidence Directory

## Status Note (Honest Environment Record)

During automated Stage 9 verification, Chrome DevTools MCP could not attach to a local Google Chrome session because remote debugging was not enabled on the host browser (`/Users/andrew/Library/Application Support/Google/Chrome/DevToolsActivePort` not found). In strict compliance with academic integrity and project engineering rules, **zero screenshots were fabricated**.

Runtime component props (`max`, `value`, `onChange`, `readOnly`) and hook states (`hoverValue` in `StarRating`, `rating` and `comment` in `ReviewForm`) were verified programmatically against live React 19 Fiber nodes in `src/test/ReactFiberInspection.test.jsx`.

---

## Recommended Screenshots to Place in This Folder Before Submission

Start the development server (`npm run dev` → `http://localhost:5173`) and save the following genuine screenshots into `docs/screenshots/`:

1. `01-initial-showroom-and-form.png` — Initial page showing **STARRATE** header, both furniture `ProductCard`s (`4.5` and `3.5` half-star read-only averages), and `ReviewForm` with Submit disabled.
2. `02-hover-preview-3-stars.png` — Cursor hovering over Star 3 showing local preview fill while selected text still reads `"No rating selected"`.
3. `03-selected-4-stars-short-comment-disabled.png` — Star 4 selected (`"4 out of 5"`) with a `< 20`-character comment showing Submit still disabled.
4. `04-valid-rating-and-comment-enabled.png` — Star 4 selected + `>= 20`-character comment showing **Submit Review** enabled.
5. `05-submitted-review-confirmation.png` — Post-submission green confirmation card showing read-only stars alongside the reset form.
6. `06-react-devtools-props-and-state.png` — Browser **React Developer Tools → Components** panel showing `ReviewForm` state (`rating`, `comment`) and `StarRating` props (`value`, `onChange`, `readOnly`) + local hook state (`hoverValue`).
