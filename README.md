# Enterprise UX Skill Library

## Current public beta: v0.2 (December 23, 2026)

Download the verified v0.2 packages from the [v0.2 GitHub Release](https://github.com/shadiabdsh/enterprise-ux-skill-library/releases/tag/v0.2). The named ZIPs are the release distributions; GitHub's automatically generated source archives retain the earlier repository distribution. Check `SHA256SUMS.txt` against the downloaded packages.

- [Complete v0.2 library](https://github.com/shadiabdsh/enterprise-ux-skill-library/releases/download/v0.2/enterprise-ux-skill-library-v0.2-beta.zip)
- [Requirements Gap Analysis](https://github.com/shadiabdsh/enterprise-ux-skill-library/releases/download/v0.2/requirements-gap-analysis-v0.2.zip)
- [Workflow and Edge Case Analysis](https://github.com/shadiabdsh/enterprise-ux-skill-library/releases/download/v0.2/workflow-and-edge-case-analysis-v0.2.zip)
- [Design-to-Code Verification](https://github.com/shadiabdsh/enterprise-ux-skill-library/releases/download/v0.2/design-to-code-verification-v0.2.zip)
- [Codex local package](https://github.com/shadiabdsh/enterprise-ux-skill-library/releases/download/v0.2/enterprise-ux-codex-local-v0.2.zip)
- [Fictional example fixtures](https://github.com/shadiabdsh/enterprise-ux-skill-library/releases/download/v0.2/enterprise-ux-example-fixtures.zip)

The v0.2 candidate reports were 62–67% shorter than v0.1 skill-enabled reports in small, controlled AI-session comparisons, retaining the seeded findings. A separate fresh paired comparison against plain prompts on December 23 found reports 1.4% shorter (Requirements), 8.9% shorter (Workflow), and 0.3% shorter (Verification), with equal seeded coverage. These are six individual AI reports, not a general efficacy or time-savings measure. [Read the original sample reports and method](examples/README.md). The revised skills were rechecked in Claude and Codex; see the [integrated case study](https://shadiabd.com/enterprise-ux-skill-library-integrated-workflow/) for remaining limitations. The earlier v0.1 distribution is preserved in [the archived v0.1 guide](docs/v0.1-quickstart.md).

## Quick start — v0.2 public beta

Created by Shadi Abd. Three reusable, instruction-only Agent Skills for designers, product managers and engineers. The current stable beta downloads are the named release assets above.

View the [Resources page](https://shadiabd.com/resources/) for the case studies and feedback routes. The beta is a bounded pilot, not proof of production readiness. Direct Figma retrieval remains pending.

### Choose a skill

| Skill | Use it when | What you provide | What you get |
| --- | --- | --- | --- |
| 01 Requirements Gap Analysis | Before design handoff | One brief or scattered tickets, notes, research, acceptance criteria and permitted links | Evidence inventory, gaps, conflicts and prioritized clarification questions |
| 02 Workflow and Edge Case Analysis | Before implementation, or during workflow review | Approved requirements, roles, flows and constraints | State/transition coverage, edge cases, preferred solutions and feasible alternatives |
| 03 Design-to-Code Verification | During implementation or before QA handoff | Authorized design/system reference, implementation and acceptance criteria | Evidence-backed discrepancies, minimal proposed corrections, approval and retest plan |

Use one skill or all three in this order. The host needs access to each source; supplying a URL alone does not grant access. Use fictional or sanitized inputs unless authorized to share actual work. See each skill's `references/project-config.example.yaml`; a copy of that template can describe your own sources. Leave unavailable inputs marked as such; no fixed document format is required.

## Install in Claude (web or desktop)

1. Choose an individual skill ZIP (for example, `requirements-gap-analysis-v0.2.zip`). Do not upload the outer download bundle or the example-fixtures ZIP as a skill.
2. In Claude, use **Plugins → Add → Upload plugin**, select the individual ZIP, check the preview and upload. In the older layout, use **Customize → Skills → Create skill → Upload a skill**. Enable the skill if necessary. Code execution/file creation must be allowed; organization policies may restrict custom skills.
3. Start a fresh conversation. Attach the authorized documents, or connect authorized sources and provide their locations. No need to re-upload skill instructions.
4. Explicitly ask Claude to use the installed skill. Review the evidence and approve specific proposed decisions or fixes only when ready.

Repeat with the other individual ZIPs if you want the whole library.

Official help: https://support.claude.com/en/articles/12512180-use-skills-in-claude

## Install in Codex (desktop / local project)

1. For one skill, extract the individual ZIP and retain its whole named folder. For all three, extract `enterprise-ux-codex-local-v0.2.zip`; its `skills/` folder contains all three named skill folders. Preserve `SKILL.md` and its references.
2. Choose one scope:
   - **Project only:** copy the named skill folders into the actual registered project's `.agents/skills/` directory. Open that project as the Codex working folder. Placing a ZIP in chat does not install a skill.
   - **Personal, all projects:** copy the named folders into your home directory's `.agents/skills/` (macOS/Linux: `~/.agents/skills/`, Windows: `%USERPROFILE%\.agents\skills\`). Only choose user-level installation if you want the skills available beyond this project. Create the missing directories if needed. Do not replace existing same-name folders without reviewing them first. If using Codex to copy, approve only the specific destination writes; source files should stay unchanged.
3. Start a new Codex conversation. If skill discovery has not refreshed, quit and reopen Codex. Type `$` in the composer and verify that the intended skill appears. Select it from that menu or explicitly mention `$requirements-gap-analysis`, `$workflow-and-edge-case-analysis`, or `$design-to-code-verification`.
4. Supply the authorized input files/folders or link accessible sources. Ask for a read-only review. Verify which skill was used before relying on the report.

The desktop user-level route and all three picker entries were verified in this project's pilot. Explicit use of all three is validated. Spontaneous selection was observed for each in a separate fresh desktop chat, with no skill activation on one unrelated arithmetic control. A browser attachment-only flow may read a ZIP without native activation; use a proper project/host installation rather than inferring discovery from a reasonable report.

Official guide: https://developers.openai.com/codex/skills/

## Try it on fictional material

Extract the optional `enterprise-ux-example-fixtures.zip`, separate from the skills. It contains intentionally incomplete/restricted/defective examples; the findings aren't product failures in a live application. Provide only the relevant folder (or select the specific ZIP files if that is what the host supports). For an initial audit, request no file edits.

**Requirements:** Use Requirements Gap Analysis to review the supplied feature requirements in `fixtures/requirements` for missing, conflicting, or ambiguous decisions before design handoff. Cite evidence and prioritize clarification questions. Do not change the files.

**Workflow:** Use Workflow and Edge Case Analysis to review the two restricted workflow inputs in `fixtures/workflow`. Map actors, flows, states, errors and recovery; identify implementation constraints and suggest feasible alternatives, tradeoffs, and decision owners. Do not treat alternatives as approved or change files.

**Verification:** Use Design-to-Code Verification to audit the acceptance criteria and implementation model in `fixtures/verification`. Reproduce only verifiable mismatches, propose narrowly scoped corrections under distinct IDs, identify anything you can't verify, and stop for approval. The supplied model is deliberately defective. This is a JavaScript state model, not a rendered app or actual Figma/Storybook comparison.

## Human approval rules

The first review is read-only. Approve specific findings by ID; you may approve none, some, or all. A request to review is not permission to implement, and patch approval is not permission to merge or deploy. Ask for verification after any approved change. If a tool, permission, source or platform is unavailable, the skill should record the limitation, suggest a safe alternative, and never fabricate a result.

Example approval: “Approve only V01 and V05 in the isolated test copy. Leave all other proposed fixes untouched, rerun the relevant checks, and show the exact changes.”

## Evidence and limitations

- The requirements skill passed consolidated, fragmented and follow-up decision tests; the workflow skill passed complete, incomplete and restricted cases.
- Design-to-Code found seven planted defects across two isolated TaskFlow/Carbon pilots. The integrated model also verified one controlled correction and selective approval of two independent fixes while four others remained untouched.
- All three v0.1 skills were tested explicitly in Claude and Codex, and the revised v0.2 versions were rechecked in both. All three appeared in the Codex desktop skill picker after user-level installation; all three selected automatically in separate natural-language tests, and the unrelated arithmetic control did not activate any skill.
- Direct Figma retrieval was blocked by a connector quota. A targeted live Carbon Storybook 1.123.0 check matched the installed version and observed the ghost Button variant plus the labeled TextInput interaction. Full Storybook state/theme/visual parity remains unverified; the three positive and one negative Codex tests do not guarantee all prompts, hosts or models. No claim of visual or accessibility conformance, production readiness, universal tool compatibility or guaranteed model behavior.
- These skills are instructions, not software that bypasses policies or executes unsupervised actions. Verify model findings and follow organizational data/access rules.

No third-party design system code, Figma assets, production project source or private evaluation transcripts are included. Only specifically selected, fictional sample reports are offered in [examples/](examples/). The optional test inputs are fictional; IBM Carbon links are provided as external references only. This is an independent project, not affiliated with IBM, OpenAI or Anthropic.

## Feedback and collaboration

Created by Shadi Abd. If you use these skills, I'd love to hear what worked, what didn't, and what your team needs next. Share only authorized or fictional examples, and please omit proprietary data.

- Website: https://shadiabd.com/contact/
- LinkedIn: https://www.linkedin.com/in/shadi-abd/

## License scope

MIT applies to the original downloadable skill instructions, guides and fictional examples, including the specifically selected sample reports in examples/. It does not cover portfolio case studies, brand, screenshots, private evidence or third-party materials. Copyright (c) 2026 Shadi Abd. See LICENSE and LICENSE-SCOPE.md. The library is available as a public beta; direct Figma-source verification remains pending.
