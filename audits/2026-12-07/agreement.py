"""Agreement between the first rater (Claude) and the second rater (Codex).

Claims are compared per claim id, because the two raters split claims into
atomic claims differently. A claim's label is the worst label among its
assessable atomic claims, or Not assessable if none could be assessed.

Family values are compared per gene and field (count, overlap). The Claude
rater rated the draft values. Where a draft value was later changed to the
Claude rater's corrected value, the Claude label for the final value counts
as Supported, because Codex rated the final values.

Usage: python3 -I agreement.py AUDIT_DIR CODEX_DIR FINAL_CANDIDATES_CSV

The Codex files were renamed second-rater-*.jsonl when added here; see the README.
"""
import collections, csv, json, sys

audit, codex, final_csv = sys.argv[1:4]
ORDER = ["Supported", "Partially supported", "Unsupported"]


def norm(label):
    label = (label or "").strip().lower()
    for name in ORDER + ["Not assessable"]:
        if label.startswith(name.lower()):
            return name
    return "Not assessable"


CLAIM_IDS = sorted((json.loads(l)["id"] for l in open(f"{codex}/claims.jsonl") if l.strip()), key=len, reverse=True)


def claim_id(atomic_id):
    for cid in CLAIM_IDS:
        if atomic_id == cid or atomic_id.startswith(cid + "-"):
            return cid
    return atomic_id


def claim_level(rows):
    out = collections.defaultdict(list)
    for r in rows:
        out[claim_id(r["id"])].append(norm(r.get("claim_grounding")))
    level = {}
    for cid, labels in out.items():
        assessed = [l for l in labels if l != "Not assessable"]
        level[cid] = max(assessed, key=ORDER.index) if assessed else "Not assessable"
    return level


def load(path):
    return [json.loads(line) for line in open(path, encoding="utf-8") if line.strip()]


def kappa(pairs):
    n = len(pairs)
    if not n:
        return float("nan"), 0.0
    agree = sum(a == b for a, b in pairs) / n
    ca = collections.Counter(a for a, _ in pairs)
    cb = collections.Counter(b for _, b in pairs)
    expected = sum(ca[k] * cb[k] for k in set(ca) | set(cb)) / (n * n)
    k = (agree - expected) / (1 - expected) if expected < 1 else 1.0
    return k, agree


# Claims
claude_c = claim_level(load(f"{audit}/results.jsonl"))
codex_c = claim_level(load(f"{codex}/claims-results.jsonl"))
both = sorted(set(claude_c) & set(codex_c))
pairs_all = [(claude_c[i], codex_c[i]) for i in both]
pairs_ass = [(a, b) for a, b in pairs_all if "Not assessable" not in (a, b)]

# Families
final = {r["gene"]: r for r in csv.DictReader(open(final_csv, encoding="utf-8"))}
claude_f = {}
for path in (f"{audit}/families-results.jsonl", f"{audit}/families-rest-results.jsonl"):
    for r in load(path):
        field = r.get("part") or r.get("field")
        label = norm(r.get("claim_grounding"))
        fin = final[r["gene"]]["families_reported" if field == "count" else "families_overlap"] or "blank"
        rated = str(r.get("claim", "")).split(" ")[0] or "blank"
        corrected = str(r.get("corrected_value", "")).strip()
        if label != "Supported" and corrected and corrected.split(" ")[0] == fin.split(" ")[0]:
            label = "Supported"
        claude_f[(r["gene"], field)] = label
codex_f = {}
for r in load(f"{codex}/families-results.jsonl"):
    codex_f[(r["gene"], r.get("field") or r.get("part"))] = norm(r.get("claim_grounding"))
fboth = sorted(set(claude_f) & set(codex_f))
fpairs = [(claude_f[k], codex_f[k]) for k in fboth]

out = []
k1, a1 = kappa(pairs_ass)
out.append(f"Claims compared: {len(both)} (both raters could assess {len(pairs_ass)}).")
out.append(f"Claims, assessable by both: agreement {a1:.0%} ({sum(a == b for a, b in pairs_ass)} of {len(pairs_ass)}), Cohen's kappa {k1:.2f}.")
out.append("Claim disagreements:")
for i in both:
    if claude_c[i] != codex_c[i]:
        out.append(f"  - {i}: Claude {claude_c[i]}; Codex {codex_c[i]}")
k2, a2 = kappa(fpairs)
out.append(f"Family values compared: {len(fpairs)}. Agreement {a2:.0%} ({sum(a == b for a, b in fpairs)} of {len(fpairs)}), Cohen's kappa {k2:.2f}.")
out.append("Family disagreements:")
for k in fboth:
    if claude_f[k] != codex_f[k]:
        out.append(f"  - {k[0]} {k[1]}: Claude {claude_f[k]}; Codex {codex_f[k]}")
print("\n".join(out))
