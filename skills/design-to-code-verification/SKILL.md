---
name: design-to-code-verification
description: Audit an implemented interface against its approved design, design-system sources, behavior, accessibility and responsive requirements. Produce evidence-backed findings and proposed fixes; implement only explicitly approved changes. Use for design handoff, AI-generated UI reviews and design-system drift checks.
---

# Design-to-code verification

## Inputs and scope

1. Resolve the target (repository, branch, running UI or prototype, page or component, release or commit) and the approved design baseline. Ask for missing essentials only; otherwise make a bounded read-only review.
2. Load the project owner's source configuration if provided. See [project-config.example.yaml](references/project-config.example.yaml). It can point to Figma frames/libraries, Storybook stories, code tokens/components, behavior specifications, accessibility requirements, and breakpoints. Do not require every source; report unavailable or conflicting ones. Never treat an inaccessible URL as evidence.
3. Read [source and evidence rules](references/source-and-evidence.md) to resolve source authority. Consult actual authorized sources using available tools; follow workspace access controls. Never send proprietary designs or code to third parties without permission.
4. Identify required flows, UI states, user roles, relevant viewports, acceptance criteria and baseline versions. If scope is broad, prioritize the critical user journey and identify excluded areas.

## Audit first, read-only

Compare the actual implementation against the approved baseline. Distinguish a code observation from a rendered observation and a demonstrated interaction. Use [verification checks](references/verification-checks.md) for the four review dimensions:

- Visual consistency: approved layout, hierarchy, tokens, component variants and design-system reuse.
- Interaction behavior: flows, states, feedback, error recovery, keyboard/pointer behavior, permissions and business rules.
- Accessibility: applicable requirements, programmatic semantics, keyboard, focus, contrast; distinguish automated checks from human or assistive-technology testing.
- Responsiveness: behavior at agreed widths and content lengths, including overflow, reflow, sticky elements, zoom and touch.

Use existing project tests and preview tools when appropriate and authorized. Avoid writes to the target project during audit: use temporary paths for screenshots and reports; do not install dependencies or change live environments without authorization. Do not invent missing test results, requirements, metrics, or component mappings. A successful build does not prove design fidelity.

## Findings and decision record

For each item include:
- ID, dimension, severity and affected task or user;
- expected behavior/appearance and source locator (frame/node, story, token, spec, commit or line);
- observed behavior and reproducible steps, viewport, state and evidence locator;
- status: **verified mismatch**, **potential issue**, **suggested improvement**, **source conflict**, or **not assessed**;
- proposed smallest safe correction, likely side effects and verification method.

Summarize coverage, priority fixes, and limitations. Record a no-issue result only for checks actually executed. Separate objective mismatches from optional taste or improvement suggestions. Show decision alternatives when meaningful; do not silently choose between contradictory approved sources. Avoid aggregate compliance scores unless a defined scoring rubric and coverage are provided.

## Human approval gate

Provide the review and proposed corrections before changing the implementation. Request explicit approval for the specific finding IDs and scope (or a clearly enumerated group). An audit request, a comment in a design, or an AI-generated recommendation is not approval to edit. Accept narrower approvals and respect rejected or deferred items. Do not modify design-system sources, unrelated components, tracking/analytics, credentials, public deployments, or production data merely to satisfy a finding.

## Implement approved fixes

Use a reviewable patch or isolated branch if supported. Reuse the project's existing components, tokens and patterns; keep changes small and explain any exception. Preserve intended behavior outside the agreed scope. If the fix requires a new decision, incompatible dependency, material change outside scope or external action, pause and present the options. No merge, release or deployment is implied by patch approval.

## Verify and close

Re-run the original reproduction, relevant tests, and regression checks. Compare before/after evidence for the same screen, state and viewport. Where supported and authorized, use an independent reviewer with only the intended baseline, implementation and task, not the original conclusions; reconcile disagreements with observed evidence. Otherwise explicitly identify the review as self-verified.

Return: approved IDs, files/components changed, actual retests and outcomes, remaining risks or unverified checks, and a short decision log. Never report planned work as completed or claim full WCAG compliance from a limited audit. If the evidence does not support a pass, mark the finding open. See [example finding](examples/sample-finding.md).
