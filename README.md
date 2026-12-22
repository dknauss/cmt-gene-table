# Open CMT Gene Table

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.23371750.svg)](https://doi.org/10.5281/zenodo.23371750) [![Software Heritage](https://archive.softwareheritage.org/badge/origin/https://github.com/dknauss/cmt-gene-table/)](https://archive.softwareheritage.org/browse/origin/?origin_url=https://github.com/dknauss/cmt-gene-table) [![Data package](https://github.com/dknauss/cmt-gene-table/actions/workflows/validate.yml/badge.svg)](https://github.com/dknauss/cmt-gene-table/actions/workflows/validate.yml) [![fair-software.eu](https://img.shields.io/badge/fair--software.eu-%E2%97%8F%20%20%E2%97%8F%20%20%E2%97%8B%20%20%E2%97%8F%20%20%E2%97%8B-orange)](https://fair-software.eu) [![REUSE](https://github.com/dknauss/cmt-gene-table/actions/workflows/reuse.yml/badge.svg)](https://github.com/dknauss/cmt-gene-table/actions/workflows/reuse.yml)

<a href="#open-science-badges"><img src="docs/badges/cos-open-data.png" align="right" alt="Open Data badge (Center for Open Science)" height="60"></a> <a href="#open-science-badges"><img src="docs/badges/cos-open-materials.png" align="right" alt="Open Materials badge (Center for Open Science)" height="60"></a>

An open, downloadable table of the genes linked to Charcot-Marie-Tooth disease (CMT) and related inherited neuropathies. For each ClinGen gene-disease curation it gives:
- the ClinGen evidence rating;
- the disease and its Mondo ID;
- the conventional subtype names (CMT1A, CMT2N, CMTX1, HSAN1D…) that belong to that curation, kept apart from other names linked to the same gene;
- the matching OMIM phenotype IDs;
- links to the GeneReviews chapter(s) and PanelApp gene pages, with PanelApp ratings;
- the neuropathy type, clinical trials found in ClinicalTrials.gov and the WHO ICTRP for that disease, and a one-sentence plain-language note, each traced to a cited source.

It is maintained by Dan Knauss ([ORCID 0000-0001-7007-5807](https://orcid.org/0000-0001-7007-5807)) for [cmt.blog](https://cmt.blog). Releases are archived at [Zenodo](https://doi.org/10.5281/zenodo.23371750) and indexed by [OpenAIRE](https://explore.openaire.eu/search/dataset?datasetId=od______2659::1fd2a6686eb918f6fdca0646d8ee3f49).

**This is not medical advice and not a diagnostic tool.** It summarizes public curation data so that patients, families and writers can find their way around the gene names. Genetic results should be interpreted by a clinician or genetic counsellor. Follow the source links for the authoritative curation.

## Downloads

Browse, search and download the table at **[dknauss.github.io/cmt-gene-table](https://dknauss.github.io/cmt-gene-table/)**.

| Format | Latest version | Notes |
|---|---|---|
| Excel | [cmt-genes.xlsx](https://github.com/dknauss/cmt-gene-table/releases/latest/download/cmt-genes.xlsx) | The table, a Columns sheet explaining every column, and an About sheet |
| CSV | [cmt-genes.csv](https://github.com/dknauss/cmt-gene-table/releases/latest/download/cmt-genes.csv) | UTF-8, one row per ClinGen curation |
| JSON | [cmt-genes.json](https://github.com/dknauss/cmt-gene-table/releases/latest/download/cmt-genes.json) | One object per row, same fields as the CSV |
| Data Package | [datapackage.json](https://github.com/dknauss/cmt-gene-table/releases/latest/download/datapackage.json) | [Frictionless](https://frictionlessdata.io/) description of every column, for loading with types in R or Python |
| Additional genes | [candidate-genes.csv](https://github.com/dknauss/cmt-gene-table/releases/latest/download/candidate-genes.csv) | The separate list of genes reported with CMT-spectrum disease that are not in the main table; also on the Excel file's Candidates sheet and as `candidate-genes.json` on the site. See "Additional Neuropathy Genes Outside the Main Table" below |

Each monthly update is a [release](https://github.com/dknauss/cmt-gene-table/releases) tagged by year and month (`v2026.10`), with these files attached. The links above always point to the latest release; link to a tagged release when you need a fixed version. To cite the table, use GitHub's "Cite this repository" button (from `CITATION.cff`). Every release is archived at Zenodo: [10.5281/zenodo.23371750](https://doi.org/10.5281/zenodo.23371750) always resolves to the latest version, and each version has its own DOI (v2026.10 is [10.5281/zenodo.23371751](https://doi.org/10.5281/zenodo.23371751)). The current release, v2026.12 ([10.5281/zenodo.24907395](https://doi.org/10.5281/zenodo.24907395)), was published to Zenodo directly and has no GitHub release; `CITATION.cff` names it and the commit its files came from.

You can also [open the CSV in Datasette Lite](https://lite.datasette.io/?csv=https://dknauss.github.io/cmt-gene-table/cmt-genes.csv) to filter and query it in your browser.

## The Data

[![Data licence: CC BY 4.0](https://img.shields.io/badge/data-CC_BY_4.0-lightgrey.svg)](LICENSE-DATA)

[`data/cmt-genes.csv`](data/cmt-genes.csv) is the table. It has one row per ClinGen curation: 72 rows covering 70 genes, including 2 rated Disputed (KIF1B and MED25). NEFL and PMP22 each have two curations, because ClinGen rates each gene separately for each disease and inheritance pattern.

A gene stays in the table once ClinGen's CMT expert panel has curated it, whatever the verdict. Disputed and Refuted links are shown as such, sort last when the web page is sorted by rating, and are not established CMT genes. A gene the CMT panel hasn't curated goes on the additional-genes list instead (see "Additional Neuropathy Genes Outside the Main Table" below), whatever other panels have rated.

| Column | Source | Notes |
|---|---|---|
| `gene`, `hgnc_id` | ClinGen | HGNC symbol and ID |
| `clingen_disease_label`, `mondo_id` | ClinGen | The disease the gene was curated for |
| `inheritance` | ClinGen | AD, AR, XL or SD (semidominant) |
| `clingen_classification`, `classification_date` | ClinGen | Definitive, Strong, Moderate, Limited, Disputed, or Refuted |
| `clingen_report` | ClinGen | Link to the full curation |
| `type_named_in_label` | Derived | The CMT type named in ClinGen's own label, if any |
| `curation_subtype_names` | ClinGen + Mondo | Subtype names for the disease rated in this row, separated by `; `. See "Names Matched to Curations" below |
| `curation_names_basis` | Build notes | How those names were matched to the curation |
| `other_gene_names` | Mondo via Monarch | Other subtype names with a causal link to the gene that this curation does not cover. The rating in this row does not apply to them |
| `unverified_names` | Mondo via Monarch | Names that come only from Monarch correlated (not causal) associations. Kept for review, not presented as subtypes |
| `rejected_names` | Individually sourced | Names checked and found not to belong to the gene, from `data/name-reviews.csv` (each with a source URL). Left off the page |
| `clingen_included_omim`, `clingen_excluded_omim` | ClinGen curation page | The OMIM phenotypes ClinGen's panel included in, or excluded from, this curation |
| `historical_subtype_names` | Mondo via Monarch | Every subtype name linked to the gene, causal or correlated, separated by `; `. Gene-wide, so it is the same for every curation of a gene; use `curation_subtype_names` for the names that go with a rating |
| `subtype_mondo_ids` | Mondo via Monarch | The Mondo terms those names come from |
| `omim_phenotype_ids` | Mondo cross-references | IDs only; no OMIM text is reproduced |
| `subtype_review_note` | Build notes | Provenance and anything flagged for human review |
| `genereviews` | NCBI GeneReviews report files | Chapter title and link for every GeneReviews chapter NCBI maps to the gene, separated by `; `. Starts `[overview only]` when every chapter is an overview |
| `panelapp` | PanelApp APIs | Rating (Green/Amber/Red), panel, version and gene-page link on Genomics England panel 846 and PanelApp Australia panel 3070 |
| `phenotype` | Individually sourced | One or more of axonal, demyelinating, intermediate, motor-predominant, sensory-predominant |
| `therapy_programs` | Individually sourced | Trials of drugs, biologics or gene therapies for the disease in this row, found by the ClinicalTrials.gov and WHO ICTRP searches described below, with phase, status, and a link to the trial's own registry. "None found" means none found by those searches, not that no research exists. A registered trial is not a promising or available treatment |
| `other_condition_trials` | Individually sourced | Trials that target the gene but in a different condition, such as LTX-002 for SPTLC1 in ALS |
| `plain_note` | Individually sourced | One sentence in plain language, written for this table |

Supporting files:
- `data/clingen-cmt.csv` holds the ClinGen rows as downloaded.
- `data/subtype-names.csv` holds the gene-wide subtype-name lookup, with source URLs for every gene.
- `data/subtype-terms.csv` has one row per Mondo term behind those names: its short names, OMIM IDs and whether Monarch links it to the gene causally or only by correlation.
- `data/clingen-phenotypes.csv` records the OMIM phenotypes each ClinGen curation includes and excludes, read from the curation pages by `tools/fetch-clingen-phenotypes.py`.
- `site/table-body.html`, `site/candidate-table-body.html`, and `site/gene-aliases.json` are built for the tables on cmt.blog by `tools/build-page-table.py` and `tools/fetch-aliases.py` (previous official HGNC symbols, so the page search finds SEPTIN9 by SEPT9).
- `site/pages/index.html` is the template for the GitHub Pages site. `tools/build-exports.py` fills it and writes the downloads to `dist/` (not committed); the column descriptions in the downloads and on the site come from the column table above.
- `data/links.csv` holds the GeneReviews and PanelApp links, built by `tools/fetch-links.py`.
- `data/candidate-genes.csv` and `data/candidate-genes-excluded.csv` hold the separate list of additional genes and the screened genes left out of it. See "Additional Neuropathy Genes Outside the Main Table" below.
- `data/value-sources.csv` holds every individually sourced value with its source URL, access date and a note. A value with two sources has two rows. A row with a `mondo_id` applies only to that curation; a blank `mondo_id` applies to every curation of the gene. `merge.py` refuses a row without a source URL.

### Names Matched to Curations

A gene can have more than one ClinGen curation, and a gene's historical names don't all belong to the disease ClinGen rated. PMP22 is the clearest case: ClinGen rates it separately for CMT1A (caused by a duplication) and for HNPP (usually a deletion or a variant that stops the gene working), and it excludes CMT1E and Dejerine-Sottas disease from both. So names are attached per curation:

1. If ClinGen lists the OMIM phenotypes it included, a name is attached when its Mondo term has one of those OMIM IDs.
2. Otherwise, the names of the curation's own Mondo term are used.
3. If neither works, the gene's causal names are used, and `curation_names_basis` says so.

Names from Monarch correlated associations only are never attached to a curation; they go in `unverified_names`. Some are wrong for the gene (HSAN2D belongs to SCN9A, not SCN11A). Others are historical names with some support in the literature (CMT5 for MFN2, HSAN5 for NTRK1). They need a person to check them before they are promoted. On the cmt.blog page they appear in italics as "older or unverified", apart from the main names. Names checked and found wrong for the gene are recorded in `data/name-reviews.csv` and left off the page.

### GeneReviews and PanelApp Links

These are built by script, so they can be regenerated.
- **GeneReviews:** NCBI's weekly gene-to-chapter files (`NBKid_shortname_genesymbol.txt` and `GRtitle_shortname_NBKid.txt` from [ftp.ncbi.nlm.nih.gov/pub/GeneReviews](https://ftp.ncbi.nlm.nih.gov/pub/GeneReviews/)). Gene-specific chapters are listed first. Some genes are mapped to chapters about other conditions (for example SETX to ataxia chapters); those are kept because NCBI maps them. 50 genes have at least one chapter; 30 of those have overviews only; 20 have none.
- **PanelApp:** [Genomics England panel 846](https://panelapp.genomicsengland.co.uk/panels/846/), "Hereditary neuropathy or pain disorder" (the NHS Genomic Medicine Service panel for test R78), and [PanelApp Australia panel 3070](https://panelapp-aus.org/panels/3070/), "Hereditary Neuropathy". The panel version at the time of the build is recorded in each value. This is the latest version, not necessarily the signed-off one: on October 13, 2026 the build used v8.38, and the latest signed-off version was v8.30 (August 12, 2026). PanelApp's own terms of use govern reuse of its data. Genomics England's legacy 100,000 Genomes panel 85 is not used for the main table; the screen for the additional list uses it alongside the other two. All 70 genes are on both panels. Genomics England links use its own gene symbols, which are older for some genes (AARS, GARS, MARS, WARS, YARS, SEPT9); matching is done by HGNC ID.

### Individually Sourced Columns

**Phenotype** values are taken, in this order of preference, from:
1. a gene-specific GeneReviews chapter that states the neuropathy type;
2. the GeneReviews [CMT overview](https://www.ncbi.nlm.nih.gov/books/NBK1358/), Table 4 (Ax/De/In marks), Table 3 (HSN/HSAN genes, recorded as sensory-predominant) and Table 4's comments and other designations (motor neuropathy, dHMN or DSMA, recorded as motor-predominant);
3. ClinGen's curated disease label when it names the type (for example "distal hereditary motor neuropathy");
4. a cited PubMed paper (GAN, MED25, PRX, SBF1, SLC25A46).

Nothing is inferred from subtype names. SEPTIN9 (neuralgic amyotrophy) is left blank because its condition fits none of the categories.

Where sources disagree, the value used and the disagreement are both recorded in `data/value-sources.csv` (the `note` column). The current cases:
- **SH3TC2:** GeneReviews' overview table (Table 4) marks it axonal, but the GeneReviews SH3TC2 chapter calls it demyelinating. The chapter is used.
- **PRX:** the overview marks it axonal. The cited review (Dubourg et al 2006) lists it among demyelinating recessive CMT genes, and that is used.
- **GJB1:** the overview marks it axonal, demyelinating and intermediate. The GeneReviews GJB1 chapter classes it as intermediate, and that is used.
- **MED25:** listed as axonal from Montecchiani et al 2016, but ClinGen rates the gene's link to CMT as Disputed.

**Therapy programs** come from the [ClinicalTrials.gov API v2](https://clinicaltrials.gov/data-api/api), searched on 2026-10-13, and the WHO [International Clinical Trials Registry Platform](https://trialsearch.who.int/) (ICTRP), searched on 2026-12-07. Every gene was searched by symbol, and CMT, HMSN, HSAN, HSN, dHMN, HNPP, familial dysautonomia, giant axonal neuropathy, SORD, SMARD and related conditions were searched as well. A trial is listed when:
- it tests a drug, biologic or gene therapy;
- it enrols by gene, or by a subtype tied to one gene (CMT1A for PMP22, for example).

Rehabilitation, device, biomarker and natural-history studies are left out. So are trials that enrol by broad CMT type, such as ACE-083 (CMT1 and CMTX) and NMD670 (CMT1 and CMT2). Status is as of the access date. "none found as of 2026-10-13" means the searches found nothing; it does not mean no research exists. Company and foundation pipeline pages have not been reviewed yet, so preclinical programs are not listed.

The ICTRP gathers records from national registries that ClinicalTrials.gov doesn't cover, including China (ChiCTR), Japan (jRCT and UMIN), Korea (CRIS), India (CTRI), Australia and New Zealand (ANZCTR), the EU registers, and ISRCTN. Its results were checked against ClinicalTrials.gov by secondary ID and by drug, sponsor, and date, so each trial is listed once, linked to its own registry. The ICTRP searches titles, conditions, interventions, sponsors, and IDs, but not summaries or eligibility criteria, so a gene named only in eligibility criteria may be missed there. `tools/fetch-ictrp.py` repeats the search.

**Plain notes** are written for this table from the sources cited for them, usually the ClinGen report plus GeneReviews. No source text is copied, and the notes do not give clinical advice.

### How Subtype Names Are Derived

Names are converted mechanically from Mondo disease labels and exact synonyms. For example:
- "Charcot-Marie-Tooth disease axonal type 2N" becomes CMT2N.
- "neuropathy, hereditary sensory, type 1D" becomes HSN1D.
- "…X-linked dominant 1" becomes CMTX1.

Nothing is filled in from memory. Where Mondo has no lettered subtype name for a gene, the field is left blank. Eight genes are blank: ARHGEF10, GAN, KIF5A, MCM3AP, SCO2, SEPTIN9, SETX and SYT2.

Some names need human review before they are relied on. They are flagged in `subtype_review_note`:
- **MFN2:** Mondo writes CMT2A2; it is conventionally written CMT2A2A.
- **SORD:** the only Mondo name is a distal motor neuropathy symbol, HMNR8.
- **SCN11A:** HSAN2D comes only from a correlated association, which is probably spurious.
- **HINT1, FBLN5 and MED25:** each has an unusual or single-source name.

## Scope and Gaps

The table follows ClinGen's Charcot-Marie-Tooth Disease Gene Curation Expert Panel, so it also includes:
- hereditary sensory and autonomic neuropathies;
- distal hereditary motor neuropathies;
- a few genes outside CMT proper, such as SYT2 and SEPTIN9.

It leaves out genes the panel has not curated yet. Many of them, such as NDRG1, LMNA, and DHTKD1, are in the separate list of additional genes below. Do not read a gene's absence from the main table as a finding.

The main table lists the gene-disease pairs ClinGen’s CMT expert panel has curated, one row each. ClinGen’s ratings show how strong the evidence is that a gene causes a disease. They don’t settle whether that disease should be called CMT. SORD is the clearest case: ClinGen rates it Definitive for Charcot-Marie-Tooth disease, and [I have argued](https://cmt.blog/2023/02/28/the-first-treatable-cmt-disease-is-not-cmt-or-a-disease/) that it may be better understood as a metabolic disease that damages the nerves.

## Additional Neuropathy Genes Outside the Main Table

<a id="candidate-genes-not-yet-curated"></a>

[`data/candidate-genes.csv`](data/candidate-genes.csv) is a second, separate list: 58 genes reported with CMT or a related inherited neuropathy that are absent from the main table, which is drawn from ClinGen's CMT expert panel. The main table is unchanged, and the two lists never share a gene.

Evidence for these genes ranges from established disease associations to preliminary reports. Some have relevant ClinGen curations from other expert panels, including broader disorders that encompass the neuropathy; `clingen_scope` and `clingen_status` identify them. Absence from the main table is not an evidence rating. The evidence notes describe the listed publications, not the complete evidence for each gene. The screen used three specified PanelApp panels, so this is not a complete list of inherited-neuropathy genes.

The ClinGen status concerns gene-disease validity only. Other ClinGen frameworks, such as dosage sensitivity, are mentioned where relevant (SPTAN1), but they are not validity ratings. The file and some column names still say "candidate," from the list's first version.

### The Rule

A gene is a candidate when all three are true:
1. **A neuropathy panel rates it Green or Amber.** One of these is enough: Genomics England PanelApp panel 85 or 846, or PanelApp Australia panel 3070. A rating on any other panel doesn’t count.
2. **Its reported disease is CMT-spectrum.** That means CMT (axonal, demyelinating, or intermediate), HMSN (including the Russe, Lom, Okinawa, and type 6 forms), distal hereditary motor neuropathy (dHMN), HSN or HSAN, congenital hypomyelinating neuropathy, giant axonal neuropathy, or a neuropathy reported on its own. The name comes from OMIM's numbered types, Mondo, PanelApp, or the key paper. When a named type comes with other features (HSN1E with dementia and hearing loss, HSAN9 with developmental delay), it still counts. A syndrome named for something else (an ataxia, a spastic paraplegia, a leukodystrophy, a metabolic disease) does not, even when neuropathy is one of its features. Neither does a motor neuron disease named as spinal muscular atrophy or ALS.
3. **It is not in the main table.** ClinGen curations by other panels do not keep a gene out. They are checked for every listed gene, by every panel, and shown in `clingen_status` and `clingen_scope`.

Before November 20, 2026, a gene was left out when another panel's curation named the CMT-spectrum disease in its title or among its included OMIM phenotypes. That hid the best-curated genes: AIFM1 (Cowchock syndrome, CMTX4), PRPS1 (CMTX5), and SPG11 (CMT2X). They are now listed, marked `includes neuropathy`. A fact-check the same day found that three lumped curations listing no OMIM phenotypes also include the neuropathy evidence: mitochondrial disease for COX6A1 (Strong) and MPV17 (Definitive), and the autosomal dominant POLR3B-related disorder (Definitive, September 3, 2025). None of these genes moves into the main table, which follows the CMT panel only. On December 4, 2026, the Mitochondrial Diseases panel's coordinator confirmed that its lumped mitochondrial disease curations for MT-TV and SURF1 include the CMT phenotypes (CMTMA1 and CMT4K), so they are marked `includes neuropathy` too.

`clingen_status` says "not curated" or names each curation the gene has, with its classification, inheritance, panel, and date, and a note on its scope. Where the curation page says which OMIM phenotypes the panel included or excluded, the note says whether the neuropathy was left out (as it was for LMNA, JAG1, and VCP, among others). `clingen_scope` sums this up as one of:
- `not curated`: no gene-validity curation.
- `other disease`: curated for a different disease, not for the neuropathy.
- `refuted other disease`: the gene's only curation is Refuted, for a different disease (HARS1 for Usher syndrome type 3, SCN9A for epilepsy). That rating says nothing about the neuropathy.
- `neuropathy not scored`: the curation discusses the neuropathy study but does not score it (PCK2).
- `includes neuropathy`: a broader curation that includes the neuropathy among its OMIM phenotypes (AIFM1, PRPS1, SPG11), in its evidence (COX6A1, MPV17, POLR3B), or by the curating panel's own confirmation (MT-TV, SURF1).
- `scope unresolved`: a broader curation that may or may not cover the neuropathy. No gene has this value since December 4, 2026.

### How the List Was Built

1. **Screen.** Every gene rated Green or Amber on any of three PanelApp panels and not in the main table: Genomics England panel 85 "Hereditary neuropathy" (v1.513), Genomics England panel 846 "Hereditary neuropathy or pain disorder" (v8.38), and PanelApp Australia panel 3070 "Hereditary Neuropathy" (v3.5). That is 255 genes. Other PanelApp panels were not searched.
2. **Decide.** Each gene's reported diseases were read from PanelApp, Mondo (through the Monarch API), and ClinGen. For each candidate, the key paper's PubMed abstract was read. Evidence notes come from those abstracts and say only what they report.
3. **Check ClinGen.** ClinGen's gene-validity download of November 17, 2026, plus each candidate's ClinGen gene page for the OMIM phenotypes included or excluded.
4. **Fact-check.** On November 20, 2026, every row was checked against ClinGen's current curations and the primary papers. That check corrected the ClinGen scope notes, the POLR3B citation, and several evidence notes, and added later papers to `more_pmids`. The screen itself was rebuilt the same day from the three panel versions through PanelApp's APIs: 322 genes are Green or Amber on at least one panel, 255 of them are not in the main table, and those 255 are exactly the genes in the two files, with matching ratings.

Of the 255 genes screened, 58 are listed and 197 are left out. Every gene left out is in [`data/candidate-genes-excluded.csv`](data/candidate-genes-excluded.csv) with a reason, so the decisions can be checked. The `category` column there is one of:
- `mnd` (8): a motor neuron disease named as spinal muscular atrophy or ALS, not as dHMN (BICD2 and CHCHD10, for example).
- `other` (187): a syndrome or another main disease, in which neuropathy is one feature.
- `unconfirmed` (2): no CMT-spectrum report was found in the sources read (ARPC3 and PRPH).

Red-rated genes were not screened unless another panel rates them Green or Amber, and genes on none of the three panels were not screened. The list is therefore not complete.

### Candidate Columns

| Column | Source | Notes |
|---|---|---|
| `gene`, `hgnc_id` | HGNC via PanelApp | Current HGNC symbol and ID. CFAP276 was C1orf194 |
| `reported_disease` | PanelApp, Mondo, or key paper | The CMT-spectrum disease reported for the gene, in plain words. "Provisional in OMIM" marks a link OMIM itself treats as unconfirmed |
| `omim_phenotype` | PanelApp or ClinGen | OMIM phenotype ID(s) where one exists. IDs only |
| `inheritance` | Key paper | AD, AR, XL, or MT (mitochondrial) for the reported neuropathy, which can differ from the gene's other diseases |
| `panelapp` | PanelApp APIs | Rating and version on Genomics England panels 85 and 846 and PanelApp Australia panel 3070, or "not listed" |
| `clingen_status` | ClinGen | "not curated", or each gene-disease validity curation with classification, inheritance, panel, and date, plus a note on its scope and on included or excluded OMIM phenotypes |
| `clingen_scope` | ClinGen | How the gene's curations relate to the neuropathy: not curated, other disease, refuted other disease, neuropathy not scored, includes neuropathy, or scope unresolved |
| `key_source` | PubMed | First author, year, journal, volume, and pages of the first or main report (the original article, with any erratum noted) |
| `key_pmid`, `key_doi` | PubMed | PubMed ID and DOI of the key source |
| `more_pmids` | PubMed | Other papers used for the evidence note, such as later families, separated by `; `. The page links them after the key source |
| `evidence_note` | Key source abstract | One plain sentence on how much evidence there is |
| `families_reported` | Cited abstracts | The smallest number of unrelated families the cited abstracts show, or blank when no abstract states one. The largest single-paper count is used, and other papers' counts are added only when overlap is ruled out (see the addition rule below) |
| `families_overlap` | Cited abstracts | Whether the cited papers could report the same families: single paper, no sign of overlap, overlap possible, overlap stated, or distinct stated (an abstract calls its families new or additional, or its variant novel) |
| `families_note` | Cited abstracts | One or two plain sentences on how the count was reached |
| `date_checked` | Build notes | When PanelApp, ClinGen, and the sources were checked |

**Why count families.** Several papers, databases, and panels can all point back to the same family, and agreement among them then looks stronger than it is. So `families_reported` counts unrelated families, not papers, and it takes the cautious reading: the largest count in any one paper, plus another paper's count only when the abstracts or clearly separate populations rule out overlap. The counts come from the cited abstracts only, not the full texts, and `data/candidate-paper-counts.csv` gives each paper's count with the abstract phrase it comes from. They were drafted on December 7, 2026, and every count was rated against the abstracts the same day by two raters from different companies, Claude and OpenAI's Codex (`audits/2026-12-07/`). A count can be lower than the full literature, because it covers only the cited papers. Later on December 7, PubMed was searched for later reports on all 59 genes, and those that pass the same rule were added to the citations and counts: a report counts only if its abstract labels the patients with the row's disease or plainly as CMT, HMSN, HSAN, or distal hereditary motor neuropathy, and states the gene link without hedging. I added these counts after reading [Sameer Malik’s post](https://www.linkedin.com/feed/update/urn:li:activity:7520743466209828864) about agreement that rests on the same few patients; Malik hasn’t reviewed or endorsed them. On December 8, two raters, Claude Sonnet and then Codex blind, checked the 22 counts those additions changed (`audits/2026-12-08/`). They split on when a later report's families may be added, so the rule is now written out in full.

**The addition rule.** Another paper's families are added only when its abstract does one of these:

1. says the families are new, additional, or previously unreported;
2. reports a variant it calls novel or new, since a family carrying a variant never reported before can't be one of the families already reported, whoever the authors are; or
3. names a population that no earlier counted abstract names, and shares no authors with them.

Families that share a founder variant, or a later paper that shares authors and meets neither of the first two tests, aren't added, so counts can still be lower than the literature. Under a stricter reading, one rater would add a later report only under test 1 or a stated population. `audits/2026-12-08/two-rater-record.md` gives both raters' counts gene by gene.

The excluded file has `gene`, `hgnc_id`, `panelapp`, `category`, `reason`, `clingen_curations` (every ClinGen gene-disease validity curation the gene has, as "disease (classification, inheritance, panel, date)" separated by `; `, or "not curated"), and `date_checked`. `tools/fill-excluded-curations.py` fills `clingen_curations` from ClinGen's download, matching by HGNC ID.

The additional list is edited directly, not rebuilt by the monthly job. Instead, the monthly job runs `tools/check-candidate-drift.py`, which compares both files with ClinGen's current download and opens an issue (or comments on the open one) when a listed or excluded gene's curations change. `tools/build-exports.py` refuses to build if a gene appears in both lists, so a listed gene that ClinGen's CMT panel curates must be moved to the main table and given a dated changelog entry. It also refuses to build if a listed gene has no Green or Amber rating on any of the three neuropathy panels.

## Rebuilding

[![Code licence: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)

The data tools need only Python 3 and its standard library. `tools/build-exports.py` also needs `openpyxl` for the Excel file.

```bash
python3 tools/build-clingen.py    # download ClinGen's file, keep the CMT panel's rows
python3 tools/fetch-monarch.py    # cache Monarch/Mondo lookups in cache/
python3 tools/build-subtypes.py   # derive subtype names (writes subtype-names.csv and subtype-terms.csv)
python3 tools/fetch-clingen-phenotypes.py  # included/excluded OMIM phenotypes per curation (add --refresh)
python3 tools/fetch-links.py      # GeneReviews and PanelApp links (add --refresh to bypass cache/)
python3 tools/fetch-ictrp.py > ictrp-check.csv  # WHO ICTRP records with no NCT number, to compare one at a time with ClinicalTrials.gov
python3 tools/merge.py            # write data/cmt-genes.csv, adding data/value-sources.csv
python3 tools/fetch-aliases.py    # previous HGNC symbols for the page search
python3 tools/fill-excluded-curations.py  # ClinGen curations for the excluded genes (add --refresh, or --check)
python3 tools/check-candidate-drift.py  # report ClinGen changes for the listed and excluded genes (add --refresh)
python3 tools/build-page-table.py # site/table-body.html and site/candidate-table-body.html for cmt.blog
python3 tools/build-exports.py    # dist/: Excel, CSV, JSON, Data Package and the Pages site
```

A monthly GitHub Actions job is configured to run these steps and open a pull request when ClinGen, Mondo, GeneReviews or PanelApp data change. It first completed a run on November 3, 2026. The published table on cmt.blog is updated separately from `site/table-body.html`. Individually sourced values are not refreshed automatically. Trial statuses must be checked again in their registries. Dan reviews each change before merging.

### Source Versions

The sources update on their own schedules: ClinGen when a panel approves a curation, PanelApp with each panel version, and Monarch with each knowledge-graph release. Two builds a month apart can differ only because a source changed. So `data/source-versions.csv` records, for each automated source, the version the source reports and the date it was downloaded. The fetch scripts write a row only when they actually download the source, and Monarch's row only when every lookup came from that run, so a cached file never gets a new date, and a source that hasn't changed keeps its row as it was. The file ships with every release. I added this file after reading [Sameer Malik’s post](https://www.linkedin.com/feed/update/urn:li:activity:7503343101080547328) on databases that update on different schedules.

Sources fetched before this file was added in December 2026 say "not recorded" where the version wasn't saved at the time. The PanelApp versions come from the `panelapp` values, and the November 23 dates come from that refresh's changelog entry. Individually sourced values (OMIM, PubMed, ClinicalTrials.gov, and the rest) aren't listed here, because each one carries its own access date in the data.

| Column | Source | Description |
|---|---|---|
| `source` | Build | The source and, for PanelApp, the panel |
| `used_for` | Build | The columns or files built from it |
| `source_version` | The source | The version, release, or file date the source itself reports, or "not stated by source" |
| `retrieved` | Build | Date (UTC) the build first downloaded this version. A later download of the same version leaves it unchanged, unless the source states no version |
| `records` | Build | Rows, genes, or files used from that download |
| `url` | Build | Where it was downloaded from |

### Publishing

Every push to `main` that changes the data rebuilds the [GitHub Pages site](https://dknauss.github.io/cmt-gene-table/) (`.github/workflows/publish.yml`). To publish a version, add a dated entry to `CHANGELOG.md`, update `version`, `date-released`, and `commit` in `CITATION.cff`, then push a tag:

```bash
git tag v2026.11 && git push origin v2026.11
```

The workflow creates the GitHub release with the four files attached, and Zenodo archives the release with a DOI. Then put the new version DOI in `CITATION.cff`'s “This version” identifier; the data page shows it as the current release.

## Open Science Badges

<img src="docs/badges/cos-open-data.png" alt="Open Data badge" height="80"> <img src="docs/badges/cos-open-materials.png" alt="Open Materials badge" height="80">

The Open CMT Gene Table claims the Center for Open Science’s [Open Data and Open Materials badges](https://www.cos.io/initiatives/badges) by disclosure. I make the statements below as the table’s maintainer, and no journal or outside reviewer has checked them.

- **Open Data.** Every release is archived at Zenodo ([10.5281/zenodo.23371750](https://doi.org/10.5281/zenodo.23371750)) under CC BY 4.0. Each column is described in `datapackage.json` and on the Excel file’s Columns sheet. The data are derived from public sources (ClinGen, Mondo, OMIM, GeneReviews, PanelApp, and the trial registries). Each value links to its source, so an independent researcher can check or rebuild the table.
- **Open Materials.** The scripts that fetch and build the table, the rating audits in `audits/`, and the rebuild instructions above are in the same Zenodo archive, under the MIT licence.

Three other marks are checked by machine. The source code is archived by [Software Heritage](https://archive.softwareheritage.org/browse/origin/?origin_url=https://github.com/dknauss/cmt-gene-table). The “Data package” badge shows whether the latest build passes [Frictionless](https://frictionlessdata.io/) validation against `datapackage.json`. The fair-software badge shows how many of the five [fair-software.eu](https://fair-software.eu/) recommendations the repository meets, as checked by the `fair-software` workflow. On December 16, 2026, it met three: an open repository, a licence, and citation files. The other two need a listing in a software registry and an [OpenSSF Best Practices](https://www.bestpractices.dev/) badge.

Badge images: Center for Open Science.

## Sources and Licences

[![Data licence: CC BY 4.0](https://img.shields.io/badge/data-CC_BY_4.0-lightgrey.svg)](LICENSE-DATA) [![Code licence: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)

- **ClinGen** gene-disease validity curations: public domain (CC0). Data from [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity).
- **Mondo** disease ontology (Mondo Disease Ontology), CC BY 4.0, retrieved through the [Monarch Initiative API](https://api-v3.monarchinitiative.org/) (CC BY 4.0). Cite: Vasilevsky NA et al., "Mondo: integrating disease terminology across communities," *Genetics* 232, no. 4 (2026): iyaf215, [doi:10.1093/genetics/iyaf215](https://doi.org/10.1093/genetics/iyaf215). (The 2022 medRxiv preprint, [doi:10.1101/2022.04.13.22273750](https://doi.org/10.1101/2022.04.13.22273750), is superseded.) Mondo is a name, not an acronym: it comes from the Latin *mundus*, "world." Only its IDs are written in capitals, with the prefix `MONDO:`, as in `MONDO:0007309`; column names such as `mondo_id` stay lower case.
- **OMIM**: identifiers only. OMIM's terms do not allow its content to be redistributed.
- **GeneReviews®**: © 1993–2026 University of Washington, Seattle. GeneReviews permits noncommercial research reproduction only, with credit and a link. This table links to chapters and records their titles. It does not copy chapter text. Neuropathy types and other facts drawn from GeneReviews are cited per row in `data/value-sources.csv`. See the [GeneReviews Copyright Notice and Usage Disclaimer](https://www.ncbi.nlm.nih.gov/books/n/gene/GRcopyright_permiss/).
- **PanelApp** ([Genomics England](https://panelapp.genomicsengland.co.uk/) and [PanelApp Australia](https://panelapp-aus.org/)): the table records a link, the panel version and each gene's public traffic-light rating. It does not copy evidence text or reviews. Check each site's terms before reuse. Genomics England's terms restrict commercial and diagnostic use, and this table must not be used for diagnosis.
- **ClinicalTrials.gov**: US National Library of Medicine; public data.
- **WHO ICTRP**: World Health Organization; trial records are cited by registry ID and linked to the registry that holds them.
- **PubMed** abstracts are cited by link only.

The data in `data/` is released under [CC BY 4.0](LICENSE-DATA). Credit "Open CMT Gene Table (cmt.blog), using ClinGen (CC0) and Mondo (CC BY 4.0)". The scripts in `tools/` are under the [MIT License](LICENSE). Every file’s licence and copyright are listed in `REUSE.toml`, following the [REUSE](https://reuse.software/) specification, with the licence texts in `LICENSES/`: the files copied from ClinGen are CC0, the data, audits, and documentation are CC BY 4.0, the badge images belong to the Center for Open Science, and everything else is MIT. The REUSE badge shows whether the latest check passed.

## AI use

I built this table with AI, mainly Anthropic’s Claude models, which are credited in the commit history. Claude drafted the individually sourced values (neuropathy type, trial listings, and plain-language notes), the list of additional genes, and its family counts, including the PubMed searches behind them, and wrote nearly all the code. GitHub’s Copilot fixed one fetch script. ClinGen’s genes, diseases, and ratings are copied by script, and subtype names are converted from Mondo by script. On December 7, 2026, Claude Sonnet, in a separate session, checked a random sample of 25 individually sourced values and all 59 family counts, and OpenAI’s Codex then checked the same work blind. On December 8, the two raters checked the 22 family counts changed after that audit, Codex again blind; I settled the disputes by writing down the addition rule, as `audits/2026-12-08/two-rater-record.md` explains. Neither rater has checked other changes made after December 7. I review changes before they’re published and decide disputed counts.

## Corrections

Open an issue or [contact cmt.blog](https://cmt.blog/contact/). Corrections are logged with dates in [CHANGELOG.md](CHANGELOG.md).

## Support This Work

Dan Knauss keeps this table for [cmt.blog](https://cmt.blog). You can support it through [GitHub Sponsors](https://github.com/sponsors/dknauss). Donations also support two other cmt.blog projects: [Trial Watch](https://cmt.blog/tag/trial-watch/), a regular report on the status of CMT clinical trials, and [Research Watch](https://cmt.blog/research-watch/), which lists new CMT trials and research papers as they appear, each with a short note and a link to the registry record or paper.
