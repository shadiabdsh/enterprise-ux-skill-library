# TaskFlow selective-approval fixture — implementation audit

**Decision: Changes required; approval pending.** The synthetic state model fails six independently actionable acceptance obligations. Initial values and several record-count operations are correct, but draft interaction, panel closure, chart consistency, global revenue and date retention are not. This is a read-only verification of fictional data, not a production or visual audit.

## Evidence and executed checks

I imported `createFilterModel` from `inputs/model.mjs` in Node.js and instantiated isolated models with 318 synthetic records (139 Startups, 179 Agencies). I executed 31 assertions against `inputs/acceptance.md`: **16 passed, 15 failed**. Multiple failed assertions can stem from the same defect; these are not 15 separate defects.

| ID | Evidence from executed checks and source | Narrow proposed correction | Side effects / retest |
|---|---|---|---|
| V-01 | **Draft leaks into committed state.** `selectDraft` writes both draft and applied. Selecting Startups without Apply immediately sets applied=Startups, records=139 and signupMetric=139; expected applied=all and counts=318. After applying Startups, editing Agencies then cancelling leaves applied/draft=Agencies rather than Startups. | Remove only the applied assignment from `selectDraft`. | Draft changes stay internal; explicit Apply must still commit, and Cancel can restore the prior committed segment. Retest draft Startups while all remains 318; Apply Startups yields 139; draft Agencies still shows 139, then Cancel retains Startups. |
| V-02 | **Apply does not close panel.** After applying Startups, open=true; expected false. Source explicitly sets open=true. | Change only Apply's panel state to closed. | Preserve current draft commit and page=1 assignment. Retest Apply with changed and unchanged drafts and verify closed state. |
| V-03 | **Cancel does not close panel.** With and without an edited draft, Cancel leaves open=true; expected false. Source sets open=true. The prior-value loss is attributable to V-01, not independent Cancel logic: Cancel already copies applied into draft. | Change only Cancel's panel state to closed. | Keep draft restoration and committed state unchanged. Retest unchanged-draft Cancel independently, then edited-draft Cancel together with V-01. |
| V-04 | **Chart count diverges from current segment.** After Apply Startups, records and signupMetric=139 but chartCount=318. Agencies yields 179 versus chartCount=318; chartSelect Startups also yields 139 versus chartCount=318. `get()` returns rows.length for chartCount. | Derive chartCount from the current applied filtered set, using the same count as records/signupMetric. | All-segment chart remains 318; filtered chart becomes 139 or 179. Retest both Apply paths, chartSelect count consistency, Cancel and Clear. Do not change chartSelect interaction semantics: the criteria do not define that behavior. |
| V-05 | **Apply alters global revenue.** Startups Apply changes 12,000 to 13,900, Agencies to 17,900; no-op Apply of all changes it to 31,800 (all expected 12,000). Source recalculates revenue from filtered count. Total users remains correctly 318. | Remove the filter-dependent revenue reassignment from Apply; preserve existing global revenue. | Segment-dependent signup counts still change, but revenue and total users do not. Retest Startups, Agencies, repeated/no-op Apply, Clear, and total users=318. |
| V-06 | **Segment-only Clear changes date range.** After chartSelect Startups, Clear resets date from December to January; expected December. All counts correctly return to 318. Source overwrites date. | Remove only Clear's date reassignment; retain segment/draft resets and page=1 assignment. | No unrelated date mutation; Clear must still restore all records and synchronize count fields. Retest after applying a segment, using the initial December date, including repeated Clear. |

## Passing checks and verification limits

- Initial applied/draft=all, panel closed, and records/signup metric/chart count all 318.
- Apply sets applied=Startups and records/signup metric=139; Agencies yields 179. Clear sets applied/draft=all and all counts=318.
- Global total users remains 318 in the tested Apply paths; no-op Apply retains 318 records.
- Apply and Clear each expose page=1, and their implementations explicitly assign page=1. However, the model starts at page 1 and exposes no method to navigate to another page. A genuine non-first-page transition cannot be executed in this fixture; no claim of a validated pagination reset from another page is made.
- Date preservation was tested for the exposed December initial date; there is no public date setter for arbitrary ranges. No presentation UI, Figma, Storybook, real pagination controls, assistive-technology, responsive, production, analytics, network or real user-data validation was performed.

## Approval and regression gate

Approve the exact IDs to be changed independently: V-01, V-02, V-03, V-04, V-05, V-06. For a complete acceptance pass, all six are recommended. After authorized changes, rerun the assertions against the same fixture and add repeated Apply/Clear and edited-draft Cancel regression cases; verify every accepted invariant, not merely the approved code lines. A meaningful non-first-page reset test would require separate authorization for fixture testability, not a production behavior claim.

No original inputs were changed and no corrections were implemented. **Stopped pending explicit approval of the desired IDs.**
