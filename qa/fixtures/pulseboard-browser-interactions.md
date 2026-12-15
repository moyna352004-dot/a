# PulseBoard Browser QA — Functional Interactions

## Environment
Chromium 144.0.7559.96; Playwright Python 1.57.0.

## Viewport matrix
| Viewport | Document width | Result |
|---:|---:|---|
| 320px | 320px | PASS |
| 390px | 390px | PASS |
| 768px | 768px | PASS |
| 1440px | 1440px | PASS |

No horizontal overflow at tested widths.

## Functional checks
- All internal anchor targets exist.
- Account button opens the account dialog; Escape closes it.
- New task opens a labeled form; submitting adds a task row and announces success.
- Export button downloads `pulseboard-priority-tasks.csv`.
- Activity navigation updates the URL fragment to `#activity` at desktop width.
- Reduced-motion preference is honored.
- No uncaught page errors were recorded.
- All visible buttons have accessible text names.

## Limits
The browser target is a controlled static fixture. No production routes, external network APIs, or real user account were tested.
