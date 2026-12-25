"""Build the static FreeSkills website for local preview or GitHub Pages."""
import shutil
from pathlib import Path
from catalog import load_catalog

root = Path(__file__).resolve().parents[1]
target = root / "_site"
load_catalog()
if target.exists():
    shutil.rmtree(target)
shutil.copytree(root / "website", target)
(target / "catalog").mkdir()
shutil.copy2(root / "catalog/resources.json", target / "catalog/resources.json")
shutil.copy2(root / "catalog/readings.json", target / "catalog/readings.json")
shutil.copy2(root / "catalog/quick-lessons.json", target / "catalog/quick-lessons.json")
shutil.copy2(root / "catalog/credentials.json", target / "catalog/credentials.json")
(target / ".nojekyll").touch()
print(f"Built {target}")
