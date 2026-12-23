# Restricted TaskFlow workflow review

**Readiness:** Conditional for design; not ready for implementation handoff or release of the complete preferred interaction. Phone chart interaction conflicts with the supported modal panel; draft persistence and telemetry are blocked; accessible result feedback needs verification. The approved permission boundary is non-negotiable: filtering must never require broader permissions.

## Scope and evidence

Pre-implementation review: authorized operator filters 318 fictional local records, inspects linked results, discards or resets filters.

| Source | Evidence and authority |
|---|---|
| PRD-01, both paragraphs | Product intent, preferred behavior, target viewports/themes, expressly approved permission requirement and absent approvals. |
| ENG-02, C1–C4 | Synthetic verified harness constraints; C4 explicitly distinguishes proposed performance from measured evidence. |

Both sources read-only; versions, dates and approvers unspecified. Implementation, design and accessibility evidence unavailable. No proposed change approved. Bulk edit, export, real user data and remote writes are excluded.

## Transition map and acceptance scenarios

**A** = applied state; **D** = pending draft. PRD-01 documents intent, not implementation or additional approval.

| ID | Actor, trigger and precondition | Result, feedback and acceptance scenario (source/status) |
|---|---|---|
| T1 | Authorized operator opens panel with current local results | Initial controls are prefilled; panel opens, keyboard can reach controls. No result change. Exact defaults and reopen behavior need confirmation (PRD-01). |
| T2 | Operator changes segment, status, search or date | Draft changes only; applied results remain unchanged pending Apply. Verify edit without Apply, including multiple edits (PRD-01). |
| T3 | Operator activates Apply with valid draft | Commit D to A; signup chart/metrics and table reflect the same selection; chart reflects applied segment; global revenue and total users remain fixed. Verify with matching and zero-match filters, repeated Apply, and unrelated metrics before/after. Provide count feedback (PRD-01); post-Apply panel behavior unspecified. |
| T4 | Operator activates Cancel | Discard pending changes without altering A. On close, focus returns to opener. Verify keyboard cancellation and previously applied selection retained (PRD-01). |
| T5 | Operator activates Clear | Reset segment/status/search, preserve date. Whether reset is immediately applied or remains draft until Apply is unresolved; verify date and global metrics unchanged under chosen behavior (PRD-01). |
| T6 | Operator interacts with chart while draft exists | Preferred: chart remains interactive and pending draft survives chart changes. Exact chart gesture effect on A, and how it reconciles with conflicting D, unspecified. Desktop nonmodal supported; phone modal blocks background chart (PRD-01; ENG-02 C1). |
| T7 | Operator closes, navigates back or refreshes | Focus returns on close as intended; handling of unsaved close/back unspecified. Refresh clears in-memory D; no authorized persistence. Verify refresh cannot resurrect draft via any storage mechanism (PRD-01; C1). |
| T8 | Operator filters without expanded access | Read-only local interaction; no permission escalation, persistent writes, export or telemetry. Verify all filtering actions succeed with existing authorized access and request no additional grants (PRD-01 approved rule; C1/C3). |

## Prioritized findings and feasibility decisions

| ID / priority | Evidence, preferred behavior and feasible alternative | Tradeoff, decision and verification |
|---|---|---|
| F1 / High, T6 | C1 verified: desktop supports nonmodal panel; phone supports modal only, blocking background chart. Preserve chart exploration and D where possible. Candidate phone flow: use modal; provide an explicit close-and-return route preserving D in page memory, distinct from Cancel. This route is not yet approved; 768px host behavior unknown. | Adds switching friction, loses simultaneous chart use. Product, UX and engineering: approve or revise phone fallback and tablet breakpoint after checking host capability. Verify 390/768/1440, chart changes with pending edits, reopened values, and modal keyboard containment/close focus. |
| F2 / High, T3 | C2 verified: preferred toast’s live-announcement API blocked. Semantic text and app-controlled focus APIs permitted. Candidate: inline result count with an accessible announcement mechanism only if supported and tested; visual status alone is insufficient. | Potential missed result feedback or disruptive focus changes. UX/accessibility and engineering: verify screen-reader announcement and keyboard/focus behavior before accepting substitute; otherwise feedback requirement remains blocked. Test one result, zero results, repeated Apply and both themes. |
| F3 / High, T7 | C1 verified: memory survives only while page stays open; refresh clears it; policy prohibits local persistence, no backend. Preferred cross-refresh draft retention is conditional on authorization absent here. Page-memory retention only, with clear unsaved-work cue proposed. | Refresh loses work; cue does not recover it. Product/UX: approve limitation and confirm close/back behavior, engineering verify memory boundaries. No browser-storage, URL or external-storage workaround. |
| F4 / High, T8 | C3 verified: no authorized export/write/storage/telemetry connector; privileged configuration would require permission not granted. Usage telemetry preferred only with privacy approval. Operate locally without collection. | No usage learning from telemetry. Product/privacy/engineering: defer telemetry; only consider separately authorized connector/privacy decision, never as filtering prerequisite. Verify no telemetry, writes or consent escalation in normal use. |
| F5 / High, T2–T6 | PRD specifies Apply commit and Clear reset but not Clear timing or chart action semantics; conflicting draft/chart state could produce misleading results. Proposed: Clear changes D only; explicit Apply commits; chart interactions use A and preserve D independently until Apply. | Delays reset and can create apparent discrepancy between draft controls and displayed results. Product/UX: confirm desired Clear behavior and chart interaction effect; engineer verify atomic chart/metric/table updates, no-op/repeated actions, chart changes before Apply and Cancel after Clear. |
| F6 / Medium, T1–T7 | Initial values, search matching/validation, loading, empty and local processing errors, interruptions and exit handling unspecified. Candidate distinguish no-match from error, retain D and last consistent A on failed Apply; offer explicit retry without duplicate effects. | Extra state complexity; local failure/retry feasibility not established. Product/engineering: define supported inputs, initial/reopen and error states; verify no-match, invalid/boundary input, repeated commits, simulated local failure and recovery. |
| F7 / Medium, T3 | C4: 200 ms proposed, not measured; dataset and themes usable; no mobile accessibility test executed. | Engineering/accessibility: agree measurement conditions and performance target; test 318 records and supported viewports/input methods, contrast, zoom and keyboard/screen-reader operation. Do not advertise performance or accessibility compliance from fixture statements. |

## Coverage and handoff

- Covered by stated intent: prefill, draft/commit, Cancel, reset scope, synchronized signup outputs, fixed global metrics, no broader permissions.
- Partial/conflicting: chart concurrency and breakpoint behavior (F1/F5), result feedback (F2), refresh recovery (F3), telemetry (F4), keyboard/device/theme validation (F2/F7).
- Missing: defaults, zero-match presentation, validation, local failure/partial-update recovery, exit/back and repeated-action handling (F5/F6). No-match is not itself an error.
- Not applicable: server retry/offline synchronization, concurrent server writes, destructive edits or export authorization; entirely local read-only scope. Role-change behavior outside authorized-entry scenario is unspecified; no new permission system assumed.

Proposed owners are not actual approvers. Record approval, date, evidence and IDs before changes. Handoff tests T1–T8 and F1–F7: verify permission boundary and core intent first, then approved fallbacks. Release requires accessible, coherent state transitions and device verification. No tests executed.
