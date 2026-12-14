---
name: contrast
description: Evaluate text and UI contrast and recommend accessible corrections.
---

# Contrast and Readability

## Inputs
foreground/background pairs, font size/weight, UI context.

## Workflow
1. Identify text and non-text elements.

2. Calculate contrast ratio using a reliable method.

3. Compare with applicable WCAG criteria.

4. Suggest the smallest visual adjustment.

5. Check focus indicators and disabled states separately.

6. Re-test actual rendered combinations.

## Output contract
Contrast ratios, pass/fail context, revised colors.

## Quality and safety gate
Do not claim full accessibility compliance from contrast alone.
