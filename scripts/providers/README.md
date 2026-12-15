# Provider adapters

Place operator-authored provider adapter modules in this directory. Never commit API keys, OAuth tokens, or other secrets. Read `docs/mastery/AGENT-RUNNER.md` for the required export contract and explicit execution approval controls.

No provider adapter is configured by default. The runner remains read-only unless `--execute`, `SKILL_AGENT_ADAPTER`, and `SKILL_RUN_APPROVED=YES` are all supplied.
