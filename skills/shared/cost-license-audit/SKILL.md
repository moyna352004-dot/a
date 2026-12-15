---
name: cost-license-audit
description: Check whether tools, dependencies, assets, and workflows fit budget, license, and portability constraints.
---

# Cost and License Audit

## Inputs
Tool/dependency list, package manifests and lockfiles, asset sources, deployment plan, usage forecast, and commercial-use requirements.

## Workflow
1. Inventory direct dependencies, transitive dependencies, hosted services, fonts, images, models, and data sources.
2. Verify each license from the authoritative package/repository/asset source; record version, license, attribution, and redistribution constraints.
3. Separate free installation from free operation; inspect quotas, overages, bandwidth, storage, compute, build minutes, and inactivity policies.
4. Check commercial use, model output terms, privacy/data retention, and whether inputs may be used for training.
5. Identify auto-recharge, paid defaults, billing triggers, and hard-stop behavior; never enable spend without explicit approval.
6. Assess lock-in, export formats, migration effort, and self-hosting requirements.
7. Compare practical free alternatives with capability and operational trade-offs.
8. Date every pricing/quota finding and link its official source; mark estimates separately from confirmed limits.

## Output contract
Cost/license matrix with tool, version, license, free allowance, overage risk, privacy/attribution terms, export path, dated official source, and recommendation.

## Quality and safety gate
Do not call a tool free solely because installation is free. Do not infer a license from a package name or enable billing/auto-recharge without authorization.
