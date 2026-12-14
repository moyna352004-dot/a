---
name: bases-views
description: Create database-like views over notes using supported metadata.
---

# Obsidian Bases and Structured Views

## Inputs
vault schema, fields, desired filters/sorts.

## Workflow
1. Verify current Bases syntax and app version.

2. Normalize fields in source notes.

3. Define views by user question.

4. Add filters, sorting, and summaries.

5. Test missing metadata and large vault behavior.

6. Preserve underlying Markdown as source of truth.

## Output contract
View definitions and metadata requirements.

## Quality and safety gate
Do not invent unsupported syntax; check current official documentation.
