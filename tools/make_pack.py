#!/usr/bin/env python3
"""Write dist/pack.json, the offline pack manifest (M01e).

The manifest ties the pack to one build: its "build" is the cache name in dist/sw.js
(and dist/field.js), and "files" lists every file the pack saves with the SHA-256 of
its exact bytes. "./" is the same file as "index.html". The app checks every
downloaded file against this list, so a pack can't mix files from two builds.

Run after changing anything in dist/ that the pack includes:
    python3 tools/make_pack.py
tests/check_data.py fails if pack.json is out of date. Standard library only.
"""
import hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')


def build_id():
    with open(os.path.join(DIST, 'sw.js'), encoding='utf-8') as f:
        m = re.search(r"const CACHE='(loreway-pack-\d+)'", f.read())
    if not m:
        sys.exit('dist/sw.js has no CACHE name')
    return m.group(1)


def sha(rel):
    path = os.path.join(DIST, 'index.html' if rel == './' else rel)
    with open(path, 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()


def main():
    with open(os.path.join(DIST, 'pack.json'), encoding='utf-8') as f:
        old = json.load(f)
    names = list(old['files']) if isinstance(old, dict) else list(old)  # keep the file set and order
    manifest = {'build': build_id(), 'files': {n: sha(n) for n in names}}
    text = '{"build":' + json.dumps(manifest['build']) + ',"files":{\n' + ',\n'.join(
        json.dumps(n) + ':' + json.dumps(h) for n, h in manifest['files'].items()) + '\n}}\n'
    with open(os.path.join(DIST, 'pack.json'), 'w', encoding='utf-8') as f:
        f.write(text)
    print(f"dist/pack.json: {manifest['build']}, {len(names)} files")


if __name__ == '__main__':
    main()
