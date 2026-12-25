# FreeSkills

A community-maintained YouTube learning catalog focused on **ML engineering and AI systems**. The 2027 learning roadmap emphasizes building, evaluating and operating reliable models and agents.

## Website

Visit [FreeSkills](https://ashugh12.github.io/freeskills/) to search the catalog, filter by skill or format, and explore learning paths. The site includes a link to this GitHub repository.

To preview locally

```sh
python3 scripts/build_site.py
python3 -m http.server 8765 --directory _site
```

Open http://localhost:8765. The [Pages workflow](.github/workflows/site.yml) publishes changes to the website or catalog on `main`.

## Explore

- [AI and ML resource catalog](docs/catalog.md) — videos and playlists grouped by skill
- [Suggested learning paths](docs/learning-paths.md) — sequences for different engineering goals
- [General learning archive](docs/general.md) — the original technical and nontechnical collection

## Focus areas

| Area | Topics |
| --- | --- |
| ML engineering | ML systems, feature stores, MLOps, data versioning and monitoring |
| Reinforcement learning | Policies, Gymnasium environments, RLHF and language-model training |
| Agent engineering | Agent harnesses, context, tool calling, MCP, multi-agent workflows and skills |
| RAG | Ingestion and retrieval concepts, vector search, hybrid search and reranking |
| Evaluation | LLM judges, retrieval evaluation, agent trajectories and evaluation harnesses |
| Observability | Traces, spans, telemetry, latency and production monitoring |
| Responsible AI | Fairness, risk management, red teaming and safety |
| Model systems | Fine-tuning, multimodal models, inference serving and optimization |

The roadmap reflects topics worth tracking into 2027. Resources include earlier foundational courses. Availability and captions can change, and some creators offer paid certificates separately.

## Contribute

Add an entry to [catalog/resources.json](catalog/resources.json), then run

```sh
python3 scripts/catalog.py
python3 scripts/catalog.py --check
```

Commit the JSON and regenerated index. See [CONTRIBUTING.md](CONTRIBUTING.md) for the entry format and review guidance. GitHub Actions checks catalog structure and index consistency on pushes and pull requests.

## Project layout

- `catalog/resources.json` — focused catalog source
- `docs/catalog.md` — generated resource index
- `docs/learning-paths.md` — suggested study sequences
- `catalog/general.json` and `docs/general.md` — archived original collection
- `scripts/catalog.py` — validation and index generation

The scripts require Python 3 and no third-party packages.
