# PulseBoard Browser QA Fixture

## Environment
- Chromium 144.0.7559.96
- Playwright Python 1.57.0
- Test page: `qa/fixtures/pulseboard-preview.html`
- Viewports: 390×844 mobile and 1440×1000 desktop

## Before/after results
| Check | Before | After |
|---|---:|---:|
| Mobile document width | 1200px | 390px |
| Mobile viewport width | 390px | 390px |
| Horizontal overflow | FAIL (810px overflow) | PASS (none) |
| Desktop horizontal overflow | none | none |
| Bengali font stack | Arial fallback | Noto Sans Bengali, Noto Sans, system-ui |
| Reduced-motion fallback | absent | animation duration 0.01ms |

## Accessibility and layout checks
- One primary H1 present.
- Skip-to-content link is first keyboard focus target.
- All buttons have accessible text names.
- Chart has role="img" and an accessible label.
- Mobile priority-task table hides secondary columns and keeps task/status readable.
- Noto Sans Bengali is available in the browser environment; `document.fonts.check('16px "Noto Sans Bengali"')` returned true.
- No horizontal overflow at either tested viewport.
- Reduced-motion emulation reduced the bar animation duration to 0.01ms.

## Contrast calculations
- Main text `#172033` on `#F7F9FC`: 15.42:1.
- Muted text `#596579` on `#F7F9FC`: 5.59:1.
- White button text on `#3559C7`: 6.17:1.
- Danger text `#B42336` on `#F7F9FC`: 6.16:1.

## Visual audit findings
1. Before: fixed 1200px shell caused mobile horizontal overflow. After: fluid shell and content-driven breakpoints.
2. Before: body copy was 11px and muted text contrast was approximately 4.0:1. After: 16px body type and muted text contrast 5.59:1.
3. Before: every action had similar visual weight. After: one primary action and subordinate secondary action.
4. Before: repeated animation had no reduced-motion path. After: reduced-motion preference disables the animation.
5. Before: mobile table was unreadable because all columns were squeezed. After: secondary columns are hidden and the primary task/status pair remains readable.

## Evidence limits
Screenshots were generated and inspected in the test runtime. No real user study, screen-reader certification, or production app route was tested. The HTML is a static fixture, not a deployed application.
