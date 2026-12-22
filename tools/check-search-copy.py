#!/usr/bin/env python3
"""Check that cmt-blog-site carries an exact copy of site/gene-search.js.

cmt.blog's gene table filter (cmt-blog-site, assets/js/gene-table-filter.js)
copies this repository's search rules between the lines
"/* BEGIN gene-search.js ..." and "/* END gene-search.js */", so the
data page and the blog page give the same results for the same search.

Usage: python3 tools/check-search-copy.py [PATH_OR_URL]
The default is the file on cmt-blog-site's main branch. Exits 1 on a mismatch.
"""
import os, sys, urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
DEFAULT = "https://raw.githubusercontent.com/dknauss/cmt-blog-site/main/assets/js/gene-table-filter.js"

src = sys.argv[1] if len(sys.argv) > 1 else DEFAULT
if src.startswith("http"):
    blog = urllib.request.urlopen(src, timeout=30).read().decode("utf-8")
else:
    blog = open(src, encoding="utf-8").read()
start = blog.index("*/\n", blog.index("/* BEGIN gene-search.js")) + 3
copy = blog[start:blog.index("/* END gene-search.js */")]
ours = open(os.path.join(ROOT, "site", "gene-search.js"), encoding="utf-8").read()
if copy != ours:
    print(f"Mismatch: {src} does not carry the current site/gene-search.js.")
    sys.exit(1)
print(f"OK: {src} matches site/gene-search.js.")
