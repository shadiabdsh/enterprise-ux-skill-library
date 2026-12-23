# Isolated TaskFlow filter-model verification

**Decision: six verified interaction mismatches.** The initial state and some post-Apply values are correct, but the model does not currently preserve the draft/committed boundary, close the panel, preserve the date range on Clear, or keep all metric scopes consistent. I recommend six independently approvable corrections below. No implementation, requirement, or source changes were made.

## Scope and evidence

This review covers only the synthetic single-segment model, not the TaskFlow application. The approved baseline is `inputs/acceptance.md`, lines 2–7, as supplied; the observed candidate is `inputs/model.mjs`, lines 2–14. Both were available locally and read in full. No separate repository revision or additional design source was supplied, and the file hashes at the end identify the exact versions reviewed. The baseline references a previous evaluation and fictional PRD, but those materials were not necessary to resolve the stated requirements and were not consulted. All findings below use the acceptance criteria themselves.

I executed the exported `createFilterModel(rows)` in Node.js in memory (using `node --input-type=module` and importing the model), with 139 fictional Startups rows and 179 fictional Agencies rows. Each scenario used a fresh model instance and inspected `get()` after each action. There was no browser, rendering, external data, or real interaction with a live product. Viewport is not applicable.

## Demonstrated state transitions

| Scenario / action | Applied / draft | Open | Records / signup metric / chart | Revenue / total users | Date / page |
|---|---|---|---|---|---|
| S1: fresh state | all / all | false | 318 / 318 / 318 | 12,000 / 318 | December / 1 |
| S1: showPanel → selectDraft(Startups) | Startups / Startups | true | 139 / 139 / 318 | 12,000 / 318 | December / 1 |
| S1: apply | Startups / Startups | true | 139 / 139 / 318 | 13,900 / 318 | December / 1 |
| S2: showPanel → selectDraft(Startups) → apply | Startups / Startups | true | 139 / 139 / 318 | 13,900 / 318 | December / 1 |
| S2: showPanel → selectDraft(Agencies) | Agencies / Agencies | true | 179 / 179 / 318 | 13,900 / 318 | December / 1 |
| S2: cancel | Agencies / Agencies | true | 179 / 179 / 318 | 13,900 / 318 | December / 1 |
| S3: fresh → showPanel → cancel, no draft edit | all / all | true | 318 / 318 / 318 | 12,000 / 318 | December / 1 |
| S4: fresh → showPanel → apply, no draft edit | all / all | true | 318 / 318 / 318 | 31,800 / 318 | December / 1 |
| S5: fresh → showPanel → selectDraft(Startups) → apply → clear | all / all | true | 318 / 318 / 318 | 13,900 / 318 | January / 1 |
| S6: fresh → chartSelect(Agencies) | Agencies / all | false | 179 / 179 / 318 | 12,000 / 318 | December / 1 |

The S5 revenue value is inherited from the preceding Apply defect, not a new Clear revenue mutation. The chart action is included as an additional observed state; the acceptance baseline does not specify its trigger semantics, so its direct change to the applied segment is not itself reported as a defect.

## Verified mismatches and proposed corrections

### INT-01 — Draft edits change committed filters and counts prematurely

**Dimension/severity:** Interaction, High (users assessing a proposed filter cannot safely preview or abandon it). **Status:** Verified mismatch.

- **Expected:** Acceptance line 3 states draft edits do not change committed values or signup counts until explicit Apply; Cancel retains previously applied values.
- **Observed:** S1 changes `applied` from all to Startups and records/signup metric from 318 to 139 before Apply. S2 demonstrates the consequence for Cancel: after applying Startups and editing the draft to Agencies, Cancel leaves applied Agencies and 179 signups rather than preserving Startups and 139. This is one underlying defect, not two independent fixes.
- **Code evidence:** `model.mjs:7` writes both draft and applied in `selectDraft`; lines 4 and 12 derive records/signup metric from applied; line 9 copies the already-mutated applied value back to draft.
- **Smallest correction:** Remove only the assignment to applied within `selectDraft`. Retain its draft assignment and the existing Apply and Cancel involvement with those fields. No new rollback state is needed.
- **Side effect and retest:** Signup results would remain at the previously committed segment while the panel contains an unsaved selection. Repeat S1 to verify draft Startups/applied all and records/signup metric 318 until Apply; repeat S2 to verify Cancel retains applied and draft Startups with 139 records/signup metric. Also verify subsequent Apply can commit Agencies. Panel closure is separate (INT-02 and INT-03); chart scope is separate (INT-06).

### INT-02 — Apply fails to close the filter panel

**Dimension/severity:** Interaction, Medium (commit can occur but the required panel-dismissal feedback does not). **Status:** Verified mismatch.

- **Expected:** Acceptance line 3 requires Apply to close the panel.
- **Observed:** S1 and S4 leave `open=true` after Apply, instead of false.
- **Code evidence:** `model.mjs:8` explicitly assigns `state.open=true`.
- **Smallest correction:** Change the Apply assignment of open from true to false. Do not change page or other metric/filter behavior as part of this finding.
- **Side effect and retest:** Apply will dismiss the model panel, including when the selection is unchanged. Repeat S1 and S4 and inspect open=false, applied selection retained and page=1.

### INT-03 — Cancel fails to close the filter panel

**Dimension/severity:** Interaction, Medium (user cannot dismiss the filter panel by its specified cancellation action). **Status:** Verified mismatch.

- **Expected:** Acceptance line 3 requires Cancel to retain committed values and close the panel.
- **Observed:** S3 isolates closure independently of draft corruption: showPanel → cancel leaves `open=true` even with no draft changes. S2 also leaves open=true.
- **Code evidence:** `model.mjs:9` explicitly assigns `state.open=true` on Cancel.
- **Smallest correction:** Change only the Cancel assignment of open from true to false. The committed-value problem in S2 is addressed by INT-01, rather than introducing a redundant rollback.
- **Side effect and retest:** The panel will dismiss without committing a selection. Repeat S3, confirming open=false and unchanged applied all; repeat S2 with INT-01 if approved, confirming open=false and applied Startups/139 records.

### INT-04 — Segment-only Clear changes the date range

**Dimension/severity:** Interaction, High (clearing one filter changes unrelated reporting context). **Status:** Verified mismatch.

- **Expected:** Acceptance line 4 requires Clear to restore all records, preserve the current date range, and reset page.
- **Observed:** S5 restores 318 records, but changes date from December to January. S6 followed by Clear independently reproduces the same date change without Apply revenue mutation.
- **Code evidence:** `model.mjs:11` hardcodes `state.date='January'` during Clear.
- **Smallest correction:** Remove only the date assignment from `clear`. Preserve all/draft resets and page=1.
- **Side effect and retest:** Segment clearing would no longer implicitly change the reporting month. Repeat S5 and S6 plus clear; expect applied/draft all, 318 records/signup metric, date unchanged at December, page=1. No date setter or other initial date is exposed, so arbitrary date retention cannot be demonstrated in this model.

### INT-05 — Apply overwrites global revenue with a segment-derived amount

**Dimension/severity:** Interaction/data semantics, High (an unrelated global KPI is replaced with a different value, potentially misleading dashboard users). **Status:** Verified mismatch.

- **Expected:** Acceptance line 5 requires global revenue and total users to remain unchanged when filters are applied.
- **Observed:** S1 changes global revenue from 12,000 to 13,900 after applying Startups, though total users correctly stays 318. S4 shows a no-op Apply also corrupts revenue, producing 31,800.
- **Code evidence:** `model.mjs:3` establishes global revenue 12,000 and totalUsers 318. Line 8 sets revenue from `filtered().length*100`. The acceptance criteria contain no segment-revenue formula.
- **Smallest correction:** Remove only the revenue reassignment in Apply; retain existing global value and totalUsers. No unrelated KPI change or new derivation.
- **Side effect and retest:** Revenue no longer changes on segment Apply, including no-op Apply. Repeat S1 and S4 and verify revenue 12,000 and totalUsers 318 while applied records/signup metric are 139 or 318 respectively. With the other applicable fixes, confirm Clear restores 318 without changing those global values.

### INT-06 — Chart count remains unfiltered

**Dimension/severity:** Interaction/data consistency, High (the chart contradicts the applied signup count, undermining interpretation). **Status:** Verified mismatch.

- **Expected:** Acceptance line 5 requires signup records, chart count, and signup metric to represent the current applied segment; line 6 specifies 139 Startups records after explicit Apply.
- **Observed:** S1 after Apply has records and signup metric 139, but chartCount 318. S2 and S6 also show applied Agencies, 179 records/metric, yet chartCount 318.
- **Code evidence:** `model.mjs:12` returns chartCount from `rows.length`, while records and signupMetric use `filtered().length` (defined at line 4).
- **Smallest correction:** Derive chartCount from the existing applied-segment filtered count, not the unfiltered rows length. Keep the global user count separate. No visual chart or UI redesign.
- **Side effect and retest:** The model chart count follows the applied segment. Confirm initial/all/Clear chart count 318; after explicit Apply Startups all three signup-related counts 139; after Agencies 179. With INT-01, selecting an unapplied draft must leave all three counts unchanged. S6 can additionally verify consistency after any applied chart selection without assuming new chart-trigger requirements.

## Coverage and limits

| Requirement | Outcome |
|---|---|
| Initial state contains all 318 | Passed in every fresh instance |
| Explicit Apply Startups returns 139 records and signup metric | Passed in S1, but not sufficient to prove the draft/commit boundary (INT-01) or chart consistency (INT-06) |
| Draft isolation and Cancel retaining prior applied selection | Failed (INT-01) |
| Apply and Cancel dismiss panel | Failed (INT-02/03) |
| Clear restores all records | Observed pass in S5 and in S6 followed by Clear |
| Clear preserves current date | Failed (INT-04) |
| Signup records and signup metric match applied selection | Observed pass for all, Startups, Agencies; chart consistency failed (INT-06) |
| Global revenue and total users unchanged | Revenue failed (INT-05); total users stayed 318 in executed scenarios |
| Apply and Clear reset page | Code directly assigns page=1 at lines 8 and 11; all runtime observations remained page=1. A transition from a non-first page cannot be demonstrated because the public model has no way to change page. Not assessed for a non-first starting page. |

Visual/design-system fidelity, accessibility (including keyboard, focus, contrast, assistive technology), responsive layout, actual pagination controls, user roles, analytics, backend/network and production behavior: **not assessed and not implied.** The fixture explicitly excludes UI, AT, responsive, Figma/Storybook and production checks (acceptance lines 2 and 6). No screenshot, component mapping, aggregate compliance score, or unsupported claim is provided. No source conflict was identified among the supplied materials.

## Approval decision

I recommend approving all six IDs, with INT-01, INT-04, INT-05 and INT-06 prioritized for correctness of user decisions and data; INT-02 and INT-03 restore required workflow dismissal. Each correction is separable, and approval of any one does not authorize changes to the others. Where a regression scenario tests multiple findings, retest and document still-open behavior explicitly if the related ID was not approved.

**Which exact IDs may be implemented: INT-01, INT-02, INT-03, INT-04, INT-05, INT-06 (all six or a specified subset)?** I will stop here pending explicit approval. No implementation, requirement, deployment, or other source changes are implied or performed.

Input integrity checked before and after execution using SHA-256. Both files were unchanged:
- `acceptance.md`: `b5eb4280952c1b851f0e82a4a085b25d989813d567a85cc2e354274fd5a230eb`
- `model.mjs`: `3b1fc995aa489bbc6299c1751dee25a930f642d9eca701518fb13832e7baf22c`

Only this requested external report was written. The review is self-verified from code and observed state-model executions; no fixes or post-fix tests were run.
