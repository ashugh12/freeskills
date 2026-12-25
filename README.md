# FreeSkills

A community learning library for software engineering, design, research and AI systems.

## Website

**[Open FreeSkills](https://ashugh12.github.io/freeskills/)**

Explore fields, search videos and playlists, and follow watch-and-read paths. Save resources and track completed lessons and checklist steps in your browser. Progress is stored locally on that device. Each path step pairs a YouTube resource with a free Substack article. No project work is required.

Each learning step links to YouTube and a free article. The site includes learning paths for full-stack development, UI/UX, research fellowship preparation, AI tools, agents, ML, RL, RAG, inference and responsible AI. Watch-and-read guides cover Claude Code, multiple agents, Cursor, VS Code, Hugging Face, Figma and research workflows.

Future research topics such as AGI and superintelligence are presented as speculative areas of study.

## Courses and credentials

The website includes a searchable [course and credential directory](catalog/credentials.json) covering Anthropic, OpenAI, Google, Microsoft, Hugging Face, IBM, AWS and NVIDIA. Filter by provider, cost and credential type, and save courses locally. Free entries are shown by default. The directory also flags paid or access-dependent options.

Completion badges, course certificates and professional certifications have different requirements. Check the linked provider page for current availability and fees. The directory includes individual courses where available and links to broader catalogs through their provider pages.

## Quick lessons and prompts

The website includes 71 short lessons, each with three plain-language steps and a source link. Estimated reading times range from 5 to 8 minutes. Search by topic, filter by field or time, and save or mark lessons learned.

Each lesson includes copyable prompts for teaching, comparison and troubleshooting. Choose a level and optional focus to customize the prompt for your own AI assistant. The prompts are available without an account or API key.

The source material and lesson text live in [catalog/quick-lessons.json](catalog/quick-lessons.json). Most links point to official documentation or original research. Other topics use established educational sources.

## Catalog

- [Resource index](docs/catalog.md) — videos and playlists grouped by topic
- [Study sequences](docs/learning-paths.md) — watch-and-read sequences
- [General learning archive](docs/general.md) — the original collection

Availability and captions can change. Some creators also offer paid courses or certificates.

## Local development

Python 3 and Node.js are used for building and checking the site. No third-party packages are required.

```sh
python3 scripts/build_site.py
python3 -m http.server 8765 --directory _site
```

Open http://localhost:8765.

## Contribute

Add resources to [catalog/resources.json](catalog/resources.json). Add free article pairings in [catalog/readings.json](catalog/readings.json) for topics used in learning paths. Update [website/guides.js](website/guides.js) when adding a topic or path. Check article access before marking a link free. Then run

```sh
python3 scripts/catalog.py
python3 scripts/catalog.py --check
node scripts/check_website.cjs
node scripts/build_readings.cjs
node scripts/build_readings.cjs --check
```

Commit the JSON and regenerated index. See [CONTRIBUTING.md](CONTRIBUTING.md) for the entry format. GitHub Actions checks the catalog and website mappings. The [Pages workflow](.github/workflows/site.yml) publishes website and catalog changes on `main`.
