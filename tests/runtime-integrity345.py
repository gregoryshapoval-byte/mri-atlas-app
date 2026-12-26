"""Integrity checks for the exact release inventory and the archive writer."""
import hashlib
import io
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from runtime_current import CONFIG, manifest, validate_assets, asset_name, Exclusions
from apk_manifest import info
import build_current


class Integrity(unittest.TestCase):
    def test_prepared_snapshot(self):
        result = validate_assets()
        baseline = manifest()['assets']
        policy = Exclusions(baseline, CONFIG)
        self.assertEqual(set(result['excluded_assets']), policy.names)
        self.assertEqual(result['assets'], len(baseline) - len(policy.names) + len(CONFIG['additions']))
        self.assertLessEqual(set(result['changed_assets']),
                             set(CONFIG['overrides'] + CONFIG['generated']) | set(policy.rewrites))
        self.assertEqual(len(result['changed_assets']) + result['preserved_assets'] + len(policy.names),
                         len(baseline))
        if CONFIG['version'] == CONFIG['base']['version'] and not (CONFIG['overrides'] or CONFIG['additions']):
            self.assertEqual(result['changed_assets'], [])

    def test_reject_lost_files(self):
        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, 'file set differs'):
                validate_assets(Path(directory))

    def test_reject_native_garbage(self):
        with self.assertRaises(Exception):
            info(b'not an Android manifest')

    def test_reject_bad_paths(self):
        for name in ('', '../a', '/root.html', './image.jpg', 'a//file', 'a\\b'):
            with self.assertRaises(ValueError):
                asset_name(name)

    def test_exclusion_guards(self):
        config = dict(overrides=[], additions=[], generated=[])
        digest = hashlib.sha256(b'x').hexdigest()
        base = {n: dict(bytes=1, sha256=digest) for n in ('a.jpg', 'b.jpg', 'view.html', 'old.js')}
        image = dict(path='a.jpg', reason='identical-image', sha256=digest,
                     keep='b.jpg', references={'view.html': 1})
        script = dict(path='old.js', reason='retired-script', sha256=digest, note='unused loader')
        for rows in ([image, image], [dict(image, sha256='wrong')], [dict(image, path='../a.jpg')],
                     [dict(image, keep='missing.jpg')], [image, dict(image, path='b.jpg', keep='a.jpg')],
                     [dict(script, path='view.html')], [dict(image, reason='unknown')]):
            with self.assertRaises(ValueError):
                Exclusions(base, config, rows)
        with self.assertRaises(ValueError):
            Exclusions(base, dict(config, overrides=['a.jpg']), [image])
        with self.assertRaises(ValueError):
            Exclusions({**base, 'b.jpg': dict(bytes=1, sha256='different')}, config, [image])
        policy = Exclusions(base, config, [image, script])
        raw = b'<img src="a.jpg" alt="mark">'
        self.assertEqual(Exclusions(base, config, []).rewrite('view.html', raw), raw)
        self.assertEqual(policy.rewrite('view.html', raw), b'<img src="b.jpg" alt="mark">')
        with self.assertRaises(ValueError):
            policy.rewrite('view.html', raw + raw)
        for link in (raw, b"import('./old.js')", b'<script src="%6fld.js?x=3">'):
            with self.assertRaisesRegex(ValueError, 'Link to excluded'):
                policy.check_links('view.html', link)
        policy.check_links('view.html', b'old.json new-old.js')

    def test_pack_excludes_only_listed_entries(self):
        original, output = io.BytesIO(), io.BytesIO()
        with zipfile.ZipFile(original, 'w', compression=zipfile.ZIP_DEFLATED) as z:
            for n in ('copy.jpg', 'stable.jpg', 'edited.jpg'):
                z.writestr('assets/' + n, b'previous')
        report = dict(excluded_assets=['copy.jpg'], changed_assets=['edited.jpg'])
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / 'stable.jpg').write_bytes(b'previous')
            (root / 'edited.jpg').write_bytes(b'current')
            (root / 'new.jpg').write_bytes(b'addition')
            with patch.object(build_current, 'ASSETS', root), patch.object(build_current, 'CONFIG', {'additions': ['new.jpg']}):
                with zipfile.ZipFile(original) as inp, zipfile.ZipFile(output, 'w') as out:
                    build_current.pack(inp, out, report)
        with zipfile.ZipFile(output) as z:
            self.assertIsNone(z.testzip())
            self.assertEqual(z.namelist(), ['assets/edited.jpg', 'assets/new.jpg', 'assets/stable.jpg'])
            self.assertEqual(z.read('assets/stable.jpg'), b'previous')
            self.assertEqual(z.read('assets/edited.jpg'), b'current')
            self.assertEqual(z.read('assets/new.jpg'), b'addition')


if __name__ == '__main__':
    unittest.main()
