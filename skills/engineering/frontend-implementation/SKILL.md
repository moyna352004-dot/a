---
name: frontend-implementation
description: Implement frontend features with predictable state, working controls, responsive behavior, and accessible interactions.
---

# Frontend Implementation

## Inputs
Framework/version, requirements, design tokens, API contract, supported viewports, and acceptance criteria.

## Workflow
1. Inspect components, routing, state patterns, dependencies, and runtime before editing.
2. Convert requirements into observable states: idle, loading, success, empty, validation error, server error, offline, and cancelled.
3. Model state predictably; prevent stale responses and race conditions.
4. Implement every visible control with a real action; remove decorative fake buttons/links.
5. Validate inputs for usability on the client and independently on the server.
6. Use semantic HTML, accessible names, keyboard interaction, visible focus, language tags, and live status announcements.
7. Handle cancellation, retries, duplicate submissions, and idempotency.
8. Test long text, localization, zoom, reflow, and touch targets at representative viewports.
9. Add component and integration tests for positive, negative, and edge states.
10. Verify against the actual API contract; document any mocked or untested path.

## Output contract
Implemented components, state model, working-control map, responsive/accessibility checklist, changed files, and exact test evidence.

## Quality and safety gate
Never rely on frontend checks for security or authorization. Do not claim runtime or accessibility success from code inspection alone.
