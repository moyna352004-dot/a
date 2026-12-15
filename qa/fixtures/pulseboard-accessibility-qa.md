# PulseBoard Accessibility QA

## Environment
Chromium 144.0.7559.96; Playwright Python 1.57.0; 390×844 mobile viewport.

## Verified
- Document language is declared; Bengali passage has `lang="bn"`.
- One H1; semantic H2 section headings.
- Skip-to-content link is first keyboard focus target and has a visible focus outline.
- Account dialog has an accessible name, opens by button, closes with Escape, and returns focus to the trigger.
- Task input has a programmatic label and required validation.
- Table has four column headers with `scope="col"`.
- Chart exposes `role="img"` and an accessible label.
- Status feedback uses `role="status"` and `aria-live="polite"`.
- Buttons have accessible text names.
- Reduced-motion emulation sets animation duration to 0.01ms.
- Light theme contrast: text 15.42:1; muted 5.59:1; primary button white text 6.17:1; danger 6.16:1.
- Keyboard interaction completed without page errors.

## Limitations
- No screen-reader engine or manual user testing was available.
- This is a static fixture audit, not a WCAG conformance claim for a production app.
