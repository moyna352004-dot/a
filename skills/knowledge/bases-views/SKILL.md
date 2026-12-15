---
name: bases-views
description: Create database-like views over Obsidian notes using supported Bases metadata and syntax.
---

# Obsidian Bases and Structured Views

## Inputs
Obsidian version, vault property conventions, user questions, desired filters/sorts/groups, and performance constraints.

## Workflow
1. Confirm the installed Obsidian version and current official Bases documentation.
2. Normalize source-note frontmatter and property types before creating a view.
3. Define each view from a retrieval question (for example, active tasks due this week).
4. Use supported `.base` YAML keys: filters, formulas, properties, summaries, and views.
5. Use note properties, file properties, and formula properties with the correct namespaces.
6. Add filters at global or view level intentionally; check nested and/or/not logic.
7. Test missing metadata, invalid dates, empty results, and large-vault performance.
8. Keep Markdown notes as the source of truth and provide a plain-text fallback for critical information.
9. Validate YAML syntax, referenced properties, formula names, and actual rendering in Obsidian.

## Output contract
Valid `.base` definition, required note metadata, explanation of filters/formulas/views, test cases, and app-version caveats.

## Quality and safety gate
Do not invent unsupported syntax or claim the view renders without opening it in the target Obsidian version. Official reference: https://obsidian.md/help/bases/syntax
