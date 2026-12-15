---
name: frontend-implementation
description: Implement frontend features with robust state, validation, responsive behavior, and accessibility.
---

# Frontend Implementation

## Inputs
Framework/version, feature requirements, design tokens, API contract, supported viewports, and acceptance criteria.

## Workflow
1. Inspect existing components, routing, state patterns, and package versions before editing.
2. Translate requirements into observable states: idle, loading, success, empty, validation error, server error, offline, and cancelled where applicable.
3. Model UI state predictably; prevent stale responses and race conditions.
4. Validate input for usability on the client and assume the server validates independently.
5. Use semantic HTML, accessible names, keyboard interaction, visible focus, and status announcements.
6. Handle cancellation, retries, duplicate submissions, and idempotency for actions.
7. Design responsive behavior for long text, localization, zoom, and touch targets.
8. Add component tests for primary, negative, and edge-state behavior.
9. Verify integration with the actual API contract and document untested runtime paths.

## Output contract
Implemented components, state model, interaction notes, responsive/accessibility checklist, and exact test evidence.

## Quality and safety gate
Never rely on frontend checks for security or authorization. Do not claim accessibility or runtime success from code inspection alone.
