# Research agents

This file governs future research in `research/`. Read it before INGEST, QUERY, LINT, or an experiment. The root `AGENTS.md` only points here. Application code is out of scope.

## Ownership

- `raw/` is human-owned, read-only, and immutable. Do not download, rename, edit, or delete sources. If a primary artifact is missing, say so and cite a clearly labeled remote primary link. A remote link is not a local copy.
- `wiki/` is agent read-write. Synthesize in place. Do not create a parallel tree of duplicate pages.
- `program.md` is human-owned and read-only. It stays DRAFT / BLOCKED until the human has approved the objective, metric, dataset, harness, time budget, and memory budget. Do not treat chat as approval.
- `lab/prepare.py` is the human-owned, read-only, immutable evaluation harness. Do not edit it. The shipped file is fail-closed and UNCONFIGURED.
- `lab/train.py` is the only mutable experiment script, and only after `program.md` is approved.
- `lab/results.tsv` is append-only and untracked. Columns, in order: `commit`, `metric`, `memory_gb`, `status`, `description`. Never rewrite earlier rows.
- `research-brief.md`, `findings.tsv`, and `findings-log.md` are legacy provenance. Do not edit them, including whitespace.

## Ignore rules

`research/.gitignore` ignores `lab/results.tsv`, `results.tsv`, `__pycache__/`, `*.py[cod]`, `.venv/`, `venv/`, `.env`, `.DS_Store`, `.idea/`, and `.vscode/`. Do not commit those paths.

## Every INGEST, QUERY, and LINT

Read `wiki/index.md` first. Use `[[page-slug]]` links. An empirical claim needs the exact primary section, page, or line locator. Trace a citation to the original artifact. Do not keep a number that appears only in a summary of another paper.

Gates:

- KEEP only when a Tier-1 source directly supports the claim: original data, a peer-reviewed results section, or the raw artifact opened at the cited locator.
- CONTESTED records both primary positions and the methodological or temporal split. Do not collapse them.
- DROP keeps unsupported summaries, marketing, and broken citation chains out of synthesis.
- SUPERSEDED preserves the old page or claim and links the replacement. Do not delete history.

Legacy rows imported from `findings.tsv` are LEGACY-UNVERIFIED until the original is independently reopened. Do not convert a legacy `kept` row into KEEP because this file or the wiki repeats it. Preserve contested and dropped rows and their audit notes.

## INGEST

1. Read the index and map what the new source changes.
2. Read the full text, starting from the primary artifact and moving outward. Abstracts and search snippets do not count as a reading.
3. Draft atomic claims and apply the gate.
4. Adversarially check the strongest KEEP.
5. Write or update the source page with citation metadata, the core thesis, and these headings: Verified Facts & Numbers, Contested Claims, Disproven Ideas / Dead Ends, Next Open Hypothesis.
6. Update the relevant concept, entity, and synthesis pages, then the index.
7. Append one line to `wiki/log.md`. Do not edit older log lines.

## QUERY

Read the index, then the pages and raw artifacts you need. Answer with wikilinks and exact locators. If the answer is a nontrivial synthesis, save it under `wiki/syntheses/`, add it to the index, and append a log line.

## LINT

Repair unindexed files, broken `[[links]]`, orphan pages, unresolved contradictions, and stale SUPERSEDED claims that lack a replacement link.

A fresh independent audit randomly selects 5 KEEP claims across sources and syntheses, reopens the original raw file or primary URL, and checks the wording in context. It also names any missing major authority. The audit report's first line is `No blocking findings` only if all 5 claims pass. A real failure is downgraded. An original that cannot be opened is UNVERIFIED, not false. Append a log line.

A session that just migrated or wrote the claims cannot call itself that independent audit.

## Autoresearch

Read `program.md`, `lab/prepare.py`, `lab/train.py`, the tail of `lab/results.tsv`, and the wiki. Refuse to run while `program.md` is DRAFT or BLOCKED.

One run tests one hypothesis. Edit only `lab/train.py`. Commit only `lab/train.py` before the run. Do not use `git commit -am`; that would scoop wiki edits. Measure the harness metric, memory, and status from the actual run. Append every execution, including keep, discard, and crash. Keep a change that improves the metric. An equal metric may be kept when the script is shorter. On failure, restore only the experiment target on an isolated branch or worktree. Do not use a destructive reset or rewrite shared history unless the human has approved that exact step.

Feed a notable result back through INGEST: update the synthesis and append a log line.

## Log line

`YYYY-MM-DD HH:MM | [INGEST|QUERY|LINT] | target-or-slug | summary (Central)`

The timestamp is America/Chicago. One line per event. Append only.
