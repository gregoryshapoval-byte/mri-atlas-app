"""Verify every clinical navigator and anatomy thumbnail file in the pinned base APK.
Run: python tests/brain-nav-image-audit.py /path/to/MRIAtlas-3.80.apk
Requires Pillow. This verifies file integrity and decoding, not clinical validity.
"""
import hashlib
import io
import json
import sys
import zipfile
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
base = json.loads((root / "release-inputs/current.json").read_text())["base"]
apk = Path(sys.argv[1])
assert apk.stat().st_size == base["bytes"]
with apk.open("rb") as f:
    assert hashlib.file_digest(f, "sha256").hexdigest() == base["sha256"]
def read_export(path, symbol):
    return json.loads((root / path).read_text().split(f"export const {symbol} = ")[1].strip().rstrip(";"))
cat = read_export("runtime-overrides/380/brain-nav-anatomy-data.js", "catalog")
cases = read_export("runtime-overrides/380/brain-nav-compare-data.js", "compareCases")
panels = {p["file"] for c in cases.values() for p in c["panels"]}
previews = {e["preview"] for r in cat["regions"] for b in r["blocks"] for e in b["entries"] if e.get("preview")}
norm = {r["normal"]["image"] for r in cat["regions"]}
files = panels | previews | norm
with zipfile.ZipFile(apk) as z:
    for file in sorted(files):
        with Image.open(io.BytesIO(z.read("assets/" + file))) as im:
            im.load()
            assert im.width > 0 and im.height > 0, file
print(f"PASS: SHA-256, {len(panels | previews)} clinical and {len(norm)} unique anatomy files, {len(files)} decoded images")
