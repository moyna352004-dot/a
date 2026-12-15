---
name: semantic-retrieval
description: Find relevant knowledge across notes using concepts, exact terms, provenance, and recency.
---

# Semantic Knowledge Retrieval

## Inputs
Question, vault/library, source constraints, time range, and ambiguous references.

## Workflow
1. Restate the information need and resolve ambiguous names or pronouns from available context.
2. Search exact names/phrases first, then controlled synonyms and related concepts.
3. Retrieve source passages and surrounding context, not just titles or snippets.
4. Rank evidence by direct relevance, authority, date, and source proximity.
5. Deduplicate repeated copies while preserving the most authoritative source and version.
6. Compare conflicting passages and report which claim each source supports.
7. Cite exact note/file passages and distinguish retrieved facts from inference.
8. State gaps explicitly; do not fill missing evidence with plausible memory.

## Output contract
Ranked answer with source references, relevant excerpts/paraphrases, dates, conflicts, and uncertainty.

## Quality and safety gate
Never invent a remembered fact when retrieval returns no evidence. Respect source access and sensitivity boundaries.
