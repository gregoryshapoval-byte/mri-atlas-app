"""Audit duplicate payloads and local references without rewriting clinical assets."""
import argparse, hashlib, json, zipfile
from collections import defaultdict
from html.parser import HTMLParser
from posixpath import normpath, dirname, join
from urllib.parse import urlsplit, unquote

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls=set()

    def handle_starttag(self,tag,attrs):
        for key,url in attrs:
            if key not in ('href','src') or not url or url.startswith(('#','data:','javascript:')):continue
            u=urlsplit(url)
            if not u.scheme and not u.netloc and u.path:
                self.urls.add(unquote(u.path))

def audit(z):
    files={i.filename[7:]:i for i in z.infolist() if i.filename.startswith('assets/') and not i.is_dir()}
    candidates=defaultdict(list)
    groups=defaultdict(list)
    missing=[]
    checked=pages=0
    for name,i in files.items():
        candidates[(i.CRC,i.file_size)].append(name)
        if name.endswith('.html'):
            pages+=1
            parser=Links()
            parser.feed(z.read(i).decode('utf-8-sig'))
            parser.close()
            for url in sorted(parser.urls):
                checked+=1
                path=normpath(join(dirname(name),url)).lstrip('/')
                if path not in files:missing.append((name,path))
    for rows in candidates.values():
        if len(rows)>1:
            for name in rows:
                groups[hashlib.sha256(z.read(files[name])).digest()].append(name)
    repeated=[v for v in groups.values() if len(v)>1]
    return dict(assets=len(files),html=pages,references=checked,missing=missing,
                duplicate_groups=len(repeated),extra_copies=sum(len(v)-1 for v in repeated),
                repeated_packed_bytes=sum(files[name].compress_size for v in repeated for name in v[1:]))

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('apk')
    with zipfile.ZipFile(cli.parse_args().apk) as apk:
        print(json.dumps(audit(apk),ensure_ascii=False,indent=2))
