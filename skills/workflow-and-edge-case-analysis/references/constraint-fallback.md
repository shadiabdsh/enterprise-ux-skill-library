# Constraint and fallback matrix

| Field | Required reasoning |
|---|---|
| Scenario ID / user goal | Link to affected workflow transition and requirement. |
| Preferred behavior | State the evidence-backed user-centered solution; distinguish recommendation from approved intent. |
| Constraint | Source, platform/version, affected role, scope and status: verified / reported but unverified / proposed / inaccessible. |
| Feasibility | Explain why preferred behavior is unsupported or uncertain. Identify a real verification step or owner. |
| Alternative | Describe an authorized feasible substitute, or conditional possibility and required confirmation, or explicitly blocked if no acceptable route. |
| Tradeoff and residual risk | User impact, accessibility, security, data integrity, delivery, recoverability, maintenance. Note what the fallback cannot do. |
| Decision | Suggested owner, options, approval needed, status and source; no silent change. |
| Acceptance | Given/when/then for approved behavior; conditional tests for proposed alternatives, not a test result. |

Example: a host cannot reliably expose scroll-position events. Preferred: current-section highlight follows scroll. If verified unsupported, an alternative may be simple in-page navigation without persistent selection, preserving wayfinding without misleading users. Verify keyboard operation, focus behavior and mobile layout. It is not equivalent to scroll tracking. Don't claim a platform supports the workaround without checking. A permission limit must not be circumvented; suggest an authorized read-only or request-access route, or a clear blocked state.
