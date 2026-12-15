---
name: vault-hygiene
description: Maintain a clean, portable, searchable knowledge base.
---

# Knowledge Vault Hygiene

## Inputs
Vault location, naming rules, metadata schema, archive policy, backup/export method, and cleanup permissions.

## Workflow
1. Inventory folders, note counts, file types, metadata fields, and available backups before changing anything.
2. Detect likely duplicates using normalized titles, content hashes, and near-duplicate content. Treat matches as candidates, not automatic deletion targets.
3. Find orphan notes, broken internal links, missing attachments, empty files, and references to renamed paths.
4. Check frontmatter/property consistency, tag sprawl, invalid dates, naming conventions, and notes stored in the wrong location.
5. Identify stale or time-sensitive facts. Preserve historical decisions and add review dates instead of silently rewriting history.
6. Group findings by severity and user impact. Separate safe metadata repairs from changes that may alter meaning or links.
7. Produce a dry-run cleanup plan with exact paths, proposed operations, expected impact, and rollback steps.
8. After explicit authorization, apply only approved changes; preserve a backup and verify links, counts, and exportability afterward.

## Output contract
Inventory summary, duplicate/orphan/broken-link findings, metadata audit, prioritized cleanup plan, backup/rollback instructions, and post-cleanup verification report.

## Quality and safety gate
Never delete, merge, rename, or overwrite notes without explicit authorization. Preserve provenance and historical decisions. If no backup can be verified, limit work to a non-destructive report.
