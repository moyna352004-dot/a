---
name: theme-system
description: Build coherent semantic themes and component states across light and dark modes.
---

# Light and Dark Themes

## Inputs
Semantic brand tokens, component inventory, system preference, persistence requirements, accessibility targets, and supported browsers/platforms.

## Workflow
1. Define semantic roles independent of literal color values so components use purpose-based tokens.
2. Create separately tuned light and dark token maps; preserve hierarchy rather than inverting every color.
3. Check text, borders, elevation, overlays, focus, selected, pressed, disabled, success, warning, and destructive states in both themes.
4. Verify charts, illustrations, screenshots, code blocks, media, and status indicators remain understandable.
5. Respect system preference and provide an explicit user override with a documented precedence rule.
6. Define initial theme selection, hydration/startup behavior, and persistence without storing sensitive data in theme preferences.
7. Prevent theme flash during startup when persistence is required; ensure server/client rendering remains consistent.
8. Test contrast, keyboard focus, forced-colors mode, high contrast settings, and text zoom.
9. Check theme changes while dialogs, forms, charts, and dynamic components are active.
10. Document token maps, switching behavior, fallback behavior, and a regression checklist.

## External theme sources
Use the UI/UX Pro Max color/style/typography catalog at `external-skills/ui-ux-pro-max/data/` and Anthropic Theme Factory at `external-skills/anthropic/theme-factory/SKILL.md` as research inputs. Keep a three-layer token architecture (primitive → semantic → component); never scatter raw palette hex values through components.

## Output contract
Semantic token maps, theme precedence/switching behavior, persistence strategy, component-state matrix, platform caveats, and verification checklist.

## Quality and safety gate
Never assume dark mode is a color inversion. Do not claim contrast compliance without checking each actual token pairing and interactive state.
