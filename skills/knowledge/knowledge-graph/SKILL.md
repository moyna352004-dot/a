---
name: knowledge-graph
description: Connect useful concepts, decisions, projects, and sources with explicit relationship semantics and provenance.
---

# Knowledge Graph

## Inputs
Existing notes, stable entities, relationship types, source provenance, retrieval goals, access constraints, and maintenance capacity.

## Workflow
1. Identify stable entities and meaningful relationship types before creating links.
2. Define a small controlled vocabulary such as depends-on, implements, supersedes, evidence-for, owns, and related-to.
3. Establish canonical entity notes and curated indexes for high-value concepts; record aliases explicitly.
4. Distinguish factual edges, inferred associations, uncertain edges, duplicates, and contradictory claims.
5. Avoid incidental word-match links and uncontrolled bidirectional link proliferation.
6. Preserve provenance and dates for factual claims; link important edges to supporting source notes.
7. Define naming, metadata, and edge-direction conventions so different contributors create consistent relationships.
8. Detect orphan notes, broken links, duplicate nodes, stale relationships, and cycles that may confuse navigation.
9. Prioritize graph maintenance by retrieval value and decision impact, not graph density.
10. Keep sensitive details out of broadly linked or shared notes and review permissions before publishing graph exports.

## Output contract
Entity/edge schema, canonical note map, typed-link examples, alias policy, orphan/duplicate findings, provenance rules, and maintenance checklist.

## Quality and safety gate
A dense graph is not automatically useful. Never convert uncertain associations into factual relationships or expose sensitive content through widely linked nodes.
