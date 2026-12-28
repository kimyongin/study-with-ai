"""Refresh the checksums and create the download linked from lesson 04."""

import hashlib
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
starter = root / "starter"
manifest_path = starter / "manifest.json"
manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

files = {entry["path"]: (starter / entry["path"]).read_bytes()
         for entry in manifest["files"]}
for entry in manifest["files"]:
    entry["sha256"] = hashlib.sha256(files[entry["path"]]).hexdigest()

manifest_text = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
manifest_path.write_text(manifest_text, encoding="utf-8")

with ZipFile(root / "study-starter.zip", "w", compression=ZIP_DEFLATED) as archive:
    for name, content in {
        "SETUP.md": (starter / "SETUP.md").read_bytes(),
        "manifest.json": manifest_text.encode("utf-8"),
        **files,
    }.items():
        archive.writestr(name, content)
