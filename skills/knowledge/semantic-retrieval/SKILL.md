---
name: semantic-retrieval
description: Find relevant knowledge across notes using concepts, exact terms, provenance, and recency.
---

# Semantic Knowledge Retrieval

## Inputs
Question, vault/library, source constraints, time range, access permissions, and ambiguous references.

## Workflow
1. Restate the information need and resolve ambiguous names or pronouns from available context.
2. Search exact names, phrases, identifiers, and headings first; then use controlled synonyms and related concepts.
3. Retrieve source passages and surrounding context, not just titles, tags, or isolated snippets.
4. Rank evidence by direct relevance, authority, publication/update date, source proximity, and version.
5. Deduplicate repeated copies while preserving the most authoritative source and noting meaningful version differences.
6. Compare conflicting passages and report which claim each source supports; do not merge incompatible facts.
7. Cite exact note/file passages and distinguish retrieved facts from inference or recommendation.
8. Respect access controls and sensitivity labels; do not expose content from sources the requester cannot access.
9. State gaps explicitly, including failed searches and missing date coverage; do not fill missing evidence with plausible memory.
10. Provide a concise answer with enough source context for another person to reproduce the retrieval.

## Output contract
Ranked answer with source references, relevant excerpts/paraphrases, dates, conflicts, retrieval scope, access limitations, and uncertainty.

## Quality and safety gate
Never invent a remembered fact when retrieval returns no evidence. Do not imply a comprehensive search when only a subset of sources was available. Respect source access and sensitivity boundaries.
