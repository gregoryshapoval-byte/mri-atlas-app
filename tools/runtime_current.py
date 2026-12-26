"""The pinned published APK is the authoritative base, never historical assets."""
from pathlib import Path, PurePosixPath
import hashlib, json, os, shutil, tempfile, urllib.request, zipfile
from functools import lru_cache
from runtime_exclusions import Exclusions
from image_aliases import image_aliases
ROOT = Path(__file__).resolve().parents[1]
CONFIG = json.loads((ROOT / 'release-inputs/current.json').read_text())
ASSETS = ROOT / 'build/runtime-assets'
OVERRIDES = ROOT / CONFIG['override_directory']
FACE = 'ct-face-private.js'
FACE_DIGEST = 'bf1ed9c0bf47d62a1c4706fee11e8a1558c5f22943dbf2e022e89b8bd2f8658d'

def is_signature(name):
    return name.startswith('META-INF/') and name.count('/') == 1 and (
        name == 'META-INF/MANIFEST.MF' or name.endswith(('.SF', '.RSA', '.DSA', '.EC'))
    )

def sha(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for part in iter(lambda: f.read(1024 * 1024), b''): h.update(part)
    return h.hexdigest()

def file_id(path):
    stat = path.stat()
    return stat.st_dev, stat.st_ino, stat.st_size, stat.st_mtime_ns, stat.st_ctime_ns

@lru_cache(maxsize=1)
def _base_digest(path, identity):
    # Reuse only within this process and only for the same unchanged input file.
    return sha(path)

def base_apk(supplied=None):
    path = Path(supplied or os.environ.get('ATLAS_BASE_APK', ROOT / 'build/cache' / f"MRIAtlas-{CONFIG['base']['version']}.apk")).resolve()
    if not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=path.parent, prefix=path.name + '.', delete=False) as temp:
            temporary = Path(temp.name)
        try:
            with urllib.request.urlopen(CONFIG['base']['url'], timeout=60) as source, temporary.open('wb') as target:
                shutil.copyfileobj(source, target)
            if sha(temporary) != CONFIG['base']['sha256']: raise ValueError('Base APK checksum mismatch')
            temporary.replace(path)
        finally:
            temporary.unlink(missing_ok=True)
    if path.stat().st_size != CONFIG['base']['bytes'] or _base_digest(path, file_id(path)) != CONFIG['base']['sha256']:
        raise ValueError(f"Wrong base APK: expected published {CONFIG['base']['version']}; existing file was not overwritten")
    return path

def inventory(apk, staging=None):
    assets, native = {}, {}
    with zipfile.ZipFile(apk) as archive:
        if len(archive.namelist()) != len(set(archive.namelist())):
            raise ValueError('Duplicate ZIP entries in base APK')
        for entry in archive.infolist():
            if entry.is_dir() or is_signature(entry.filename):
                continue
            data = archive.read(entry)
            row = {'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()}
            if entry.filename.startswith('assets/'):
                name = asset_name(entry.filename[7:])
                assets[name] = row
                if staging is not None:
                    out = staging / name
                    out.parent.mkdir(parents=True, exist_ok=True)
                    out.write_bytes(data)
            else:
                native[entry.filename] = row
    return {'assets': assets, 'native': native}

@lru_cache(maxsize=1)
def _manifest(path, identity):
    return inventory(path)

def manifest(base=None):
    path = base_apk(base)
    return _manifest(path, file_id(path))

def asset_name(name):
    p = PurePosixPath(name)
    if not p.parts or '\\' in name or p.as_posix() != name or p.is_absolute() or '..' in p.parts: raise ValueError('Unsafe asset path')
    return name

def validate_assets(root=ASSETS, base=None, *, extracted=None):
    root, apk = Path(root), base_apk(base)
    expected = (extracted if extracted is not None else manifest(apk))['assets']
    rules = Exclusions(expected, CONFIG)
    additions = set(CONFIG['additions'])
    if additions & set(expected):
        raise ValueError('Added assets already exist in the base')
    expected_names = (set(expected) - rules.names) | additions
    overrides, generated = set(CONFIG['overrides']), set(CONFIG['generated'])
    files = {p.relative_to(root).as_posix(): p for p in root.rglob('*') if p.is_file()}
    if set(files) != expected_names:
        raise ValueError('Runtime file set differs from the pinned APK: missing=%r added=%r' % (sorted(expected_names-set(files)), sorted(set(files)-expected_names)))
    changed = []
    images = {}
    aliases = image_aliases(files)
    with zipfile.ZipFile(apk) as archive:
        rules.check_fragments(archive)
        for name, f in files.items():
            raw = f.read_bytes()
            rules.check_links(name, raw)
            digest = hashlib.sha256(raw).hexdigest()
            if name not in aliases and f.suffix.lower() in {'.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif'}:
                images.setdefault(digest, []).append(name)
            if name in expected and digest != expected[name]['sha256']:
                if name not in overrides and name not in generated and name not in rules.rewrites:
                    raise ValueError('Unexpected change to preserved asset: ' + name)
                changed.append(name)
            # Verify transformed inputs independently, using the original bytes.
            if name in generated:
                if name == FACE and digest != FACE_DIGEST:
                    raise ValueError('Invalid embedded CT face payload')
                continue  # Other generated files are checked by release_metadata and generate_search252.
            if name in overrides or name in additions:
                original = (OVERRIDES / name).read_bytes()
            elif name in rules.rewrites:
                original = archive.read('assets/' + name)
            else:
                continue
            if raw != rules.rewrite(name, original):
                raise ValueError('Source differs from prepared runtime: ' + name)
    # Report new candidates for review. Only the explicit registry changes the archive.
    duplicates = sorted(sorted(group) for group in images.values() if len(group) > 1)
    return {'packaged_images': sum(map(len, images.values())), 'unique_images': len(images),
            'remaining_image_groups': duplicates, 'shared_image_copies': len(aliases),
            'image_aliases': aliases, 'shared_image_groups': len(set(aliases.values())),
            'shared_image_bytes': sum(files[k].stat().st_size for k in aliases),
            'packaged_assets': len(files) - len(aliases) + int(bool(aliases)),
            'assets': len(files), 'changed_assets': sorted(changed), 'added_assets': sorted(additions),
            'preserved_assets': len(expected)-len(changed)-len(rules.names),
            'excluded_assets': sorted(rules.names), 'excluded_base_bytes': rules.bytes,
            'redirected_files': sorted(rules.rewrites)}

if __name__ == '__main__':
    import argparse
    p = argparse.ArgumentParser(); p.add_argument('--base'); p.add_argument('--read-asset'); args=p.parse_args()
    apk = base_apk(args.base)
    if args.read_asset:
        import sys
        with zipfile.ZipFile(apk) as z: sys.stdout.buffer.write(z.read('assets/' + asset_name(args.read_asset)))
    else: print(apk)
