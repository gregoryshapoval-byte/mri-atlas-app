"""Reviewed removals from the pinned base. Never infer a deletion at build time."""
from collections import defaultdict
from pathlib import Path, PurePosixPath
import json
import re
from urllib.parse import unquote_to_bytes

RULES = Path(__file__).resolve().parents[1] / 'release-inputs/exclusions.json'
TEXT = {'.js', '.mjs', '.html', '.htm', '.css', '.svg', '.xml', '.txt', '.json', '.md', '.webmanifest'}


class Exclusions:
    def __init__(self, base, config, rows=None):
        rows = json.loads(RULES.read_text(encoding='utf-8')) if rows is None else rows
        self.names = {row['path'] for row in rows}
        if len(self.names) != len(rows):
            raise ValueError('Duplicate exclusion')
        protected = set(config['overrides'] + config['additions'] + config['generated'])
        self.rewrites = defaultdict(list)
        self.catalogues = defaultdict(list)
        self.fragments = {}
        self.bytes = 0
        for row in rows:
            name, kind = row['path'], row['reason']
            src = PurePosixPath(name)
            if name not in base or name in protected or base[name]['sha256'] != row['sha256']:
                raise ValueError('Unknown, changed or protected exclusion: ' + name)
            self.bytes += base[name]['bytes']
            if kind == 'retired-script' and src.suffix == '.js' and len(src.parts) == 1:
                if not row.get('note'):
                    raise ValueError('Missing retirement rationale: ' + name)
                continue
            target = row.get('keep')
            if target not in base or target in self.names or target in protected:
                raise ValueError('Invalid surviving asset for ' + name)
            if kind == 'partial-copy':
                if not src.name.startswith('.') or str(src.with_name(src.name[1:].rsplit('.', 1)[0])) != target:
                    raise ValueError('Not a temporary sibling: ' + name)
                self.fragments[name] = target
            elif kind == 'identical-image':
                if (src.suffix not in {'.jpg', '.png', '.webp'} or src.suffix != PurePosixPath(target).suffix
                        or base[target] != base[name] or not row.get('references')):
                    raise ValueError('Expected an identical image and reviewed references: ' + name)
                if 'inventory' in row:
                    page = row['inventory']
                    if (page != str(src.parent / 'provenance.json') or page not in base
                            or src.parent != PurePosixPath(target).parent):
                        raise ValueError('Unexpected image inventory: ' + page)
                    self.catalogues[page].append((src.name, PurePosixPath(target).name, row['sha256']))
                    self.rewrites.setdefault(page, [])
                for page, count in row['references'].items():
                    if (page not in base and page not in config['additions']) or page in self.names or page in config['generated']:
                        raise ValueError('Unknown or generated referrer: ' + page)
                    if PurePosixPath(page).suffix not in TEXT or type(count) is not int or count < 1:
                        raise ValueError('Invalid reference count or file: ' + page)
                    self.rewrites[page].append((name.encode(), target.encode(), count))
            else:
                raise ValueError('Unrecognized exclusion: ' + name)
        # Match complete local names, including relative paths. For example, .js is not .json.
        names = {PurePosixPath(n).name.encode() for n in self.names}
        self.pattern = re.compile(b'(?:' + b'|'.join(map(re.escape, sorted(names))) + rb')(?![\w.-])') if names else None

    def check_fragments(self, archive):
        for name, target in self.fragments.items():
            fragment = archive.read('assets/' + name)
            full = archive.read('assets/' + target)
            if len(full) <= len(fragment) or not full.startswith(fragment):
                raise ValueError('Temporary file does not match surviving source: ' + name)

    def rewrite(self, name, data):
        # Only exact quoted values. Leave labels, sources, coordinates and all case IDs untouched.
        for old, new, count in self.rewrites.get(name, ()):
            quoted = b'"' + old + b'"'
            if data.count(quoted) != count:
                raise ValueError('Review image references again in ' + name + ': ' + old.decode())
            data = data.replace(quoted, b'"' + new + b'"')
        if name in self.catalogues:
            doc = json.loads(data)
            # Change only the physical file inventory. Preserve authors, licences and panel bounds.
            for old, new, digest in self.catalogues[name]:
                if doc['files'].get(new) != digest or doc['files'].pop(old, None) != digest:
                    raise ValueError('Image inventory digest mismatch: ' + old)
            data = (json.dumps(doc, ensure_ascii=False, indent=2) + '\n').encode()
        return data

    def check_links(self, name, data):
        if not self.pattern or PurePosixPath(name).suffix not in TEXT:
            return
        if b'%' in data:
            data = unquote_to_bytes(data)
        for hit in self.pattern.finditer(data):
            if not hit.start() or data[hit.start()-1] not in b'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._-':
                raise ValueError('Link to excluded file in ' + name + ': ' + hit[0].decode())
