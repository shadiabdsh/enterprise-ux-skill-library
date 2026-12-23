# Workflow and Edge Case Analysis

**Stage 02 · Before implementation · v0.1 public beta**

Translate approved intent into testable workflow states, alternate paths, failure recovery and realistic implementation alternatives. The skill separates confirmed behavior from proposed fallbacks.

## What to provide

- User goals, actors and approved requirements or an upstream decision log.
- Existing flow diagrams, design specifications, permission rules, platform restrictions, and accessibility or technical evidence where available.
- The intended milestone and any unresolved constraints.

## Use it

Install the complete folder including `SKILL.md` and `references/`. In Claude, upload the individual skill ZIP through Plugins/Skills. In Codex, copy the folder into your project's or home directory's `.agents/skills/`, restart if needed, and choose it from the `$` picker. See [setup and downloads](https://shadiabd.com/resources/).

Try this prompt:

> Use Workflow and Edge Case Analysis to map this workflow's actors, transitions, states, cancellation, failure and recovery. Identify applicable constraints. For each limitation, describe the preferred experience, a feasible alternative, tradeoffs, residual risk and the decision needed. Do not approve or implement changes.

For a fictional practice run, use the restricted workflow folder from the optional example-fixtures ZIP.

## What you'll receive

- A source-linked workflow and state map with scenario coverage.
- Prioritized edge cases and a constraint/fallback register.
- Proposed acceptance scenarios and targeted decisions for human review.

The skill cannot confirm mobile, accessibility, performance, or permission support without evidence. Do not bypass constraints or treat a workaround as equivalent without approval. Small fictional paired tests found the same constraints with and without the skill; the skill added linked handoff and acceptance IDs.

## Next step

Send the approved behavior, acceptance scenarios, and unresolved limitations to Design-to-Code Verification. Read the [case study](https://shadiabd.com/workflow-and-edge-case-analysis/) for evidence and limitations.

## Feedback and collaboration

Created by Shadi Abd. If you use these skills, I'd love to hear what worked, what didn't, and what your team needs next. Share only authorized or fictional examples, and please omit proprietary data.

- Website: https://shadiabd.com/contact/
- LinkedIn: https://www.linkedin.com/in/shadi-abd/

## License

MIT © 2026 Shadi Abd. See the included LICENSE notice. Portfolio visuals, private evidence, and third-party materials are excluded.
