# TaskFlow filter workflow — design and edge-case review

## 1. Scope, evidence and authority

**Milestone:** pre-implementation workflow review; no code, design, permissions or input documents changed. The goal is to let an authorized operator inspect 318 local fictional records, apply filters reversibly, and see a coherent analytical view. This is a read-only integration; filtering is not a mutation of records.

| Source | Locator / authority | Evidence status |
|---|---|---|
| PRD-01 | `inputs/PRD-01.md`, paragraphs 1–2; synthetic product intent | Specifies filtering, commit/cancel/clear semantics, metric boundaries, preferred panel and retention, keyboard and feedback needs, target sizes/themes, and the approved no-broader-permissions rule. Preferred behavior is not proof of feasibility. |
| ENG-02 | `inputs/ENG-02.md`, C1–C4; synthetic engineering harness | C1–C3 are verified restrictions within this fixture. C4 distinguishes a proposed benchmark from measurement and identifies the mobile accessibility test gap. |

Both sources were supplied and readable. No source versions, dates, named decision-makers, exact filter option values, actual UI/integration implementation or accessibility test results were provided. Likely approval owners below are suggested, not verified. No outside evidence has been used.

**Hard requirements/boundaries:** filtering must never require users to grant broader permissions (PRD-01, explicitly approved). No real user data, bulk edit or export. No authorized write, storage or telemetry connector. Memory-only drafts while the page lives; refresh clears memory; no bypass (ENG-02 C1/C3). The preferred persistent draft and learned usage telemetry are conditional, not approved requirements.

**Target environments:** 390px phone, 768px tablet, 1440px desktop; light/dark. Desktop nonmodal panel and phone modal Carbon panel support are established; tablet panel capability and mobile accessibility are not (C1/C4).

## 2. Intended workflow and state model

Distinguish applied filters **A** from draft filters **D**. A contains date, segment, status and search; the precise date/options/default values are unspecified. D is an uncommitted working copy while filtering. Applied visual state includes the reflected segment in the chart, signup chart and signup metrics, and table; global revenue and total-user metrics remain fixed. A/D is a recommended state representation of the stated commit model, not an assertion about existing code. The panel additionally has open/closed and clean/dirty states; result-count, no-results and error states need coherent presentation.

| ID | Actor / trigger / precondition | Transition, side effect, feedback, next action | Evidence and status |
|---|---|---|---|
| W1 | Authorized operator opens dashboard with local dataset | Render current A, coherent analytics/table, fixed global metrics; operator opens filters. Exact initial A, date and result count unspecified; do not assume all 318 initially visible. | PRD-01; C4 local dataset usable. Initialization values and loading handling open. |
| W2 | Open panel, with current A and permission already sufficient | Enter open prefilled panel. Recommend D initialized from A on a fresh opening; preserve appropriate focus. No output changes merely by opening. | PRD-01 initial panel prefilled, keyboard reaches panel. Whether reopening always copies A is inferred, not specified. |
| W3 | Select segment/status, edit search, change date if exposed | Modify D, potentially dirty; A and applied outputs remain unchanged until Apply. User may continue editing, Clear, Cancel or Apply. | PRD-01 commit on Apply; exact date affordance/input rules unspecified. |
| W4 | Select Clear in panel | Reset segment/status/search, retain date. Recommend clearing D only and require Apply to commit; preserve a pending date if present. Exact reset values and instant-versus-staged Clear need confirmation. | PRD-01 expressly specifies fields retained/reset and Apply commitment, but does not describe Clear timing/reference date explicitly. |
| W5 | Chart interaction while D exists | Preferred: chart remains interactive and pending D survives chart change. Desktop nonmodal support makes this route plausible. Phone modal blocks chart background. Which changes affect A, synchronization/reconciliation of a chart-selected segment versus dirty D, and other chart controls are unspecified. | PRD-01 preference; ENG-02 C1 conflict on phone. |
| W6 | Activate Apply, authorized operator with D | Commit chosen filters A from D. Chart reflects applied segment; signup chart/metrics and table update together; global revenue/total-user metrics stay fixed. Provide result-count feedback. If panel closes, return focus to opener. | PRD-01; Apply close/stay-open timing unspecified; accessible announcement mechanism constrained C2. |
| W7 | Activate Cancel | Discard D, leave A and all applied outputs intact. If panel closes, return focus to opener. | PRD-01. Cancel close/dirty confirmation details unspecified; no need to invent persistence. |
| W8 | Other exit (Escape, Back, outside tap, navigation), reopen | Define whether close equals Cancel or offers draft recovery; return focus when feasible. Recommend explicit Apply/Cancel semantics for incidental exits; mobile hide-and-resume alternative would require a distinct surface/action. | No stated rules for these triggers; conditional proposal. |
| W9 | Refresh or page is replaced; operator previously had unsaved D | Refresh destroys D in memory. No authorized durable recovery. Offer honest notice that pending changes will be lost where controllable; reopen with supported defaults/current initialization. Committed filter retention after reload also unspecified and must not be promised. | ENG-02 C1 and PRD-01 conditional retention; blocked persistent draft. |
| W10 | Keyboard interaction; operator receives results or exits | Reach panel, controls, Apply/Cancel; when closed focus opener. Provide persistent meaningful result count linked to committed A; screen-reader feedback must be verified. | PRD-01, C2: semantic text and app-controlled focus supported; preferred toast live API blocked. |

A successful Apply is not evidence of storage, export, telemetry, backend calls or actual record updates. A chart change may represent a selection that alters applied filters or merely explores a chart; the product owner needs to define this before implementation, especially when D is dirty.

## 3. Coverage, alternate paths, errors and recovery

Coverage labels refer to supplied evidence, not implementation testing.

| ID | Condition / coverage | Expected behavior / impact and proposed verification |
|---|---|---|
| S1 | Entry and prefill — partial | Prefilled panel (PRD-01). Verify initial defaults/current A, control values and 318 local fixtures; exact default behavior is open. |
| S2 | Edit, Apply, Cancel — covered intent | Verify editing leaves applied view unchanged; Apply synchronizes affected outputs, Cancel discards only D. Check global metrics remain fixed in both paths. |
| S3 | Clear / mixed filters — partial | Clear resets segment/status/search, retains date. Clarify pending date vs applied date and whether Clear stages. Test combination with search/status/segment and non-default date. |
| S4 | Chart interaction during draft — desktop conditional, phone conflict, tablet inaccessible evidence | Verify dirty D survives allowed chart interaction on desktop. Phone cannot reproduce nonmodal background interaction; define approved fallback. Establish tablet support before selecting presentation. |
| S5 | No matching records — missing | Recommend explicit “0 matching records” with actionable filter adjustment, empty table and coherent empty/zero-or-unavailable signup visuals as appropriate; fixed global metrics unchanged. Distinguish genuine zero from load/error; clarify metric treatment. |
| S6 | Search blank/whitespace, invalid date or reversed date range if date editable, boundaries — missing | Confirm actual input capabilities and acceptable values. Recommend meaningful inline validation and preserve D/A; do not apply invalid input. Test blank/reset, no-match, valid/invalid date boundaries if supported. |
| S7 | Repeated Apply / rapid edits — partial | No external write; local duplicate operations should be harmless. Recommend coherent handling so stale computations cannot overwrite latest committed results; do not imply server concurrency. Test repeated Apply/Cancel and fast selection sequences. |
| S8 | Local calculation/render failure and partial update — missing | Recommend prevent a mixed-generation dashboard: preserve last coherent A/output snapshot and D when possible; clear error with retry/edit/Cancel. If atomic update cannot be guaranteed, define explicit unavailable state rather than showing inconsistent results as successful. Test induced local failure, partial update and recovery; not a server partial-success scenario. |
| S9 | Dataset unavailable/empty or initializing UI — partial | C4 establishes dataset usability, not all initialization/failure behavior. Recommend honest loading/empty/error distinction if supported by actual implementation, no fabricated count; retry local initialization or offer safe exit as feasible. Verify with injected missing/empty fixture. |
| S10 | Escape, outside click, Back, reopen — missing | Specify close semantics and focus; avoid silent accidental loss or auto-commit. Test dirty exit and reopened prefilled values in both supported panel modes. |
| S11 | Refresh, navigation, interruption — conflict/conditional | C1 forbids durable draft recovery. Verify refresh clears memory; no unsupported promise; consider clear notice/explicit Apply before controlled close. Browser refresh/navigation warning availability is not established. |
| S12 | Keyboard/focus/results — partial/conflict | Required reach, focus restoration and result count; blocked preferred toast announcement. Verify accessible alternative with keyboard and real assistive technology, including zero results and errors. |
| S13 | 390/768/1440 and light/dark — partial | Both themes/local dataset usable (C4); no mobile accessibility test. Verify focus order, contrast, touch targets, scrolling/reflow, modal focus containment and appropriate dismissal, and 768px host behavior. |
| S14 | Permission expansion / telemetry / writes / export — covered hard boundary | Filtering cannot depend on broader permission, write/storage/telemetry connector. Test ordinary operator completes W1–W7 without a permission prompt or forbidden side effects. No approved telemetry collection; do not add it, even to measure performance. |
| S15 | Response performance — unverified | 200ms is proposed, not measured (C4). Define measurement scope and threshold with engineering/product, then measure using local authorized harness across supported devices/themes. |
| S16 | Network offline/retry, concurrent server writes, multi-user record conflicts, backend sync, export/bulk edit — N/A | Fixture is local fictional read-only data with no backend or export/write connector. Do not create network recovery, multi-tenant or bulk-edit controls. Local failure still matters (S8–S9). |

## 4. Prioritized findings

| Finding | Priority and reason | Evidence / targeted question / likely owner |
|---|---|---|
| F1 (W5/S4) | High: verified conflict with core simultaneous chart exploration on phones; cannot silently deliver equivalent semantics. | PRD-01 vs C1. Accept mobile sequential exploration with explicit draft handling, or change supported scope? Product/UX + host engineering. |
| F2 (W10/S12) | High, release gate: keyboard and reliable count feedback are product needs; unsupported announcement cannot mean inaccessible success. | C2. Can inline result feedback be conveyed reliably in target assistive technology without the blocked API? Accessibility + engineering; confirm proposed fallback with product. |
| F3 (W9/S11/S14) | High for expectation/security: preferred retention and telemetry cannot ship as if authorized. Filtering itself remains feasible. | C1/C3, PRD-01. Approve stated memory-only behavior; defer persistent drafts/telemetry unless separately authorized. Product + privacy/security + host owner. No weakening of the no-broader-permissions rule. |
| F4 (W5/S4) | High for data correctness: chart change may compete with draft segment and could silently discard changes or show misleading applied state. | PRD-01 only. What chart changes affect A and what happens if chart-selected segment conflicts with D? Product/UX; engineering validates. |
| F5 (W6/S8) | High if encountered: partial analytics may mislead an operator; recovery unspecified. | PRD-01 demands synchronized outputs; no verified error strategy. Approve coherent commit/failure behavior and verify feasibility. Product + engineering. |
| F6 (W2/W4/W8/S1/S3/S10) | Medium: incomplete entry/clear/exit semantics risk confusing lost edits. | PRD-01. Confirm prefill/reopen, Clear staging/date, Apply and Cancel panel visibility, incidental close behavior. Product/UX. |
| F7 (S5/S6/S7/S9) | Medium: boundary/empty/validation and local recovery behavior not specified. | PRD-01/C4. Confirm input rules, count/empty representation, stale local computations and initialization recovery. Product + engineering. |
| F8 (S13/S15) | High for accessibility release, medium for performance target: missing tablet capability/mobile accessibility and benchmark evidence. | C1/C4. Confirm tablet mode and actual test coverage; agree benchmark definition after measurements. Engineering + QA/accessibility + product. |

## 5. Feasibility and tradeoff register

| Restriction / preferred intent | Alternatives, tradeoffs, risks and required verification |
|---|---|
| C1 / F1: nonmodal panel with interactive chart and surviving draft; verified desktop support but phone modal prevents background interaction. | **Recommend conditional mobile adaptation:** use supported modal; apply or cancel before chart exploration, then reopen. This is feasible as a sequential flow in principle and preserves explicit commitment, but sacrifices simultaneous interaction and may discard uncommitted changes on Cancel. A distinct “pause filters / return to chart” action with in-memory D retained while modal is closed is another conditional design: it may preserve draft continuity across chart exploration but adds state, discoverability, focus and reconciliation complexity; host support for that specific lifecycle is unverified. Do not claim either matches nonmodal behavior. Test phone modal lifecycle, keyboard/focus, chart access once closed, draft handling and conflict rule; approve device-specific fallback. Desktop nonmodal remains preferred; check tablet host support before choosing mode. |
| C1/C3 / F3: draft survives refresh only if authorized. | **Memory-only within current page** is supported by C1; explicit notice and Apply/Cancel support predictable operation, but refresh still loses pending work and controlled navigation warnings are conditional. Durable local storage is disabled; backend absent. A privileged host may add capability, but no authorization exists: blocked now, not a workaround. Product approval for scoped memory-only experience; any future retention needs separate platform, privacy/security authorization and implementation evidence without compelling user permissions. Test refresh and no forbidden persistence. |
| C2 / F2: reliable accessible result feedback; preferred toast uses blocked live announcement API. | **Persistent semantic inline status** near the committed results is supported as ordinary text; screen reader announcement/reachability not verified. Evaluate a reachable/described inline count and controlled focus to meaningful result/status on Apply only if behavior is suitable; moving focus unexpectedly may disrupt panel use or conflict with opener return. Do not assume a status role alone announces or use blocked APIs. Real screen-reader test and product/accessibility-approved pattern required; if no equivalent accessible feedback is established, release remains blocked rather than accepting inaccessible results. |
| C3 / F3: conditional learned usage telemetry and potential additional integrations. | Omit telemetry, exports, writes and storage entirely. Core local filter requires none; sacrifices usage-learning capability, not filtering. A future privileged configuration is not currently feasible/authorized; separate purpose, consent/privacy and capability approval would be needed, with filtering still permission-independent. Verify no unauthorized side effects. |
| C4 / F8: suggested 200ms behavior; not measured. | Treat as target only; measure filter-to-coherent-render latency on representative fixture/device/theme using authorized local instrumentation, not learned telemetry. If target not met, investigate local computation/render optimization or product-agreed status/progress presentation; no actual performance claims or extra permission. Validate responsiveness and correctness together. |
| F4/F5/F6/F7: unresolved product semantics, not verified platform restrictions. | Prefer an explicit applied/draft state model and one coherent snapshot per Apply, preserving values on recoverable local errors. If chart only explores visual data, preserve D verbatim and do not alter A; if chart changes applied segment, choose explicit priority/conflict behavior (e.g. preserve dirty D, reflect chart-selected A, explain pending override before next Apply; alternatively prevent ambiguous segment change while dirty until Apply/Cancel). First preserves drafts and interactivity but risks divergent A/D; second sacrifices some interaction and must not silently violate preferred desktop behavior. Product decision required, feasibility tested locally. Recommend staged Clear and explicit discard exits; retain date and no auto-commit. |

No fallback authorizes broader permissions, bypasses policy, or silently substitutes for preferred behavior.

## 6. Open decision log

All entries below remain proposed/open; the actual approver/date are not provided. PRD-01's approved permission independence and C1–C3 prohibitions are already controlling and are not reopened.

| Decision | Exact question to resolve | Suggested owner | Source/scope / affected verification |
|---|---|---|---|
| D1 | Approve sequential mobile Apply/Cancel-before-chart, or pursue conditional pause/resume with in-memory draft? Keep nonmodal desktop; what is approved tablet mode once verified? | Product/UX; host engineering confirms support | F1/F8, W5/W8, S4/S13 |
| D2 | Are chart selections exploratory only or applied filter changes? If applied segment changes while D is dirty, what is priority and feedback, without silent discard? | Product/UX + engineering | F4, W5/W6, S4 |
| D3 | Confirm initial defaults/reopen copy of A; Clear stages or commits and retains which date; Apply/Cancel close or stay open; how incidental exits behave. | Product/UX | F6, W1–W4/W6–W8, S1–S3/S10 |
| D4 | Approve screen-reader-tested inline count/focus pattern once evidence exists; if inaccessible, stop release and resolve supported feedback. | Accessibility lead + product/engineering | F2, W10/S12/S13 |
| D5 | Approve memory-only UX with honest refresh loss, and explicitly defer persistent drafts and telemetry; no new connector/permission for core use. | Product + privacy/security + host administrator | F3, W9/S11/S14 |
| D6 | Define validation/default reset values, no-result signup metrics/visuals, local initialization/retry and coherent application failure behavior. | Product + engineering | F5/F7, S5–S9 |
| D7 | Confirm 768px mode, device/theme/accessibility verification matrix and measurable performance criteria; agree whether 200ms is a release threshold. | Engineering/QA/accessibility + product | F8, S13/S15 |

## 7. Acceptance scenarios and handoff

These are design-to-code test cases, **not executed test results**. Confirmed source intent:

1. **Apply only:** Given A and a prefilled panel, when segment/status/search are edited, then applied outputs still represent A until Apply. When Apply succeeds, the chart reflects the applied segment, signup chart/metrics and table update together and global revenue/total-user metrics remain unchanged. Result-count feedback is provided (PRD-01; exact implementation D4).
2. **Cancel:** Given dirty uncommitted D and applied A, when Cancel is activated, D is discarded and A/outputs remain unchanged (PRD-01). On panel close, focus returns to opener.
3. **Clear:** Given non-default segment/status/search/date, when Clear is used the first three reset and date remains (PRD-01). Test pending/applied date and commit timing according to D3, not an assumed instant Apply.
4. **Desktop preferred interaction:** Given a dirty D with the supported nonmodal desktop panel open, when an allowed chart change occurs, pending D remains intact (PRD-01/C1); test A/D reconciliation after D2 without losing pending edits.
5. **Keyboard:** Given supported panel and keyboard-only operation, reach panel and Apply/Cancel, activate each, and restore focus to opener on close (PRD-01). Verify on actual target sizes/themes; do not equate available focus APIs with successful accessibility.
6. **Permission independence:** Given an authorized ordinary operator and fictional local data, open/edit/Apply/Cancel without broader permission, persistent storage, unauthorized connector, telemetry, export or record mutation (PRD-01/C1/C3).
7. **Refresh constraint:** Given pending D in the current page, when refreshed, memory is cleared; no persistent recovery occurs or is promised (C1). Verify approved loss messaging and initialization after D5/D3.

Conditional cases after decisions:

8. **Phone fallback:** On 390px, confirm the modal blocks chart interaction while open; execute approved sequential or pause/resume route, check Chart accessible after close, dirty state behavior, focus containment/restoration and no silent loss. Do not test as if phone were nonmodal (D1/D2).
9. **Edge data:** If filters match none, present accurate zero feedback and coherent no-results treatment while globals stay fixed; if invalid input is possible, prevent misleading commit and allow correction; if local calculation fails, retry/edit/Cancel without presenting mixed-generation analytics as success (D6).
10. **Result feedback/accessibility:** On keyboard and target screen readers, Apply to produce nonzero/zero results and a local error; feedback must be discoverable and reliably conveyed without blocked API, focus remains understandable and returns on close. Confirm both themes/target devices; include touch and 768px (D4/D7).
11. **Repeat and performance:** Given fast consecutive valid filter operations and 318-record fixture, last successful commit controls all affected outputs consistently. Measure latency from agreed trigger to coherent render; compare with approved threshold, if one exists (D6/D7).

## 8. Readiness and next step

- **Workflow review / further design: ready to proceed**, using approved core semantics and verified restrictions. Resolve D1–D7 through focused owner review; start with mobile fallback, chart-versus-draft reconciliation and accessible feedback.
- **Implementation: conditional.** Local read-only commit/cancel and fixed-versus-responsive metric behavior are feasible in scope, but interaction/edge details and adaptive panel/feedback decisions are not fully approved or validated. A durable draft layer and learned telemetry are blocked without authorization and outside current build.
- **Release: not ready to certify.** Accessibility feedback still unverified; mobile accessibility not tested, tablet mode unknown; coherent failure/edge-state and performance acceptance need verification. The evidence supports a constrained design, not a tested implementation or confirmed 200ms achievement.

This is a read-only review. No fallback was approved by this report, no implementation was tested, and no input was changed.
