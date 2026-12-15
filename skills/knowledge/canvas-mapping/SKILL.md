---
name: canvas-mapping
description: Represent project plans and meaningful relationships in a visual canvas with a text fallback.
---

# Canvas Mapping

## Inputs
Project plan, concepts, dependencies, decision points, JSON Canvas-compatible tool, and accessibility needs.

## Workflow
1. Decide whether spatial layout clarifies relationships better than a list or table.
2. Group nodes by meaningful phase, domain, or ownership; avoid decorative clusters.
3. Use directional edges only for real dependencies, sequence, or explicit relationships.
4. Give each node a concise title and enough context to be understood independently.
5. Use stable node IDs and valid JSON Canvas structure when generating a `.canvas` file.
6. Keep color meanings consistent and provide labels so meaning is not color-only.
7. Include a Markdown outline or ordered dependency list as the accessible fallback.
8. Update the map when decisions or dependencies change; remove stale edges.

## Output contract
Canvas file/structure, node and edge rationale, text equivalent, and validation checklist.

## Quality and safety gate
Do not use a visual map as the only record of critical instructions, decisions, or dependencies. Do not invent unsupported canvas schema fields.
