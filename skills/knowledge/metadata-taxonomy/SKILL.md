---
name: metadata-taxonomy
description: Design consistent metadata, tags, properties, and note taxonomies for a maintainable knowledge base.
---

# Metadata and Taxonomy

## Inputs
Vault purpose, note types, expected queries, privacy constraints, scale, preferred Markdown conventions, collaboration model, and target tools.

## Workflow
1. Identify the questions the vault must answer before inventing folders, tags, or properties.
2. Define a small set of stable note types such as project, person, source, concept, decision, meeting, and task.
3. Specify required and optional metadata fields with clear names, allowed values, data types, and examples.
4. Prefer controlled vocabularies for high-value fields; avoid creating many overlapping tags.
5. Keep metadata portable in YAML frontmatter and ordinary Markdown where possible.
6. Define naming conventions, date formats/time zones, aliases, status values, and link behavior.
7. Map common queries to the metadata needed to retrieve the right notes and provide example filters.
8. Document migration rules for renaming or changing fields; test migrations on sample notes before broad changes.
9. Review the taxonomy periodically; merge unused tags, identify ambiguous values, and mark deprecated properties.
10. Record privacy boundaries and prevent secrets or sensitive personal data from entering shared metadata.

## Output contract
Concise taxonomy, note-type definitions, field schema, YAML examples, tag/property rules, query examples, migration guidance, and known tool-specific limitations.

## Quality and safety gate
Do not over-model before real retrieval needs are known. Never put passwords, API keys, recovery codes, or sensitive personal data in note metadata.
