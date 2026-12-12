# Two-rater record: family counts (December 8–12, 2026)

On December 7, 2026, a PubMed search for later reports changed the family counts of 22 genes on the additional list (`families.jsonl`). Two raters then checked all 44 values (22 counts and 22 overlap labels) against the cited abstracts, using the same brief (`rater-brief.md`) and Bryan Tegomoh's clinical evidence grounding framework:

- **Rater 1:** Claude Sonnet, December 8 (`rater1-families-results.jsonl`, `rater1-summary.md`).
- **Rater 2:** OpenAI's Codex, December 12, run blind in a clean folder holding only the brief and the 22 rows (`rater2-families-results.jsonl`, `rater2-summary.md`).

## What they found

| | Rater 1 | Rater 2 |
|---|---|---|
| Supported | 41 | 16 |
| Partially supported | 3 | 22 |
| Unsupported | 0 | 6 |
| Support rate | 41/44 (93%) | 16/44 (36%) |

The raters gave the same value on 17 of the 44 items.

Most of the split comes from one clause of the brief: another paper's families are added when overlap is ruled out "by clearly different populations with no shared authors." Rater 1 added a later report whose abstract called its variant novel. Rater 2 didn't, holding that "variant novelty establishes variant novelty, not family non-overlap," and added a report only when the abstract named a different population or called its families new. On that reading it proposed lower counts for 15 genes.

Rater 2 also found errors that hold under either reading:
- hedged gene links counted in HARS1, DRP2, and DCTN1;
- spastic paraparesis families counted for TECPR2, which rater 1 also caught;
- reused pedigrees that make TFG's overlap stated, not absent.

## How the disputes were settled

The counting rule is now written out in the README ([issue #32](https://github.com/dknauss/cmt-gene-table/issues/32)). A later paper's families are added only when its abstract:

1. says the families are new, additional, or previously unreported;
2. reports a variant it calls novel or new, whoever the authors are; or
3. names a population that no earlier counted abstract names, and shares no authors with them.

Test 2 is where this rule parts from rater 2's reading. A family carrying a variant never reported before can't be one of the families already reported, so novelty of the variant does rule out overlap with the earlier papers. Errors that hold under any reading were fixed ([issue #33](https://github.com/dknauss/cmt-gene-table/issues/33)).

Every value where the dataset, a rater, or the final value differs:

| Gene | Field | Dec 7 | Rater 1 | Rater 2 | Final | Why |
|---|---|---|---|---|---|---|
| CNTNAP1 | count | 13 | 11 | 8 | **13** | Same total, different families. Out: PMID 29882456 (no variant called new; one family shares p.Arg388Pro with 27668699) and 35058287 (no new variant or population). In: 28374019, which shares authors with 27818385 but states three novel mutations (test 2). |
| COX6A1 | count | 3 | 3 | 2 | **3** | PMID 41044399 calls its variant novel (test 2). |
| COX6A1 | overlap | distinct stated | distinct stated | no sign of overlap | **distinct stated** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| DCTN1 | count | 6 | 6 | 4 | **5** | PMID 34615428 hedges ("suggested that this mutation is pathogenic"), so its family is dropped. PMID 32023010 states two novel mutations, one in a dHMN patient (test 2). |
| DNMT1 | count | 15 | 15 | 13 | **15** | PMIDs 27277422 and 37199681 call their variants previously unreported and novel (test 2). |
| DNMT1 | overlap | distinct stated | distinct stated | no sign of overlap | **distinct stated** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| DRP2 | count | 9 | 9 | 8 | **8** | PMID 26227883 hedges ("potentially represents a novel genetic cause"), so its patient is dropped. |
| DRP2 | overlap | overlap possible | overlap possible | no sign of overlap | **no sign of overlap** | With 26227883 dropped, the counted Spanish and Iranian reports share no authors and the Iranian deletion is novel. |
| HARS1 | count | 6 | 6 | 4 | **5** | PMID 22930593 hedges ("suggest that HARS is the fifth ARS locus"), so its patient is dropped. PMID 39352000 calls its variant novel (test 2). |
| HARS1 | overlap | distinct stated | distinct stated | no sign of overlap | **distinct stated** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| MPV17 | count | 7 | 8 | 4 | **8** | PMID 42924061 reports four probands, so four families. Choi's 2015 variant is novel (test 2) and Baumann's 2019 families are stated as additional (test 1). The Jordanian and Turkish single cases meet no test and are dropped. |
| NDRG1 | count | 10 | 10 | 7 | **10** | Each added family has a variant called novel or a population named (Roma, Chinese, Turkish, French non-Gypsy) (tests 2 and 3). |
| NDRG1 | overlap | no sign of overlap | no sign of overlap | overlap possible | **no sign of overlap** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| PDXK | count | 4 | 4 | 2 | **4** | PMIDs 32522499 and 41888341 call their variants novel (test 2); shared authors don't block test 2. |
| PDXK | overlap | distinct stated | distinct stated | overlap possible | **distinct stated** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| PIGG | count | 7 | 7 | 6 | **7** | PMID 43023633 calls its variant novel (test 2). |
| POLR3B | count | 10 | 10 | 6 | **10** | PMID 35482004 states novel de novo mutations in Japan, 34666706 calls itself the second report on POLR3B-related CMT, and 37776383 reports novel variants (tests 1 to 3). PMID 35395209 is the 2021 paper's erratum and was never counted. |
| POLR3B | overlap | distinct stated | distinct stated | overlap stated | **distinct stated** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| PRDM12 | count | 12 | 12 | 11 | **12** | PMID 38685849 calls its mutation novel (test 2). |
| PRDM12 | overlap | distinct stated | distinct stated | no sign of overlap | **distinct stated** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| PRPS1 | count | 8 | 8 | 4 | **8** | Each added family or patient has a variant called novel or new (test 2); shared authors don't block test 2. |
| PRPS1 | overlap | distinct stated | distinct stated | overlap possible | **distinct stated** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| SLC12A6 | count | 13 | 13 | 6 | **13** | Ando 2022 reports novel likely pathogenic variants in Japanese families (tests 2 and 3; at least four families), Shi 2021 names a Chinese patient (test 3), and Løseth 2023 sets its late-onset dominant families apart from the earlier de novo case reports (test 1). |
| SLC12A6 | overlap | no sign of overlap | no sign of overlap | overlap possible | **no sign of overlap** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| SLC5A6 | count | 7 | 7 | 5 | **7** | PMID 40396389 reports novel mutations in a Korean cohort (tests 2 and 3). |
| SLC5A6 | overlap | distinct stated | distinct stated | overlap possible | **distinct stated** | Under the written rule, a variant called novel counts as distinctness stated (test 2). |
| TECPR2 | count | 21 | 20 | 20 | **20** | PMID 23176824 labels the Bukharian families hereditary spastic paraparesis, so they don't count. Both raters agree. |
| TFG | overlap | no sign of overlap | no sign of overlap | overlap stated | **overlap stated** | PMIDs 22883144 and 31111683 re-present families from earlier reports. The count of 12 is unchanged. |

The final values match rater 1 on 38 of 44 items and rater 2 on 20. Six values changed: four counts went down (DCTN1, DRP2, HARS1, TECPR2), one went up (MPV17), and two overlap labels changed (DRP2, TFG). CNTNAP1 keeps 13 but counts different families.

Rater 2's counts are the strict lower bound. A reader who rejects test 2 can use them, gene by gene, from `rater2-families-results.jsonl`.

## Limits

- The settlement was drafted by Claude (Opus), from the same company as rater 1 and the model that drafted the counts. The final values sit closer to rater 1, so the strict counts are kept in full beside them. Dan Knauss asked for this rule to be adopted and reviews it before it is merged.
- Both raters read titles and abstracts only, as the brief required.
- Neither rater has rated the final values.
