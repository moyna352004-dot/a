---
name: capture-ingestion
description: Capture information with provenance and useful context.
---

# Knowledge Capture and Ingestion

## Inputs
Source files, links, notes, project context, destination vault/schema, privacy constraints, and retention rules.

## Workflow
1. Identify the source, author/owner, source type, access restrictions, and intended destination.
2. Record capture date, original publication/update date when known, canonical URL or file reference, and source version.
3. Check whether the source is already present; detect duplicates before creating another note.
4. Extract key facts while preserving qualifiers, units, context, and the difference between quotation and paraphrase.
5. Preserve provenance at claim level for important facts. Keep enough context to verify the extracted information later.
6. Label uncertainty, conflicts, sensitivity, personal data, and any content that should not be retained.
7. Normalize title, filename, tags, dates, and properties according to the destination's taxonomy.
8. Route content to the correct project/topic note and add links to related notes without creating speculative relationships.
9. Verify the saved note opens, source references resolve, and metadata is valid.
10. Record omissions or failed extraction rather than silently filling gaps.

## Output contract
Source-linked note with concise summary, extracted facts, canonical source references, capture/publication dates, metadata, related-note links, and uncertainty/sensitivity labels.

## Quality and safety gate
Do not ingest secrets, credentials, or sensitive data into a public repository. Respect access restrictions and retention purpose. Never invent missing source details or strip qualifiers that change meaning.
