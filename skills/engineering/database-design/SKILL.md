---
name: database-design
description: Model relational data with integrity, query performance, and access control.
---

# Database Design

## Inputs
entities, relationships, query patterns, tenancy, retention.

## Workflow
1. 1.
2. Identify entities and cardinality.
3. 2.
4. Define primary/foreign keys and constraints.
5. 3.
6. Normalize first, denormalize only with measured reason.
7. 4.
8. Index actual query patterns.
9. 5.
10. Plan migrations and rollback.
11. 6.
12. Define retention, backup, and RLS/authorization boundaries.
13. 7.
14. Test concurrent and invalid writes..

## Output contract
Schema proposal, migration, index rationale, and access policy checklist.

## Quality and safety gate
Do not use application-only checks where database constraints are required.
