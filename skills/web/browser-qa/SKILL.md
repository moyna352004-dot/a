---
name: browser-qa
description: Verify rendered interfaces, working interactions, navigation, and responsive behavior in real browsers.
---

# Browser QA

## Inputs
Running app or HTML fixture, routes, target browsers/viewports, acceptance criteria, and test accounts if needed.

## Workflow
1. Identify the exact build/commit, route list, and critical user journeys.
2. Test narrow, medium, and wide viewports; record viewport and document dimensions.
3. Inspect console errors, failed requests, and page exceptions.
4. Exercise navigation, links/deep links, forms, dialogs, downloads, keyboard focus, and status feedback.
5. Test empty/error/loading/success states and repeated/rapid actions.
6. Verify reload, back/forward, and direct route entry.
7. Capture screenshots or exact reproduction notes for defects; distinguish fixture results from production.
8. Re-run affected flows after fixes and record browser/version.

## Output contract
Route/viewport matrix, interaction results, console/network findings, screenshots/reproduction notes, and unresolved risks.

## Quality and safety gate
Never report a browser check that was not actually performed. A static fixture pass does not certify an unrelated production app.
