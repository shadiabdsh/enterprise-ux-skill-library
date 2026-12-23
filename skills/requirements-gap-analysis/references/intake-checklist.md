# Adaptive requirements intake checklist

This is an information checklist, not a requirement to submit one document per department. Select categories relevant to the actual task. Evidence may be distributed across multiple sources, include multiple categories on one page, or be absent.

| Information need | Typical evidence | Likely contributors |
|---|---|---|
| Business objective, user problem, scope/non-goals, success/outcome | brief, PRD, roadmap, research, decision log | product, business, research |
| Actors, permissions, affected audiences and environments | persona, roles matrix, policy, journey, field notes | product, research, security, operations |
| Primary workflows, functional rules, data scope, state transitions | flow, ticket, acceptance criteria, behavior spec, prototype | product, design, engineering |
| States and boundary conditions (loading, empty, failure, partial success, retry, cancellation, destructive actions where relevant) | error contract, requirements, support notes, workflow | engineering, design, product |
| Integration, data source and constraints (performance, scale, compatibility, dependency) | API/service contract, architecture note, technical spike | engineering, architecture |
| Accessibility, input methods, responsive targets and supported themes | accessibility criteria, design requirements, platform/test matrix | design, accessibility, QA |
| Privacy/security, retention, compliance, analytics (as applicable) | data policy, telemetry plan, security review | security, privacy, legal, analytics |
| Acceptance/test criteria, owners, rollout, exclusions | test plan, decision log, release plan, QA tickets | product, engineering, QA, delivery |

## Rules
Do not require every category for all projects. Mark not applicable only with a stated scope reason. For example, a read-only filtering feature does not automatically require a destructive-operation specification. A static fictional prototype may explicitly exclude backend failure, permissions and telemetry. If a production integration is planned, these may become material. Scope and approval status matter. If omitted evidence could be in an inaccessible source, record that source as unverified and phrase the question conditionally.

External component documentation describes patterns and supported options. It is not approval of a particular product behavior unless the project explicitly adopts that rule. For an old public proposal distinguish historical proposal, current product and current design guidance. Suggest product decisions to owners only where required, not a mandate to follow every design option.
