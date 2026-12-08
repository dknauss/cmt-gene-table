# Independent rater brief: family counts (December 8, 2026)

You are an outside rater checking a public dataset's claims against their cited sources. Work only in this folder. Write your outputs here and nowhere else. Judge only from the sources: there are no drafts or notes for you to see. Don't send any personal details to any website, and use a generic User-Agent. Don't try to get around CAPTCHAs or logins. Mark those sources Not assessable.

The dataset is the Open CMT Gene Table, which lists genes that cause Charcot-Marie-Tooth disease (CMT) and related inherited neuropathies. This file covers 22 genes on its separate list of additional genes, whose family counts changed after a PubMed search for later reports.

## Method

The method is Bryan Tegomoh's clinical evidence grounding framework: https://github.com/BryanTegomoh/citation-audit/blob/main/docs/clinical-evidence-grounding-framework.md

Use these labels:
- **Supported:** the source directly supports the claim as written.
- **Partially supported:** the source supports the broad idea but not the exact wording, scope, or number.
- **Unsupported:** the source is real but doesn't support the claim.
- **Not assessable:** you can't reach or read the source.

For each Partially supported or Unsupported claim, give:
- a failure mode: denominator_shift, cross_paper_conflation, intervention_misattribution, secondary_source_overreach, qualifier_omission, direction_reversal, scope_extrapolation, superseded_evidence, wrong_source, or other: name;
- a severity: high (could change diagnosis, treatment, or testing decisions), medium (could mislead interpretation or counselling), or low (precision or wording);
- a corrected value.

Clean controls matter. Call a claim Supported when it is supported, and don't hunt for faults.

## families.jsonl (22 genes)

Each gene has `families_reported` and `families_overlap`, built from the cited PMIDs under this rule:
- Count only from the title and abstract.
- `families_reported` is the largest single-paper count of unrelated families, or of unrelated probands or patients from an unrelated cohort. Another paper's count is added only when overlap is ruled out, either by an explicit statement (for example, "previously unreported" or "additional unrelated families") or by clearly different populations with no shared authors. One patient counts as one family.
- Only families with the CMT-spectrum disease in `reported_disease` count. Families with a different disease caused by the same gene don't. CMT-spectrum means CMT, HMSN, distal hereditary motor neuropathy (including distal SMA), HSN or HSAN, congenital hypomyelinating neuropathy, or giant axonal neuropathy. A hereditary axonal sensorimotor neuropathy or polyneuropathy counts when it is the main disease, not one feature of a syndrome. Reports labelled ALS, motor neuron disease, proximal SMA, myopathy, encephalopathy, or deafness alone don't count.
- A paper counts only if its title or abstract states the gene link without hedging. A count one abstract gives for another paper's families doesn't count again.
- The count is blank when no abstract states a countable number.
- `families_overlap` is one of: single paper, no sign of overlap, overlap possible, overlap stated, or distinct stated.

Fetch the abstracts from NCBI E-utilities (efetch, db=pubmed, retmode=xml), batching IDs. Rate the count and the overlap category separately for each gene, and quote the abstract words you relied on (under 25 words). When you propose a different count, list which PMIDs and how many families each contributes.

## Outputs (write both)

- **families-results.jsonl:** two lines per gene, one with field "count" and one with field "overlap". Each line has id, gene, field, value_rated, claim_grounding, failure_mode, severity, evidence_quote, rationale, and corrected_value.
- **summary.md:** counts by label, the support rate with numerator and denominator, and every item that isn't Supported, one line each with the proposed value.

Your final message should be the summary.md text.
