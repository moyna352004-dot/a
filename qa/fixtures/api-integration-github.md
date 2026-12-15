# Read-Only GitHub API Integration Fixture

## Provider and use case
Read repository files from the connected GitHub provider for QA reporting. The actual connector read succeeded for `README.md` (2,855 characters). A request for a deliberately nonexistent path returned the expected HTTP 404 `NOT_FOUND`.

## Official REST contract (checked 2026-12-15)
- Endpoint: `GET /repos/{owner}/{repo}/contents/{path}`.
- Public repository content can be read without authentication; private content requires the minimum repository permission `Contents: read` for a fine-grained token or equivalent GitHub App authorization.
- Directory listing has a 1,000-item limit; use the Git Trees API for larger recursive inventories.
- Handle 403/429 rate-limit responses using `Retry-After`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset`; back off and stop after bounded retries.

## Integration design
- Keep provider credentials in the connected GitHub authorization/secret store; never place tokens in the client or commit them.
- Request only repository contents read access for this workflow.
- Use exact owner/repo/path/ref; do not accept arbitrary repository paths from untrusted users.
- Treat 404 as missing or inaccessible, not proof that a private resource does not exist.
- Paginate directory/tree results and respect the API's file-size/content-type limits.
- Use bounded exponential backoff for transient 5xx/secondary rate limits; honor Retry-After.
- This read-only workflow needs no webhook subscription and no write scopes.
- Disconnect by revoking the connected GitHub app authorization from the user's GitHub/ChatGPT connection settings.

## Tests and limits
- PASS: connected provider read of README.
- PASS: nonexistent file returns expected 404.
- NOT RUN: real 403/429 rate-limit simulation, private-repository token scope test, webhook signature verification, and write/idempotency test.
- No access token, client secret, or private credential is included in this artifact.

## Official references
- https://docs.github.com/en/rest/repos/contents
- https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api
- https://docs.github.com/en/rest/authentication/endpoints-available-for-fine-grained-personal-access-tokens
