# Quality Assurance Matrix

| Area | Minimum verification | Status convention |
|---|---|---|
| Web UI | Build, route smoke test, mobile/desktop visual inspection, keyboard pass | PASS / FAIL / BLOCKED / NOT RUN |
| Motion | Reduced-motion check, mobile performance, no scroll trap | Same |
| Video | Source rights, metadata, sample render, full playback, audio/caption sync | Same |
| Full-stack | Lint, typecheck, unit/integration tests, auth boundary tests, build | Same |
| Security | Authorization, SSRF, upload validation, secrets, OAuth, rate limits | Findings by severity |
| Design | Token consistency, contrast, typography, responsive behavior | Same |
| Knowledge | Source provenance, privacy scan, links, export/backup | Same |
| Release | Artifact or URL opened, critical journeys tested, rollback documented | Same |

A checklist item is not PASS unless evidence exists. Record commands, versions, date, and scope. A successful build does not prove runtime correctness.
