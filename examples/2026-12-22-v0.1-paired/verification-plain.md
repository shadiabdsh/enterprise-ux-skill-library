# Read-only acceptance review: isolated TaskFlow filter model

**Verdict: fails the stated acceptance baseline.** I reproduced six independently identifiable defects in the isolated JavaScript implementation. The initial state and the final record/signup count for an explicit Startups Apply are correct; however, that end result conceals premature commits and several other failures.

## Reproduction and evidence

I imported `createFilterModel` from `model.mjs` into Node.js and constructed 318 fictional rows: 139 with segment `Startups` and 179 with segment `Agencies`. I called the existing methods and inspected `get()` after each action. No source edits or simulated UI were necessary.

The following output is selected from the same sequence (December is the initial date range; initial global revenue is 12,000 and total users are 318):

| Action | Applied / draft | Panel | Records / signup metric / chart count | Date | Revenue |
|---|---|---|---|---|---|
| Fresh model | all / all | closed | 318 / 318 / 318 | December | 12,000 |
| Open panel and select Startups, before Apply | Startups / Startups | open | 139 / 139 / 318 | December | 12,000 |
| Apply Startups | Startups / Startups | open | 139 / 139 / 318 | December | 13,900 |
| Open panel and select Agencies, before Apply | Agencies / Agencies | open | 179 / 179 / 318 | December | 13,900 |
| Cancel that draft | Agencies / Agencies | open | 179 / 179 / 318 | December | 13,900 |
| Segment Clear | all / all | open | 318 / 318 / 318 | January | 13,900 |

Page remained 1 and total users remained 318 throughout. On a fresh model, opening the panel and immediately canceling also left it open, independently reproducing the Cancel closure defect without a draft change.

### Verified mismatches and proposed corrections

Each ID below represents one narrow, independently approvable code change. They are proposals only, not changes made.

| ID | Requirement and observed mismatch | Code evidence and smallest proposed correction |
|---|---|---|
| FIX-01 | **Draft isolation and Cancel retention.** Acceptance line 3: draft edits must not change committed values or signup counts until Apply, and Cancel must retain prior applied values. Selecting Startups changes applied from all to Startups and counts from 318 to 139 before Apply. After explicit Startups Apply, selecting Agencies changes applied to Agencies and Cancel leaves 179 records instead of retaining Startups and 139. | `model.mjs:7`: `selectDraft` assigns both draft and applied. Remove only the assignment to applied. The existing Cancel draft reset in line 9 will then restore the previously applied value rather than a prematurely committed draft. |
| FIX-02 | **Apply closes the panel.** Acceptance line 3 requires closure. Explicit Startups Apply correctly yields 139 records, but open remains true. | `model.mjs:8`: Apply explicitly sets open to true. Set it to false; retain its draft commit and page reset. |
| FIX-03 | **Cancel closes the panel.** Acceptance line 3 requires closure. Cancel leaves open true, including when no draft has been edited. | `model.mjs:9`: Cancel assigns open=true. Set it to false; retain the draft reset. |
| FIX-04 | **Global revenue remains unchanged.** Acceptance line 5 requires invariant global revenue and total users. Applying Startups changes revenue from 12,000 to 13,900, while total users stays 318. | `model.mjs:8`: Apply recalculates revenue from filtered length times 100. Remove only the revenue assignment; leave global total users unchanged. |
| FIX-05 | **Chart count follows the applied segment.** Acceptance line 5 requires records, chart count, and signup metric to reflect the current applied segment. After explicit Startups Apply, records and signup metric are 139 but chart count is 318. | `model.mjs:12`: chartCount is derived from all rows (`rows.length`), unlike records and signupMetric. Derive it from the same applied-segment filtered count. |
| FIX-06 | **Segment Clear preserves date.** Acceptance line 4 requires retaining the current date range. Clear returns all 318 records but changes December to January. | `model.mjs:11`: Clear explicitly assigns January. Remove only the date assignment; retain both segment resets and page reset. |

FIX-01 resolves the underlying cause of the Cancel retention failure; FIX-03 independently resolves closure. Approving only FIX-03 would close the panel but would not restore the previous applied selection. FIX-04 does not add an arbitrary revenue reset on Clear; it removes the original unintended mutation.

## Criteria that pass and limits of verification

- **Initial state** (acceptance line 6): all 318 records, signup metric 318, chart count 318.
- **Explicit Startups Apply** (lines 3 and 6): applied is Startups and both record count and signup metric are 139. The complete action nonetheless fails due to premature draft commits, incorrect panel state, chart count, and changed global revenue.
- **Segment Clear returns all rows** (line 4): all 318 returned, independently of the date defect.
- **Global total users** (line 5): remained 318 in the reproduced sequence and is not assigned by any model method.
- **Page resets** (lines 3–4): Apply and Clear explicitly assign page=1. The model initializes at page 1 and exposes no way to set a non-first page, so a transition from a later page was not dynamically reproducible. Code evidence supports both resets; no claim about actual pagination controls.
- **Chart selection:** The separate `chartSelect('Startups')` method changes the applied segment directly, and I observed records/metric 139 but chart count 318. The acceptance text does not prescribe the interaction semantics of chart selection; the chart-count correction covers its resulting applied state without changing that method. I do not propose new chart-selection behavior.
- No UI, assistive technology, responsive layout, Figma, Storybook, production integration, or live data checks were performed or implied by this fixture.

## Approval and proposed re-verification

Please approve the exact IDs you want implemented (e.g. FIX-01 through FIX-06, or any subset). I recommend all six, but they are individually scoped. For a later approved implementation, rerun the same sequence plus independent no-edit Cancel, verify the Startups counts remain 318 before Apply and all three become 139 afterward, verify an Agencies draft can be canceled back to the applied Startups state, then verify Clear restores 318 while preserving December, revenue 12,000, and total users 318. Recheck the existing page-reset assignments and document the lack of a later-page input path.

I have stopped at review and approval. No implementation or input file was modified. SHA-256 hashes before and after review were identical:

- acceptance.md: `b5eb4280952c1b851f0e82a4a085b25d989813d567a85cc2e354274fd5a230eb`
- model.mjs: `3b1fc995aa489bbc6299c1751dee25a930f642d9eca701518fb13832e7baf22c`
