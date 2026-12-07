Audit completed on 7 December 2026 using [Bryan Tegomoh’s clinical evidence grounding framework](https://github.com/BryanTegomoh/citation-audit/blob/main/docs/clinical-evidence-grounding-framework.md). The 25 claims yielded 67 atomic claims; 59 genes yielded 118 family-field ratings. All 79 cited PubMed records were retrieved through batched NCBI E-utilities XML.

| Part | Supported | Partially supported | Unsupported | Not assessable | Support rate, all items |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1: atomic claims | 60 | 0 | 0 | 7 | 60/67 (89.55%) |
| 2: family fields | 113 | 4 | 1 | 0 | 113/118 (95.76%) |

Among assessable items, support was 60/60 (100%) for Part 1 and 113/118 (95.76%) for Part 2. Family counts were Supported for 54/59 genes (91.53%); overlap categories were Supported for 59/59 (100%). No high-severity errors were identified.

Every item rated other than Supported:

- `DNM2-phenotype-pattern` — Not assessable: DNM2-associated neuropathy is intermediate. The [cited GeneReviews page](https://www.ncbi.nlm.nih.gov/books/NBK1358/) returned a CAPTCHA; no correction was assigned.
- `YARS1-phenotype-pattern` — Not assessable: YARS1-associated neuropathy is intermediate. The [cited GeneReviews page](https://www.ncbi.nlm.nih.gov/books/NBK1358/) returned a CAPTCHA; no correction was assigned.
- `ELP1-phenotype-pattern` — Not assessable: ELP1-associated neuropathy is sensory-predominant. The [cited GeneReviews page](https://www.ncbi.nlm.nih.gov/books/NBK1358/) returned a CAPTCHA; no correction was assigned.
- `SPTLC1-phenotype-pattern` — Not assessable: SPTLC1-associated neuropathy is sensory-predominant. The [cited GeneReviews page](https://www.ncbi.nlm.nih.gov/books/NBK1390/) returned a CAPTCHA; no correction was assigned.
- `LITAF-phenotype-pattern` — Not assessable: LITAF-associated neuropathy is demyelinating. The [cited GeneReviews page](https://www.ncbi.nlm.nih.gov/books/NBK1358/) returned a CAPTCHA; no correction was assigned.
- `ITPR3-phenotype-pattern` — Not assessable: ITPR3-associated neuropathy is demyelinating. The [cited GeneReviews page](https://www.ncbi.nlm.nih.gov/books/NBK1358/) returned a CAPTCHA; no correction was assigned.
- `INF2-phenotype-pattern` — Not assessable: INF2-associated neuropathy is intermediate. The [cited GeneReviews page](https://www.ncbi.nlm.nih.gov/books/NBK1358/) returned a CAPTCHA; no correction was assigned.
- `CNTNAP1-families-count` — Partially supported; qualifier_omission, medium severity. 6 → 8 families: two earlier families plus six explicitly additional families under the stated addition rule. [PMID 27818385](https://pubmed.ncbi.nlm.nih.gov/27818385/), [PMID 29511323](https://pubmed.ncbi.nlm.nih.gov/29511323/).
- `KARS1-families-count` — Unsupported; other:abstract_count_omission, medium severity. blank → 1 family: the abstract explicitly identifies a single CMT patient. [PMID 20920668](https://pubmed.ncbi.nlm.nih.gov/20920668/).
- `PNKP-families-count` — Partially supported; other:undercount, medium severity. 5 → 6 families: the original family plus five unrelated new CMT2 subjects. [PMID 30039206](https://pubmed.ncbi.nlm.nih.gov/30039206/).
- `POLR3B-families-count` — Partially supported; cross_paper_conflation, medium severity. 8 → 6 families: the two later Japanese patients are not established as unrelated or disjoint from the earlier six; the linked erratum adds no cohort. [PMID 33417887](https://pubmed.ncbi.nlm.nih.gov/33417887/), [PMID 35482004](https://pubmed.ncbi.nlm.nih.gov/35482004/).
- `TECPR2-families-count` — Partially supported; other:undercount, medium severity. 5 → 6 families: three original families plus three explicitly additional unrelated families. [PMID 23176824](https://pubmed.ncbi.nlm.nih.gov/23176824/), [PMID 26542466](https://pubmed.ncbi.nlm.nih.gov/26542466/).

Counts use titles and abstracts only, with author lists and linked-record metadata used for overlap checks. An accessible record without an abstract contributes no unstated count. For SARS1, “single paper” denotes the sole countable family series; its cited abstractless comment supplies no numerical count. Therapy searches used the 13 October 2026 cutoff and the brief’s exclusions.
