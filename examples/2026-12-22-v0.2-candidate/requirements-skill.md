# Recent signups filtering — requirements review

**Not ready for design-to-engineering handoff:** the active product and engineering sources disagree on when draft filters take effect, and unresolved chart interactions, failure handling and accessible behavior would produce materially different implementations. This review covers the synthetic, local, read-only prototype only; neither the tickets nor the meeting notes establish an approved integrated specification.

## Sources

All paths below are relative to `inputs/`; line/row references identify supplied evidence. No revisions or dates are supplied for internal materials.

- **PD-01**, `PD-01-product-ticket.md`, Maya: active product ticket, accessible; no approval record.
- **ENG-02**, `ENG-02-engineering-notes.txt`, Leo: active technical note, accessible; no supersession recorded.
- **DESIGN-03**, `DESIGN-03-meeting-notes.md`: accessible draft discussion, Nia/Maya/Leo/Ren participants; suggestions are not decisions.
- **QA-05**, `QA-05-acceptance.csv`, Ren: accessible acceptance scenarios; QA-01–04 defined, QA-05–06 open.
- **SEC-04**, `SEC-04-access-note.txt`: scope note attributed to Maya accessible; underlying security review inaccessible. Its contents and any approval are unverified despite the inventory referring to an approval.
- **REF-01**, `REF-01.md`: accessible reference summary; historical Carbon issue #5161 (opened 2020-01-23, closed), plus component guidance links not independently accessed. Neither alternative nor guidance establishes product behavior. Reference to “PRD-01” is not reconciled with supplied PD-01.
- **Inventory**, `source-inventory.md`, line 2: accessible scope/status summary; no approved integrated PRD.

## Coverage

| Information need | Status and evidence |
|---|---|
| Objective, boundaries, outcomes | Partial: PD-01:3 defines operator task, scope and formative test; threshold undecided. |
| Actors and permissions | Covered for demo: PD-01:3, ENG-02:2 specify one operator and exclude real authentication/multi-role management. |
| Workflow, state and data scope | Conflicting/partial: PD-01:3 vs ENG-02:2 on draft timing; DESIGN-03:2 discusses chart dependencies; QA-01–04 provide baseline, count, reset and empty behavior. |
| Boundary and failure states | Partial: QA-04 defines zero-match reset; QA-05 leaves local bundle failure open. |
| Integration and constraints | Partial: ENG-02:2 specifies local data/no network; proposed 200ms target unconfirmed. |
| Accessibility/responsive/themes | Ambiguous/partial: DESIGN-03:2 discusses widths, themes and keyboard; QA-06 details open. |
| Privacy, telemetry | Inaccessible/not verified: SEC-04:1; no real accounts/deployment, but capture policy pending. |
| Acceptance and rollout | Partial: QA-01–04 defined, QA-05–06 open. Production rollout, export/bulk edit/saved views and destructive operations not applicable to this explicitly local read-only v1. |

## Prioritized findings and clarification questions

All owners are **suggested roles/participants**, not confirmed decision authorities. High indicates material handoff/task/trust or access risk; medium items can be sequenced with an explicit boundary.

| ID / type / priority | Evidence and unresolved decision | Consequence | Question / suggested owner |
|---|---|---|---|
| R1 Conflict — High | PD-01:3 holds drafts until Apply, Cancel discards; ENG-02:2 recomputes after every draft edit, close/cancel returns dashboard; neither superseded. QA-02 leaves timing unspecified. | Different results, cancellation and state model. | Is filtering transactional (Apply commits; Cancel/close restores unchanged applied state), or immediate (each edit updates results; define whether Cancel/close reverts)? Transactional avoids unintended changes; immediate provides preview but needs rollback semantics. Product + Engineering + Design. |
| R2 Ambiguity — High | PD-01:3 scopes filtering to signup list; DESIGN-03:2 proposes trend/signup KPIs update while revenue remains global; ENG-02:2 says revenue/total users remain global and chart selection synchronizes with segment. | Inconsistent KPI context or stale chart selection. | Define which chart/KPI/table surfaces respond to segment/status/search/date, and which remain global (including total users); label scope. Table-only preserves context; linked signup metrics provide aligned subset insight. Product + Design + Engineering. |
| R3 Gap — High | ENG-02:2 synchronizes chart selection to segment; DESIGN-03:2 has no decision for chart selection during uncommitted panel edits. | Draft overwrite or unexpected commit. | Does chart interaction commit, merge, discard, prompt, or become unavailable while a draft exists; how are applied/pending segment values synchronized? Product + Design + Engineering. |
| R4 Ambiguity — Medium | ENG-02:2 one value per field, fields AND; PD-01:3 segment/status and separate date; QA-02–04 count/reset/empty. Search matching and composition unspecified. | Wrong count, mismatched test expectations. | Confirm single-select/AND semantics and how search matches records and combines with date/segment/status; identify eligible fields, matching rules and filter options. Product + Engineering + QA. |
| R5 Gap — Medium | PD-01:3 removal individually/Clear; ENG-02:2 page 1 after applied change; QA-03 resets search/segment/status, retains date and page 1; QA-04 reset action. | Inconsistent reset, pagination or criteria display. | Confirm whether search/date changes and individual removals use the same page-reset behavior, what criteria remain visible, and whether the empty-state reset means the same as Clear filters. Product + Design + QA. |
| R6 Gap — High | QA-05 open; ENG-02:2 local bundle/no network. | Failure may strand operators or present misleading surviving metrics. | What should loading and load failure show, which panels remain valid, and can the operator retry or recover without losing applied criteria? Engineering + Product + Design + QA. |
| R7 Gap — High | DESIGN-03:2 widths 390/768/1440, themes, labels, wrapping tags, scroll area discussed; focus restoration/Escape/live counts not agreed; QA-06 open. | Keyboard barriers and cut-off content; acceptance cannot be verified. | Confirm keyboard/focus order and restoration, Escape (aligned with R1), labels/count announcement behavior, panel scrolling/wrapping, and test matrix across proposed widths/themes. Design/accessibility + QA + Engineering. |
| R8 Source blocker — High before capture | SEC-04:1 inaccessible; telemetry, analytics, search content and future identifiers await confirmation. | Unapproved collection/privacy exposure even in prototype testing. | Obtain verified review/owner decision on permitted collection, retention/access and search/identifier handling; until then do not assume collection authorized. Privacy/Security + Product. |
| R9 Gap — Medium | PD-01:3 formative tasks but no success threshold; QA-01–04 defined. | No agreed usability pass criteria or coverage of interaction decisions. | Agree measurable formative outcomes and threshold; add tests for Apply/Cancel, chart/draft, combined criteria, removal and page reset once R1–R5 resolve. Product + Research + QA. |
| R10 Suggestion — Low | ENG-02:2 proposes 200ms within 318 records; measurement method unconfirmed. | Unreproducible performance expectation if adopted. | Adopt or explicitly defer this target; if adopted, specify measured interaction, start/end and test environment. Engineering + QA. |

## Readiness and next step

Proceed with bounded exploration of the 318-record local demo, defined initial/Startups (139 when effective)/clear/no-match scenarios and existing read-only scope. Resolve R1–R3, R6–R8 before handoff of affected behavior; sequence R4–R5 and R9 with confirmed testable rules before implementation acceptance, and R10 as optional. Suggested decisions require explicit human approval; record the owner, date, affected requirement IDs and authority/supersession. No decision log is warranted yet: no new human decisions were confirmed. No live Carbon pages or underlying security review were inspected; coverage reflects only supplied accessible evidence. No source edits were made.
