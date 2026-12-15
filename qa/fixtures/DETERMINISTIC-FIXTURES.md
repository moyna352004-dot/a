# Deterministic repository fixture tests

These fixtures exercise concrete repository code with controlled inputs. They are automated fixture tests, not independent agent executions and not proof that a specialist skill is mastered.

## Node.js fixtures

Run from the repository root:

```sh
node --test qa/fixtures/oauth-redirect-policy.test.mjs qa/fixtures/progress.test.mjs qa/fixtures/search-controller.test.mjs
```

They cover exact OAuth callback allowlisting/open-redirect rejection, progress edge cases, and stale asynchronous search response handling.

## Python full-stack API fixture

CI installs pinned test dependencies and runs:

```sh
python -m pytest -q qa/fixtures/fullstack/test_app.py
```

The local-only FastAPI/SQLite fixture covers unauthenticated access rejection, idempotent task creation, tenant isolation, and request validation. Its hard-coded bearer tokens are test identities only; never deploy or reuse them.

The browser bridge and synthetic media render scripts remain separately documented fixtures. Browser bridging is not a deployed network integration, and generated speech must be human-listened to before any intelligibility claim.

Results are reported by CI and remain separate from the agent-skill mastery ledger. Do not increment an agent PASS count from these tests.


## Browser-to-API fixture

CI also installs a pinned Playwright version and Chromium, then runs:

```sh
python -m pytest -q qa/fixtures/fullstack/test_browser_bridge.py
```

This exercises a real headless Chromium page against the local FastAPI TestClient through a Playwright route bridge. It verifies the visible task form, saved status, persistence, and tenant boundary. The bridge is a controlled test adapter; it is not a deployed network integration or proof of production browser/API connectivity.
