# ADR: PulseBoard Modular Monolith

- Status: Accepted for synthetic architecture exercise
- Date: 2026-12-15

## Context
PulseBoard needs team-scoped analytics, task management, bilingual UI, and a free-first operating model. The initial scale and team size do not justify microservices.

## Decision
Use a modular web application with:
- Frontend and server routes in one deployable app.
- Managed Postgres as the source of truth.
- Provider-backed authentication with PKCE and server-side sessions.
- Team membership and row-level policies enforced at the database/server boundary.
- Object storage only for uploaded assets; no large media in relational rows.
- A small background-job mechanism only when work exceeds request latency.
- Structured logs with request IDs and secret/PII redaction.

## Trust boundaries
- Browser input is untrusted.
- Server validates schemas and authorizes each team/resource action.
- Database constraints and row-level policies protect tenant isolation.
- Provider tokens and service secrets remain server-side.
- External integrations have timeouts, bounded retries, and idempotency where possible.

## Failure behavior
- Database unavailable: return safe retryable error; do not show stale success.
- Provider unavailable: keep core dashboard usable and show integration status.
- Duplicate task submission: idempotency key or unique constraint prevents duplicate writes.
- Background job retry: bounded attempts and dead-letter/manual review path.

## Cost and migration
Start with managed services and quotas; monitor storage, egress, compute, and inactivity limits. Split services only when measured scaling or team ownership justifies the operational cost.

## Rejected alternatives
- Microservices: unnecessary operational overhead for the initial scope.
- Client-only authorization: unacceptable tenant-isolation risk.
- Store video/media blobs in Postgres: poor fit for large objects.
