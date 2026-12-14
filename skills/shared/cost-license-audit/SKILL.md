---
name: cost-license-audit
description: Check whether tools, dependencies, assets, and workflows fit free/open-source constraints.
---

# Cost and License Audit

## Inputs
tool list, dependency files, asset sources, deployment plan.

## Workflow
1. Identify direct and indirect costs.

2. Check license of each dependency and asset.

3. Inspect API quotas, storage, bandwidth, GPU, and build minutes.

4. Check commercial-use and attribution terms.

5. Identify lock-in and data export.

6. Recommend a free alternative where practical.

## Output contract
Cost/license matrix with dated sources and caveats.

## Quality and safety gate
Do not call a tool free solely because installation is free.
