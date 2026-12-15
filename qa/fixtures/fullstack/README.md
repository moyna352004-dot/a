# PulseBoard Full-Stack Test Fixture

This is a local-only learning/QA fixture, not production authentication.

## Dependencies
Python 3.11+, FastAPI, Pydantic, Uvicorn, pytest, and Playwright for the browser bridge test.

## Run API tests
```bash
python -m pytest -q
```

## Security boundaries
- The two bearer tokens are hard-coded test identities only.
- The server derives team/user identity from the test token; clients cannot choose team_id.
- SQLite enforces a unique (team_id, idempotency_key) constraint.
- Do not deploy this fixture or reuse its tokens in a real application.
- The browser integration test uses a Playwright route bridge to FastAPI TestClient because browser-to-loopback TCP is restricted in this environment; it is not a deployed network integration.
