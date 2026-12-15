# Portable Knowledge Vault Fixture

## Folder structure
```text
00-Inbox/
10-Projects/
20-Research/
30-Decisions/
40-Reference/
90-Archive/
Templates/
```

## Required metadata
- `type`: project | research | decision | reference
- `status`: active | draft | verified | superseded | archived
- `created`: ISO date
- `updated`: ISO date
- `source`: URL or explicit "user-provided"
- `tags`: short list; avoid duplicate taxonomy

## Note template
```yaml
---
type: research
status: draft
created: 2026-12-15
updated: 2026-12-15
source: https://example.org/source
tags:
  - pulseboard
---
```

## Retrieval rules
1. Search exact names and phrases before synonyms.
2. Keep source provenance close to each factual claim.
3. Separate verified facts from assumptions and decisions.
4. Mark conflicting or stale notes; do not silently replace them.
5. Keep credentials and sensitive personal data out of shared notes.

## Backup and portability
Markdown is the source of truth. Export the vault folder and attachments together; verify that relative links still resolve after restore.
