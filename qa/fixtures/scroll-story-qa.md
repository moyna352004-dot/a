# Scroll Story Browser QA

## Environment
Chromium 144.0.7559.96; Playwright Python 1.57.0; `qa/fixtures/scroll-story.html`.

## Results
- Viewports: 390×844 and 1440×844.
- Native scroll remains enabled; scrolling to the Workflow section moved scrollY to 1174px mobile and 1301px desktop.
- CSS scroll-driven animation timeline computed as `view()`.
- No horizontal overflow at either viewport.
- Reduced-motion emulation set animation to `none`, opacity to 1, and scroll behavior to `auto`.
- Content remains in normal DOM reading order; navigation uses ordinary anchor links.
- No scroll hijacking or forced waiting behavior.

## Limits
This verifies the fixture only; it does not test an unrelated production landing page or low-end physical devices.
