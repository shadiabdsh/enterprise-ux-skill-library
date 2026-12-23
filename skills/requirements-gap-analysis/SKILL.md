---
name: requirements-gap-analysis
description: Analyze existing enterprise product requirements, from one brief or scattered files, tickets, meeting notes, or authorized connected sources. Map evidence to an adaptive information checklist, flag missing, ambiguous or conflicting requirements, and prepare prioritized clarification questions for human decision owners. Do not invent requirements or modify sources.
---

# Requirements gap analysis

## 1. Start with available evidence

Ask for the intended feature, product or workflow, the decision or handoff milestone, and any available material describing the work. Accept one consolidated PRD, multiple documents, Jira/Linear tickets, research notes, spreadsheets, email, meeting notes/transcripts, written descriptions, and authorized source links. Do not mandate specific file formats, departments, or all documents. One source can cover many information needs; many sources can support one need. If the goal or scope cannot be inferred from the supplied material, ask a focused question before assigning feature-specific requirements.

Use the project configuration if supplied ([example](references/project-config.example.yaml)); ask which evidence is authoritative only if unresolved disagreement materially affects the outcome. Read accessible authorized sources. Record the title/ID, owner if known, date or revision, location, authority/status, and access state. Separate approved decisions from proposals, discussion, hypothetical tests, actor statements and external design guidance. Do not mistake the existence of a link for access. Respect data sensitivity and report inaccessible sources without attempting to bypass restrictions.

## 2. Map information, not document names

Use [adaptive intake checklist](references/intake-checklist.md). Choose relevant categories proportionally to the feature and its risk. For each, mark **covered**, **partial**, **missing**, **ambiguous**, **conflicting**, **inaccessible/not verified**, or **not applicable with rationale**. Cite the exact source locator for coverage and both sides of a conflict. If an item is explicitly deferred or out of scope, record that rather than asking for it again, unless an unresolved dependency makes it necessary. A draft or meeting suggestion is not an approved requirement; note its status and do not silently elevate it. If a document is unavailable and absence cannot be established from available sources, label the detail unverified rather than asserting missing.

## 3. Clarify the smallest meaningful gaps

Cross-check the supplied sources for functional behavior, boundary conditions, ownership, constraints and acceptance evidence. Distinguish:
- **Gap:** applicable requirement or decision is not specified in the accessible evidence.
- **Ambiguity:** multiple plausible interpretations of the same requirement.
- **Conflict:** incompatible statements about the same scope or state that are not explicitly superseded.
- **Source blocker:** relevant evidence is inaccessible, unverified, or lacks a confirmed owner.
- **Suggestion:** beneficial refinement with no evidence that it is required.

Prioritize issues by impact on the user task, delivery/risk and decision dependency. Collapse repeated questions and do not ask about facts already supported. For each issue give ID, type, priority and rationale; source locators; what is known vs unknown; one specific question; and likely decision owner(s) (mark role as suggested, not confirmed). Where a decision genuinely requires a choice, outline options and tradeoffs without inventing the answer.

## 4. Return an actionable review and approval boundary

Return the source inventory, compact coverage matrix, prioritized deduplicated issue list, targeted questions grouped by owners, and readiness summary: what is clear, what needs decisions before the milestone, optional follow-ups, and limitations. See [report template](references/report-template.md). A high-coverage brief can legitimately yield no blocking questions. Do not score without a defined rubric; do not claim all requirements are complete if evidence is absent.

Remain read-only by default. Never change a requirement, ticket, design artifact, or owner designation based on AI opinion. Ask for explicit human decisions/approval; record approved answer, owner (if supplied), date and affected requirement ID. Distinguish decision proposals from decisions actually confirmed. Only edit identified authorized sources when specifically instructed and separately authorized; preserve history and unresolved decisions. Reevaluate only affected gaps after a reply and report what changed. Do not mark delivery readiness until the necessary open decisions are resolved; hand off the clarified evidence to downstream workflow/edge-case and design-to-code review.
