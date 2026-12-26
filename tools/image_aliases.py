"""One physical file per reviewed group, keeping all WebView request paths intact."""
import hashlib
import json
from pathlib import Path, PurePosixPath
import re

REGISTRY = Path(__file__).resolve().parents[1] / 'release-inputs/image-groups.json'
INDEX = 'atlas-image-aliases.tsv'
PATH = re.compile(r'[A-Za-z0-9_-][A-Za-z0-9._/-]*\.(?:jpg|png|webp|svg)')


def read_groups(pairs):
    groups = dict(pairs)
    if len(groups) != len(pairs):
        raise ValueError('Duplicate digest in image-groups.json')
    return groups


def image_aliases(files, groups=None):
    """Only share explicitly reviewed paths. Never infer identity from the file name."""
    if INDEX in files:
        raise ValueError('Reserved image index already exists')
    if groups is None:
        groups = json.loads(REGISTRY.read_text(encoding='utf-8'), object_pairs_hook=read_groups)
    seen, aliases = set(), {}
    for digest, paths in groups.items():
        if not isinstance(paths, list) or len(paths) < 2:
            raise ValueError('Image group must include an original and at least one copy')
        for name in paths:
            if (not PATH.fullmatch(name) or '..' in name or PurePosixPath(name).as_posix() != name
                    or name not in files or name in seen or PurePosixPath(name).suffix != PurePosixPath(paths[0]).suffix):
                raise ValueError('Invalid, missing or repeated image path: ' + name)
            seen.add(name)
        original = paths[0]
        data = files[original].read_bytes()
        if hashlib.sha256(data).hexdigest() != digest:
            raise ValueError('Original changed. Review image-groups.json: ' + original)
        for name in paths[1:]:
            if files[name].read_bytes() != data:
                raise ValueError('Copy changed. Review image-groups.json: ' + name)
            aliases[name] = original
    return aliases


def index_bytes(aliases):
    return ''.join(f'{name}\t{original}\n' for name, original in sorted(aliases.items())).encode('ascii')


def verify_archive(archive, root, expected, aliases):
    """Verify physical inventory, then every logical URL against its own source."""
    entries = [n[7:] for n in archive.namelist() if n.startswith('assets/') and not n.endswith('/')]
    physical = (expected - aliases.keys()) | ({INDEX} if aliases else set())
    if len(entries) != len(physical) or set(entries) != physical:
        raise ValueError('Unexpected packaged asset inventory')
    if aliases and archive.read('assets/' + INDEX) != index_bytes(aliases):
        raise ValueError('Wrong image index in archive')
    for name in expected:
        if archive.read('assets/' + aliases.get(name, name)) != (root / name).read_bytes():
            raise ValueError('Packaged asset differs: ' + name)
