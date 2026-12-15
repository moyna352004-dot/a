---
name: accessibility
description: Audit and improve interface accessibility for keyboard, screen readers, reflow, language, motion, and contrast.
---

# Accessibility

## Inputs
Routes/components, user flows, content languages, target standard/version, viewport/zoom needs, and assistive-technology availability.

## Workflow
1. Define audit scope, applicable WCAG version/level, routes, states, languages, and devices; record what cannot be tested.
2. Inspect semantic landmarks, heading order, document language, and language tags for mixed-script passages.
3. Verify accessible names, roles, labels, table headers, dialog names, form errors, and live status announcements.
4. Test keyboard-only navigation, focus order/visibility, skip links, dialogs, menus, escape behavior, and return focus.
5. Calculate actual foreground/background contrast and verify non-color status cues, focus indicators, and control boundaries.
6. Test reflow at 320 CSS pixels, 200% zoom, text resizing, orientation, and ordinary content without two-dimensional scrolling.
7. Check reduced motion, animation triggers, pause/disable options, and interactions that may cause vestibular discomfort.
8. Review alt text, captions/transcripts, media controls, form instructions, error recovery, and cognitive load where relevant.
9. Use automated checks as support, then perform manual keyboard and screen-reader checks when tools are available.
10. Rank findings by severity, affected users, reproducibility, and remediation effort; retest fixes and record evidence.

## Output contract
Audit scope/standard, route-state matrix, findings with severity and evidence, reproduction, remediation, retest status, and verified/unverified limitations.

## Quality and safety gate
Automated scans are not a substitute for manual assistive-technology checks. Never claim WCAG conformance from a partial fixture audit or from a single page.
