---
name: architecture
description: Choose a maintainable, secure system architecture from requirements, risk, and operational constraints.
---

# Application Architecture

## Inputs
Requirements, traffic/scale, data sensitivity, team skills, budget, integrations, deployment model, and reliability goals.

## Workflow
1. Identify user journeys, system boundaries, trust zones, and data classification.
2. Map synchronous and asynchronous data flows, including retries and failure paths.
3. Compare the simplest viable architecture options with explicit trade-offs.
4. Define API, storage, authn/authz, background jobs, observability, and backup responsibilities.
5. Define tenant isolation, secrets management, rate limits, and abuse controls.
6. Document scaling limits, cost triggers, and a migration path before adding infrastructure.
7. Record decisions and rejected alternatives in an ADR.
8. Validate the architecture against team operations and recovery capacity.

## Output contract
Architecture decision record, component/data-flow diagram, trust-boundary map, failure behavior, cost/risk trade-offs, and migration plan.

## Quality and safety gate
Avoid premature microservices and infrastructure the user cannot operate. Never treat client-side authorization as a security boundary.
