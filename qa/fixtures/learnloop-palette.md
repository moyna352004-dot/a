# LearnLoop Color Palette Fixture

## Product context
Bilingual learning dashboard for students, parents, and teachers. Tone: encouraging, clear, dependable. Status is always expressed with text/icons as well as color.

## Light theme
| Role | HEX | Contrast on canvas |
|---|---|---:|
| Canvas | #F8FAFC | — |
| Text | #1E293B | 13.98:1 |
| Muted text | #526173 | 6.05:1 |
| Primary action | #3B5CCC | 5.59:1 |
| Success | #137C55 | 4.97:1 |
| Danger | #B42318 | 6.28:1 |

## Dark theme
| Role | HEX | Contrast on canvas |
|---|---|---:|
| Canvas | #0F172A | — |
| Text | #F1F5F9 | 16.30:1 |
| Muted text | #CBD5E1 | 12.02:1 |
| Primary action | #8BA5FF | 7.59:1 |
| Success | #5EE0A4 | 10.77:1 |
| Danger | #FF8A80 | 7.82:1 |

## Usage
- Primary blue is reserved for the main action and selected navigation.
- Success/danger labels include text and icons; no status depends on hue alone.
- Light and dark maps are independently tuned.
- Focus ring is separate from the primary brand token and remains visible on both surfaces.

## Verification
All listed foreground/background pairs exceed 4.5:1 for normal text in the tested palette. Component rendering, focus, disabled states, and color-vision simulation remain separate checks.
