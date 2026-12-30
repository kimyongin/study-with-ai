#!/usr/bin/env python3
"""Check guide metadata, chapter order, local links, and homepage entries."""

from pathlib import Path
import re
import sys

from guide_documents import parse_documents


ROOT = Path(__file__).resolve().parents[1]
GUIDES = ROOT / "guides"
ERRORS: list[str] = []


def error(path: Path, message: str) -> None:
    ERRORS.append(f"{path.relative_to(ROOT)}: {message}")


def markdown_links(path: Path, text: str, documents) -> None:
    for target in re.findall(r"\[[^\]]*\]\(([^)]+)\)", text):
        target = target.strip().split(maxsplit=1)[0].strip("<>") if target.strip() else ""
        if not target or re.match(r"^(?:[a-z][a-z0-9+.-]*:|//)", target, re.I):
            continue
        file_part, _, fragment = target.partition("#")
        destination = (path.parent / file_part).resolve() if file_part else path.resolve()
        if not destination.exists():
            error(path, f"broken local link: {target}")
            continue
        if fragment and destination.suffix == ".md":
            destination_source = destination.read_text(encoding="utf-8")
            headings = re.findall(r"^#{1,6}\s+(.+?)\s*#*\s*$", destination_source, re.M)
            anchors = {re.sub(r"[^\w\- ]", "", h).strip().lower().replace(" ", "-") for h in headings}
            anchor = documents.get(str(destination), {}).get("metadata", {}).get("anchor")
            if anchor:
                anchors.add(anchor)
            if destination.name == "guide.md":
                for chapter in (destination.parent / "chapters").glob("*.md"):
                    anchor = documents.get(str(chapter), {}).get("metadata", {}).get("anchor")
                    if anchor:
                        anchors.add(anchor)
            if fragment not in anchors:
                error(path, f"missing local fragment #{fragment} in {destination.relative_to(ROOT)}")


def main() -> int:
    guides = sorted(path for path in GUIDES.iterdir() if path.is_dir() and (path / "guide.md").is_file())
    documents = parse_documents([
        path for guide in guides for path in [guide / "guide.md", *(guide / "chapters").glob("*.md")]
    ])
    entry = GUIDES / "index.html"
    if not entry.is_file() or "data-guide-entry" not in entry.read_text(encoding="utf-8"):
        error(entry, "missing shared guide entry")
    if "<!-- GUIDE_CARDS -->" not in (ROOT / "index.html").read_text(encoding="utf-8"):
        error(ROOT / "index.html", "missing guide catalog placeholder")
    for guide_dir in guides:
        guide_file = guide_dir / "guide.md"
        document = documents[str(guide_file)]
        metadata = document["metadata"]
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", guide_dir.name):
            error(guide_file, "guide directory must use a lowercase slug")
        if metadata.get("id") != guide_dir.name:
            error(guide_file, "front matter id must match the guide directory")
        for key in ("title", "guideTitle", "siteTitle", "description"):
            if not metadata.get(key):
                error(guide_file, f"missing front matter field: {key}")

        if not (guide_dir / "GLOSSARY.md").is_file():
            error(guide_dir, "missing guide-local GLOSSARY.md")
        if metadata.get("stylesheet") and not (guide_dir / metadata["stylesheet"]).is_file():
            error(guide_file, f"stylesheet does not exist: {metadata['stylesheet']}")

        for message in document["errors"]:
            error(guide_file, message)
        if not document["hasIntro"]:
            error(guide_file, "missing ## 시작 화면 after the table of contents")
        chapter_links = [entry["path"] for entry in document["chapterFiles"]]
        if not chapter_links:
            error(guide_file, "table of contents has no chapters")
        numbers: list[int] = []
        anchors: set[str] = set()
        for relative in chapter_links:
            chapter = guide_dir / relative
            if not chapter.is_file():
                error(guide_file, f"chapter link does not exist: {relative}")
                continue
            filename_match = re.match(r"^(\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$", chapter.name)
            if not filename_match:
                error(chapter, "filename must use NN-slug.md with a two-digit chapter number")
            else:
                numbers.append(int(filename_match.group(1)))
            parsed = documents[str(chapter)]
            chapter_meta = parsed["metadata"]
            anchor = chapter_meta.get("anchor", "")
            if not anchor:
                error(chapter, "missing front matter anchor")
            elif anchor in anchors:
                error(chapter, f"duplicate anchor: {anchor}")
            elif filename_match and anchor != f"lesson-{filename_match.group(1)}":
                error(chapter, f"anchor must match the chapter number: lesson-{filename_match.group(1)}")
            anchors.add(anchor)
            for message in parsed["errors"]:
                error(chapter, message)

        expected_numbers = list(range(1, len(numbers) + 1))
        if numbers != expected_numbers:
            error(guide_file, f"chapter links must be ordered and numbered consecutively: {numbers}")
        chapter_files = sorted((guide_dir / "chapters").glob("*.md")) if (guide_dir / "chapters").is_dir() else []
        linked_files = {str((guide_dir / link).resolve()) for link in chapter_links}
        unlinked = [chapter.name for chapter in chapter_files if str(chapter.resolve()) not in linked_files]
        if unlinked:
            error(guide_file, "chapter files missing from the table of contents: " + ", ".join(unlinked))

    for markdown in [*GUIDES.rglob("*.md"), ROOT / "README.md", ROOT / "AGENTS.md"]:
        if markdown.is_file():
            markdown_links(markdown, markdown.read_text(encoding="utf-8"), documents)

    if ERRORS:
        print("Guide validation failed:")
        print("\n".join(f"- {item}" for item in ERRORS))
        return 1
    print(f"Validated {len(guides)} guide(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
