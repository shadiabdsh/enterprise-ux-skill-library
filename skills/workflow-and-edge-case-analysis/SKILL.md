---
name: workflow-and-edge-case-analysis
description: Map approved enterprise product requirements into user workflows, states, alternate paths, failure and recovery scenarios, and implementation constraints. Identify evidence-backed edge cases, suggest feasible fallbacks and tradeoffs, and request human decisions before changes. Use before implementation or when reviewing a proposed workflow.
---

# Workflow and edge case analysis

## 1. Establish scope and evidence

Ask for the user goal, intended milestone, affected actors, and any available authorized requirements, workflow, design, technical, accessibility or policy sources. Accept one brief or fragmented materials; do not require a particular format or every department's documents. Use the [project configuration example](references/project-config.example.yaml) when useful. Record source IDs, versions, decision authority, access and relevant locators. An upstream requirements-gap report is optional; its approved answers and unresolved questions remain distinct. If a critical requirement or actor is unknown, ask one targeted question rather than inventing the workflow.

Separate observed implementation limitations, approved constraints, proposed limitations, inaccessible evidence and assumptions needing validation. Treat external design-system guidance as reference unless explicitly adopted. Do not infer platform support or permissions from a link, title or prototype.

## 2. Map the intended workflow

Trace each in-scope user goal from entry through completion or exit. For each transition identify actor, trigger, preconditions/permissions, input, resulting state, side effects, feedback, and next action. Include alternate routes and interactions between simultaneous or unsaved actions when relevant. Distinguish approved behavior from proposed behavior; cite each meaningful rule. Use the [workflow and edge-case coverage guide](references/workflow-coverage.md) proportionally to scope and risk.

Check applicable empty, loading, validation, failure, partial success, interrupted/offline, duplicate/concurrent, cancel/back, retry, dependency, accessibility, device/theme and permission scenarios. Mark explicit exclusions not applicable with reason; do not manufacture irrelevant cases. A failure scenario already handled in approved evidence is covered, not a newly discovered defect.

## 3. Evaluate feasibility and alternatives

For each unresolved edge case or verified implementation restriction, record the preferred user-centered behavior; source and status of the constraint; realistic alternatives; what each preserves or sacrifices; residual risk and verification needs. See [constraint and fallback matrix](references/constraint-fallback.md).

Never silently substitute an alternative, classify a hoped-for capability as supported, bypass a permission, weaken security, or accept an inaccessible experience as the price of a platform limitation. If a feasible authorized alternative cannot be established, label it blocked or conditional and identify the necessary specialist decision. A lower-pressure workaround is not automatically equivalent to the preferred behavior. Prioritize by affected task, trust, harm, recovery and dependency; keep speculative improvements separate from blockers. Deduplicate against prior decisions and findings.

## 4. Deliver and keep decisions traceable

Use the [review report](references/report-template.md): source inventory, workflow map, state and scenario coverage, prioritized edge cases, feasibility and tradeoff register, decision questions with likely owners, and testable acceptance scenarios for confirmed behavior. State readiness separately for further design, implementation and release; do not claim testing occurred unless executed. Make uncertainty explicit and do not reopen approved choices without new evidence.

Remain read-only by default. Ask for specific human approval for each proposed change or fallback; record the actual approver if known, date, source and decision ID. Keep proposals, declined/conditional options and unresolved dependencies open. Reevaluate only affected transitions after answers. Only modify authorized sources when separately requested and approved. Provide downstream verification with approved intent, acceptance scenarios and residual limitations, not speculative requirements.
