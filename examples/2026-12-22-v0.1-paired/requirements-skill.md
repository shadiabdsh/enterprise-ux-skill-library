# Requirements review: Recent signups filtering

**Milestone:** Design-to-engineering handoff of the read-only Recent signups filter panel.  
**Assessment:** **Not ready for unqualified handoff, pending decisions.** There is enough agreement to explore layouts and existing QA cases, but not enough to finalize behavior, acceptance criteria, or privacy-sensitive testing. The most important decision is whether filter-panel edits immediately affect results or remain drafts until Apply. There are also unresolved questions about dashboard metric scope, chart/panel interactions, recovery and accessibility.

This review is based only on the supplied synthetic materials. No source files were changed, no reference links opened, and no requirement or decision below is inferred to be approved.

## 1. Source inventory and authority

Locators throughout refer to the supplied relative paths under `inputs/`; line numbers are for those original files. QA scenarios are cited by their IDs as well.

| Source and location | Owner / contributors | Revision, status and authority | Access |
|---|---|---|---|
| PD-01 — `PD-01-product-ticket.md`, lines 1–3 | Maya, Product | Active product ticket; no approval record, date, or revision | Read |
| ENG-02 — `ENG-02-engineering-notes.txt`, lines 1–2 | Leo, Engineering | Active technical note; no supersession, date, or revision recorded | Read |
| DESIGN-03 — `DESIGN-03-meeting-notes.md`, lines 1–2 | Nia, Maya, Leo, Ren (participants, not designated approvers) | Draft discussion only; no decisions recorded for the disputed behaviors; undated | Read |
| QA-05 — `QA-05-acceptance.csv`, lines 1–7 | Ren, QA (each listed scenario) | QA-01–04 defined; QA-05–06 open. Undated; defined expectations are test evidence, not proof of product approval. | Read |
| SEC-04 — `SEC-04-access-note.txt`, line 1 | Actual security reviewer/decision owner unknown; Maya supplied the scope note | Security review exists; contents and approval status unverified; privacy questions remain pending in scope note | Scope note read; review inaccessible |
| REF-01 — `REF-01.md`, lines 1–3 | IBM Carbon; no project decision owner | Historical GitHub issue #5161, opened 2020-01-23 and reported closed, plus current component guidance links; references, not project requirements | Supplied summary read; linked sources not accessed or independently verified |
| `source-inventory.md`, lines 1–2 | Not stated | Synthetic source inventory; identifies milestone, draft/active statuses, lack of integrated approved PRD and denied security access | Read |

PD-01 and ENG-02 have competing active statements and neither explicitly supersedes the other. The source inventory confirms no approved integrated PRD. DESIGN-03 is useful evidence of open discussions, not approval. REF-01 line 3 calls the deciding document “PRD-01,” while the supplied ticket is PD-01; no separate PRD-01 is supplied, and neither reference document settles a product-specific choice. Confirm the canonical decision record as part of reconciliation rather than infer precedence from the title or silently elevate a proposal. No source dates are provided other than the historical reference issue date.

## 2. Coverage at handoff

“Covered” below means documented consistently in the accessible evidence, not formally approved. A category may contain covered details while individual decisions remain open.

| Information need | Status | Evidence and rationale |
|---|---|---|
| Operator task, feature boundary, non-goals | Covered | Discover, apply, recognize, remove criteria without losing reporting context; read-only; no export, bulk edit, saved views (PD-01:3; DESIGN-03:2). |
| Success and user evidence | Partial | Formative record-finding and active-criteria comprehension identified, but no success threshold or test protocol (PD-01:3). |
| Actors and real permissions | Covered / not applicable (for this prototype) | One operator role, local fictional data (PD-01:3); real authentication and multi-role management excluded (ENG-02:2). Production permission enforcement is outside this scope. |
| Dataset and basic filter rules | Partial | 318 local signup records; Segment and Status narrow list; Engineering specifies single selection per field and AND across fields (PD-01:3; ENG-02:2; QA-05:2–3). Product has not explicitly contradicted those technical rules. Exact available values, defaults and combined-search semantics are not fully specified. |
| Draft/application/cancellation state | Conflicting | PD-01:3 holds drafts until Apply, cancels by discarding; ENG-02:2 recomputes table on every draft edit and says close/cancel returns to dashboard. Preview/reversion not agreed. |
| Active criteria, clear, paging | Partial | Individual removal and Clear filters (PD-01:3); reset Search/Segment/Status, preserve date range, page 1 (ENG-02:2; QA-05:4). Search and paging interactions outside this case need refinement; applied vs draft criteria visibility is unresolved. |
| Chart and reporting context | Partial / ambiguous | Chart selection synchronizes with Segment, revenue/total users remain global (ENG-02:2); draft Design proposal of trend/signup KPIs responding while revenue remains global, with no recorded decision and no agreed uncommitted-panel behavior (DESIGN-03:2). PD-01:3 says date range stays separate, but does not specify dashboard metric recalculation. |
| Empty, failed, loading/retry states | Partial | No matches = zero records, explanation and reset action (QA-05:5); data-bundle loading failure recovery and surviving-panel handling open (QA-05:6). Initial loading/presentation/retry details absent. |
| Data/integration/performance | Partial | Local dataset, no backend, network call or deployment (PD-01:3; ENG-02:2). Scale identified at 318 records; 200 ms responsiveness is a proposal with unconfirmed measurement (ENG-02:2). |
| Responsive structure and themes | Partial | 390/768/1440 CSS px, light/dark, labels, wrapping tags, internal scroll discussed, not established acceptance (DESIGN-03:2; QA-05:7). |
| Accessibility / keyboard-input acceptance | Missing decision | Keyboard topic raised; focus restoration, Escape and live count announcements not agreed (DESIGN-03:2); acceptance open (QA-05:7). |
| Privacy, telemetry and review | Inaccessible/not verified | SEC-04:1 explicitly confirms restricted review; capture of telemetry, analytics, sensitive search content or identifiers pending confirmation. Local fictional data does not prove that no telemetry is collected. |
| Acceptance and decision authority | Partial | Four defined QA scenarios, two open (QA-05:2–7). Most interaction sequences not defined; source inventory:2 identifies no approved integrated PRD. |
| Destructive actions, export, bulk edit, saved views, deployment/rollout | Not applicable | Explicit read-only prototype exclusions and no deployment (PD-01:3; ENG-02:2); no need to add destructive operations or production rollout requirements merely for completeness. |

## 3. Prioritized clarification decisions

**High:** blocks a reliable handoff or presents a material task/access/trust risk. **Medium:** important to finalize behavior or testing, but can be sequenced after blocking decisions. **Low:** nonblocking improvement or documentation follow-up. Suggested owners are inferred roles, not confirmed decision authorities. Options below are alternatives for human consideration, not recommendations entered as new requirements.

| ID / type | Priority and consequence; evidence (known → unknown) | Clarification question | Suggested decision owners |
|---|---|---|---|
| H01 — Conflict | **High.** Would change the entire filter state machine, UI affordances, count feedback, and cancellation tests. PD-01:3 requires draft held until Apply and discarded on Cancel. ENG-02:2 recomputes table after every draft edit without waiting for Apply and only says close/cancel returns to dashboard. QA-05:3 says 139 records “when selection takes effect,” without defining when. REF-01:2 describes both alternatives historically. | Which behavior is approved: results and active criteria change only on Apply, or immediately on edit (as a preview that rolls back on cancel, or a committed live change without that rollback)? Define what Apply, Cancel, dismiss/close and reopening do to results, count, active criteria and prior committed values. | Product Maya, Engineering Leo, Design Nia; QA Ren to validate |
| H02 — Ambiguity / open product decision | **High.** Incorrectly scoped metrics mislead operators about reporting context. PD-01:3 requires signup-list filtering and a separate date range; ENG-02:2 keeps Revenue and Total users global; DESIGN-03:2 proposes signup trend and signup KPIs also update, revenue global, but no decision. Not necessarily a direct conflict: design's unspecified “signup KPIs” may or may not include Total users. | For each dashboard element (Recent signups, signup trend, each signup KPI including whether Total users is one, revenue, chart), which criteria apply: applied Segment/Status, Search, date range, chart selection, and/or draft preview? Which remain global and how is that scope made evident? | Product Maya + Design Nia, Engineering Leo |
| H03 — Ambiguity / gap | **High.** Selecting a chart segment during panel edits can overwrite user intent or leave inconsistent visible criteria. ENG-02:2 says chart synchronizes with Segment; DESIGN-03:2 explicitly has no decision when panel has uncommitted edits. | If a segment is selected in the chart while the filter panel has uncommitted changes, which selection wins, when does it take effect, and are other drafts preserved, reconciled, discarded or confirmed? Define deselection and synchronization on Apply/Cancel/Clear as part of the same rule. | Product Maya, Design Nia, Engineering Leo |
| H04 — Gap | **High.** Bundle failure can strand or mislead operators; error behavior and other dashboard panels cannot be reliably designed or tested. QA-05:6 explicitly leaves recovery and effects on surviving panels open; local data/no network (ENG-02:2) does not rule out local bundle failures. | On local-data loading or failure, what state appears for affected data, are other dashboard panels still usable, and what recovery (retry/reload/reset if feasible) is offered? Define when normal functionality returns. | Engineering Leo for failure capabilities, Product Maya + Design Nia for behavior, QA Ren |
| H05 — Gap | **High.** Core controls may be unusable by keyboard or assistive technology; focus and announcement behavior depend on the chosen state model. DESIGN-03:2 explicitly leaves focus restoration, Escape and live announcements unresolved; QA-05:7 open. | What is the agreed keyboard/accessibility acceptance behavior for opening and leaving the panel (including Escape, focus entry/order/restoration, whether trapping is needed by panel modality), selecting/removing criteria, Apply/Cancel and Clear, plus count/no-results announcements after the approved state transition? | Design Nia, QA Ren, Engineering Leo |
| H06 — Source blocker | **High, conditional on any capture/testing.** SEC-04:1 provides no access to the review or confirmation of collected telemetry, analytics, search content or future identifiers. User-testing objective (PD-01:3) does not itself authorize collection. | Can the authorized privacy/security owner confirm whether the prototype or formative test captures any telemetry, analytics, search text or identifiers; if so, what is permitted and how is data handled/retained/accessed? Can they supply the applicable decision or redacted requirements? | Privacy/Security reviewer (not identified), Product Maya and Engineering Leo |
| H07 — Gap / acceptance dependency | **High for final acceptance, after H01–H06.** Defined QA covers initial count 318, Startups 139, Clear and no results (QA-05:2–5) but not draft/apply/cancel, chart interactions, metric scope, failure recovery or resolved accessibility. | Once open behavior decisions are settled, which acceptance scenarios, expected outcomes and pass/fail criteria must be attached to the handoff and who confirms them? Cover the resolved branches and retain defined cases; include combined criteria and individual removal. | QA Ren with Product Maya, Design Nia and Engineering Leo |
| M08 — Partial specification | **Medium.** Engineering's single-select AND model is documented (ENG-02:2), but exact filter domains/defaults and Search behavior remain incomplete (PD-01:3, QA-05:4). | Can Product/Engineering confirm that single selection per field and AND across fields are the intended v1 model, and supply the supported segment/status values, initial/unselected state, search matching scope and how search combines with filters? Verify whether blank/unknown record values exist before designing special treatment. | Product Maya + Engineering Leo |
| M09 — Gap | **Medium.** PD-01:3 requires individual removal and Clear; ENG-02:2 and QA-05:4 agree Clear resets Search/Segment/Status, retains date range and resets to page 1. Exact interactions with uncommitted drafts and incremental criteria changes are unstated. | Under the approved draft model, are individual removal and Clear immediate committed actions or draft actions, and what happens to any open draft edits? Confirm page-reset rules for each applied change, including Search, chart and date range, and whether the no-results reset is the same Clear action. | Product Maya + Design Nia + Engineering Leo |
| M10 — Ambiguity / acceptance gap | **Medium, needed before final visual specification.** DESIGN-03:2 records discussion, not approval, of 390/768/1440 CSS px, both themes, labels, wrapping tags and internal scroll; QA-05:7 open. | Are these widths and both themes the supported acceptance targets; how should panel/table layout, wrapping/overflow and scroll ownership behave at each, including accessible contrast and long criteria text? | Design Nia, QA Ren |
| M11 — Gap | **Medium.** PD-01:3 names formative goals but no measurable success criterion. Cannot tell whether the design is understandable or improves task completion. | What formative tasks, observable comprehension/record-finding outcomes and success threshold should be used, subject to H06's capture decision? | Product Maya, Design Nia / research contributor if available |
| M12 — Ambiguity / proposal | **Medium.** ENG-02:2 proposes 200 ms across 318 entries with measurement method unconfirmed. Could cause an unsupported acceptance promise. | Is 200 ms a binding requirement or exploratory target, for which user-visible actions and from which start/end events, device/browser and measurement method? | Engineering Leo + QA Ren, Product Maya |
| L13 — Source ambiguity | **Low as a document follow-up, but the underlying H01/H02 reconciliation is blocking.** REF-01:3 refers to PRD-01 while available product ticket PD-01 is active, not approved; source-inventory:2 says no integrated PRD. | Which record will hold the approved decisions and supersession trail, and is REF-01's “PRD-01” the same ticket or a different missing reference? | Product Maya / designated handoff approver (unknown) |

### Decision tradeoffs

- **Deferred Apply vs live filtering (H01):** Deferred Apply makes it possible to compose criteria and abandon them without changing committed context; it requires discernible draft vs applied states and feedback when applying. Live recomputation can provide immediate feedback but requires a consistent rule for whether it is previewed or committed, and whether cancel restores prior context. Neither is imposed by Carbon.
- **Reporting scope (H02):** Keeping summary metrics global preserves global context; filtering all relevant signup metrics alongside the table can make the selected subset easier to reason about. A mixed scope can support both, but the distinction must be apparent and tested. Keep revenue/total users global as currently documented by Engineering unless product explicitly approves an alternative; don't present the Design proposal as a decision.
- **Chart vs uncommitted edits (H03):** Reconcile chart action into the draft (preserves edit intent but delays commitment); apply/replace immediately (fast but risks unexpected loss/inconsistency); or ask the operator to resolve the conflict (protects edits but adds friction). Choose a single policy after H01 and H02.

## 4. Clarification sequence by suggested owner

Use the issue IDs above as the agenda rather than creating repeated questions.

| Suggested owner / collaborators | Decisions to resolve in order |
|---|---|
| Product Maya, with Engineering Leo and Design Nia | **H01 → H02 → H03** (canonical state model, reporting scope, chart conflict). Next M08–M09 (filter/search contract and removal/reset rules), M11 (formative outcome), and L13 (approved decision record). |
| Engineering Leo, Product Maya, Design Nia, QA Ren | **H04** (data failure and recovery), then M12 (performance measurement); confirm capabilities and state transitions for H01/H03 before testing. |
| Design Nia + QA Ren + Engineering Leo | **H05** (keyboard/accessibility), then M10 (responsive/theme criteria). Coordinate with H01 for Escape/Cancel semantics and H02 for count/metric announcements. |
| Authorized privacy/security reviewer (unknown), Product Maya and Engineering Leo | **H06**, in parallel. Verify applicable restrictions before any telemetry or test data capture. |
| QA Ren, with all affected decision owners | **H07** after the above choices; reconcile QA-01–04 with finalized criteria, complete QA-05–06 and add coverage for agreed behavior. |

## 5. Readiness and next steps

**Clear enough to work on:** Read-only, single-operator local demonstration; 318 fictional rows; signup Segment/Status criteria; date-range separation; find/recognize/remove applied criteria; documented clear/reset case; known baseline Startups count of 139; explanatory no-match state with reset; explicit exclusions. Designs can explore these facts and alternate state models without treating either as approved. No production backend, auth, multi-role permissions, export, bulk edit, saved views or deployment work is requested.

**Before handing off authoritative design behavior:** Settle H01–H05, obtain privacy confirmation for any affected capture/testing (H06), and resolve H07 with acceptance evidence; close relevant medium-priority behavior/layout details before implementing the final affected states. Obtain an explicit human sign-off on the canonical decisions with affected evidence and ensure the contradictory notes are reconciled in an authorized record. This is not a directive to edit an existing source.

**Bounded parallel work:** Layout exploration and test planning can proceed against the established scope, with open decisions labeled. M11 and M12 can be planned separately but should not be claimed as established success or performance criteria. No external reference research or production integration is needed for this review. If security confirms that no data is captured, the privacy question can be closed to that scope without inventing a broader production security checklist. The inaccessible review itself remains unverified until an authorized person supplies confirmation.

**Limitations:** No source contains confirmed final decision authority or integrated approved requirements; no actual QA results, observed user tests, or implementation are supplied. SEC-04 was not accessible; the linked Carbon material was not accessed and does not determine product-specific behavior. No score is assigned because no scoring rubric was supplied.

## 6. Decision log (pending human clarification)

No approved decisions were received during this review. Record each approved answer here without rewriting the underlying evidence; proposals remain pending.

| Finding IDs | Decision / approval evidence | Confirmed owner | Date | Affected sources | Status |
|---|---|---|---|---|---|
| H01–H03, M08–M09 | Await reconciled product/engineering/design decisions | Not confirmed | — | PD-01, ENG-02, DESIGN-03, QA-05 | Pending |
| H04–H05, M10 | Await failure/accessibility/layout acceptance | Not confirmed | — | ENG-02, DESIGN-03, QA-05 | Pending |
| H06 | Await authorized privacy/security confirmation | Not confirmed | — | SEC-04 | Unverified / pending |
| H07, M11–M12 | Await acceptance requirements, success criteria and performance contract | Not confirmed | — | PD-01, ENG-02, QA-05 | Pending |
| L13 | Await canonical decision-record clarification | Not confirmed | — | REF-01, PD-01, source-inventory | Pending |

Upon receiving explicit answers, re-evaluate affected gaps, log the answer/approval/owner/date and identify the requirements and QA scenarios affected. Keep all original inputs unchanged unless an authorized edit is separately requested.
