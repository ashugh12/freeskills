# FreeSkills

Become a frontier AI engineer, free. One path, 21 modules in order, from your first neuron to an agent running in production.

**[Open FreeSkills](https://ashugh12.github.io/freeskills/)**

Every module has a short lesson, a Python sample that runs without a paid API key, one main video, one or two readings, a build task and three questions. Progress is saved in your browser.

## Run it locally

You need Node.js 22.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Where things are

| Folder | What it holds |
|---|---|
| `content/*.ts` | Lessons, sources, tasks and questions, one file per stage |
| `content/code/` | One Python sample per module |
| `app/` | Pages |
| `components/` | Progress, quiz and code blocks |
| `catalog/`, `docs/` | The earlier video catalog, kept for future paths. Not shown on the site |

## Check your changes

```sh
npm run build
npm run check
pip install -r requirements.txt
python3 content/code/01-introduction-to-deep-learning.py
```

Pushing to `main` publishes the site to GitHub Pages. See [CONTRIBUTING.md](CONTRIBUTING.md) to suggest a fix or a better source.
