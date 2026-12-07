"""Record which version of each outside source a build used.

The fetch scripts call record() at the moment they download a source, so
data/source-versions.csv says, for every source: the version or file date the
source itself reports, when it was downloaded, and how many records came from
it. A row is replaced only when its source is fetched again, so a value is
never guessed. "not recorded" marks a source that hasn't been fetched since
the file was added (December 2026).

Hand-checked sources (OMIM, PubMed, ClinicalTrials.gov, and others) are not
listed here: each of their values carries its own access date in the data.
"""
import csv, datetime, os

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
PATH = os.path.join(ROOT, "data", "source-versions.csv")
FIELDS = ["source", "used_for", "source_version", "retrieved", "records", "url"]


def today():
    return datetime.datetime.now(datetime.timezone.utc).date().isoformat()


def load():
    if not os.path.exists(PATH):
        return []
    with open(PATH, encoding="utf-8", newline="") as fh:
        return list(csv.DictReader(fh))


def record(source, used_for, source_version, records, url):
    """Add or replace the row for `source`, dated today (UTC).

    If the source reports the same version and record count as before, the
    row is left alone, so `retrieved` stays the date this version was first
    downloaded and an unchanged month doesn't produce a changed file.
    """
    version = source_version or "not stated by source"
    old = {r["source"]: r for r in load()}.get(source)
    if old and old["source_version"] == version and old["records"] == str(records) and version != "not stated by source":
        return
    rows = [r for r in load() if r["source"] != source]
    rows.append({
        "source": source,
        "used_for": used_for,
        "source_version": version,
        "retrieved": today(),
        "records": str(records),
        "url": url,
    })
    rows.sort(key=lambda r: r["source"])
    with open(PATH, "w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=FIELDS, lineterminator="\n")
        w.writeheader()
        w.writerows(rows)
