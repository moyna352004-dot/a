---
name: theme-system
description: Build coherent semantic themes and component states across light and dark modes.
---

# Light and Dark Themes

## Inputs
Semantic brand tokens, component inventory, system preference, persistence requirements, and contrast target.

## Workflow
1. Define semantic roles independent of literal color values.
2. Create separately tuned light and dark token maps; preserve hierarchy rather than inverting every color.
3. Check text, borders, elevation, overlays, focus, selected, disabled, and destructive states in both themes.
4. Verify charts, illustrations, screenshots, and status indicators remain understandable.
5. Respect system preference and provide an explicit user override with a deterministic precedence rule.
6. Prevent theme flash during startup when persistence is required; avoid storing sensitive data in theme preferences.
7. Test keyboard focus, forced-colors mode, contrast, and reload persistence.

## Output contract
Token maps, theme precedence/switching behavior, persistence strategy, component-state matrix, and verification checklist.

## Quality and safety gate
Never assume dark mode is a color inversion. Do not claim contrast compliance without checking each actual token pairing.
