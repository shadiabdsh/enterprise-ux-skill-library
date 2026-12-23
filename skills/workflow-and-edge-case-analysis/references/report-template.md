# Workflow and edge-case review

1. **Scope and source inventory:** milestone, goals, roles, source IDs/locators, access, authority and explicit exclusions.
2. **Workflow map:** transition ID, actor, trigger, preconditions/permissions, action, resulting state, side effects, feedback, next action, source/status.
3. **Scenario coverage:** ID, applicable condition, covered/partial/missing/conflict/inaccessible/N/A, expected behavior and source, user impact, test scenario.
4. **Prioritized findings:** ID, evidence, known vs unknown, impact and severity rationale, targeted question, likely decision owner.
5. **Feasibility and tradeoffs:** use the constraint matrix; include preferred intent, evidence, alternative, residual risks, approval and verification needs.
6. **Decision log:** finding/transition ID, exact decision, actual owner/approver if known, source/date, status (approved/proposed/declined/deferred), affected tests.
7. **Readiness:** ready or conditional/not ready for stated milestone, blockers and exclusions, next actions; separate review from execution and avoid invented test results.
8. **Handoff:** confirmed requirements and given/when/then acceptance cases for design-to-code verification; open decisions explicitly marked.
