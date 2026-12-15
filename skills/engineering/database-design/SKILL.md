---
name: database-design
description: Model relational data with integrity, query performance, tenancy, and access control.
---

# Database Design

## Inputs
Entities, relationships, query patterns, tenancy model, data sensitivity, retention, and expected scale.

## Workflow
1. Identify entities, ownership, cardinality, and lifecycle states.
2. Define primary/foreign keys, unique constraints, nullability, checks, and deletion behavior.
3. Normalize first; denormalize only for a measured query or operational reason.
4. Index actual filter, join, sort, and uniqueness patterns; consider write amplification.
5. Plan additive migrations, backfills, lock impact, rollback, and compatibility with deployed application versions.
6. Define tenant isolation, row-level authorization, retention, backup, and restore boundaries.
7. Test concurrent writes, duplicate requests, invalid references, privilege escalation, and query plans.
8. Document invariants that must be enforced by the database rather than only application code.

## Output contract
Schema proposal/DDL, constraints, index rationale, migration and rollback plan, access-policy checklist, and test cases.

## Quality and safety gate
Do not rely on client-side or application-only checks for critical integrity and tenant isolation. Never expose production data in test fixtures.
