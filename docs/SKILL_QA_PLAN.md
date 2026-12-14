# Skill Library QA Plan

## Automated checks
- [ ] All specialist and shared skill files have valid frontmatter.
- [ ] Skill names are unique and descriptions are useful.
- [ ] Required sections exist in every skill.
- [ ] Workflow numbering is not duplicated or malformed.
- [ ] No obvious unresolved TODO/TBD/placeholder text remains.
- [ ] Every skill is linked from SKILLS_INDEX.md and every index link resolves.
- [ ] GitHub Actions validation passes on the latest commit.

## Representative task tests
Run these with a compatible agent that can read repository files. Record the agent, date, input, output artifact, and result.
- [ ] Website: produce a responsive landing page brief and implementation plan; check mobile, keyboard, reduced motion, and empty/error states.
- [ ] Motion: produce a deterministic animation timeline and a reduced-motion fallback.
- [ ] Video: inspect a user-authorized sample, create a short FFmpeg edit, and verify output metadata and playback.
- [ ] Full-stack: design a small authenticated CRUD flow with server-side authorization and regression tests.
- [ ] Design: produce light/dark semantic tokens and contrast results for actual foreground/background pairs.
- [ ] Knowledge: create a portable Markdown vault structure with metadata, backlinks, source provenance, and backup guidance.

## Manual review still required
Automated Markdown checks cannot prove that a skill is expert-level, current, executable, visually polished, or compatible with every agent. A real task must be run in the target environment and its output inspected.

## Result vocabulary
- PASS: test ran and evidence was inspected.
- FAIL: test ran and did not meet acceptance criteria.
- BLOCKED: required access, hardware, source material, or permission was unavailable.
- NOT RUN: no execution occurred.
