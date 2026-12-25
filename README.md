# FreeSkills

A community-maintained directory of free-to-watch YouTube learning resources, spanning technical and nontechnical skills.

## Explore

Browse the [resource catalog](docs/catalog.md) by subject, level, format and language. The initial collection includes programming, computer science, AI, design, business, finance, communication, humanities and sciences.

The catalog links to creators’ videos and playlists on YouTube. Access, captions and availability can change. Some creators also offer paid courses or certificates.

## Contribute

Add a resource to [catalog/resources.json](catalog/resources.json), then run

```sh
python3 scripts/catalog.py
python3 scripts/catalog.py --check
```

Commit both the JSON and the regenerated [catalog](docs/catalog.md). See [CONTRIBUTING.md](CONTRIBUTING.md) for the entry format and review guidance.

## Project layout

- `catalog/resources.json` — source of the resource data
- `docs/catalog.md` — browsable index generated from the data
- `scripts/catalog.py` — validation and index generation
- `.github/workflows/catalog.yml` — automated checks on pull requests and pushes

No API key or third-party Python packages are required.
