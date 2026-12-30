#!/usr/bin/env python3
"""Build the static site and discover guides from their Markdown files."""

from html import escape
from pathlib import Path
import shutil
import subprocess
import sys

from guide_documents import parse_documents

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "_site"


def guide_card(guide: Path, document: dict) -> str:
    metadata = document["metadata"]
    count = len(document["chapterFiles"])
    title = escape(metadata.get("guideTitle") or metadata["title"])
    description = escape(metadata["description"])
    return (
        f'<a class="card" href="guides/?guide={escape(guide.parent.name)}">'
        f'<div class="card-copy"><h3>{title}</h3><p>{description}</p></div>'
        f'<span class="card-meta"><span>{count}장</span>'
        '<span class="card-arrow" aria-hidden="true">→</span></span></a>'
    )


def main() -> None:
    subprocess.run([sys.executable, str(ROOT / "scripts/validate-guides.py")], check=True)
    OUTPUT.mkdir(exist_ok=True)
    guides = sorted((ROOT / "guides").glob("*/guide.md"))
    homepage = (ROOT / "index.html").read_text(encoding="utf-8")
    documents = parse_documents(guides)
    cards = "\n".join(guide_card(guide, documents[str(guide)]) for guide in guides)
    (OUTPUT / "index.html").write_text(homepage.replace("<!-- GUIDE_CARDS -->", cards), encoding="utf-8")
    assets = OUTPUT / "assets"
    shutil.copytree(ROOT / "assets", assets, dirs_exist_ok=True)
    published_guides = OUTPUT / "guides"
    if published_guides.exists():
        shutil.rmtree(published_guides)
    published_guides.mkdir()
    shutil.copy2(ROOT / "guides" / "index.html", published_guides)
    for guide in guides:
        shutil.copytree(guide.parent, published_guides / guide.parent.name)
    shutil.copy2(ROOT / ".nojekyll", OUTPUT)


if __name__ == "__main__":
    main()
