# Synthetic TaskFlow verification

**Scope:** Read-only audit of the supplied single-segment state model against its approved acceptance criteria. **Six verified mismatches** (interaction/state); nine independent scripted scenarios plus one repeated applied-segment case executed successfully, exposing failures below. This is neither a live-product nor rendered-interface audit. No source changes or external actions.

## Sources and reproduction

- Approved baseline: `inputs/acceptance.md`, supplied snapshot, accessible; lines 3–6 govern behavior. The referenced earlier evaluation/PRD is not supplied independently; use the explicit criteria, not inferred requirements.
- Implementation: `inputs/model.mjs`, supplied snapshot, accessible; lines 2–12. No applicable source conflict found. No version-matched design, Storybook, token definitions or UI supplied.

From the fixture directory:

```sh
node --input-type=module <<'NODE'
import {createFilterModel} from './inputs/model.mjs';
const rows = [...Array(139).fill({segment:'Startups'}),
              ...Array(179).fill({segment:'Agencies'})];
const run=(label,action)=>{
  const m=createFilterModel(rows); action(m);
  console.log(label,JSON.stringify(m.get()));
};
run('initial',m=>{});
run('draft',m=>{m.showPanel();m.selectDraft('Startups')});
run('apply',m=>{m.showPanel();m.selectDraft('Startups');m.apply()});
run('cancel',m=>{m.showPanel();m.cancel()});
run('cancel changed',m=>{m.chartSelect('Agencies');m.showPanel();m.selectDraft('Startups');m.cancel()});
run('chart',m=>m.chartSelect('Agencies'));
run('clear',m=>{m.chartSelect('Startups');m.clear()});
run('repeat clear',m=>{m.clear();m.clear()});
run('repeat unchanged Apply',m=>{m.showPanel();m.apply();m.showPanel();m.apply()});
run('repeat Startups Apply',m=>{m.showPanel();m.selectDraft('Startups');m.apply();m.showPanel();m.apply()});
NODE
```

Every scenario uses a fresh in-memory fixture; there is no viewport. Results below are model observations, not UI interactions or screenshots.

## Verified findings

**INT-01 — High, premature commit.** Filter users lose their ability to preview choices before commitment. Expected (acceptance L3): draft edits keep applied segment/counts unchanged until Apply; Cancel preserves existing commitment. Observed (model L7): draft-only changes applied from all to Startups, records and signupMetric from 318 to 139. In “cancel changed,” previously applied Agencies (179) is replaced by Startups (139), even after Cancel. Both observations share one cause. Fix: remove only applied assignment from `selectDraft`. Side effect: downstream counts update later, as specified. Retest initial draft, switching from Agencies, cancellation retaining Agencies, and explicit Apply yielding 139.

**INT-02 — Medium, Apply fails to close.** Expected (acceptance L3): panel closes after Apply. Observed (model L8): “apply” leaves open=true. Fix: set open=false in Apply only. State closure changes, not segment or page semantics. Retest changed and unchanged Apply, including reopening to edit again.

**INT-03 — Medium, Cancel fails to close.** Expected (acceptance L3): panel closes on Cancel. Observed (model L9): even opening and immediately canceling leaves open=true; “cancel changed” likewise remains open. Fix: set open=false in Cancel only; keep resetting draft from applied. Retest no-edit Cancel and reopen; retaining the prior applied selection after an alternate draft requires INT-01 as well. Do not bundle the two independently approvable changes.

**INT-04 — High, global revenue overwritten.** Expected (acceptance L5): revenue and total users stay unchanged under filtering. Observed (model L8): Apply Startups changes revenue 12000→13900; repeated unchanged Apply of all returns 31800, violating the invariant even without a segment change. Repeating Startups Apply still returns the incorrect 13900. Fix: remove revenue reassignment from Apply only; preserve totalUsers and other logic. Retest both segments, all, repeated same-value/unfiltered Apply and Clear; expect revenue 12000 and totalUsers 318 throughout. The global metric should not become segment-derived.

**INT-05 — High, chart count inconsistent.** Expected (acceptance L5): chart, signup metric and record count represent the applied segment. Observed (model L12): Startups Apply yields chartCount=318 vs records/signupMetric=139; direct chart selection of Agencies yields chartCount=318 vs 179. Fix: compute chartCount from the existing applied-segment filter, not rows.length. Only chart count output changes. Retest all, both segment selections, draft isolation (INT-01), and restoration on Clear.

**INT-06 — Medium, Clear overwrites date.** Expected (acceptance L4): segment-only Clear preserves current date. Observed (model L11): clearing Startups restores 318 records but changes December→January; repeating Clear from already-all still changes the original date. Fix: remove date reassignment from Clear only. Preserve resets of applied/draft/page. Retest Clear from each segment and repeated already-all Clear; expect December.

## Coverage, priorities and approval

Executed checks confirm initial counts 318 and explicit Startups Apply counts 139 (records/signupMetric only); Agencies chart selection returns 179 records/signupMetric, Clear restores 318, totalUsers remains 318 throughout, and observed page remains 1. Source assigns page=1 on Apply and Clear, but no page setter exists to test resetting a noninitial page; date preservation can be tested only from December. No independent requirement specifies chart-selection panel/draft behavior. Visual consistency, accessibility (including keyboard/focus/assistive technology), responsive behavior, actual pagination controls, analytics, production and integration behavior are **not assessed**, not passed. No existing test suite supplied.

Prioritize INT-01, INT-04, INT-05; remaining state closures and date preservation are separately scoped. All six remain open. No source edits, retests after correction, merge or deployment performed. Please explicitly approve the exact IDs to implement (one or more of INT-01–INT-06); all others remain untouched pending approval. Afterward, rerun the documented scenarios and regressions for the approved scope, recording actual outcomes.
