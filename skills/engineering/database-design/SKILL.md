---
name: database-design
description: Model relational data with integrity, query performance, tenancy, and access control.
---

# Database Design

## Inputs
Entities, relationships, query patterns, tenancy model, data sensitivity, retention, expected scale, and migration constraints.

## Workflow
1. Identify entities, ownership, cardinality, lifecycle states, and system-of-record boundaries.
2. Define primary/foreign keys, unique constraints, nullability, checks, and deletion/update behavior.
3. Normalize first; denormalize only for a measured query or operational reason, and document the trade-off.
4. Index actual filter, join, sort, and uniqueness patterns; consider selectivity and write amplification.
5. Plan additive migrations, backfills, lock impact, application-version compatibility, and rollback strategy.
6. Define tenant isolation, row-level authorization, least privilege, retention, backup, and restore boundaries.
7. Decide how to handle soft deletion, audit history, timestamps, time zones, and idempotent writes.
8. Test concurrent writes, duplicate requests, invalid references, privilege escalation, and representative query plans.
9. Document invariants that must be enforced by the database rather than only application code.
10. Review data growth, partitioning or archival thresholds, and operational recovery before launch.

## Output contract
Schema proposal/DDL, entity relationship diagram, constraints, index rationale, migration/backfill/rollback plan, access-policy checklist, and test cases.

## Quality and safety gate
Do not rely on client-side or application-only checks for critical integrity and tenant isolation. Never expose production data in test fixtures or make destructive schema changes without a verified backup and rollback plan.
