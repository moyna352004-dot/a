---
name: fullstack-engineering
description: Design, implement, and maintain full-stack applications with secure frontend, backend, database, and deployment practices.
---

# Full-Stack Engineering

## Workflow
1. Translate the request into user stories, roles, constraints, and acceptance criteria.
2. Inspect the repository and identify framework versions, package manager, scripts, architecture, and existing conventions.
3. Draw the data flow and trust boundaries before changing authentication, payments, uploads, or integrations.
4. Design database constraints, indexes, migrations, and row-level access rules before UI wiring.
5. Validate all untrusted inputs on the server. Treat client-side validation as usability only.
6. Enforce authorization at every protected server action and data boundary.
7. Keep secrets server-side; use environment variables or the platform's secret store.
8. Add tests for critical paths and regression cases.
9. Run format/lint, typecheck, tests, and production build as available.
10. Verify deployed routes and health checks only when deployment access is available and authorized.

## Output
Architecture summary, changed files, migrations/config changes, tests run with exact outcomes, deployment status, and rollback considerations.
