"""Benchmark only asset packing. No Android SDK, signing key or persistent APK."""
import sys
import time
import zipfile
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from build_current import pack
from runtime_current import ASSETS, base_apk, validate_assets


class AssetSource(zipfile.ZipFile):
    def infolist(self):
        return [item for item in super().infolist() if item.filename.startswith('assets/')]


base = base_apk()
report = validate_assets(base=base)
expected = {f.relative_to(ASSETS).as_posix() for f in ASSETS.rglob('*') if f.is_file()}
with tempfile.TemporaryFile(dir=ASSETS.parent) as output:
    start = time.monotonic()
    with AssetSource(base) as source, zipfile.ZipFile(output, 'w') as archive:
        pack(source, archive, report)
    elapsed = time.monotonic() - start
    size = output.tell()
    with zipfile.ZipFile(output) as archive:
        assert len(archive.namelist()) == len(expected) == report['assets']
        for name in sorted(expected):
            assert archive.read('assets/' + name) == (ASSETS / name).read_bytes(), name
    print(f'PASS {len(expected)} assets, ZIP {size} bytes, packing {elapsed:.2f} s')
