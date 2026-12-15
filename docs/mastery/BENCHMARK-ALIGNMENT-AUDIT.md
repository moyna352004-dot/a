# Benchmark-to-skill alignment audit

**Date:** 2026-12-15  
**Branch:** `main`

## Automated coverage check

- Skill files discovered from the repository tree: 67.
- Skill-specific benchmark mappings in `scripts/generate-skill-benchmarks.mjs`: 67.
- Missing mappings: 0.
- The generator throws if a skill has no skill-specific acceptance checks.
- Each of the 3,350 generated challenges includes the mapped checks in both its task prompt and acceptance criteria, in addition to the shared criteria.

## Manual spot-check

The following ten skill instructions were read directly and compared with their benchmark-specific checks:

| Skill | Alignment observed |
|---|---|
| `design/brand-discovery` | Audience/job, promise/proof, personality, voice and visual boundaries, evidence-aware positioning. |
| `design/contrast` | Contrast ratios, WCAG context, smallest adjustment, focus/disabled states, rendered retest. |
| `engineering/api-integration` | Current provider docs, minimum scopes, server-side credentials, webhook signatures, rate limits, idempotency, revocation. |
| `engineering/security-review` | Authorization, IDOR/BOLA, injection, SSRF, uploads, OAuth, secret leakage, impact-ranked findings. |
| `knowledge/capture-ingestion` | Source owner, capture/publication dates, source links, uncertainty/sensitivity, privacy-safe routing. |
| `knowledge/semantic-retrieval` | Exact terms then concepts, contextual retrieval, authority/recency ranking, conflict handling, source citations. |
| `video/captions-audio` | Multilingual transcript provenance, caption timing, final-export sync, audio quality, required listening review. |
| `video/render-qa` | Container/codec probing, full decode/playback, audio/caption checks, timecoded defects, retest evidence. |
| `web/accessibility` | Semantic structure, keyboard/focus, contrast, 320px reflow, zoom, reduced motion, manual assistive-technology limits. |
| `shared/independent-review` | Success criteria, assumptions, edge cases, privacy/security/accessibility/cost, independent evidence-based findings. |

All ten sampled checks were materially aligned with the corresponding skill's inputs, workflow, output contract, or quality gate.

## Limits

This was a targeted spot-check, not a line-by-line human review of all 67 skill documents. Automated mapping coverage proves that every skill has checks, not that every check is perfectly worded or that any skill has been executed. The benchmark pack remains specifications only until actual evidence records are created and validated.


## Skill instruction improvements

Following the spot-check, ten concise skill files were expanded with more operational steps, stronger output contracts, and clearer safety/verification gates:

- `knowledge/vault-hygiene`
- `video/creative-brief`
- `knowledge/markdown-authoring`
- `design/component-tokens`
- `video/script-storyboard`
- `knowledge/research-synthesis`
- `engineering/requirements`
- `shared/documentation`
- `design/contrast`
- `design/design-handoff`

These edits improve the instructions but do not count as skill executions or mastery evidence.


## Additional instruction refinements

A second pass expanded five more concise skill files with clearer workflows, richer output contracts, and explicit review/safety gates:

- `shared/independent-review`
- `knowledge/capture-ingestion`
- `web/ux-structure`
- `engineering/api-integration`
- `knowledge/memory-governance`

Total expanded in this continuation: 15 skill definitions. These are documentation improvements, not execution evidence.


## Third and fourth instruction-refinement passes

Two additional batches expanded ten skill definitions with clearer end-to-end steps, verification outputs, and quality gates:

- `design/color-system`
- `video/creative-strategy`
- `design/visual-hierarchy`
- `engineering/security-review`
- `engineering/tdd`
- `design/spacing-layout`
- `engineering/debugging`
- `web/responsive-layout`
- `design/brand-discovery`
- `knowledge/semantic-retrieval`

Total skill definitions expanded during this continuation: 25. The edits improve instructions; they do not create practice runs or mastery evidence.


## Fifth instruction-refinement pass

Five additional skill files were expanded with deeper task flows, explicit state coverage, and measurable verification outputs:

- `web/browser-qa`
- `web/micro-interactions`
- `shared/task-planning`
- `design/theme-system`
- `knowledge/project-operations`

Total expanded during this continuation: 30 skill definitions. No mastery or execution credit is awarded for documentation edits.


## Sixth and seventh instruction-refinement passes

Twenty more skill definitions were refined in four batches; this audit records the most recent ten here:

- `web/browser-qa`
- `web/micro-interactions`
- `shared/task-planning`
- `design/theme-system`
- `knowledge/project-operations`
- `knowledge/canvas-mapping`
- `web/creative-direction`
- `web/typography`
- `shared/research`
- `engineering/architecture`

Total expanded during this continuation: 35 skill definitions. These are instruction-quality improvements, not execution evidence or mastery credit.


## Eighth instruction-refinement pass

Five more skill definitions were expanded with deeper implementation, verification, and safety guidance:

- `web/design-system-implementation`
- `web/motion-design`
- `knowledge/knowledge-graph`
- `engineering/code-review`
- `engineering/database-design`

Total expanded during this continuation: 40 skill definitions. These are quality improvements only, not completed skill executions.


## Ninth instruction-refinement pass

Five more skill files were expanded with additional verification and delivery safeguards:

- `video/platform-export`
- `video/voiceover`
- `video/moviepy`
- `web/scroll-choreography`
- `video/captions-audio`

Total expanded during this continuation: 45 skill definitions. The captions/audio skill now explicitly requires human listening before publication-quality claims; the actual human review remains a separate open blocker.


## Tenth instruction-refinement pass

Five additional skill definitions were strengthened with more explicit inputs, edge cases, verification, and delivery gates:

- `design/gradients-surfaces`
- `design/visual-audit`
- `engineering/backend-api`
- `knowledge/knowledge-management`
- `video/render-qa`

Total expanded during this continuation: 50 of the 67 skill definitions. These edits do not count as skill executions or mastery evidence.


## Eleventh instruction-refinement pass

Five more skill definitions were strengthened, including explicit licensing and runtime checks for Remotion and asset-clearance requirements for video sources:

- `design/typography-system`
- `web/3d-web`
- `video/source-rights`
- `video/remotion`
- `design/palette-generation`

Total expanded during this continuation: 55 skill definitions. The Remotion skill now requires license/runtime verification before production use; the runtime/license blocker itself remains unresolved.


## Twelfth instruction-refinement pass

Five more skill definitions were strengthened with more complete workflows and testable output contracts:

- `knowledge/bases-views`
- `web/frontend-design`
- `video/ffmpeg`
- `shared/release-qa`
- `knowledge/metadata-taxonomy`

Total expanded during this continuation: 60 of 67 skill definitions. These edits do not count as executions or mastery.


## Final instruction-refinement pass — all 67 skill files covered

The remaining seven skill definitions were expanded with more explicit workflows, acceptance outputs, and safety/verification gates:

- `web/accessibility`
- `engineering/cicd-deployment`
- `engineering/frontend-implementation`
- `video/editing-pipeline`
- `engineering/authentication`
- `shared/cost-license-audit`
- `engineering/fullstack`

**All 67 skill definitions have now been reviewed for structure and strengthened in this continuation.** This means the documentation has Inputs, Workflow, Output contract, and Quality/safety gates; it does not mean 67 skills have been independently executed or mastered.
