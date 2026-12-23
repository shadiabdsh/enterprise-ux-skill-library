# Recent signups filtering — requirements review

**Not ready for design-to-engineering handoff pending decisions.** The biggest risks are incompatible Apply/Cancel behavior, unclear chart and KPI interactions, and unresolved privacy and acceptance evidence; these can change both implementation and operator expectations.

## Sources

All product evidence is fictional; the inventory establishes the milestone, read-only scope, and absence of an approved integrated PRD. All listed files were readable; dates/revisions are not supplied unless noted.

- **PD-01** — product ticket; Maya; active, no approval record.
- **ENG-02** — technical note; Leo; active, no supersession recorded.
- **DESIGN-03** — meeting notes; Nia, Maya, Leo, Ren participated; discussion only, no recorded decisions.
- **QA-05** — acceptance CSV; Ren; QA-01–04 defined, QA-05–06 open. Defined criteria are not execution results.
- **SEC-04** — access note and Maya’s scope statement readable; security review itself inaccessible, review owner/contents/approval unverified.
- **REF-01** — historical Carbon proposal #5161 (opened 2020-01-23, closed) and component-guidance links. Local description read; links not independently verified. Neither constitutes product approval; its reference to “PRD-01” does not establish an additional approved source.

## Coverage

| Information need | Status and evidence |
|---|---|
| Objective, scope, success | Partial: discover/apply/remove filters without losing context, no export/bulk editing/saved views (PD-01); formative success threshold undecided. |
| Actors and permissions | Covered for demo scope: one operator, fictional local data, no deployment (PD-01); real authentication/multi-role management outside demo (ENG-02). |
| Behavior and data scope | Conflicting/partial: PD-01 vs ENG-02 Apply timing; segment/status, Clear/date retention and page reset described (ENG-02, QA-03); chart interactions unresolved (DESIGN-03). |
| States and recovery | Partial: zero-result/reset state defined (QA-04); failure recovery open (QA-05); draft cancellation conflict. |
| Integration and performance | Partial: local bundle, no backend/network (ENG-02); proposed 200ms for 318 entries has no confirmed measurement. |
| Accessibility and responsive/theme | Partial: proposed widths/themes and layout discussion (DESIGN-03); QA-06 open. |
| Privacy | Inaccessible/not verified: SEC-04 review inaccessible; capture awaiting confirmation. |
| Acceptance/rollout | Partial: QA-01–04 defined; QA-05–06 open. Deployment excluded. |

## Prioritized questions

Owners below are **suggested**, not established approval authorities. Evidence locators refer to headings/content and CSV scenario IDs.

| ID/type/priority | Evidence and unresolved decision | Consequence / clarification (suggested owner) |
|---|---|---|
| R01 Conflict / High | PD-01 holds draft edits until Apply, Cancel discards; ENG-02 recomputes on every draft edit, Close/Cancel returns to dashboard. No supersession. | Which timing is authoritative, and must both Cancel and Close discard drafts and restore the previously applied state? Staged changes protect context; live preview requires explicit restoration semantics. (Product, Engineering, Design) |
| R02 Ambiguity / High | ENG-02 says chart selection synchronizes with segment; DESIGN-03 explicitly leaves chart selection during uncommitted edits undecided. | With a dirty panel, does selecting a chart segment preserve the draft, replace it, require Apply/Cancel first, or apply a new segment immediately? Define precedence so edits aren’t silently lost. (Product, Design, Engineering) |
| R03 Unresolved proposal / High | DESIGN-03 proposes filtering signup trend/KPIs while revenue remains global, not decided. PD-01 specifies list narrowing; ENG-02 says revenue/total users stay global. | Which reporting surfaces respond to applied segment/status (table, trend, each signup KPI), which remain global, and how are global vs filtered totals labeled? Otherwise users may interpret incompatible counts as errors. (Product, Design, Engineering) |
| R04 Source blocker / High | SEC-04 confirms fictional local context but inaccessible review; capture of test analytics, sensitive search content or future identifiers awaits privacy/security confirmation. | Can the authorized owner supply the decision or approved excerpt specifying what, if anything, may be captured, where and for how long? Keep capture unapproved; do not implement telemetry based on formative testing goals. (Privacy/Security, Product) |
| R05 Gap / High | QA-05, row QA-05, explicitly TODO: bundle load failure recovery and effects on surviving dashboard panels. | What should users see and be able to retry/reset if loading fails, and which panels remain usable? Local data eliminates network integration, not bundle failure. (Engineering, Design, QA) |
| R06 Gap / High | DESIGN-03: keyboard raised; focus restoration, Escape and live count announcements unagreed; QA-06 open. | Which keyboard/focus/Escape interactions and accessible announcements are required and how will QA verify them, including when the panel closes or filters change? (Design, Accessibility, QA) |
| R07 Ambiguity / Medium | ENG-02 proposes single selection per field and AND; PD-01 does not specify cardinality/composition. QA-02 expects 139 Startups when effective but doesn't settle multi-filter combinations. | Confirm single-value/AND rule and how search combines with applied criteria; agree expected combined-filter tests. (Product, Engineering, QA) |
| R08 Ambiguity / Medium | PD-01 date range stays separate; ENG-02 Clear resets search/segment/status, retains date, page 1; QA-01/03 define initial count and Clear behavior. | What data and visible totals does date range constrain, including no-filter or reset results? Keep its established Clear behavior; specify date/filter/search combination and page behavior for non-Clear actions. (Product, Engineering, QA) |
| R09 Gap / Medium | PD-01 conditionally shows active criteria for individual removal; QA-04 defines zero matches/reset. Removal details aren't defined. | Confirm when and where applied criteria are visible and whether individual removal takes effect immediately (retaining other criteria) or needs Apply; does zero-result reset use existing Clear behavior? (Product, Design, QA) |
| R10 Gap / Medium | DESIGN-03 discusses 390/768/1440 CSS px, light/dark, labels, tag wrap and panel scrolling; QA-06 coverage TODO. | Which widths/themes and overflow/scroll behaviors are committed for acceptance, and what checks establish usable controls and readable content? Discussion alone doesn’t commit targets. (Design, QA) |
| R11 Unresolved proposal / Medium | ENG-02 proposes 200ms at 318 records, measurement unconfirmed. | Is 200ms required or exploratory, and when is timing measured (action, commit, displayed results) and under what environment? (Engineering, Product, QA) |
| R12 Gap / Medium | PD-01 formative testing goals: find records, understand active criteria; target/success threshold undecided. | What representative tasks, evidence and success criteria establish understandable filtering? Use R04 to determine permissible collection. (Product, Research, QA) |

## Readiness and next steps

Fixture facts usable now: one role, local fictional data, read-only scope, no network/backend/deployment or excluded export/bulk/saved-view work; 318 initial records, Startups expected 139, Clear retains date and resets page 1, explanatory zero-results/reset state (QA-01–04). These are documented expectations, not validated behavior or blanket approvals.

Resolve R01–R06 before committing behavior; confirm remaining decisions or explicitly sequence them with named human owners before handoff. Then update the approved behavior evidence and extend QA for Apply/Cancel/Close, chart selection with dirty drafts, combined filters, metric scope, removal/reset/empty states, load failure, keyboard/focus/announcements, responsive themes and any agreed performance target. Reevaluate downstream workflow and design-to-code against approved requirements.

No implementation, external-link checks or QA execution performed; no privacy or product approval inferred, and original inputs unchanged.
