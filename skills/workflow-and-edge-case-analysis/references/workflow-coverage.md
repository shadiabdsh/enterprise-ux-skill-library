# Coverage guide

Map applicable scenarios, not an exhaustive checklist of invented requirements.

| Dimension | Prompts |
|---|---|
| Entry and exit | Actor, role, triggering event, starting state, permissions, completion, cancel/back, revisit |
| Inputs and data | Empty, invalid, boundary values, loading, stale/changed data, no match, large sets |
| State transitions | Draft versus committed, repeated actions, combined/concurrent interactions, disabled controls, focus, feedback |
| Failures and recovery | Partial/full failure, retry and idempotency where relevant, lost connection, dependency unavailable, preserving work |
| Permissions and safety | Unauthorized or changed role, data visibility, destructive action confirmation where applicable, privacy |
| Reach and compatibility | Input methods, keyboard/focus/announcements, contrast and themes, breakpoints, device or platform support |
| Constraints | Known capability limits, policy/authorization, dependency version, measured versus proposed performance, supported alternatives |

For each relevant case record approved covered / partial / missing / conflicting / inaccessible / N/A; approved expected behavior and source, unresolved decision, priority, and a testable scenario. Ask for prerequisites rather than assuming capabilities. A fictional local-only app with no backend does not automatically need real network retry, multi-tenant permission or concurrent server-write rules. Controls for a local failure can still matter. Do not invent URLs, source access or test execution.
