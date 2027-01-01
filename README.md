# FreeSkills

One website, hundreds of free resources, in order. Pick a skill in AI, tech, humanities or business, and take it step by step. No login.

**[Open FreeSkills](https://thefreeskills.com/)**

Each role is a short roadmap: 12 keywords, short lessons with runnable code, one project, and what employers ask for.

The first roles are in AI:

- Use AI every day, a beginner course with no coding
- AI trainer, open to experts in any profession
- RL environment engineer
- Eval engineer
- Benchmark engineer
- Agent harness engineer

The [platforms page](https://thefreeskills.com/platforms/) compares places that pay for AI training work.

The engineering roles build on 21 foundation modules, from a first neuron to an agent in production. Progress is saved in your browser.

## Use it in your AI app

FreeSkills works inside Claude, Codex, Gemini CLI and other apps that support MCP. See [thefreeskills.com/connect](https://thefreeskills.com/connect/). The code is in `mcp/`: `server.ts` has the tools, `stdio.ts` runs on a computer and `worker.ts` at a web address.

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
| `content/cards.ts` | Every card on the Learn page: maps, certificates, hackathons, roles and advice. Give a hackathon its last day and it leaves by itself |
| `content/ux/` | The UX library and the motion library. One line per part: name, use, exact behaviour, HTML, CSS and script. `lib/ux.ts` makes the copied code and the prompt, `lib/figma.ts` the Figma copy |
| `content/ideas/` | App parts and screens that are only a prompt and a picture. `draw.ts` is the small language for the pictures |
| `content/skills.ts` | One skill per entry: foundations, ideas, tools, project, jobs, certificates, people, newsletters and daily practice |
| `content/branches.ts` | Tech and engineering branches: five trusted sources each, in order |
| `content/fields.ts` | The five fields: examples, sample prompts, rubrics and resources |
| `content/jobs.ts` | Roles by field and platform. Update the dates when you refresh it |
| `content/tracks/` | Roles, one file each. Copy one to add a role |
| `content/platforms.ts` | AI training platforms. Add a referral link here and the site labels it |
| `content/repos.ts`, `content/repo-guides.ts` | GitHub repos and our guides to them |
| `templates/pr-workflow.md` | The reusable AI workflow for pull requests |
| `examples/harbor/` | A complete Harbor task, tested on every push |
| `content/*.ts` | Foundation modules, one file per stage |
| `content/code/` | One Python sample per lesson |
| `app/` | Pages |
| `components/` | Progress, quiz and code blocks |
| `catalog/`, `docs/` | The earlier video catalog, kept for future paths. Not shown on the site |

## Check your changes

Small fixes go to `main`. Everything else goes to `develop`, which is tested and published at midnight in India. See [CONTRIBUTING.md](CONTRIBUTING.md).

```sh
npm run build
npx playwright install chromium
npm run check:all
pip install -r requirements.txt
python3 content/code/01-introduction-to-deep-learning.py
```

Pushing to `main` publishes the site to GitHub Pages and, when its keys are set, to Cloudflare. See [CONTRIBUTING.md](CONTRIBUTING.md) to suggest a fix or a better source.

## Skills for your AI app

`skills/` holds every FreeSkills skill as a folder that Claude Code, Codex, Cursor and others can read:

```bash
npx skills add ashugh12/freeskills
```

These files are written by `npm run skills` from the same content as the pages, so do not edit them by hand. `SKILL.md` stays short, and the rest waits in `references/`. The build also makes a ZIP of each one for the Claude app. The [skill library](https://thefreeskills.com/ai-skills/) lists them with skills by other people. Their versions are pinned in `content/ai-skills.ts`, and `npm run ai-skills` fetches and scans them again with [skill-safety-lint](https://github.com/ashugh12/skill-safety-lint).
