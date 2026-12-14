# How to Use the Skill Library

## In any compatible agent
1. Open `AGENTS.md` and `MASTER_BRAIN.md`.
2. Read `docs/ROUTER.md` and select the smallest relevant specialist set.
3. Load each selected `SKILL.md` in full.
4. Give the agent the task, constraints, source material, and definition of done.
5. Require it to distinguish work actually executed from advice or unverified assumptions.

## In ChatGPT conversations
You can paste or attach the relevant skill instructions, or ask the assistant to follow a named workflow if the contents are available in the conversation. A GitHub connection alone does not guarantee automatic loading on every turn.

## On Android or another mobile device
Use the GitHub repository to open or copy the specific Markdown skill needed for the task. For a persistent searchable vault, import the Markdown files into an Obsidian vault using its documented import/open-folder workflow. Do not assume a GitHub connection automatically syncs edits into Obsidian.

## Suggested request format
- Outcome:
- Context/repository:
- Constraints (budget, platform, deadline):
- Must preserve:
- Definition of done:
- Permission boundaries:

## Free tools and connections
Review [Free-First Toolchain](FREE_TOOLCHAIN.md) before installing or connecting anything. It explains which tools are local/open-source and which hosted services may have quotas or paid features.

## Updating skills
Keep each skill focused. Update the router when paths change. Add a test or checklist whenever a recurring failure is discovered. Use the [Skill QA Plan](SKILL_QA_PLAN.md) for representative real-task testing.
