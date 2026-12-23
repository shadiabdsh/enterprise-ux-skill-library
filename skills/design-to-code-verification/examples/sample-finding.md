# Fictional example: admin dashboard review

All design sources and observations here are invented solely to illustrate the report format.

| Field | Example |
|---|---|
| ID | INTERACTION-01 |
| Dimension / severity | Interaction / High |
| Expected | Approved specification says chart segment selection filters the associated signup records, not total historical revenue. |
| Observed | In the fixture at 1440 CSS px, selecting Enterprise changes both the signup table and full-history revenue card. |
| Evidence | behavior-spec.md §2; reproduce on Dashboard → select Enterprise segment; screenshot before/after and relevant filter selector. |
| Status | Verified mismatch in fictional fixture |
| Proposed correction | Apply the segment only to the signup dataset; preserve the full-history revenue derivation. Reuse existing selectors. |
| Verification | Repeat the selection, verify signup records narrow, revenue remains constant, clear selection restores list, and existing independent date-range behavior remains intact. |

Approval question: May I implement INTERACTION-01 only? No code, configuration, source design or deployment changes are made until the scope is approved. A downstream re-review must cite actual test outputs.
