---
name: documentation
description: Write useful setup, usage, architecture, and recovery documentation.
---

# Technical Documentation

## Inputs
Project/repository, reader skill level, supported platform, commands, architecture, configuration, and release constraints.

## Workflow
1. Identify the reader's goal and the exact task the document should help them complete.
2. Inspect the implementation, package scripts, environment examples, and current configuration before documenting behavior.
3. State prerequisites, supported versions, access requirements, and platform-specific differences.
4. Provide copyable setup and usage commands in execution order, with expected outputs and verification steps.
5. Explain configuration variables by purpose and safe source; use placeholders and never expose secrets.
6. Document architecture, data flow, permissions, external services, and important design decisions when relevant.
7. Add troubleshooting for common errors with symptoms, likely causes, diagnostics, and safe recovery.
8. Explain backup, rollback, uninstall, or account-disconnect steps for operations that can change data or access.
9. Keep examples consistent with actual file paths and current code. Mark unverified commands or assumptions explicitly.
10. Review links, code blocks, version numbers, headings, and mobile readability; assign an owner or review date for volatile docs.

## Output contract
Task-oriented documentation with prerequisites, verified commands, configuration guidance, expected results, troubleshooting, security notes, and maintenance information.

## Quality and safety gate
Never document a feature or command as existing unless inspected. Never include credentials, private user data, or destructive commands without safeguards and an explicit warning.
