# enoguarana.github.io

Personal portfolio of João Victor Rikio Enomoto — https://enoguarana.github.io

Static site (HTML, CSS and vanilla JavaScript, no build step) with:

- **Project explorer** — filters, search and a detail dialog per project (`data.js` is the single source of project data).
- **Ask my portfolio** — an in-browser retrieval demo (TF-IDF + cosine similarity) over the project descriptions. No LLM, no server.
- **Wumpus World** — playable in the browser, with a propositional-logic agent that only enters cells it can prove safe and logs each inference (`wumpus.js`).
- **Interactive terminal** — `help`, `projects ai`, `open pikachu`, `ask <question>`…
- **Command palette** — `Ctrl/⌘ + K` or `/`.
- PT/EN toggle, dark/light theme, live GitHub numbers, reduced-motion support.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Add a project

Add an entry to `window.PROJECTS` in `data.js`. It appears automatically in the explorer, the retrieval demo, the terminal and the command palette.
