# Human nature, animal nature, and nature vs nurture

A Next.js skeleton for a site about two related questions:

1. What, if anything, separates human nature from the nature of other animals?
2. How much of behavior comes from nature (inherited disposition) and how much from nurture (experience and environment)?

The layout, navigation, and routes are in place. Essays, studies, and citations are not. Each section is a placeholder marked TODO. Edit `lib/sections.ts` for the placeholder notes, then replace the placeholder pages under `app/` when the writing is ready.

## Planned sections

| Route | Section | What it will hold |
| --- | --- | --- |
| `/` | Landing | Entry point and links into the sections |
| `/overview` | Overview | The two questions, working definitions, and how the sections fit together |
| `/human-nature` | Human nature | Claims about traits treated as distinctly human, and the limits of those claims |
| `/animal-nature` | Animal nature | Behavior in other animals, and where comparison with humans helps or misleads |
| `/nature-vs-nurture` | Nature vs nurture debate | The main positions, without a finished argument |
| `/key-studies` | Key studies | Studies to discuss, once they are chosen |
| `/sources` | Sources | Books, papers, and reference works |

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To check the production build:

```bash
npm run build
npm start
```
