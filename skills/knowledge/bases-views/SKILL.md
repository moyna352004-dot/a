---
name: bases-views
description: Create database-like views over Obsidian notes using supported Bases metadata and syntax.
---

# Obsidian Bases and Structured Views

## Inputs
Obsidian version, vault property conventions, user questions, desired filters/sorts/groups, source notes, and performance constraints.

## Workflow
1. Confirm the installed Obsidian version and current official Bases documentation before writing syntax.
2. Normalize source-note frontmatter and property types; document required and optional fields.
3. Define each view from a retrieval question, such as active tasks due this week or projects by status.
4. Use supported .base YAML keys for filters, formulas, properties, summaries, and views.
5. Use note properties, file properties, and formula properties with the correct namespaces and supported types.
6. Add filters at global or view level intentionally; test nested and/or/not logic with representative notes.
7. Define sort, group, summary, and visible-property behavior so the view answers its retrieval question.
8. Test missing metadata, invalid dates, empty results, duplicate values, and large-vault performance.
9. Keep Markdown notes as the source of truth and provide a plain-text fallback for critical information.
10. Validate YAML syntax, referenced properties, formula names, and actual rendering in the installed Obsidian version.

## Output contract
Valid .base definition, required note metadata, explanation of filters/formulas/views, representative test notes, expected results, and app-version caveats.

## Quality and safety gate
Do not invent unsupported syntax or claim the view renders without opening it in the target Obsidian version. Official reference: https://obsidian.md/help/bases/syntax
