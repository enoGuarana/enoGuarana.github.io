# enoguarana.github.io

Personal portfolio of João Victor Rikio Enomoto — https://enoguarana.github.io

Static site: HTML, CSS and vanilla JavaScript, no build step and no framework.

| File | What it holds |
|---|---|
| `index.html` | Page structure (hero with system map, motto, roles, work, playground, about with timeline, writing, contact) |
| `styles.css` | Design tokens (light and dark), layout and components |
| `data.js` | Projects, experience (timeline), system map and facts: the single source for the cards, index, search, terminal and palette |
| `app.js` | i18n (PT/EN), project explorer, in-browser TF-IDF retrieval, playground tabs, terminal, command palette |
| `graph.js` | Connection graph (me → experiences → projects → technologies): force-directed layout in SVG, draggable |
| `wumpus.js` | Playable Wumpus World with a propositional-logic agent that logs each inference |

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Add a project

Add an entry to `window.PROJECTS` in `data.js`. Set `featured: <order>` and an `art` kind (`grid`, `network`, `flow`, `bars`, `layers`) to show it as a card in "Selected work".
