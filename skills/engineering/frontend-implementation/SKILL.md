---
name: frontend-implementation
description: Implement frontend features with predictable state, working controls, responsive behavior, and accessible interactions.
---

# Frontend Implementation

## Inputs
Framework/version, requirements, design tokens, API contract, supported viewports, existing architecture, and acceptance criteria.

## Workflow
1. Inspect components, routing, state patterns, dependencies, design tokens, and runtime before editing.
2. Convert requirements into observable states: idle, loading, success, empty, validation error, server error, offline, and cancelled.
3. Model state predictably; prevent stale responses, race conditions, and updates after unmount/navigation.
4. Implement every visible control with a real action; remove decorative fake buttons/links and dead-end flows.
5. Validate inputs for usability on the client and independently on the server; never treat client validation as security.
6. Use semantic HTML, accessible names, keyboard interaction, visible focus, language tags, and live status announcements.
7. Handle cancellation, retries, duplicate submissions, idempotency, and optimistic-update rollback.
8. Test long text, localization, zoom, reflow, touch targets, and loading/error states at representative viewports.
9. Add component and integration tests for positive, negative, and edge states; mock external services explicitly.
10. Verify against the actual API contract; document changed files, exact test results, and any mocked or untested path.

## External engineering guidance
- For React/Next.js implementation, read `external-skills/vercel/react-best-practices/SKILL.md` and consult `REFERENCE.md` for the full performance rules.
- Apply the highest-impact categories first: eliminate request waterfalls, reduce bundle size, use correct server/client boundaries, and prevent unnecessary rerenders.
- For visual implementation, also consult the UI/UX Pro Max stack CSV matching the actual framework (for example `data/stacks/nextjs.csv` or `data/stacks/react.csv`).
- Never apply React-specific advice to a non-React project without checking the actual stack.

## Output contract
Implemented components, state model, working-control map, API assumptions, responsive/accessibility checklist, changed files, and exact test evidence.

## Quality and safety gate
Never rely on frontend checks for security or authorization. Do not claim runtime or accessibility success from code inspection alone. Preserve existing behavior unless a change is required.
