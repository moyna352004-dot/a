---
name: knowledge-graph
description: Connect useful concepts, decisions, projects, and sources with explicit relationship semantics and provenance.
---

# Knowledge Graph

## Inputs
Existing notes, stable entities, relationships, source provenance, retrieval goals, and maintenance constraints.

## Workflow
1. Identify stable entities and meaningful relationship types before creating links.
2. Define a small vocabulary such as depends-on, implements, supersedes, evidence-for, and related-to.
3. Use canonical entity notes and curated indexes for high-value concepts.
4. Distinguish aliases, duplicates, uncertain edges, and contradictory claims.
5. Avoid incidental word-match links and uncontrolled bidirectional link proliferation.
6. Preserve provenance and dates for factual claims; mark unverified edges explicitly.
7. Detect orphan notes, broken links, duplicate nodes, and stale relationships.
8. Prioritize graph maintenance by retrieval value, not graph density.
9. Keep sensitive details out of broadly linked or shared notes.

## Output contract
Entity/edge schema, canonical note map, typed-link examples, orphan/duplicate findings, provenance, and maintenance checklist.

## Quality and safety gate
A dense graph is not automatically useful. Never convert uncertain associations into factual relationships.
