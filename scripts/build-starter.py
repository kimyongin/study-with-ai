"""Refresh the file examples used by chapter 02."""

import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
starter = root / "starter"
paths = [starter / "AGENTS.md", starter / "CLAUDE.md", *sorted((starter / "skills").glob("*/SKILL.md"))]
preview = {path.relative_to(starter).as_posix(): path.read_text(encoding="utf-8") for path in paths}
(root / "assets" / "starter-source-preview.json").write_text(
    json.dumps(preview, ensure_ascii=False) + "\n", encoding="utf-8"
)
