"""Read Markdown structures through the parser used by the browser."""

import json
from pathlib import Path
import subprocess


def parse_documents(paths):
    command = Path(__file__).with_name("parse-guides.cjs")
    result = subprocess.run(
        ["node", str(command)],
        input=json.dumps([str(path) for path in paths]),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(result.stdout)
