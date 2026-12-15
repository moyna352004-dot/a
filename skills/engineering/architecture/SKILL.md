---
name: architecture
description: Choose a maintainable, secure system architecture from requirements, risk, and operational constraints.
---

# Application Architecture

## Inputs
Requirements, traffic/scale assumptions, data sensitivity, team skills, budget, integrations, deployment model, reliability goals, and operational constraints.

## Workflow
1. Identify user journeys, system boundaries, trust zones, data classification, and critical availability needs.
2. Map synchronous and asynchronous data flows, including retries, idempotency, queues, and failure paths.
3. Compare the simplest viable architecture options with explicit trade-offs in complexity, cost, security, and operations.
4. Define API boundaries, storage, authentication/authorization, background jobs, observability, and backup responsibilities.
5. Define tenant isolation, secrets management, rate limits, abuse controls, and data retention/deletion paths.
6. Identify single points of failure, recovery objectives, dependency outages, and degraded-mode behavior.
7. Document scaling limits, cost triggers, and a migration path before adding infrastructure.
8. Record key decisions and rejected alternatives in an ADR with assumptions and consequences.
9. Validate the architecture against team skills, deployment capabilities, on-call/recovery capacity, and free-tier limits.
10. Provide a phased implementation plan with measurable architecture acceptance checks.

## Output contract
Architecture decision record, component/data-flow diagram, trust-boundary map, failure behavior, cost/risk trade-offs, operational responsibilities, and migration plan.

## Quality and safety gate
Avoid premature microservices and infrastructure the team cannot operate. Never treat client-side authorization as a security boundary. Mark traffic, cost, and reliability estimates as assumptions until measured.
