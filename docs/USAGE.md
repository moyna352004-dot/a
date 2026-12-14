# How to Use the Skill Library

## In any compatible agent
1. Open `AGENTS.md` and `MASTER_BRAIN.md`.
2. Read `docs/ROUTER.md` and select the smallest relevant specialist set.
3. Load each selected `SKILL.md` in full.
4. Give the agent the task, constraints, source material, and definition of done.
5. Require it to distinguish work actually executed from advice or unverified assumptions.

## In ChatGPT conversations
You can paste or attach the relevant skill instructions, or ask the assistant to follow a named workflow if the contents are available in the conversation. A GitHub connection alone does not guarantee automatic loading on every turn.

## Suggested request format
- Outcome:
- Context/repository:
- Constraints (budget, platform, deadline):
- Must preserve:
- Definition of done:
- Permission boundaries:

## Updating skills
Keep each skill focused. Update the router when paths change. Add a test or checklist whenever a recurring failure is discovered.
