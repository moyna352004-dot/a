---
name: architecture
description: Choose a maintainable system architecture from requirements and constraints.
---

# Application Architecture

## Inputs
requirements, traffic, data sensitivity, team skills, budget.

## Workflow
1. Identify system boundaries and trust zones.

2. Map core data flows.

3. Compare the simplest viable architecture options.

4. Define API, storage, auth, background jobs, and failure behavior.

5. Document scaling limits and migration path.

6. Validate choices against cost and operational capacity.

## Output contract
Architecture decision record and component/data-flow diagram.

## Quality and safety gate
Avoid premature microservices and infrastructure the user cannot operate.
