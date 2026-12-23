# TaskFlow restricted filtering workflow review

## 1. Purpose and evidence boundary

The authorized operator needs to explore 318 fictional local records, narrow signup results, and inspect the records behind them without accidentally committing changes or needing more permissions. This is a read-only analysis workflow, not record management. The PRD-01 describes intended product behavior; ENG-02 supplies synthetic verified host constraints, assumed true only for this fixture. No implementation, interaction, timing, assistive-technology, or additional device testing was performed in this review.

## 2. Actors and state model

| Actor | Goal / responsibility |
|---|---|
| Authorized operator | Inspect records and decide when filters take effect; discard unwanted changes; understand results. |
| Keyboard / assistive-technology user | Achieve the same outcomes with reachable controls, meaningful focus and result feedback. |
| Embedded host | Enforce read-only permissions, integration limits, modal behavior, and temporary memory. |

Maintain a conceptual distinction between **applied filters** (A), **pending draft** (D), and **displayed results**. Results reflect A, not D. Segment, status, search and date are filter dimensions. The signup chart, related metrics and table must agree; global revenue and total-user metrics remain unchanged. PRD-01 says the panel is initially prefilled, but does not define the exact default values or whether reopening always copies A into D. Copying A when opening a fresh draft is a reasonable proposed default, not confirmed.

| State / event | Expected transition and recovery | Status |
|---|---|---|
| Open panel | Show prefilled draft; retain current applied results. Focus into a logical starting control. | Prefill confirmed intent; exact values and initial focus proposed. |
| Change a field | Update D only; no committed filtering before Apply. | PRD-01 intent. |
| Interact with chart while draft exists | On a supported nonmodal layout, preserve D when chart changes. Specify whether chart selection changes A, highlights a point, or affects another view. | Preservation confirmed intent; selection semantics and precedence undecided. |
| Apply | Commit D to A; update signup chart/metrics/table together; leave global metrics fixed. Provide result-count feedback. Closing behavior requires a decision. | PRD-01 intent; feedback implementation undecided. |
| Cancel | Discard D without committing it; leave the latest applied state unchanged. Return focus to opener when panel closes. | PRD-01 intent. |
| Clear | Reset segment, status and search; retain date. | Reset scope confirmed intent. Whether Clear resets D only or immediately commits is not specified; recommend draft-only, with Apply required, to preserve deliberate commit semantics. |
| Close without Apply | Escape, close icon, outside click or backdrop behavior must be defined; recommend treating intentional dismissal as Cancel and returning focus. | Proposed; dismissal methods not established. |
| Reopen / refresh | Draft can survive chart changes while page is open, but host refresh clears memory; do not promise draft recovery or persistent filters across refresh. | ENG-02 C1. Exact post-refresh defaults unspecified. |

## 3. Constraint and alternative assessment

| Constraint / evidence | Feasible alternative and tradeoff |
|---|---|
| **C1:** Desktop supports nonmodal panel; phone supports modal Carbon panel but background chart interaction is unavailable while open. | Use desktop nonmodal and phone modal. Phone users can inspect the chart before opening or after closing the panel, not simultaneously. Preserve edits in page memory during allowed transitions; decide whether a separate explicit draft-preserving “view chart” transition is needed. Do not promise it before validation. Tablet behavior at 768px is not verified: choose modality after host/layout testing. |
| **C1:** Draft persistence is memory-only; refresh clears memory; no backend and local persistence prohibited. | Keep drafts only in page memory. Explain limitations if useful before refresh; warning/recovery UX is proposed and host lifecycle behavior must be checked. No storage, URL encoding, or other workaround to preserve drafts across refresh. |
| **C2:** Ordinary semantic text and app-controlled focus APIs available; preferred toast live-announcement API blocked. | Use visible inline result status plus semantic markup and deliberate focus management. Verify screen-reader announcement in the actual host; avoid reading success feedback as accessible merely because semantic text renders. Do not shift focus unnecessarily; test after Apply, Cancel and dismissal. |
| **C3:** Read-only integration; no authorized export, write, storage or telemetry connector. No privileged configuration approved. PRD-01 explicitly prohibits requiring broader permissions to operate filtering. | Keep filtering local and read-only; omit/reject unauthorized export, bulk edits, persistence and telemetry. No telemetry collection or permission prompts for filtering. Privileged configuration is not an approved solution; any optional telemetry or persistence would require separate authorization and design review. |
| **C4:** Proposed 200 ms benchmark unmeasured; local dataset and both themes usable, no mobile accessibility test. | Treat benchmark as target. Measure representative Apply/Clear interactions and result synchronization on supported widths/themes; verify mobile accessibility. No performance or accessibility pass claim. |

## 4. Errors, edge cases and recovery

| Scenario | Proposed handling / verification |
|---|---|
| Zero results / unmatched search | Display explicit zero-count and empty table/chart state consistent with A; allow edits or Clear while retaining date. Do not imply a failure when zero matches is valid. |
| Invalid or unavailable filter value | Define allowed options and validation; if Apply cannot complete, retain D, explain the issue inline and permit correction or Cancel. No silent partial commit. |
| Repeated Apply / unchanged filters / rapid field updates | Treat no-op as keeping current results; avoid stale or contradictory metrics and prevent stray chart selection from overwriting pending fields. Exact action feedback and concurrency rules require definition. |
| Unexpected calculation/render failure | Keep last coherent applied state or clearly mark results unavailable; preserve draft where possible in page memory; offer retry or Cancel. No partial view with inconsistent metrics/table. |
| Refresh / host navigation | Draft loss is a known limitation. Offer appropriate in-session guidance; any warning is conditional on host support. Restart from defined defaults; no unauthorized recovery mechanisms. |
| Mobile modal open | Restrict background chart access rather than creating invisible/unreachable interaction; verify focus containment, keyboard close and return focus. |
| Read-only permissions / unavailable API | Filtering must still work without broader permissions; blocked optional functionality must not trigger authorization requests. Use approved inline status fallback instead of unsupported toast announcements. |

## 5. Decisions and verification plan

1. **Product:** specify default filters/date, reopening behavior, Clear commit timing, Apply close behavior, chart selection semantics with drafts, dismissal behavior and whether phone users need a draft-preserving chart-view transition.
2. **Design/engineering:** confirm 390px phone, 768px tablet, 1440px desktop layouts and both themes. Verify a phone modal can complete all filtering tasks; desktop chart interactions preserve pending state. Confirm focus and feedback behavior with screen readers and keyboard. Tablet modality is not proven.
3. **Engineering/QA:** run state-transition tests for initialization; edit without commit; Apply updating signup chart/metrics/table together with fixed global metrics; repeated/unchanged Apply; Cancel; Clear retaining date; zero results; chart changes with pending drafts; refresh clearing memory; unavailable host APIs. Test failure/recovery scenarios; measure the proposed 200 ms threshold under representative conditions. Confirm no persistent writes, export or telemetry and no privilege elevation required.
4. **Privacy/security:** keep refresh persistence and learned usage telemetry out of scope until explicitly authorized; record the read-only and no-bypass restrictions as release criteria, not design negotiables.

**Assessment:** A read-only, in-session filter workflow appears feasible within ENG-02's constraints. The preferred interaction can be preserved on desktop, not identically on phone. Cross-refresh drafts, telemetry and export are unavailable under present authorization. Accessibility, tablet modality, exact error/commit behavior and performance remain open until validated. No approvals or implementation outcomes have been inferred.
