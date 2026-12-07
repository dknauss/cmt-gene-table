# Claim-Grounding Self-Audit, December 7, 2026

This was a first-pass check of whether the table's hand-checked values say what their cited sources say. It used the labels and severity scale from Bryan Tegomoh's [clinical evidence grounding framework](https://github.com/BryanTegomoh/citation-audit/blob/main/docs/clinical-evidence-grounding-framework.md) (MIT licence). None of his code was run. This is a self-audit, not an independent review: the rater was an AI model (Claude Sonnet) checking values that were partly drafted with AI help. It ran in a separate session that saw only the claims and their sources, not the drafts or the notes on how they were written. Dan Knauss decides the disputed items.

## What Was Checked

- **Table claims.** These are 25 values drawn at random (seed 20261207) from `data/hand-checked-sources.csv`: 9 `phenotype`, 8 `therapy_programs`, and 8 `plain_note`. The rater split them into 50 atomic claims. The input is `sample.jsonl`, and the ratings are in `results.jsonl`.
- **Family counts.** All 59 genes' draft `families_reported` and `families_overlap` values were rated against the PubMed abstracts: first 10 drawn at random (same seed, 5 with several papers and 5 with one), then the other 49. The inputs are `families-sample.jsonl` and `families-rest.jsonl`, and the ratings are in `families-results.jsonl` and `families-rest-results.jsonl`.

## Results

**Table claims.** Of 50 atomic claims, 37 were Supported, 1 Partially supported, 0 Unsupported, and 12 Not assessable. The support rate is 37 of 38 assessable claims, and there were no high-severity problems.
- All 12 claims that couldn't be assessed cite GeneReviews, whose NCBI pages returned a CAPTCHA to the rater: six phenotype values (DNM2, YARS1, and INF2 intermediate; LITAF demyelinating; ELP1 and SPTLC1 sensory-predominant) and six details in plain-language notes (ITPR3, HSPB1, RAB7A twice, SCN11A, and EGR2). A person needs to check them.
- The partly supported claim is DNM2 `therapy_programs`, "none found". DYN101, an antisense drug aimed at DNM2, was trialled only in centronuclear myopathy (NCT04033159, terminated; NCT04743557, withdrawn), so the value is right for CMT. A note could say so. Low severity.
- All 10 ClinGen ratings, inheritance values, and disease labels in the sampled notes match ClinGen's download. The five sampled "none found" trial values held when the ClinicalTrials.gov searches were re-run, and the two named trials match their records.

**Family counts.** There were 118 judgements, a count and an overlap category for each of 59 genes: 110 Supported, 7 Partially supported, and 1 Unsupported, all low severity. Every overlap category was upheld except SARS1's. Changes made:
- **TECPR2:** 3 to 5. The 2016 paper reports patients from unrelated families as additional to the 2012 families.
- **HARS1:** 4 to 5. The 2015 paper's families are stated as new, so the 2013 patient is added.
- **POLR3B:** 6 to 8. Two de novo patients from a 2022 Japanese cohort, with no shared authors, are added. Cohort patients are treated the same way for LRP12.
- **TRIM2:** blank to 1. One patient, counted as one family, the same way as VRK1.
- **CNTNAP1:** 8 to 6. The draft had added two families from 2016–2017 because the 2018 paper calls its patients additional, but that doesn't rule out overlap with the earlier families.
- **SARS1:** overlap category "no sign of overlap" to "single paper". The second PMID is a letter with no abstract.

**Not changed, against the rater:** DCTN1 stays blank. The eight families the rater would count have Perry syndrome, not the neuropathy. GNE stays blank, because its six "independent" patients have distal myopathy. Borderline and left as they are: KARS1 and DHX9 (patients, not stated as unrelated), PNKP (5, or 6 with the original family), and SOD1 (1; the Japanese cohort's 17 patients aren't stated as unrelated).

## Credit

The method is [Bryan Tegomoh](https://github.com/BryanTegomoh)'s. The four support labels, the three severity levels, the failure-mode names, the claim-by-claim split, and the use of clean controls all come from his [citation-audit](https://github.com/BryanTegomoh/citation-audit) repository (MIT licence). Any mistakes in applying them here are ours. The family counts answer a problem Sameer Malik describes as evidence circularity: one early report, repeated across papers and databases, starts to look like several independent confirmations.
