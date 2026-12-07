# Independent rater brief

You are an outside rater checking a public dataset's claims against their cited sources. Work only in this folder. Write your outputs here and nowhere else. Judge only from the sources: there are no drafts or notes for you to see. Don't send any personal details to any website, and use a generic User-Agent. Don't try to get around CAPTCHAs or logins. Mark those sources Not assessable.

The dataset is the Open CMT Gene Table, which lists genes that cause Charcot-Marie-Tooth disease (CMT) and related inherited neuropathies.

## Method

The method is Bryan Tegomoh's clinical evidence grounding framework: https://github.com/BryanTegomoh/citation-audit/blob/main/docs/clinical-evidence-grounding-framework.md

Use these labels:
- **Supported:** the source directly supports the claim as written.
- **Partially supported:** the source supports the broad idea but not the exact wording, scope, or number.
- **Unsupported:** the source is real but doesn't support the claim.
- **Not assessable:** you can't reach or read the source.

For each Partially supported or Unsupported claim, give:
- a failure mode: denominator_shift, cross_paper_conflation, intervention_misattribution, secondary_source_overreach, qualifier_omission, direction_reversal, scope_extrapolation, superseded_evidence, wrong_source, or other: name;
- a severity: high (could change diagnosis, treatment, or testing decisions), medium (could mislead interpretation or counselling), or low (precision or attribution only);
- a corrected value.

Clean controls matter. Call a claim Supported when it is supported, and don't hunt for faults.

## Part 1: claims.jsonl (25 claims)

Each line has a gene, a column, the claim text, and its cited sources (url, accessed date, and a note on where in the source the claim comes from). The columns are:
- **phenotype:** the nerve-damage pattern (demyelinating, axonal, intermediate, motor-predominant, or sensory-predominant), usually from the GeneReviews CMT overview tables.
- **therapy_programs:** gene- or subtype-specific drug, biologic, or gene-therapy trials on ClinicalTrials.gov. "None found as of 2026-10-13" means the cited searches found none. Rehabilitation, device, biomarker, and natural-history studies, and trials that enrol broad CMT types, are deliberately left out. A trial first posted after 2026-10-13 doesn't make the claim wrong.
- **plain_note:** a plain-language sentence, usually citing a ClinGen gene-disease validity report. If a report page won't render, ClinGen's download at https://search.clinicalgenome.org/kb/gene-validity/download has the rating, inheritance, and disease.

Split each claim into atomic claims (inheritance, phenotype, subtype name, rating, and so on), and label each one.

## Part 2: families.jsonl (59 genes)

Each gene has `families_reported` and `families_overlap`, built from the cited PMIDs under this rule:
- Count only from the title and abstract.
- `families_reported` is the largest single-paper count of unrelated families, or of unrelated probands or patients from an unrelated cohort. Another paper's count is added only when overlap is ruled out, either by an explicit statement (for example, "previously unreported" or "additional unrelated families") or by clearly different populations with no shared authors. One patient counts as one family.
- Only families with the CMT-spectrum disease in `reported_disease` count. Families with a different disease caused by the same gene don't.
- The count is blank when no abstract states a countable number.
- `families_overlap` is one of: single paper, no sign of overlap, overlap possible, overlap stated, or distinct stated.

Fetch the abstracts from NCBI E-utilities (efetch, db=pubmed, retmode=xml), batching IDs. Rate the count and the overlap category separately for each gene, and quote the abstract words you relied on (under 25 words).

## Outputs (write all three)

- **claims-results.jsonl:** one line per atomic claim, with fields id, gene, column, atomic_claim, source_url, claim_grounding, failure_mode, severity, evidence_quote, rationale, and corrected_claim.
- **families-results.jsonl:** two lines per gene, one with field "count" and one with field "overlap". Each line has id, gene, field, value_rated, claim_grounding, failure_mode, severity, evidence_quote, rationale, and corrected_value.
- **summary.md:** counts by label for each part, the support rate with numerator and denominator, and every item that isn't Supported, one line each.

Your final message should be the summary.md text.
