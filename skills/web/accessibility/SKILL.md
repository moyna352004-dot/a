---
name: accessibility
description: Audit and improve interface accessibility for keyboard, screen readers, reflow, language, motion, and contrast.
---

# Accessibility

## Inputs
Routes/components, user flows, content languages, target standard, viewport/zoom needs, and assistive-technology availability.

## Workflow
1. Inspect semantic landmarks, heading order, document language, and language tags for mixed-script passages.
2. Verify accessible names, roles, labels, table headers, dialog names, form errors, and live status announcements.
3. Test keyboard-only navigation, focus order/visibility, skip links, dialogs, and escape/return focus.
4. Calculate actual foreground/background contrast and verify non-color status cues.
5. Test 320px reflow, 200% zoom, text resizing, orientation, and no two-dimensional scrolling for ordinary content.
6. Check reduced motion, animation triggers, and pause/disable options where required.
7. Review alt text, captions/transcripts, and media controls where media exists.
8. Use automated checks as support, then perform manual keyboard and screen-reader checks when tools are available.
9. Rank findings by severity, affected users, reproducibility, and remediation effort; retest fixes.

## Output contract
Findings with severity, route/state/viewport evidence, reproduction, remediation, and verified/unverified status.

## Quality and safety gate
Automated scans are not a substitute for manual assistive-technology checks. Never claim WCAG conformance from a partial fixture audit.
