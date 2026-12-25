"""Validate the catalog and render its Markdown index. Python 3, stdlib only."""
import argparse
import json
import re
from collections import defaultdict
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "catalog/resources.json"
INDEX = ROOT / "docs/catalog.md"


def load_catalog():
    entries = json.loads(CATALOG.read_text(encoding="utf-8"))
    if not isinstance(entries, list) or not entries:
        raise ValueError("Catalog must be a nonempty list")
    seen = set()
    for number, entry in enumerate(entries, 1):
        for key in ("category", "title", "provider", "level", "type", "url", "language"):
            if not isinstance(entry.get(key), str) or not entry[key].strip():
                raise ValueError(f"Entry {number}: missing or invalid {key}")
        if entry["level"] not in {"Beginner", "Intermediate", "Advanced"}:
            raise ValueError(f"Entry {number}: invalid level")
        url = urlparse(entry["url"])
        query = parse_qs(url.query)
        if url.scheme != "https" or url.netloc != "www.youtube.com" or url.fragment:
            raise ValueError(f"Entry {number}: invalid YouTube URL")
        if entry["type"] == "video":
            valid = url.path == "/watch" and re.fullmatch(r"[A-Za-z0-9_-]{11}", query.get("v", [""])[0])
        elif entry["type"] == "playlist":
            valid = url.path == "/playlist" and re.fullmatch(r"[A-Za-z0-9_-]{18,}", query.get("list", [""])[0])
        else:
            valid = False
        if not valid:
            raise ValueError(f"Entry {number}: URL does not match type")
        if entry["url"] in seen:
            raise ValueError(f"Entry {number}: duplicate URL")
        seen.add(entry["url"])
    return entries


def render(entries):
    groups = defaultdict(list)
    for entry in entries:
        groups[entry["category"]].append(entry)
    lines = ["# Resource catalog", "", "Generated from `catalog/resources.json`. Edit the JSON and run `python3 scripts/catalog.py`.", ""]
    for category in sorted(groups):
        lines.extend([f"## {category}", "", "| Resource | Creator | Level | Type | Language |", "| --- | --- | --- | --- | --- |"])
        for item in sorted(groups[category], key=lambda x: x["title"]):
            def escape(value):
                return value.replace("\\", "\\\\").replace("[", "\\[").replace("]", "\\]").replace("|", "\\|").replace("\n", " ")
            lines.append(f'| [{escape(item["title"])}]({item["url"]}) | {escape(item["provider"])} | {escape(item["level"])} | {escape(item["type"])} | {escape(item["language"])} |')
        lines.append("")
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check the generated index without writing")
    args = parser.parse_args()
    try:
        content = render(load_catalog())
        if args.check:
            if not INDEX.exists() or INDEX.read_text(encoding="utf-8") != content:
                raise ValueError("Generated index is out of date")
        else:
            INDEX.parent.mkdir(parents=True, exist_ok=True)
            INDEX.write_text(content, encoding="utf-8")
    except (ValueError, OSError, json.JSONDecodeError) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
