---
name: browser-qa
description: Verify rendered interfaces, working interactions, navigation, and responsive behavior in real browsers.
---

# Browser QA

## Inputs
Running app or HTML fixture, exact build/commit, routes, target browsers/viewports, acceptance criteria, and authorized test accounts.

## Workflow
1. Identify the exact build/commit, environment, route list, and critical user journeys.
2. Define a route/viewport matrix and select representative narrow, medium, wide, and zoomed layouts.
3. Open each route directly and through in-app navigation; verify reload, back/forward, and deep-link behavior.
4. Inspect console errors, failed requests, page exceptions, and unexpected redirects.
5. Exercise links, forms, validation, dialogs, downloads, keyboard focus, menus, and status feedback.
6. Test empty, loading, error, success, permission, offline, and retry states.
7. Test rapid repeated actions, cancellation, slow responses, and duplicate submissions.
8. Verify responsive overflow, focus visibility, touch targets, and text scaling.
9. Capture screenshots or exact reproduction notes with browser/version, viewport, and build identifier.
10. Re-run affected journeys after fixes and record verified versus untested areas.

## External browser-testing guidance
Read and apply `external-skills/anthropic/webapp-testing/SKILL.md` for Playwright-driven browser testing, server lifecycle management and browser console/element inspection. Use its examples as patterns, but run them only against the exact authorized local or preview environment. For accessibility, responsive and motion review, also consult the Vercel Web Interface Guidelines link in `docs/agency-webcraft/SOURCE-MANIFEST.md`.

## Output contract
Route/viewport matrix, build/browser versions, interaction results, console/network findings, screenshots or reproduction notes, regression status, and unresolved risks.

## Quality and safety gate
Never report a browser check that was not actually performed. A static fixture pass does not certify an unrelated production app. Use only authorized test accounts and avoid destructive production actions.
