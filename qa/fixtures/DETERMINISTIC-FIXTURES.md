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


## Synthetic FFmpeg render

CI installs FFmpeg and runs:

```sh
bash qa/fixtures/generate-demo-video.sh qa/generated/fixture-results/demo-video
```

The script creates a generated test pattern with a tone, scales/encodes a portrait export, probes metadata, and decodes the final file. This verifies an automated synthetic render path only; it does not establish editorial quality, source-rights clearance for real media, or human audio intelligibility.


## Bengali synthetic caption/audio render

CI also installs eSpeak and Noto/DejaVu fonts, then runs:

```sh
bash qa/fixtures/render-bengali-promo.sh qa/generated/fixture-results/bengali-promo
```

This creates synthetic Bengali voiceover, combines it with generated test video and SRT captions, applies a loudness filter, probes metadata, and decodes the final file. It checks that the automated rendering path completes and that a media file is technically decodable. The synthetic voice and caption alignment are not human-reviewed; the output remains NOT_VERIFIED for intelligibility, pronunciation, and final editorial sync until a person listens and inspects it.


## Verified CI execution

On 2026-12-15, [workflow run 49569811753](https://github.com/moyna352004-dot/a/actions/runs/49569811753) completed successfully on Ubuntu 24.04. Observed results:

- Node fixture suite: 14 tests passed, 0 failed.
- FastAPI/SQLite fixture: 4 tests passed (one non-failing warning).
- Playwright browser-to-API bridge: 1 test passed (one non-failing warning).
- Synthetic FFmpeg demo render and decode: successful.
- Bengali synthetic caption/audio render, ffprobe metadata inspection, and decode: successful. Output was 720x1280 H.264/AAC, 30 fps, approximately 10.4 seconds and 2.49 MB.

CI uploaded the challenge pack plus fixture outputs as artifact `super-brain-skill-challenges` (artifact ID `16893802643`, 7,892,302 bytes, expires 2027-01-14). These results are automated fixture tests only. No human listened to the synthetic Bengali audio, and none of these fixture results increments agent-skill mastery.
