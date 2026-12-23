# Read-only verification: synthetic TaskFlow filter model

**Scope and result:** Six independently approvable verified interaction mismatches in the supplied single-segment model. Executed an in-memory Node.js reproduction against 318 fictional rows, not the live product. Several state/count checks passed; real UI and noninitial pagination remain unassessed. No source edits, deployment, external requests or fixes performed.

**Authority:** The approved behavior is `inputs/acceptance.md`, lines 2–7; the candidate is `inputs/model.mjs`, lines 1–14. Both supplied file snapshots were readable. No other product baseline or design artifact was supplied; references to earlier evaluation do not establish additional requirements.

## Reproduction

From this review directory, run this same sequence. Each log is the observable `get()` snapshot; no viewport applies to this non-rendered model.

```sh
node --input-type=module <<'JS'
import {createFilterModel} from './inputs/model.mjs';
const rows = [...Array.from({length:139},()=>({segment:'Startups'})),
  ...Array.from({length:179},()=>({segment:'Agencies'}))];
let m=createFilterModel(rows);
const log=label=>console.log(label, m.get());
log('initial');
m.showPanel(); m.selectDraft('Startups'); log('draft Startups');
m.apply(); log('Apply Startups');
m.showPanel(); m.selectDraft('Agencies'); log('draft Agencies');
m.cancel(); log('Cancel Agencies');
m.clear(); log('Clear');
m=createFilterModel(rows); m.showPanel(); m.cancel(); log('Cancel no edit');
m=createFilterModel(rows); m.chartSelect('Startups'); log('chartSelect Startups');
m.clear(); log('Clear from independently applied Startups');
JS
```

Executed successfully. Selected observed values:

| Snapshot | Applied | Open | Records / signup / chart | Revenue | Date |
|---|---|---|---|---|---|
| Initial | all | false | 318 / 318 / 318 | 12000 | December |
| Draft Startups | Startups | true | 139 / 139 / 318 | 12000 | December |
| Apply Startups | Startups | true | 139 / 139 / 318 | 13900 | December |
| Cancel Agencies | Agencies | true | 179 / 179 / 318 | 13900 | December |
| Clear | all | true | 318 / 318 / 318 | 13900 | January |
| Cancel no edit | all | true | 318 / 318 / 318 | 12000 | December |
| chartSelect Startups | Startups | false | 139 / 139 / 318 | 12000 | December |

## Verified mismatches and proposed corrections

All findings below are **verified mismatches** in interaction/business state, not visual defects. Each ID is independently approvable.

- **INT-01 — High, draft isolation and Cancel retention.** Acceptance line 3 requires draft-only edits and retention of the previous applied selection on Cancel. Selecting Startups prematurely changes applied state, records and signup metric to 139; after applying Startups, selecting and cancelling Agencies leaves 179 records. Model line 7 writes both draft and applied. **Fix:** remove only the applied-state write from `selectDraft`. Existing Cancel draft restoration then discards uncommitted changes. **Side effect:** consumers relying on immediate filtering must wait for Apply, as required. **Retest:** initially draft Startups while applied remains all/318; Apply then produces Startups/139; draft Agencies and Cancel retains Startups/139. Panel closure is separately addressed by INT-03.

- **INT-02 — Medium, Apply closure.** Acceptance line 3 requires Apply to close the panel. Apply Startups leaves `open=true` (model line 8), preventing intended return to the filtered view. **Fix:** set `open=false` only in Apply. **Side effect:** panel must be reopened for another edit; retains explicit commit and reset logic. **Retest:** Apply closes and commits current draft with 139 records, then reopen seeds draft from applied.

- **INT-03 — Medium, Cancel closure.** Acceptance line 3 requires Cancel to close the panel. Even fresh open/Cancel with no edits leaves `open=true` (line 9), independently of INT-01. **Fix:** set `open=false` only in Cancel. **Side effect:** later edits require reopening; applied retention still requires INT-01. **Retest:** open/Cancel closes with unchanged applied state; repeat with draft changes after INT-01 approval.

- **INT-04 — High, global revenue corruption.** Acceptance line 5 requires invariant global revenue. Apply Startups changes 12000 to 13900 (line 8). This misrepresents a global business metric. **Fix:** remove only the revenue assignment from Apply. **Side effect:** segment no longer recalculates global revenue; no other revenue source is modeled. **Retest:** Apply Startups and Agencies then Clear; revenue remains 12000 and users 318 while signup counts narrow/restore.

- **INT-05 — High, date scope loss on segment Clear.** Acceptance line 4 requires date retention. Clear changes December to January (line 11), even after independent chart selection without Apply. **Fix:** remove only Clear’s date assignment. **Side effect:** date is no longer implicitly reset. **Retest:** select Startups then Clear; December remains, all 318 return, page is 1.

- **INT-06 — Medium, stale chart count.** Acceptance line 5 requires matching applied-segment counts. Apply Startups yields records/signup metric 139 but chart 318 (line 12); independent chart selection reproduces this too. **Fix:** derive `chartCount` from the same filtered rows. **Side effect:** chart count becomes segment-scoped, not global; revenue and users stay separate. **Retest:** all/Startups/Agencies/Clear counts align at 318/139/179/318.

## Coverage, limitations and approval

Executed passes: initial counts, Apply returns 139, record/signup agreement, Clear restores all rows, and total users stays 318. Apply/Clear yielded page 1 and explicitly assign 1, but no public method changes page beforehand; noninitial page-reset behavior cannot be demonstrated. No rendered visual/system fidelity, keyboard/focus/accessibility, assistive technology, responsive layout, real data, analytics, or production claims are supported.

Prioritize INT-01, INT-04 and INT-05 for committed state and metric/scope integrity. Approve exact IDs INT-01 through INT-06 individually or as an explicitly enumerated group before implementation. Only then patch those scoped changes and rerun the original and adjacent scenarios. All findings remain open.
