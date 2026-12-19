# Human nature, animal nature, and nature vs nurture

A static GitHub Pages reading room for the sourced research in `research/`. The site compiles the wiki and `research/findings.tsv` into a zero-dependency HTML corpus. It does not invent placeholder essays.

The published project site is intended for [https://acolyer13.github.io/nature-vs-nurture/](https://acolyer13.github.io/nature-vs-nurture/). Routing uses hash paths (`#/sources/...`) and relative `./` asset URLs so the same build works at that subdirectory.

## What the site holds

| View | Contents |
| --- | --- |
| Overview | Measured heritability, the twin-versus-DNA gap, and primate comparison experiments, drawn from ledger rows |
| Explorer | All 60 real `findings.tsv` rows, filterable by status, question, cycle, and text |
| Search | Client-side full-text search across syntheses, findings, sources, entities, concepts, and briefs |
| Wiki | 3 syntheses, 37 sources, 27 entities, 10 concepts, plus the research brief, findings log, wiki index, and wiki log |

Legacy ledger files `research/research-brief.md`, `research/findings.tsv`, and `research/findings-log.md` stay provenance. The build reads them and does not rewrite them.

## Build

Requires Node.js 20 or later. No npm packages.

```bash
node scripts/build.js
```

The compiler writes `_site/`, including `_site/.nojekyll`. Preview locally with any static server, for example:

```bash
python3 -m http.server --directory _site 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Deploy

`.github/workflows/pages.yml` builds on pushes to `main`, on pull requests, and on `workflow_dispatch`. Pull request runs compile and verify the site. Configure, upload, and deploy steps run only when the event is not a pull request, so checks can pass before GitHub Pages is enabled.
