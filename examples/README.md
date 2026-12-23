# Fictional sample reports

These are selected original AI-generated Markdown review outputs on the fictional TaskFlow evaluation inputs. They are not customer reports, human participant research, production outcomes, or transcripts of private chats. No real user data or outside project assets are included. The reports have been copied without changing their contents; the original word counts are reproduced using `wc -w` (whitespace-delimited tokens, including Markdown). Checksums identify the exact files. The named fictional input fixtures are available in the v0.2 GitHub release.

## Fresh comparison — December 23, 2026

Three fresh pairs, separate sessions using the same model/reasoning setting and hash-identical fictional inputs within each pair. Each received the same task prompt; only the skill-enabled condition also received the released v0.2 skill and its references. One run per condition, no human testers, randomization or statistical estimate. Inputs matched their prior checksums; no corrections or production changes. See [the method and input hashes](2026-12-23-v0.2-paired/method.json).

| Skill | Plain prompt | v0.2 skill | Length difference | Seeded coverage |
|---|---:|---:|---:|---|
| Requirements | 1,141 | 1,125 | 1.4% shorter | Both covered eight seeded domains and responsive acceptance; skill explicitly maps coverage/status. |
| Workflow | 1,265 | 1,152 | 8.9% shorter | Both covered four constraints; skill links transitions to prioritized findings and scenarios. |
| Verification | 784 | 782 | 0.3% shorter | Both reproduced six root mismatches and no-op Apply; both sought explicit approval. |

This is a modest observed length difference, not a prediction of model speed, token cost, human review time, detection uplift, or production readiness. Fresh plain outputs are themselves much shorter than the historical plain outputs. Both approaches can produce useful evidence and no-op tests.

## Historical comparisons — December 22, 2026

The v0.1 paired sessions used identical task instructions within each pair. The subsequent v0.2 candidate sessions used the same input files with equivalent review instructions; they are a before/after version comparison, not the fresh plain-vs-v0.2 pair. The initial v0.2 verification report omitted an extra no-op Apply check; the final retest restored it. Include both reports rather than hiding the initial regression.

| Skill | v0.1 plain | v0.1 skill | Final v0.2 candidate | v0.2 vs v0.1 skill |
|---|---:|---:|---:|---:|
| Requirements | 2,053 | 2,977 | 1,099 | 63% shorter |
| Workflow | 2,413 | 3,344 | 1,090 | 67% shorter |
| Verification | 1,076 | 1,948 | 733 | 62% shorter |

The initial restricted-workflow v0.1 review (separate from the paired test) recorded six transitions and five prioritized findings. A distinct Codex automatic-selection review mapped nine transitions and five feasibility areas. The v0.1 paired skill report itself mapped ten transitions and eight prioritized findings, while the v0.2 candidate consolidated these to eight and seven: closing/reopening/refresh is grouped, keyboard and feedback checks are embedded in relevant transitions, and related decision/recovery findings are grouped. Counts of rows are not comparable measures of issue detection. All four constraint domains remained covered.

## Original files

| Report | Word count |
|---|---:|
| [2026-12-22-v0.1-paired/requirements-plain.md](2026-12-22-v0.1-paired/requirements-plain.md) | 2,053 |
| [2026-12-22-v0.1-paired/requirements-skill.md](2026-12-22-v0.1-paired/requirements-skill.md) | 2,977 |
| [2026-12-22-v0.1-paired/verification-plain.md](2026-12-22-v0.1-paired/verification-plain.md) | 1,076 |
| [2026-12-22-v0.1-paired/verification-skill.md](2026-12-22-v0.1-paired/verification-skill.md) | 1,948 |
| [2026-12-22-v0.1-paired/workflow-plain.md](2026-12-22-v0.1-paired/workflow-plain.md) | 2,413 |
| [2026-12-22-v0.1-paired/workflow-skill.md](2026-12-22-v0.1-paired/workflow-skill.md) | 3,344 |
| [2026-12-22-v0.2-candidate/requirements-skill.md](2026-12-22-v0.2-candidate/requirements-skill.md) | 1,099 |
| [2026-12-22-v0.2-candidate/verification-initial-skill.md](2026-12-22-v0.2-candidate/verification-initial-skill.md) | 859 |
| [2026-12-22-v0.2-candidate/verification-skill.md](2026-12-22-v0.2-candidate/verification-skill.md) | 733 |
| [2026-12-22-v0.2-candidate/workflow-skill.md](2026-12-22-v0.2-candidate/workflow-skill.md) | 1,090 |
| [2026-12-23-v0.2-paired/requirements-plain.md](2026-12-23-v0.2-paired/requirements-plain.md) | 1,141 |
| [2026-12-23-v0.2-paired/requirements-skill.md](2026-12-23-v0.2-paired/requirements-skill.md) | 1,125 |
| [2026-12-23-v0.2-paired/verification-plain.md](2026-12-23-v0.2-paired/verification-plain.md) | 784 |
| [2026-12-23-v0.2-paired/verification-skill.md](2026-12-23-v0.2-paired/verification-skill.md) | 782 |
| [2026-12-23-v0.2-paired/workflow-plain.md](2026-12-23-v0.2-paired/workflow-plain.md) | 1,265 |
| [2026-12-23-v0.2-paired/workflow-skill.md](2026-12-23-v0.2-paired/workflow-skill.md) | 1,152 |

[SHA-256 report checksums](SHA256SUMS.txt).

The reports and selected fictional fixtures are made available for inspection and reuse under the repository MIT license to the extent the project author has rights to license them. The rest of the private evaluation evidence and portfolio materials remain outside the license. No general accessibility, Figma parity, practitioner adoption or production readiness is established by these reports.
