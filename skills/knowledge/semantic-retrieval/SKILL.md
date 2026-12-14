---
name: semantic-retrieval
description: Find relevant knowledge across notes using concepts as well as exact terms.
---

# Semantic Knowledge Retrieval

## Inputs
question, vault/library, source constraints.

## Workflow
1. Restate the question and resolve ambiguous references.

2. Search exact names and related concepts.

3. Retrieve source passages, not just titles.

4. Rank by relevance, date, and authority.

5. Report gaps and conflicting sources.

6. Cite the note or file passage.

## Output contract
Ranked answer with source references and uncertainty.

## Quality and safety gate
Never invent a remembered fact when retrieval returns no evidence.
