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
from image_aliases import INDEX, image_aliases, index_bytes, verify_archive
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

    def test_share_only_reviewed_identical_images(self):
        with tempfile.TemporaryDirectory() as directory:
            files = {}
            for name in ('one.jpg', 'two.jpg', 'three.jpg', 'four.png', 'page.html'):
                files[name] = Path(directory) / name
                files[name].write_bytes(b'original')
            digest = hashlib.sha256(b'original').hexdigest()
            group = {digest: ['one.jpg', 'two.jpg']}
            self.assertEqual(image_aliases(files, group), {'two.jpg': 'one.jpg'})
            self.assertEqual(image_aliases(files, {}), {})
            for invalid in (['one.jpg'], ['one.jpg', 'one.jpg'], ['one.jpg', 'missing.jpg'],
                            ['one.jpg', 'four.png'], ['one.jpg', 'page.html'], ['one.jpg', '../two.jpg']):
                with self.assertRaises(ValueError):
                    image_aliases(files, {digest: invalid})
            with self.assertRaises(ValueError):
                image_aliases(files, {**group, 'other': ['two.jpg', 'three.jpg']})
            with self.assertRaises(ValueError):
                image_aliases({**files, INDEX: None}, group)
            files['two.jpg'].write_bytes(b'edited')
            with self.assertRaisesRegex(ValueError, 'Copy changed'):
                image_aliases(files, group)
            files['one.jpg'].write_bytes(b'edited')
            with self.assertRaisesRegex(ValueError, 'Original changed'):
                image_aliases(files, group)

    def test_reject_stale_index_and_substitution(self):
        aliases = {'two.jpg': 'one.jpg'}
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for name in ('one.jpg', 'two.jpg', 'three.jpg'):
                (root / name).write_bytes(b'identical' if name != 'three.jpg' else b'other')
            def check(mapping, data, extra=False):
                buffer = io.BytesIO()
                with zipfile.ZipFile(buffer, 'w') as archive:
                    archive.writestr('assets/' + INDEX, index_bytes(mapping))
                    archive.writestr('assets/one.jpg', data)
                    archive.writestr('assets/three.jpg', b'other')
                    if extra:
                        archive.writestr('assets/two.jpg', data)
                with zipfile.ZipFile(buffer) as archive:
                    verify_archive(archive, root, {'one.jpg', 'two.jpg', 'three.jpg'}, aliases)
            check(aliases, b'identical')
            with self.assertRaisesRegex(ValueError, 'Wrong image index'):
                check({'two.jpg': 'three.jpg'}, b'identical')
            with self.assertRaisesRegex(ValueError, 'asset differs'):
                check(aliases, b'other')
            with self.assertRaisesRegex(ValueError, 'inventory'):
                check(aliases, b'identical', True)

    def test_pack_excludes_only_listed_entries(self):
        original, output = io.BytesIO(), io.BytesIO()
        with zipfile.ZipFile(original, 'w', compression=zipfile.ZIP_DEFLATED) as z:
            for n in ('copy.jpg', 'stable.jpg', 'edited.jpg'):
                z.writestr('assets/' + n, b'previous')
        report = dict(image_aliases={}, excluded_assets=['copy.jpg'], changed_assets=['edited.jpg'])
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
