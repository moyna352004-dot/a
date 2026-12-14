---
name: database-design
description: Model relational data with integrity, query performance, and access control.
---

# Database Design

## Inputs
entities, relationships, query patterns, tenancy, retention.

## Workflow
1. Identify entities and cardinality.

2. Define primary/foreign keys and constraints.

3. Normalize first, denormalize only with measured reason.

4. Index actual query patterns.

5. Plan migrations and rollback.

6. Define retention, backup, and RLS/authorization boundaries.

7. Test concurrent and invalid writes.

## Output contract
Schema proposal, migration, index rationale, and access policy checklist.

## Quality and safety gate
Do not use application-only checks where database constraints are required.
