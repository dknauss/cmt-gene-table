# GeneReviews Phenotype Check, December 8, 2026

The December 7 audit couldn't assess seven genes' phenotype values (eight values; SPTLC1 has two), because NCBI showed both AI raters a CAPTCHA on the GeneReviews pages. On December 8 the pages were read in an ordinary browser session, which showed no CAPTCHA, and each value was compared with the table it cites.

- GeneReviews CMT overview, NBK1358, last revised November 20, 2025. Table 3 is "Hereditary Sensory Neuropathy (HSN) and Hereditary Sensory and Autonomic Neuropathy (HSAN)"; Table 4 is "CMT: Genes, Mode of Inheritance, Neuropathy Phenotype", with Ax, De, and In columns.
- GeneReviews SPTLC1 chapter, NBK1390, last revised December 2, 2021.

| Gene | Value | What the page shows | Result |
|---|---|---|---|
| DNM2 | intermediate | Table 4: In (also CMT2M, DI-CMTB) | Matches |
| YARS1 | intermediate | Table 4: In (DI-CMTC) | Matches |
| INF2 | intermediate | Table 4: In (glomerulosclerosis) | Matches |
| LITAF | demyelinating | Table 4: De (CMT1C) | Matches |
| ITPR3 | demyelinating | Table 4: De (Beijer et al 2025) | Matches |
| ELP1 | sensory-predominant | Table 3: HSAN3, familial dysautonomia | Matches |
| SPTLC1 | axonal | NBK1390: "an axonal form of hereditary motor and sensory neuropathy"; Table 4: Ax | Matches |
| SPTLC1 | sensory-predominant | NBK1390: "prominent early sensory loss"; Table 3: HSAN1A | Matches |

All eight match, and the table numbers are unchanged. The notes on these rows in `data/hand-checked-sources.csv` record the recheck. The GeneReviews details in five plain-language notes (HSPB1, RAB7A, SCN11A, EGR2, and ITPR3) were confirmed by the second rater on December 7 through the ClinGen reports those notes also cite, so they weren't rechecked here.
