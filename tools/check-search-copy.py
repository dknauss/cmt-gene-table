#!/usr/bin/env python3
"""Check that cmt-blog-site carries an exact copy of site/gene-search.js.

cmt.blog's gene table filter (cmt-blog-site, assets/js/gene-table-filter.js)
copies this repository's search rules between the lines
"/* BEGIN gene-search.js ..." and "/* END gene-search.js */", so the
data page and the blog page give the same results for the same search.

Usage: python3 tools/check-search-copy.py PATH
PATH is a local cmt-blog-site checkout's assets/js/gene-table-filter.js.
cmt-blog-site is private, so its own CI runs the same comparison against
this repository's main branch. Exits 1 on a mismatch.
"""
import os, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
if len(sys.argv) != 2:
    sys.exit(__doc__)
src = sys.argv[1]
blog = open(src, encoding="utf-8").read()
start = blog.index("*/\n", blog.index("/* BEGIN gene-search.js")) + 3
copy = blog[start:blog.index("/* END gene-search.js */")]
ours = open(os.path.join(ROOT, "site", "gene-search.js"), encoding="utf-8").read()
if copy != ours:
    print(f"Mismatch: {src} does not carry the current site/gene-search.js.")
    sys.exit(1)
print(f"OK: {src} matches site/gene-search.js.")
