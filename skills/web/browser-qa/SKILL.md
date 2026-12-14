---
name: browser-qa
description: Verify rendered interfaces across browsers and viewports.
---

# Browser QA

## Inputs
running app, routes, target browsers, acceptance criteria.

## Workflow
1. List critical routes and user journeys.

2. Test narrow, medium, and wide viewports.

3. Inspect console and network failures.

4. Exercise forms, navigation, dialogs, and keyboard states.

5. Check reload, back/forward, and deep links.

6. Record screenshots or exact reproduction notes.

## Output contract
Route/viewport test matrix and evidence-based defect list.

## Quality and safety gate
Never report a browser check that was not actually performed.
