#!/usr/bin/env python3
"""Search the WHO ICTRP for the trial columns and list records to compare with ClinicalTrials.gov.

The WHO International Clinical Trials Registry Platform (ICTRP,
https://trialsearch.who.int/) gathers records from ClinicalTrials.gov and the
national registries it doesn't cover: ChiCTR, jRCT and UMIN, CRIS, CTRI,
ANZCTR, the EU registers, ISRCTN, and others. The portal has no API, so this
script submits its basic search form and presses its "Export to CSV" button,
the same steps a person takes in a browser. If the portal ever answers with a
CAPTCHA, the script stops; it never tries to get past one.

Terms searched: every gene with a therapy_programs row in
data/value-sources.csv, plus the condition terms in CONDITIONS.
Each term's export is cached in cache/ictrp/ (pass --refresh to search again).
The exports include registry contact details, so they stay in cache/, which
git ignores.

Output: interventional records that have no NCT number, either as their own
ID or among their secondary IDs, with the terms that found them. These are
the candidates to compare, one at a time, with ClinicalTrials.gov by drug,
sponsor, and date. Nothing in data/ is changed.

Uses only the Python 3 standard library. Searches are slow (30 seconds to a
few minutes each), and the script waits between them.
"""
import csv
import html
import http.cookiejar
import io
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
CACHE = os.path.join(ROOT, "cache", "ictrp")
DATA = os.path.join(ROOT, "data")
PORTAL = "https://trialsearch.who.int/Default.aspx"
UA = "Open CMT Gene Table (https://github.com/dknauss/cmt-gene-table)"
PAUSE = 3

CONDITIONS = [
    "Charcot-Marie-Tooth", "CMT1A", "CMT2", "CMTX",
    "hereditary motor and sensory neuropathy",
    "hereditary sensory and autonomic neuropathy",
    "hereditary sensory neuropathy", "distal hereditary motor neuropathy",
    "hereditary neuropathy with liability to pressure palsies",
    "familial dysautonomia", "giant axonal neuropathy", "sorbitol dehydrogenase",
    "spinal muscular atrophy with respiratory distress",
    "congenital insensitivity to pain", "hereditary neuropathy",
    "peroneal muscular atrophy",
]

csv.field_size_limit(sys.maxsize)
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
opener.addheaders = [("User-Agent", UA)]


def hidden_fields(page):
    return {m.group(1): html.unescape(m.group(2)) for m in re.finditer(
        r'<input type="hidden" name="([^"]+)" id="[^"]*" value="([^"]*)"', page)}


def post(fields):
    data = urllib.parse.urlencode(fields).encode()
    return opener.open(PORTAL, data, timeout=600)


def search(term):
    """Return the CSV export for one search term, or b"" if nothing matched."""
    page = opener.open(PORTAL, timeout=120).read().decode("utf-8", "replace")
    form = hidden_fields(page)
    form.update({"TextBox1": term, "Button1": "Search"})
    results = post(form).read().decode("utf-8", "replace")
    if re.search(r"(?i)captcha", results):
        sys.exit("The ICTRP asked for a CAPTCHA. Stopping; search in a browser instead.")
    if 'name="Button7"' not in results:
        return b""
    form = hidden_fields(results)
    form["Button7"] = "Export to CSV"
    return post(form).read()


def terms():
    genes = sorted({r["gene"] for r in csv.DictReader(open(os.path.join(DATA, "value-sources.csv"), encoding="utf-8"))
                    if r["column"] == "therapy_programs"})
    return CONDITIONS + genes


def main():
    refresh = "--refresh" in sys.argv
    os.makedirs(CACHE, exist_ok=True)
    found = {}
    for term in terms():
        path = os.path.join(CACHE, re.sub(r"[^A-Za-z0-9]+", "_", term) + ".csv")
        if refresh or not os.path.exists(path):
            for attempt in (1, 2):
                try:
                    data = search(term)
                    break
                except urllib.error.HTTPError as e:
                    if attempt == 2:
                        raise
                    print(f"{term}: HTTP {e.code}, trying again", file=sys.stderr)
                    time.sleep(PAUSE * 5)
            open(path, "wb").write(data)
            time.sleep(PAUSE)
        text = open(path, encoding="utf-8-sig", errors="replace").read()
        rows = list(csv.DictReader(io.StringIO(text))) if text else []
        print(f"{term}: {len(rows)} trials", file=sys.stderr)
        for r in rows:
            entry = found.setdefault(r["TrialID"].strip(), {"row": r, "terms": []})
            entry["terms"].append(term)

    out = csv.writer(sys.stdout)
    out.writerow(["trial_id", "register", "phase", "status", "registered", "title", "condition", "intervention", "url", "found_by"])
    for tid, e in sorted(found.items()):
        r = e["row"]
        ncts = re.findall(r"NCT\d{8}", tid + " " + r.get("Secondary ID", ""))
        if ncts or "interv" not in r.get("Study type", "").lower():
            continue
        clean = lambda v: re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", v)).strip()[:300]
        out.writerow([tid, r["Source Register"], clean(r["Phase"]), r["Recruitment Status"], r["Date registration"],
                      clean(r["Public title"]), clean(r["Condition"]), clean(r["Intervention"]), r["web address"],
                      "; ".join(e["terms"])])


if __name__ == "__main__":
    main()
