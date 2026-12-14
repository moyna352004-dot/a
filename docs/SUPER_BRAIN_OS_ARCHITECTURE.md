# Super Brain OS — Architecture Blueprint

## Operating goal
ChatGPT is the primary command interface. The GitHub repository is the versioned source of truth for skills and portable Markdown. A connected knowledge vault (planned separately) will provide searchable long-term notes. The assistant must use only tools and integrations actually available in the current conversation.

## Components
1. **Command interface** — interpret the user's request, clarify only blocking details, and report progress honestly.
2. **Task planner** — break work into outcomes, dependencies, acceptance criteria, and safe execution steps.
3. **Skill router** — choose the smallest useful set of specialist skills; never load all skills unnecessarily.
4. **Execution adapters** — use authorized GitHub and other connected tools; mark unavailable integrations BLOCKED rather than pretending.
5. **Knowledge store** — portable Markdown notes, project records, decisions, source provenance, and verified lessons.
6. **Benchmark system** — 50 distinct challenge specifications per skill, execution evidence, failure analysis, and regression links.
7. **Quality auditor** — independently check outputs against acceptance criteria and security/privacy boundaries.
8. **Recovery and versioning** — Git history, reviewed changes, backups, and reversible operations.
9. **Cost and permission guard** — free-first choices; no billing, purchases, public publishing, destructive changes, or sensitive account changes without explicit approval.

## Standard task lifecycle
INTAKE → PLAN → ROUTE → EXECUTE → VERIFY → AUDIT → SAVE EVIDENCE → REPORT.

Every stage should have a durable record for substantial projects. For small tasks, keep the workflow lightweight.

## Memory model
- **Working context:** current conversation and active task.
- **Project memory:** requirements, architecture, decisions, status, blockers, and next steps.
- **Reference knowledge:** reusable concepts, techniques, documentation, and citations.
- **Experience memory:** verified failures, root causes, fixes, and regression cases.

Store only useful, non-sensitive information. Keep credentials, tokens, passwords, private keys, and highly sensitive personal data out of Markdown notes and Git.

## Agent roles
Roles are review lenses, not a promise that separate model instances are running:
- Researcher: evidence and source quality.
- Architect: requirements, interfaces, trade-offs.
- Builder: implementation and artifact creation.
- Designer: usability, visual hierarchy, and accessibility.
- Tester: reproducible checks and edge cases.
- Security reviewer: permissions, secrets, data handling, and threat model.
- Auditor: independent acceptance review.

If only one model/tool is available, simulate role separation through explicit review passes and disclose that they are not independent agents.

## Evidence and status
Use only: PASS, FAIL, BLOCKED, NOT RUN, RETEST PASS. Attach evidence to PASS. A generated test prompt is not a test execution. A successful syntax or Markdown check is not proof of product quality.

## ChatGPT integration boundary
A GitHub connection enables only the repository actions exposed by the connected tools. It does not guarantee automatic skill loading, background execution, local-device access, or direct access to a local Obsidian vault. A separate vault bridge must be connected and tested before claiming read/write capability.

## Roadmap
- Phase A: repository hygiene, task routing, benchmark generation, CI validation.
- Phase B: skill-by-skill instruction review and representative real task tests.
- Phase C: connect a Markdown knowledge vault and test ChatGPT read/write round trips.
- Phase D: add safe automation, scheduled checks, dashboards, and evidence-backed improvement loops.
- Phase E: expand external runtime testing only when free resources and permissions are confirmed.
