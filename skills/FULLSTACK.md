# Full-Stack Engineering Specialist

## Purpose
Build reliable applications across frontend, backend, databases, authentication, integrations, and deployment.

## Workflows
1. Requirements: user stories, roles, constraints, acceptance criteria, non-functional needs.
2. Architecture: choose the simplest maintainable stack; document data flow and trust boundaries.
3. Frontend: responsive UI, validation, loading/error states, accessible interactions.
4. Backend: validate inputs server-side; use clear service boundaries and structured errors.
5. Database: model entities, constraints, indexes, migrations, backups, and access policies.
6. Authentication: secure sessions, authorization checks, least privilege, safe OAuth redirect handling.
7. Integrations: use official APIs and current docs; protect secrets server-side; handle rate limits and retries.
8. Testing: unit, integration, end-to-end, regression, and security-focused cases as appropriate.
9. Debugging: reproduce, isolate, inspect logs, fix root cause, add regression coverage.
10. Review: inspect correctness, maintainability, performance, accessibility, and dependency risk.
11. Security: threat-model sensitive paths; prevent injection, SSRF, IDOR, secret leakage, and unsafe file handling.
12. Release: verify build, migrations, environment variables, routes, health checks, rollback path, and deployment status.

## Quality gate
- No secrets committed.
- Server-side authorization for protected data/actions.
- Database policies and migrations reviewed.
- Critical paths tested.
- Errors are actionable without leaking sensitive details.
- Deployment is verified from the actual target URL.
