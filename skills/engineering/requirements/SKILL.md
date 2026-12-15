---
name: requirements
description: Turn a request into testable product requirements and acceptance criteria.
---

# Requirements Engineering

## Inputs
User goals, actors/roles, constraints, existing product behavior, platform, risks, and known dependencies.

## Workflow
1. Identify stakeholders, user roles, desired outcomes, and the problem behind the request.
2. Separate observed facts, explicit requirements, assumptions, and unanswered questions.
3. Map primary user journeys and important alternate, empty, error, and recovery paths.
4. Define functional requirements as observable behavior rather than implementation guesses.
5. Define non-functional requirements such as performance, accessibility, privacy, security, reliability, localization, and cost where relevant.
6. Prioritize must-have scope against later improvements; record exclusions and dependencies.
7. Write measurable acceptance criteria with inputs, actions, expected outputs, and failure conditions.
8. Add traceability from each requirement to a user goal, design/API/data change, and test.
9. Review contradictions, ambiguity, feasibility, and risk with the requester before treating assumptions as confirmed.
10. Establish change-control notes so new scope is visible rather than silently added.

## Output contract
Requirements brief with actors, goals, user journeys, functional/non-functional requirements, priorities, exclusions, dependencies, assumptions, risks, acceptance tests, and traceability.

## Quality and safety gate
Do not silently expand scope or treat assumptions as confirmed facts. Do not prescribe an implementation before the user need and constraints are understood.
