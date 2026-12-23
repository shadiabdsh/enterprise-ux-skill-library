# Filtering workflow and edge-case review

## Readiness and evidence

**Design: conditional; implementation: partial only; release: not ready.** Local filtering is viable but phone modality conflicts with continuous chart interaction, refresh-proof drafts are prohibited, and accessible result feedback requires testing. No broader permission may be required to filter.

| Source | Access, version and authority |
|---|---|
| PRD-01 | Supplied synthetic brief, no version/date or named approver. Preferred product intent; the explicit approved rule is permission-independent filtering. |
| ENG-02 C1–C4 | Supplied synthetic engineering results, assumed verified within this fixture only; host version/date unnamed. C4's 200ms target is proposed, not measured. |

Scope: preimplementation review of the authorized operator's filtering of 318 fictional local records; Product/design, engineering, accessibility and privacy/security are suggested decision owners, not additional product roles. Excludes real data, bulk edit, export, backend and telemetry. No new decisions approved; no tests executed.

## Transition map

Intended workflow (PRD-01); not approval.

| ID | Actor, trigger/preconditions and input | State, effects, feedback and next action |
|---|---|---|
| T1 | Authorized operator enters page; local dataset available | Applied snapshot shown; filtering requires no broader privileges. Initial defaults/loading behavior unspecified. Open panel. |
| T2 | Operator opens panel (keyboard/pointer) | Panel initially prefilled; pending edit state separate from committed snapshot. Desktop nonmodal supported (C1); phone modal supported. Revisit prefill source unresolved. |
| T3 | Operator changes segment/status/search/date while open | Draft changes; results remain committed until Apply. Validate inputs; continue editing or exit. Validation unspecified. |
| T4 | Operator changes chart while draft pending | Preferred chart interaction and preserved draft; relationship of chart action to applied segment and pending segment unspecified. Desktop plausible; phone background interaction unavailable (C1). |
| T5 | Operator selects Clear | Reset segment/status/search; retain date. Whether Clear changes draft only or commits immediately unresolved;  |
| T6 | Operator activates Apply with valid draft | Commit; signup chart, signup metrics and table update together, chart reflects applied segment; global revenue/total users fixed. Provide result count. Closing panel unspecified. |
| T7 | Operator activates Cancel | Discard pending changes; applied snapshot unchanged. On panel close, restore focus to opener. Other dismissal paths unspecified. |
| T8 | Operator closes/reopens or refreshes | C1 verified: memory lasts only while page open; refresh clears it. Revisit within page distinct from refresh. No permission escalation, persistent storage or backend workaround. |

## Prioritized scenarios, constraints and tradeoffs

| ID / priority, transition | Evidence and coverage | Preferred behavior / alternatives and tradeoff | Decision and verification |
|---|---|---|---|
| F1 High T4 | Partial/conflict: C1 permits desktop nonmodal but phone modal blocks background interaction. Tablet host mode unknown. | Keep desktop chart available. Phone modal with explicit pause/close-and-resume via in-memory draft is conditional; alternatively finish/cancel edits before interacting. Neither allows simultaneous chart access; pause differs from Cancel. | Product/UX + host engineer choose separate mobile flow and tablet mode; verify at 390/768/1440px, focus containment when modal, chart availability when closed, draft restoration without commit. |
| F2 High T8 | Conflict with desired retention: C1 verified memory-only; persistent storage disabled by policy, no backend. | Prefer retain until page closes; on refresh draft lost. Consider explicit unsaved-change warning before refresh/navigation if host supports it, or persistent-on-screen warning during editing; neither restores lost work. | Product/engineering confirm warning capability and recovery explanation; test refresh clears only memory and never creates persistent writes. |
| F3 High T6/T7 | Partial: C2 blocks live-announcement API used by preferred toast; semantic text and app-controlled focus supported, screen-reader feedback untested. | Prefer accessible inline result count/status; conditional announcement/focus strategy using permitted semantics, avoiding disruptive focus movement. Visual-only toast not equivalent; release blocked until feedback is accessible. | Accessibility lead/engineer test screen-reader announcement, keyboard reach, focus return, modal escape, readable contrast in both themes; if unavailable, seek supported accessible alternative, not broader operator permissions. |
| F4 High T4–T6 | Missing chart/draft precedence, Clear commit timing, repeat actions and combined updates. | Recommend chart selection explicitly distinguished from draft edits; preserve pending fields, define segment conflict handling. Clear draft-only consistent with Apply boundary, but not confirmed. Prevent partial or stale updates by computing once from committed snapshot; repeated Apply should not diverge. | Product/UX + engineer choose precedence, Clear timing, and update strategy; test chart changes with dirty segment, Clear with date, Apply twice and rapid changes. |
| F5 High T1/T6/T8 | C3 verified read-only, no authorized export/write/storage/telemetry; privacy approval absent. Filtering permission rule covered. | Local-only filtering; omit telemetry and persistence. Privileged configuration might add features, but is not authorized and must not be a filtering prerequisite. Loss of usage-learning and retention accepted only as proposed product tradeoff. | Product/privacy/security confirm telemetry deferred; inspect no outgoing collection, export or writes; filtering works without permission prompt. |
| F6 Medium T2/T3/T6/T7 | Missing empty/no-match, invalid/boundary input, local compute failure, loading, reopen, back/dismissal. | Recommend visible zero results with count and filter correction; invalid inputs prevent commit with actionable errors; on failed computation retain prior coherent snapshot and draft for retry/cancel. Confirm initial/reopen defaults and dismissal behavior. | Product/UX + engineer define date bounds, search rules, error and loading feedback, cancel/back handling; test zero, 318, invalid date, failed computation and reopen. |
| F7 Medium T6 | Partial: C4 200ms proposed, no measurement; both themes usable, no mobile accessibility tests. | Measure Apply-to-coherent-render on representative devices; define acceptable latency and loading feedback if slower.  | Engineer + accessibility/product agree metric and threshold; run performance and responsive keyboard/touch/theme checks. |

## Acceptance handoff and decision log

PRD-intent checks, not executed or newly approved:

- **T1/F5 (approved rule):** given an authorized operator without privileged host capabilities, when filtering, then no broader permission is required.
- **T3/T6:** given changed draft fields, before Apply committed results are unchanged; after Apply the signup chart/metrics/table reflect the same filtered records while global revenue and total users remain fixed.
- **T5:** given a selected date, Clear resets segment/status/search and retains date; timing follows F4 decision.
- **T7:** Cancel discards pending fields without changing applied values; closing returns keyboard focus to opener.
- **T4/F1–F3:** chart availability, pending retention and accessible feedback require the conditional verification above; refresh restoration is unsupported.

Server retry, network/offline recovery, multitenancy, concurrent server writes and export failures are N/A (local read-only, no backend or export). Local failure/recovery and repeated actions remain F4/F6.

F1–F7 remain open; approver/date/decision IDs unknown. After decisions, re-review affected transitions and test acceptance and residual limitations. Do not implement fallbacks or release before required approvals and verification.
