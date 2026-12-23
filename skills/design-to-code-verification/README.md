# Design-to-Code Verification

**Stage 03 · Implementation review and QA · v0.1 public beta**

Audit a built interface against approved design intent, component sources, behavior, accessibility, and responsive requirements. Propose narrow corrections; only implement findings specifically approved by a person.

## What to provide

- The target repository/branch, prototype, running interface, component or isolated test copy.
- Available approved design artifacts, design-system guidance or component stories, implementation sources, and acceptance criteria.
- Scope, relevant viewports, themes, user roles, and known restrictions. Supplying a URL alone does not grant access.

## Use it

Install the complete folder including `SKILL.md` and `references/`. In Claude, upload the individual skill ZIP through Plugins/Skills. In Codex, copy the folder into your project's or home directory's `.agents/skills/`, restart if needed, and choose it from the `$` picker. See [setup and downloads](https://shadiabd.com/resources/).

Try this prompt:

> Use Design-to-Code Verification to review this isolated implementation against the supplied approved sources. Report verified mismatches with reproduction steps, evidence, severity, proposed minimal corrections, possible side effects and retests. Mark inaccessible sources and unverified checks. Stop before modifying any files.

For a fictional practice run, use the verification folder from the optional example-fixtures ZIP. It contains a deliberately defective JavaScript state model, not a rendered app.

## What you'll receive

- Findings with evidence, expected and observed behavior, and reproduction conditions.
- Distinct proposal IDs for selective approval.
- Retest and regression plans for approved changes, plus limitations.

Example approval: “Approve only V01 and V05 in the isolated copy; leave the rest untouched and rerun the relevant checks.” Audit approval does not authorize merge or deployment. A successful build is not proof of visual fidelity or accessibility conformance.

The public beta has been exercised in bounded TaskFlow/Carbon pilots and small fictional comparisons. Direct Figma-source verification and full Storybook parity remain pending. A plain prompt also found all seeded defects; the skill added verification structure and retest detail.

## Learn more

Read the [case study](https://shadiabd.com/design-to-code-verification/) for evidence and limitations.

## Feedback and collaboration

Created by Shadi Abd. If you use these skills, I'd love to hear what worked, what didn't, and what your team needs next. Share only authorized or fictional examples, and please omit proprietary data.

- Website: https://shadiabd.com/contact/
- LinkedIn: https://www.linkedin.com/in/shadi-abd/

## License

MIT © 2026 Shadi Abd. See the included LICENSE notice. Portfolio visuals, private evidence, and third-party materials are excluded.
