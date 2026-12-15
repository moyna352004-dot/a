---
name: canvas-mapping
description: Represent project plans and meaningful relationships in a visual canvas with a text fallback.
---

# Canvas Mapping

## Inputs
Project plan, concepts, dependencies, decision points, JSON Canvas-compatible tool, existing canvas, and accessibility needs.

## Workflow
1. Decide whether spatial layout clarifies relationships better than a list or table; do not force a canvas for simple linear work.
2. Identify the map's purpose and audience: overview, dependency analysis, brainstorming, system map, or decision record.
3. Group nodes by meaningful phase, domain, ownership, or relationship; avoid decorative clusters.
4. Use directional edges only for real dependencies, sequence, or explicit relationships. Label ambiguous edge types.
5. Give each node a concise title and enough context to be understood independently; link to source documents for detail.
6. Use stable node IDs, valid positions/sizes, and supported JSON Canvas structure when generating a .canvas file.
7. Keep color meanings consistent and provide text labels so meaning is not color-only.
8. Check node overlap, edge crossings, reading order, zoom behavior, and whether important relationships remain legible.
9. Include a Markdown outline or ordered dependency list as the accessible and searchable fallback.
10. Update the map when decisions or dependencies change; remove stale edges and validate the exported file.

## Output contract
Canvas file/structure, purpose and layout rationale, node/edge inventory, stable references, text equivalent, and validation checklist.

## Quality and safety gate
Do not use a visual map as the only record of critical instructions, decisions, or dependencies. Do not invent unsupported canvas schema fields or relationships.
