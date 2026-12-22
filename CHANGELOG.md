# Changelog

## 2026-12-21 (Current Release Named Everywhere)

- `CITATION.cff` now names v2026.12 (released December 6, DOI 10.5281/zenodo.24907395), the commit its files were built from, and both DOIs. v2026.12 went to Zenodo directly, with no GitHub release, so GitHub’s citation and the data page had still said v2026.11.1 (#43).
- The data page shows the current release and its DOI, and labels its own build separately (“v2026.12 + later edits”). The publish workflow reads the release from `CITATION.cff` in place of the latest tag.
- The README says v2026.12 has no GitHub release and adds the `commit` line and version DOI to the publishing steps.

## 2026-12-21 (Search: Ratings, Older Names, and the Additional Genes)

A reader reported five search problems on December 21 (#40 to #44). The search rules now live in one file, `site/gene-search.js`, which the data page builds in and cmt.blog's filter copies, so the same search follows the same rules on both pages. cmt-blog-site's CI checks that its copy matches this repository's main branch (`tools/check-search-copy.py` does the same locally), and the `validate` workflow runs the new tests in `tests/gene-search.test.mjs`.

- The data page finds ratings, plain-language notes, and trials (Definitive finds every Definitive row), and has Rating, Inheritance, and “Has trials” filters (#40).
- A search that also matches the additional-genes list says so under the search box and in the row count, with a link that shows those genes. CMT4D now leads to NDRG1 (#41).
- Spaces, hyphens, and punctuation are ignored, and a subtype typed in pieces counts as one word: CMT 1A, CMT-1A, and cmt1a give the same rows, and “CMT 1A definitive” needs CMT1A. Long and older names work: Charcot-Marie-Tooth, hereditary motor and sensory neuropathy, HMSN I to CMT1, HMSN III and Dejerine-Sottas to DSS, HSAN III to HSAN3, CMT II KK to CMT2KK, DI-CMT to CMTDI, and CMT1X to CMTX1 (#42).
- AD, AR, and XL, and “autosomal recessive” and the like, match the inheritance column only. Duplication and deletion find PMP22's CMT1A and HNPP rows.
- A search matches from the start of a word, so SORD finds SORD and not the middle of “disorder.”
- When the Rating or other menus hide rows the search found, the page says so in place of “may not be curated.”

## 2026-12-16 (REUSE Licensing Metadata)

- Every file’s licence and copyright are now listed in `REUSE.toml`, with the licence texts in `LICENSES/` (MIT, CC BY 4.0, and CC0 for the files copied from ClinGen). A new `REUSE` workflow checks this on every change, and the README shows its result. No licence has changed.

## 2026-12-16 (Open Science Badges and Archive Checks)

- The README and the Pages site claim the Center for Open Science’s Open Data and Open Materials badges by disclosure, with the statement in a new “Open Science Badges” section. No outside reviewer has checked the claim.
- Software Heritage now archives the source code, and the README links the archive.
- A new `validate` workflow builds the downloads and checks them against `datapackage.json` on every change to the data, and a new `fair-software` workflow checks the repository against the fair-software.eu recommendations. The README shows both results as badges.

## 2026-12-12 (Wording: Individually Sourced Values)

- The columns and values formerly called “hand-checked” are now called “individually sourced”: each value has its own row with a source URL, access date, and note. Only a random sample of 25 values was audited (December 7), so the new name makes no claim that every value was checked.
- Renamed `data/hand-checked-sources.csv` to `data/value-sources.csv`. The contents are unchanged except for a few notes reworded. `tools/merge.py`, `tools/fetch-ictrp.py`, `tools/manifest.py`, `tools/build-exports.py`, the README, the citation files, and the audits now use the new name.
- Reworded earlier entries and the comments in the tools and the monthly job to say who or what does each step, in place of the vaguer older phrases.
- Releases before this one use the old file name.

## 2026-12-12 (Additional Genes: Second Rating of the Family Counts)

- Two raters checked the 22 family counts changed on December 7, Claude Sonnet and then OpenAI's Codex blind. They split on when a later report's families may be added. The README now writes the rule out: a later report's families are added when its abstract calls them new or additional, calls their variant novel, or names a population no earlier counted abstract names, with no shared authors. `audits/2026-12-08/two-rater-record.md` gives both raters' values and how each dispute was settled (#32).
- Fixed errors that hold under either reading (#33): DCTN1 6 to 5, DRP2 9 to 8, and HARS1 6 to 5, each dropping a report that hedges the gene link; TECPR2 21 to 20, dropping three families labelled hereditary spastic paraparesis; and MPV17 7 to 8, counting a 2026 report's four probands as four families and dropping two single cases that meet no test. CNTNAP1 stays at 13 with different families counted. TFG's overlap is now "overlap stated," and DRP2's "no sign of overlap."
- `data/candidate-paper-counts.csv` now gives three families for PMID 26542466, two for 39567938 (TECPR2), four for 42924061 (MPV17), and two for 29882456 (CNTNAP1), as their abstracts state.

## 2026-12-11 (Additional Genes: AKAP6 Removed)

- AKAP6 is removed from `data/candidate-genes.csv` and `data/candidate-paper-counts.csv`. It was added without meeting the screen: none of the three neuropathy panels rates it Green or Amber. The list now has 58 genes. The December 7 audit covered all 59 genes listed at the time.

## 2026-12-07 (Trials: EN001 in CMT1E)

- NCT06218134, a three-patient Samsung Medical Center study of ENCell's EN001 in CMT1E, completed in October 2024, is now listed in `other_condition_trials` on the PMP22 CMT1A row, next to ENCell's two CMT1A trials. CMT1E comes from PMP22 point mutations and falls under neither PMP22 curation, so it isn't counted as a CMT1A trial. No results are posted, and PubMed has no paper on it.
- The note on NCT05333406, ENCell's CMT1A phase 1 trial, now cites its published results (Kim et al., Orphanet J Rare Dis 2026, PMID 43099608).

## 2026-12-07 (Trials: WHO ICTRP Added as a Second Source)

- The trial columns came from ClinicalTrials.gov alone, which misses trials registered only in other countries' registries. The same gene and condition searches were run on December 7 in the WHO International Clinical Trials Registry Platform (ICTRP), which gathers records from ChiCTR, jRCT and UMIN, CRIS, CTRI, ANZCTR, the EU registers, ISRCTN, and others. Results were checked against ClinicalTrials.gov by secondary ID and by drug, sponsor, and date.
- Seven trials with no ClinicalTrials.gov record were added, each linked to its own registry. PMP22 (CMT1A) gains six: ascorbic acid in CMT-TRIAAL (Italy) and CMT-TRAUK (UK), ascorbic acid in Kyoto and Chiba (Japan), and vitamin C and botulinum toxin in children at Westmead (Australia). SPTLC1 and SPTLC2 (HSN1) gain an L-serine trial at Concord (Australia). All are older studies; none is current.
- Not added: an earlier Carlo Besta registration (EudraCT 2004-004501-24) that is probably superseded by CMT-TRIAAL's. The Korean EN001 record KCT0009212 is a twin of NCT06218134, a Samsung Medical Center study in CMT1E that the October search missed. It isn't added here, because CMT1E falls outside both PMP22 curations in this table.
- The ICTRP found nothing for the 61 "none found" values. Their notes now say both searches were run and give both dates.
- `tools/fetch-ictrp.py` repeats the ICTRP search and lists records with no NCT number, to be compared one at a time with ClinicalTrials.gov. The README explains what the ICTRP search covers and what it misses.

## 2026-12-07 (Additional Genes: Later Family Reports for the Other 42 Genes)

- PubMed was searched for later reports on the 42 genes not yet searched, plus DRP2 again, under the same rule as the earlier searches. A hereditary axonal sensorimotor neuropathy or polyneuropathy counts as CMT when it is the main disease, not one feature of a syndrome, and a title that states the gene link counts.
- Changes: CNTNAP1 8 to 13, COX6A1 2 to 3, DCTN1 blank to 6, DNMT1 4 to 15, DRP2 8 to 9, HARS1 5 to 6, HK1 blank to 4, LMNA 3 to 25, MPV17 2 to 7, NDRG1 blank to 10, PDXK 2 to 4, PIGG 6 to 7, POLR3A 8 to 9, POLR3B 8 to 10, PRDM12 11 to 12, PRPS1 2 to 8, RCC1 12 to 18, SCN9A 2 to 7, SLC12A6 3 to 13, SLC5A6 3 to 7, TECPR2 5 to 21, and TFG 4 to 12. The new PMIDs are cited in `more_pmids` and have rows in `data/candidate-paper-counts.csv`.
- Searched and unchanged: ARHGAP19, CFAP276, COX18, DARS2, DHX9, GBF1, GNE, JAG1, KIF1A, LRP12, MT-TV, MYO9B, PCK2, PNKP, RTN2, SARS1, SPG11, SPTAN1, SURF1, and VWA1. Each `families_note` records the search.
- All 59 genes have now been searched. 56 have a count; CFAP276, DHX9, and GNE stay blank. Seven genes stand at one family, 17 at two or fewer, and 16 at ten or more. Neither rater has checked these additions.

## 2026-12-07 (Additional Genes: Later Family Reports for the Other Single-Family Genes)

- PubMed was searched (gene symbol in title or abstract, with neuropathy terms) for the 12 genes still counted at one family. A later report counts only if its abstract labels the patients with the row's disease or plainly as CMT or distal hereditary motor neuropathy (including distal SMA), and states the link without hedging. Reports labelled ALS, motor neuron disease, proximal SMA, myopathy, encephalopathy, or deafness alone aren't counted, and neither is a count one abstract gives for another paper's families.
- Changes: SIGMAR1 1 to 21 (seven Jerash families in Jordan that share a founder variant, plus 14 from other countries), VRK1 1 to 20 (eight in a 2026 Chinese cohort, plus families from Brazil, Israel, Lebanon, Spain, and Australia), AIFM1 1 to 6, and BAG3, EMILIN1, and REEP1 1 to 2. The new PMIDs are cited in `more_pmids` and have rows in `data/candidate-paper-counts.csv`.
- Searched and left at one: AKAP6, DCAF8, and DGAT2 (no later report), CCT5 (a different phenotype with a possibly pathogenic variant), UBA5 (epilepsy and hypomyelination), and SOD1 (a report that says only that the variant may be linked). Each `families_note` now records the search.
- Seven genes now stand at one family, and eight at ten or more. These counts come from a full search, while most others still come from the papers first cited, so they aren't directly comparable. Neither rater has checked them.

## 2026-12-07 (Additional Genes: Later Family Reports)

- Four genes counted at one family had later reports the table didn't cite. A PubMed search turned up one more family or patient for each: DHTKD1 (2021), NAGLU (2023), and VCP (2020) go from 1 to 2, and TRIM2 goes from 1 to 4 (one patient in 2015 and two in 2020). Each later report presents its patients as new, so all four are marked "distinct stated." The new PMIDs are cited in `more_pmids` and have rows in `data/candidate-paper-counts.csv`.
- Not counted: a 2019 DHTKD1 pedigree whose authors found the variant didn't fit CMT2Q, a 2024 DHTKD1 letter with no abstract, and a 2019 KARS1 patient with a severe neurological disease rather than CMT.
- DRP2 goes from 7 to 8. The man reported in 2015 now counts as one family, as one patient does elsewhere in the table, and the 2024 Spanish report shares no authors with his. Its paper row, and TRIM2's 2013 row, now give one family instead of "not stated."
- 13 genes now stand at one family, down from 17. Of those 13, only KARS1 was searched for later reports.

## 2026-12-07 (Additional Genes: Family Counts, Second Rater)

- OpenAI's Codex rated the same 25 table claims and 118 family judgements blind, as a second rater from another company. The two raters agreed on 17 of the 18 claims both could assess and on 111 of the 118 family judgements. Codex upheld every overlap category and the blank DCTN1 and GNE counts. Its ratings, the brief it worked from, and a script comparing the two raters are in `audits/2026-12-07/`.
- KARS1 changes from blank to 1: the abstract names one patient with CMT who carries both damaging variants. CNTNAP1 changes back from 6 to 8: the 2018 paper's patients are stated as additional to those described before, so the first rating's change was a mistake. `data/candidate-paper-counts.csv` now gives KARS1's paper one family. POLR3B, TECPR2, and PNKP stay as they were; the audit README gives the reasons.
- 53 of 59 genes now have a count.
- Codex found five of the six plain-language details the first rater couldn't check (GeneReviews returned a CAPTCHA) in the ClinGen reports those notes also cite. Seven phenotype values still need checking against GeneReviews by a person.

## 2026-12-07 (Additional Genes: Family Counts, Draft)

- Three new columns in `data/candidate-genes.csv` count unrelated families rather than papers, so that several reports of one family don't read as several confirmations. `families_reported` is the cautious count, blank when no cited abstract states one. `families_overlap` says whether the papers could share families, and `families_note` says how the count was reached. A new `data/candidate-paper-counts.csv` gives each of the 79 cited PubMed records' count with the abstract phrase it comes from.
- 52 of 59 genes have a count, and 7 have none stated in their abstracts (CFAP276, DCTN1, DHX9, GNE, HK1, KARS1, NDRG1). Six could share families across papers or are stated to: CFAP276, CNTNAP1, DRP2, LRP12, NDRG1, and POLR3B. One cited POLR3B PMID (35395209) is the erratum to the other, not a second report.
- Counts come from abstracts only. A self-audit rated every count (see `audits/2026-12-07/`). It changed TECPR2 from 3 to 5, HARS1 from 4 to 5, POLR3B from 6 to 8, and TRIM2 from blank to 1. It changed CNTNAP1 from 8 to 6, because overlap between its 2018 and earlier families isn't ruled out. DCTN1 and GNE stay blank: their counted families have Perry syndrome and GNE myopathy, not the neuropathy. Where an evidence note gives a family count that its abstract doesn't, as for DCTN1 and NDRG1, the count comes from the full text, so `families_reported` stays blank. The evidence notes are unchanged.

## 2026-12-07 (Source Versions)

- New `data/source-versions.csv` records, for each automated source, the version the source reports, the date the build downloaded it, and how many records it gave. The fetch scripts write a row only when they actually download a source, so a cached file never gets a new date. Monarch's row is written only when every lookup came from that run. ClinGen's download is generated on request, so its row gives the newest CMT panel classification date instead of a version. ClinGen's report pages give no version, so their row records a hash of what was read from them. A row changes only when its source does, so an unchanged month leaves the file as it was.
- The file ships in `dist/`, in the Data Package as a fourth resource, and with each release, so Zenodo archives it.
- Values not saved before today are marked "not recorded." The PanelApp versions (panel 846 v8.38, panel 3070 v3.7) come from the `panelapp` values, and the November 23 dates come from that refresh. No table rows changed.

## 2026-12-04 (Additional Genes: MT-TV and SURF1 Scope Confirmed)

- MT-TV and SURF1 change from `scope unresolved` to `includes neuropathy`. Asked whether ClinGen's lumped mitochondrial disease curations cover the CMT forms, Shamima Rahman (UCL) answered a provisional yes on December 3, and Elizabeth McCormick, who coordinates the Mitochondrial Diseases panel, confirmed on December 4 that the panel sees the CMT phenotypes as part of the primary mitochondrial disease spectrum. That covers CMTMA1 (m.1661A>G, OMIM:500013) for MT-TV, Definitive, 2023-04-03, and CMT4K (OMIM:616684) for SURF1, Definitive, 2024-10-17, which the 2019 Leigh syndrome curation had excluded. Both genes stay on this list; the main table follows the CMT panel only.
- No gene is now marked `scope unresolved`.

## 2026-11-23 (Stable Name Order and Refresh)

- `tools/build-subtypes.py` now sorts Monarch's terms by Mondo ID before building each gene's lists. Monarch returns them in no fixed order, so subtype names, Mondo IDs, OMIM IDs, and notes changed order between runs; two builds from separate fetches now produce identical files. This reorders names in about a dozen rows once (for example, GARS1 now reads "dHMN5A; CMT2D").
- Refreshed from Monarch and PanelApp. Monarch now gives a causal, not just correlated, link for CMT2M (DNM2), CMT5 (MFN2), and CMT2B5 (NEFL), so they move from "Older or unverified" to "Other names, not rated here." GDAP1's correlated-only name is now CMT2H. ATP1A1's note picks up Mondo's new label ("impaired intellectual development"). PanelApp Australia panel 3070 is now v3.7; no gene's rating changed. No ClinGen rating changed.
- README: the monthly refresh completed its first run on November 3, 2026.

## 2026-11-23 (Additional Genes: OMIM Provisional Flags)

- Checked every listed gene's OMIM entry for the "?" that marks a provisional gene-phenotype link. The seven genes already marked provisional (BAG3's dHMN, DCAF8, DHTKD1, KARS1, NAGLU, PNKP, and REEP1) are correct. Two more are provisional in OMIM and are now marked: CCT5 (hereditary sensory neuropathy with spastic paraplegia, OMIM 256840) and SIGMAR1 (distal hereditary motor neuronopathy, autosomal recessive 2, OMIM 605726). No other listed phenotype is provisional.

## 2026-11-21 (Disputed and Refuted Ratings)

- Stated the rule: a gene stays in the main table once ClinGen's CMT expert panel has curated it, whatever the verdict. Disputed and Refuted links are shown as such and sort last when the table is sorted by rating. The README, the web page, and the Excel About sheet now say so. A gene the CMT panel hasn't curated goes on the additional-genes list instead.
- The row count now names the weak ratings: "72 curations covering 70 genes, including 2 rated Disputed" (KIF1B and MED25). The build counts Disputed and Refuted rows each time, so a future Refuted rating will show up in the count. No table rows changed.
- README: explains why NEFL and PMP22 each have two curations.

## 2026-11-20 (Additional Genes: Screen Rebuilt)

- The PanelApp screen was rebuilt from panel 85 v1.513, panel 846 v8.38, and PanelApp Australia panel 3070 v3.5. The 255 Green or Amber genes outside the main table, plus AKAP6, match the 256 genes in the listed and excluded files exactly, and every `panelapp` value matches its panel version. No data changed.

## 2026-11-20 (Additional Genes: Monthly ClinGen Check)

- New `tools/check-candidate-drift.py` compares the listed and excluded genes with ClinGen's current download. It reports a gene that ClinGen's CMT panel now curates, a listed gene whose curations differ from its `clingen_status`, and an excluded gene whose `clingen_curations` is out of date. It changes no files.
- The monthly refresh runs it and opens an issue, or comments on the open one, when anything changed. The list itself is still edited directly.

## 2026-11-20 (Additional Genes: Secondary Fact-Check Notes)

- Evidence notes and citations, each checked against its source: NDRG1 adds the 2024 Bulgarian cohort (15 patients in 11 families, PMID 39201732); HARS1 notes axonal and demyelinating forms; TRIM2 adds the patient-cell and mouse evidence; DCTN1 cites the Perry syndrome paper (PMID 19136952); GNE says the source abstract gives no genotypes and adds a 2024 recessive cohort (PMID 38674419); CNTNAP1 adds the 2018 series (PMID 29511323) for brain hypomyelination.
- MT-TV: the reported disease now uses OMIM's name, Charcot-Marie-Tooth disease, axonal, mitochondrial form 1 (OMIM:500013).

## 2026-11-20 (Additional Genes: ClinGen Coverage No Longer Excludes) — v2026.11.1

- AIFM1 (Cowchock syndrome, CMTX4), PRPS1 (CMTX5), and SPG11 (CMT2X) move from `data/candidate-genes-excluded.csv` into the list, marked `includes neuropathy`. Their ClinGen curations by other panels list these neuropathies among their included OMIM phenotypes, which had kept them out. Under the new framing, the list holds every CMT-spectrum gene outside the main table and shows its ClinGen coverage rather than using it to exclude. Key papers: Rinaldi et al. 2012 (PMID 23217327), Kim et al. 2007 (PMID 17701900), and Montecchiani et al. 2016 (PMID 26556829).
- The list now has 59 genes; 197 screened genes are left out. The `curated` exclusion category is retired. The main table is unchanged.

## 2026-11-20 (Additional Genes: Fact-Check Corrections)

- Renamed the candidate list "Additional Neuropathy Genes Outside the Main Table" and rewrote its introduction. Absence from the main table is not an evidence rating; the list ranges from established associations to preliminary reports. The ClinGen status concerns gene-disease validity only. File names are unchanged.
- New column `clingen_scope` in `data/candidate-genes.csv`. COX6A1 (mitochondrial disease, Strong, 2024-03-18), MPV17 (mitochondrial disease, Definitive, 2022-07-21), and POLR3B (autosomal dominant POLR3B-related disorder, Definitive, 2025-09-03) are now marked as curated for a broader disease whose evidence includes the neuropathy. They stay in this list; the main table still follows the CMT panel only. HARS1 and SCN9A show their other-disease curations as Refuted. PCK2's curation discusses the neuropathy study but does not score it. SPTAN1's dosage-sensitivity assessment is noted as a separate framework. SURF1 and MT-TV are marked unresolved.
- Citations: POLR3B now cites the original 2021 paper (PMID 33417887), with the 2022 erratum (PMID 35395209) in `more_pmids`. LRP12 adds its ALS study (PMID 37339631) and CNTNAP1 an attenuated-phenotype report (PMID 40519116). The page now links every paper in `more_pmids`, so the later studies for BAG3, DRP2, MT-TV, and MYO9B appear beside their claims.
- Evidence notes: PNKP adds five more unrelated Costa Rican people, all with cerebellar signs; MT-TV adds the ClinVar expert panel's October 2023 VUS for m.1661A>G; SLC5A6 is described as responsive to vitamin/cofactor supplementation, naming the combinations used; SLC12A6, MYO9B, and CNTNAP1 are qualified; REEP1 shows HMND12 with its older dHMN5B and DSMA-VB names; VWA1's variant is described as a coding 10-bp duplication; AKAP6 is described as absent from the three panels screened, not from every PanelApp panel.
- `data/candidate-genes-excluded.csv`: `clingen_curations` was split into single characters in 164 rows (AAAS, ABCD1, and others). The new `tools/fill-excluded-curations.py` rebuilds the column from ClinGen's gene-validity download of 2026-11-20, matching by HGNC ID; 58 genes have no curation. No category or reason changed.
- The page states the syndrome rule as the README gives it, which explains why DNMT1 (HSN1E) and TECPR2 (HSAN9) are listed.

## 2026-11-17 (Candidate Genes Not Yet Curated)

- New, separate list: `data/candidate-genes.csv`, 56 genes reported to cause CMT or a related inherited neuropathy (CMT, HMSN, dHMN, HSN or HSAN, and similar) that ClinGen has not curated for that disease. 28 have no ClinGen curation at all; 28 are curated only for another disease. The main table is unchanged: still 72 curations covering 70 genes, and no gene is in both lists.
- How it was built: all 255 genes rated Green or Amber on Genomics England PanelApp panel 85 (v1.513), panel 846 (v8.38), or PanelApp Australia panel 3070 (v3.5) and not in the main table were checked against their reported diseases (PanelApp, Mondo, ClinGen) and against ClinGen's gene-validity download of 2026-11-17 and gene pages. AKAP6 was added individually, from Moghadam et al. 2026 (PMID 42993336). Each candidate cites a key paper whose PubMed abstract was read.
- `data/candidate-genes-excluded.csv` lists the 200 screened genes left out, each with a category and a reason: 187 syndromes or other main diseases, 8 motor neuron diseases named as SMA or ALS, 3 already covered by another ClinGen panel's curation (AIFM1, PRPS1, and SPG11), and 2 with no CMT report found in the sources read (ARPC3 and PRPH).
- README: new section explaining the rule, the screen, and the columns. The Scope and Gaps note now points to the candidate list.
- Downloads and site: the Excel file has a Candidates sheet; `candidate-genes.csv`, `candidate-genes.json`, and `candidate-genes-excluded.csv` are published on the site and attached to releases; the Data Package describes both new files; the web page shows the list below the main table. `tools/build-page-table.py` also writes `site/candidate-table-body.html` for cmt.blog. `tools/build-exports.py` stops the build if a gene is in more than one list.

## 2026-11-03 (Monthly Refresh)

- KIF1B (CMT2A1): ClinGen reclassified the gene-disease link from Limited to Disputed on 2026-10-19 (curation CCID:005229). The panel's reasons: one affected family only, MFN2 (in the same 1p36.2 linkage region) was not excluded in that family, and two later reported variants were too common in the general population to support the link. The `plain_note` now says so. PanelApp still rates KIF1B Red on both panels.
- HSPB1 and PLEKHG5: ClinGen's curation pages now list the OMIM phenotypes they included (HSPB1: OMIM:606595, OMIM:608634; PLEKHG5: OMIM:615376, OMIM:611067), so `clingen_included_omim` is now filled for both.
- Site: the table page now carries a short "Latest change" note about the KIF1B reclassification, with a link to this changelog. The record behind it: ClinGen's file as downloaded on 2026-10-13 (`data/clingen-cmt.csv`) has KIF1B as Limited, classified 2026-06-12; ClinGen's own site shows only the current Disputed record.
- BSCL2: the GeneReviews chapter is now titled "BSCL2-Related Motor Neuron Disorders / Seipinopathy"; the link is unchanged.
- No other rows changed. Still 72 curations covering 70 genes.

## 2026-10-14 (Downloads and Web Page) — v2026.10

- New [web page](https://dknauss.github.io/cmt-gene-table/) for the table: search (including previous gene symbols), sorting, per-row notes, trials and sources, and a guide to every column.
- The table can now be downloaded as Excel (with Columns and About sheets), CSV, JSON and a Frictionless Data Package, built by `tools/build-exports.py`. Each monthly update will be a tagged release with these files attached.
- Added `CITATION.cff` and `.zenodo.json` so the table can be cited and archived with a DOI.

## 2026-10-13 (Names and Trials Matched to Curations)

Prompted by an independent review of the table.
- Subtype names are now attached to the ClinGen curation they belong to (`curation_subtype_names`), using the OMIM phenotypes each curation includes. Other names for the gene go in `other_gene_names`; names from correlated associations only go in `unverified_names`. New columns: `curation_names_basis`, `clingen_included_omim`, `clingen_excluded_omim`, `other_condition_trials`. `historical_subtype_names` is unchanged and still gene-wide.
- Corrected rows on the page: PMP22 (CMT1A and HNPP no longer share names), NEFL (CMT1F with the dominant curation, CMT2E with the recessive one), SCN11A (HSAN2D removed; it belongs to SCN9A), NTRK1 (HSAN5 removed), MFN2 (HMSN6A and CMT5 moved out of the main names), GDAP1 (CMT2H removed: correlated only), and others where the names changed.
- Trials: the 13 CMT1A trials now appear only on the PMP22 CMT1A row; HNPP has none found. LTX-002 for SPTLC1 in ALS moved to `other_condition_trials`. `value-sources.csv` has a new `mondo_id` column for values that belong to one curation.
- The monthly workflow is configured but has not completed a run yet. PanelApp notes now give the signed-off version.

## 2026-10-13 (Mondo Spelled as a Name)

- Prose, source labels and notes now write the ontology's name as Mondo, its own spelling. IDs keep the `MONDO:` prefix, and column names and ClinGen's own `DISEASE ID (MONDO)` header are unchanged, so nothing that parses the files needs updating.

## 2026-10-13 (Source Disagreements Documented)

- SH3TC2, PRX, GJB1 and MED25 phenotype values: reviewed and kept. Where sources disagree, the note now says "Sources disagree" and names both sources, and the README lists all four cases.
- README cites the peer-reviewed Mondo paper (*Genetics*, 2026).

## 2026-10-13 (Links and Individually Sourced Columns)

- Added `genereviews` and `panelapp`, built by the new `tools/fetch-links.py` from NCBI's GeneReviews report files and the PanelApp APIs: Genomics England panel 846 v8.38 and PanelApp Australia panel 3070 v3.1. 50 genes have a GeneReviews chapter (30 overview-only) and 20 have none. All 70 genes are on both panels. The monthly workflow now rebuilds these columns.
- Filled `phenotype` for 69 genes, `therapy_programs` for 70 (10 with registered trials, 60 "none found as of 2026-10-13") and `plain_note` for 70. Every value is cited in the new `data/value-sources.csv`.
- SEPTIN9's phenotype is left blank. SH3TC2 and PRX are flagged for review, because GeneReviews' overview table disagrees with another source.

## 2026-10-13

- First draft: 72 ClinGen curations (70 genes) from the Charcot-Marie-Tooth Disease Gene Curation Expert Panel, ClinGen file of October 13, 2026.
- Added subtype names, Mondo IDs and OMIM phenotype IDs from Mondo via the Monarch API. 62 genes have names; 8 do not.
