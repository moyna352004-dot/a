# Full-Stack Fixture Integration Results

## Stack
FastAPI 0.128.2, SQLite, Pydantic, pytest, Chromium 144, Playwright 1.57.0.

## Results
- API tests: 4 passed, 0 failed.
- Browser-to-backend route-bridge test: passed.
- SQLite persistence: created task remains stored and is returned on subsequent GET.
- Authentication: missing bearer token returns 401.
- Tenant isolation: team A sees its task; team B sees no team A data.
- Idempotency: repeated POST with same team/key returns the same task ID.
- Validation: empty title returns 422.
- Browser page errors: none.

## Test boundary
The browser request is intercepted by Playwright and forwarded to the actual FastAPI TestClient. The API and SQLite code are real; the browser-to-server transport is an in-process test bridge because browser access to loopback TCP is restricted in this environment. This is not a deployed network E2E test.

## Security boundary
Bearer tokens are test-only fixtures. This is not production authentication and must not be deployed.
