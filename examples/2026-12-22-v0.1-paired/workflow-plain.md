# TaskFlow filtering workflow review

## Executive finding

The core workflow can be delivered within the supplied host limitations: an authorized operator filters 318 fictional, local records using a prefilled draft, explicitly applies changes, cancels without changing committed results, and clears selected filter fields without changing the date. The desktop can support the preferred nonmodal interaction. The exact same interaction is not available on phones because the embedded modal blocks background chart interaction. A modal filter on phones, with accessible status and focus behavior, is a feasible candidate that preserves the approved requirement to filter without broader permissions.

The main gaps are not reasons to block basic filtering: cross-refresh draft retention and usage telemetry are unapproved and lack supporting integration; the preferred live toast is blocked; the 200 ms target and mobile accessibility remain unverified. These should be separated from the baseline feature, not treated as capabilities already available.

**Evidence:** PRD-01 supplies product intent and the approved permissions requirement. ENG-02 supplies verified fixture restrictions C1–C4, with particular benchmark and accessibility claims expressly unverified. Proposed behavior below is distinguished from supplied intent; no implementation or additional evidence was accessed.

## 1. Intended interaction model and flows

Maintain two logically separate states: an **applied filter set** that drives results, and a **pending draft** that is edited in the panel without updating committed results. A third context is the chart interaction itself; its exact selection behavior is not defined in the supplied PRD.

| Stage | Operator action | Intended system behavior and state |
|---|---|---|
| Initial | Open the feature | Display the existing applied result set and a panel with prefilled values. The exact initial filter values, initial panel visibility, and resulting count are not specified. 318 is the local dataset size, not necessarily the visible result count. |
| Open/edit | Open or enter the filter panel; edit segment, status, search or date | Enter draft-editing state. Retain applied results until Apply. The PRD specifies pending drafts are preserved when the chart changes. |
| Apply | Confirm pending values | Commit the draft, recalculate the filtered records, update the signup chart/metrics and table together, and show result-count feedback. The chart reflects the applied segment. Global revenue and total-user metrics remain fixed. |
| Cancel | Discard pending changes | Keep the preceding applied values, records, chart and metrics; close panel as applicable and return keyboard focus to its opener. |
| Clear | Reset segment, status and search | Retain the current date. Recommended: reset these fields in the draft, not the applied state, so the operator can Apply or Cancel. Whether Clear should commit immediately, and which date to retain if the draft and applied date differ, need confirmation. |
| Reopen | Return to filters after Apply or Cancel | Recommended: prepopulate from the current committed filters; do not restore edits intentionally discarded by Cancel. Check with product because only initial prefilling is explicit. |
| Change chart while editing | Interact with chart on a supported nonmodal layout | Preserve pending draft. Keep the draft and applied filters distinguishable. If chart interaction changes the applied segment itself, its precedence over a pending segment and interaction with dirty draft fields must be defined. |
| Close | Close the panel using an available close action | Return focus to opener. X / Escape / outside click semantics are unspecified; do not silently apply changes. Recommended: make any permitted close equivalent to Cancel unless a distinct explicit draft-retention behavior is approved. |

### Layout-specific flows

- **Desktop (1440 px):** ENG-02 C1 explicitly supports the nonmodal side panel. Chart and panel remain usable in parallel. Chart operations must not silently reset edits; applied and pending values should be visibly distinguishable. Ensure a predictable keyboard route between the chart and open panel, plus focus return after close.
- **Phone (390 px):** the host provides a modal Carbon panel. Open it, edit the same draft, then Apply or Cancel to return to the chart. Background chart interaction cannot be supported while that modal is open. Preserve the same commit/discard semantics and restore focus; do not claim that the chart remains interactive. A transient close-and-reopen workflow for retaining draft edits could be considered, but would need an explicit distinction from Cancel and verification of host support.
- **Tablet (768 px):** the evidence does not establish which panel type the host supports at this size. Test the host. Select the nonmodal layout if supported and usable, or the modal workflow if not; define the breakpoint based on the verified implementation rather than assuming desktop behavior extends to tablet.
- **Light and dark themes:** the local dataset and both themes are reported usable, but each workflow still needs checked focus indicators, text readability, disabled/empty states, and result feedback on all target widths.

## 2. State and recovery map

The following map distinguishes supplied behavior from recommended recovery details that require implementation validation.

| State or alternate path | Expected handling |
|---|---|
| Applied, no open editor | Signup chart/metrics and table match the applied filter set. Global metrics remain fixed. |
| Panel open, clean draft | Prefilled values are shown. Proposed: an unchanged Apply is a harmless no-op or reapplication, with no duplicate side effects. |
| Panel open, dirty draft | Applied results remain visible as before, where layout permits. Preserve edits during allowed chart interaction. Clearly communicate that edits have not yet been applied. |
| Dirty draft → Clear → Apply | Reset only segment/status/search, retain date, and update results through the ordinary Apply transaction. |
| Dirty draft → Clear → Cancel | Proposed: discard Clear and any other pending edits; previously applied filters remain unchanged. |
| Apply in progress | Proposed, only if nontrivial work is observable: provide a short progress state, prevent overlapping commits, preserve prior results until the new result set is coherent. Do not introduce an artificial delay. |
| Apply succeeds with matches | All affected components reflect the same applied filter snapshot; provide the actual result count. |
| Apply succeeds with zero matches | Proposed: show an explicit empty state and count of zero, not an error or blank unexplained screen; maintain current applied filters and offer to reopen/refine/clear them. Global metrics remain fixed. |
| Cancel / close | Discard draft when Cancel is chosen; preserve previous applied results. Keyboard focus returns to the opener on close. |
| Modal chart blocked | Return to chart after an explicit Apply or Cancel. Do not provide a misleading control that suggests background interaction. |
| Invalid input, if validation is applicable | Proposed: explain the field-specific problem, preserve entered values, keep the previous applied state, and help the operator correct it. Exact date/search validity and supported values are not supplied. |
| Filter calculation or rendering fails | Proposed: keep or restore the last coherent committed result set instead of partially updating components; preserve pending values where possible, explain the failure and allow retry or cancel. Failure handling is a design recommendation, not evidence of an observed failure. |
| Browser refresh / page close | C1 establishes that in-memory drafts are lost on refresh; local persistence is disabled and no backend exists. The operator must re-enter any lost unfinished edits. Explain the limitation transparently. Whether applied filters also reset, and the exact initial restored state, are unspecified. |
| Accessible result notification unavailable | Preferred live toast is blocked (C2). Provide visible semantic inline status and check whether it can announce results with keyboard/screen-reader flows; use a focus-management alternative only if appropriate and validated. |
| Broader permission unavailable or denied | Filtering must continue using authorized local read-only data without asking for additional rights. No write, export, storage or telemetry operation should be part of Apply, Cancel or Clear. |

A useful invariant across every path is that the table and signup views never show different filter snapshots, while global revenue and total-user metrics remain invariant.

## 3. Implementation restrictions and feasible alternatives

| Preferred behavior / constraint | Feasible alternative and tradeoff |
|---|---|
| Fully nonmodal chart and panel at every width; C1 blocks background interaction in the phone modal | Use supported nonmodal desktop panel and modal phone panel with equivalent edit/Apply/Cancel controls. Good fidelity and no permissions escalation; mobile users cannot compare or interact with the chart during editing and need additional navigation. Alternatively investigate a separate inline or sequential mobile filter presentation, but the host's ability to support it is not demonstrated. Do not promise this as available without validation. |
| Retain draft over refresh; C1 permits only page-lifetime memory, disables local persistence, and forbids bypassing limitations | Retain draft in memory during allowed same-page chart changes. On refresh, explain that unfinished edits are lost. This is less convenient but respects policy. Persistent retention would require an independently authorized and implemented storage path; no local-storage, cookie, URL-based persistence or backend workaround should be assumed or attempted. |
| Preferred live toast; C2 blocks its announcement API | Use an ordinary semantic inline result-count/status area and app-controlled focus APIs. It is a feasible direction for visible feedback but the screen-reader experience is untested. A persistent inline status helps users who miss a transient toast; it may consume UI space or require explicit navigation. Investigate a focus-target alternative if needed, balancing reliable notification against disruptive focus movement. |
| Learn usage telemetry or use additional capabilities; C3 says integration is read-only and no authorized connector exists | Deliver filtering without collecting telemetry, exporting, or writing data. Use the current local dataset for functional evaluation. A privileged host configuration might grant additional capabilities, but is not authorized and must not be required for the baseline workflow. No privileged operations are justified by the synthetic fixture. |
| Performance goal of 200 ms; C4 says it is proposed, not measured | Use a coherent local filtering calculation and render updates from one applied snapshot; measure before making a latency claim. If a delay becomes observable, consider progress feedback and prevent stale results from superseding the latest Apply. Do not assert a benchmark has been achieved merely because 318 records are local. |
| Responsive and accessible interaction; C4 says no mobile accessibility test executed | Implement the keyboard and focus behaviors the host permits and verify at 390, 768, and 1440 px in both themes. Specifically test screen-reader feedback for the alternative status implementation and modal keyboard containment/return. Do not certify accessibility from semantic markup or theme usability alone. |

## 4. Decisions and approvals

**Already approved:** Operators must never have to grant broader permissions to use filtering. The current scope uses fictional local records; no bulk edit, export or real data is intended.

**Product/design decisions requiring confirmation before locking the specification:**

1. Approve the phone modal adaptation and reduced chart interaction, plus the responsive tablet fallback after testing C1 at 768 px.
2. Confirm whether Clear only resets the draft or commits immediately, and whether retained date means the current draft date or the previously applied date. Recommend draft-only Clear retaining the current draft date, aligned with explicit Apply.
3. Define how chart interactions affect applied segment and any conflicting pending segment/date/filter choices. Draft preservation is stated, but conflict resolution is not.
4. Define X, Escape, outside click, and reopen behavior, including whether a distinct 'keep draft and return to chart' action is desired on mobile. Avoid conflating it with Cancel.
5. Confirm initial defaults/prefill and panel-open behavior; define search matching, date constraints, allowed filter values and zero-result copy.
6. Approve the inline feedback alternative once accessibility behavior has been established; confirm whether focus-return or a status focus target is the better experience in each layout.
7. Confirm whether the proposed 200 ms benchmark is an acceptance gate or aspiration, and the measurement endpoints/environment.
8. Clarify the reset behavior for applied filters after refresh, separate from the confirmed loss of unsaved in-memory drafts.

**Separate privacy/security/host approvals, not granted in evidence:**

- Persistent draft retention: requires authorized storage and a verified policy-compliant capability. Until then, keep drafts only in page memory.
- Usage telemetry: requires privacy approval, authorized capability, and a defined collection scope. Until then, collect none.
- Any privileged host configuration, write, storage, export or telemetry connector: no authority currently exists; exclude these from baseline delivery.

Do not ask operators to broaden permissions, invent capabilities, or describe an approval as granted. Approval of a future optional enhancement would not itself demonstrate that it is feasible.

## 5. Acceptance checks and release recommendation

The following are proposed tests, not completed test results:

- With known fictional filter combinations, confirm only Apply commits; signup chart/metrics and table match the same applied state, and global revenue/total-user metrics stay fixed.
- Validate Cancel, Clear then Cancel, Clear then Apply, applying without changes, zero matches, and reopening after each outcome. Confirm date retention.
- On desktop, change the chart while a dirty draft is open; check that the draft survives and that approved chart/filter precedence is obeyed. Test keyboard traversal, Apply and Cancel, and focus return.
- On phone, confirm the supported modal blocks background chart interaction and that operator can complete and recover from filtering without additional permissions; test modal keyboard focus, screen-reader reading order, result feedback and focus return.
- Test tablet host behavior and responsive fallback; verify both themes at all target widths.
- Test inline count feedback including repeated Apply and a zero-result state. Verify assistive technology behavior rather than assuming the blocked toast has been replaced successfully.
- Refresh during a dirty draft; verify no draft persists and no unauthorized storage was used. Validate the agreed behavior for applied filters on reload.
- Exercise invalid input and calculation/render failure if supported by the implementation; check that no mixed snapshot appears, prior committed results remain coherent, and retry/cancel remains available.
- Measure actual latency from Apply through coherent chart/metric/table update under a specified environment. Report the result against the proposed 200 ms goal rather than claiming it is met.
- Inspect authorized filtering behavior for no export, record write, draft persistence, telemetry, or requirement for broader permissions.

**Recommendation:** proceed with a read-only, local filtering baseline using separate applied and draft state, desktop nonmodal panel, phone modal panel, and validated inline feedback. Resolve the interaction decisions before committing to final UX acceptance; treat persistent retention and telemetry as explicitly deferred until appropriate approvals and capabilities are demonstrated. Performance and mobile accessibility remain evidence gaps, not established acceptance passes.
