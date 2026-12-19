# Polderman et al. 2015 twin meta-analysis

## Citation

Polderman TJC, Benyamin B, de Leeuw CA, Sullivan PF, van Bochoven A, Visscher PM, Posthuma D. Nature Genetics. 2015;47:702–709.

Remote primary (not a file in `research/raw/`): https://doi.org/10.1038/ng.3285

## Core thesis

Across virtually all published twin studies from 1958 to 2012, reported heritability averages near one half and clusters by trait domain, with a separate Falconer estimate from the twin correlations.

## Coverage

Related: [[heritability]] [[twin-design]] [[tinca-polderman]] [[danielle-posthuma]]

Provenance is `research/findings.tsv`. The advance-online article PDF and the supplementary PDF for https://doi.org/10.1038/ng.3285 were reopened remotely and were not copied into `research/raw/`. Re-gated so far: F001, F002, F003, F004, F005, F006, F009, F010, F011, F027, F028, and F029 are KEEP. V012 is KEEP for the Supplementary Table 26 simulation. F007 and F008 stay contested. F037 stays LEGACY-UNVERIFIED because the cross-paper gap is not printed in any one source.

## Verified Facts & Numbers

Local raw copy: MISSING. See `research/raw/README.md`. Rows below are KEEP only where this page says so.

### F001 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06. This is the claim gated in this batch.
- Locator: advance-online PDF page 2, paragraph beginning "We identified 2,748 relevant twin studies." The abstract on PDF page 1 prints the same publication, trait, and uncorrected pair counts.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: Full paper read. Received 13 February, accepted 1 April, published online 18 May 2015.
- Reopen: the paragraph prints 2,748 studies published between 1958 and 2012, 17,804 traits, and "14,558,903 partly dependent pairs, or 2,247,128 when correcting for reporting on multiple traits per study." The same page prints 34% of studies from US samples, South America 0.5%, Africa 0.2%, and Asia 5%.
- Adversarial check: Figure 2's caption on PDF page 3 uses 2,563,628 MZ pairs. That is the correlation meta-analysis subset in Table 1, not a replacement for the 14,558,903 partly dependent pairs.
- Claim text: Polderman et al. identified 2,748 twin studies published between 1958 and 2012, reporting on 17,804 traits and 14,558,903 partly dependent twin pairs, or 2,247,128 pairs after correcting for multiple traits per study.

### F002 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06.
- Locator: advance-online PDF page 4, Table 1, rows rMZ and rDZ. The same correlations are also in the results paragraph on PDF page 3.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: Figure 2 caption lists 2,563,628 MZ pairs, one pair higher than Table 1. Table 1 is used.
- Reopen: Table 1 prints rMZ 0.636 (0.002), 9,568 traits, 2,563,627 pairs; rDZ 0.339 (0.003), 5,220 traits, 2,606,252 pairs. Table 2 on PDF page 6 prints the same correlations with 2,563,628 MZ pairs. The one-pair difference does not change the correlations.
- Claim text: The random-effects meta-analysis of all traits gave rMZ = 0.636 (s.e.m. 0.002; 9,568 traits; 2,563,627 pairs) and rDZ = 0.339 (s.e.m. 0.003; 5,220 traits; 2,606,252 pairs).

### F003 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06. This is the claim gated in this batch.
- Locator: advance-online PDF page 3, results paragraph giving the all-trait averages; PDF page 4, Table 1, rows h2 and c2; PDF page 1, abstract sentence "across all traits the reported heritability is 49%."
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: The h2 meta-analysis is not computed on all 17,804 trait entries. It uses the 2,929 traits with a reported heritability.
- Reopen: Table 1 prints h2 0.488 (0.004) for 2,929 traits and 4,341,721 pairs, and c2 0.174 (0.004) for 2,771 traits and 4,272,318 pairs. Page 3 states those same standard errors. The abstract rounds h2 to 49%.
- Adversarial check: the same Table 1 row 2(rMZ − rDZ) is 0.593 (0.008), and 2rDZ − rMZ is 0.042 (0.007). PDF page 4 says per-study model choice "can lead to a 10% downward bias in the reported estimates of h2." So 0.488 is the reported variance-component mean, not the correlation-derived heritability. The check does not replace 0.488.
- Claim text: The reported heritability across traits was h2 = 0.488 (s.e.m. 0.004; 2,929 traits; 4,341,721 pairs), and the reported shared-environment component was c2 = 0.174 (s.e.m. 0.004; 2,771 traits; 4,272,318 pairs). The abstract rounds the heritability to 49%.

### F004 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06 as the countercheck on F003.
- Locator: advance-online PDF page 4, Table 1 rows 2(rMZ − rDZ) and 2rDZ − rMZ, and the paragraph that writes 2 × (0.636 − 0.339) = 0.593 and 2 × 0.339 − 0.636 = 0.042.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: This is a different estimator from the reported h2 of 0.488, not a second sample.
- Reopen: Table 1 prints 0.593 (0.008) and 0.042 (0.007) on 9,568 traits and 5,169,879 pairs. It does not supersede F003.
- Claim text: Applying Falconer's formulas to the weighted correlations gives h2 = 2 x (0.636 - 0.339) = 0.593 (s.e.m. 0.008) and c2 = 2 x 0.339 - 0.636 = 0.042 (s.e.m. 0.007).

### F005 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06.
- Locator: advance-online PDF page 4, paragraph on model choice, the sentence that cites Supplementary Table 26.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: The 10% figure is the authors' theoretical account of the 0.488 versus 0.593 gap.
- Reopen: the page prints that per-study ACE versus ADE choices "can lead to a 10% downward bias in the reported estimates of h2 in comparison to those based on twin correlations." Supplementary Table 26 was read on 2026-11-11. This KEEP remains the printed 10% sentence. The table cells are V012. They do not replace 0.488.
- Claim text: The authors state that choosing an ACE or ADE model in each study can produce about a 10% downward bias in reported h2 relative to heritability calculated from twin correlations.

### F006 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06.
- Locator: supplementary PDF page 50, Supplementary Table 16, h2 estimate and SE columns.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: Main text and Supplementary Table 16 agree on these four values and on ophthalmological as the highest.
- Reopen: the table prints ophthalmological 0.712 (0.041), ear, nose and throat 0.637 (0.064), dermatological 0.604 (0.043), and skeletal 0.591 (0.018). Sorting every non-missing domain h2 on that page puts those four first. The next is metabolic at 0.584. Aging, developmental, mortality, and muscular are NA.
- Claim text: The highest reported domain heritabilities are ophthalmological h2 = 0.712 (s.e.m. 0.041), ear, nose and throat h2 = 0.637 (s.e.m. 0.064), dermatological h2 = 0.604 (s.e.m. 0.043), and skeletal h2 = 0.591 (s.e.m. 0.018).

### F009 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06.
- Locator: supplementary PDF page 50, Supplementary Table 16, Cognitive row. The same rMZ and rDZ are on advance-online PDF page 6, Table 2.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: Table 2 gives the same cognitive correlations and a proportion 0.57 of cognitive traits consistent with purely additive resemblance.
- Reopen: Table 16 prints cognitive rMZ 0.646 (0.007), rDZ 0.371 (0.010), h2 0.468 (0.010), and c2 0.177 (0.012). The N block on the same page prints h2 from 333 studies and 448,775 pairs, and c2 from 345 studies and 452,963 pairs. Table 2 prints π0 = 0.57 for 450 cognitive traits. That proportion is not the heritability.
- Claim text: For the cognitive domain, Supplementary Table 16 reports h2 = 0.468 (s.e.m. 0.010; 333 studies; 448,775 pairs) and c2 = 0.177 (s.e.m. 0.012; 345 studies; 452,963 pairs), with rMZ = 0.646 (s.e.m. 0.007) and rDZ = 0.371 (s.e.m. 0.010).

### F010 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06.
- Locator: advance-online PDF page 6, Table 2, All traits row; the results sentence on that page stating that the pattern consistent with 2rDZ = rMZ was 69%.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: The same section says only 3 of 28 domains had a majority of studies inconsistent with that model: activities 35%, reproduction 44%, dermatological 45%.
- Reopen: Table 2 prints All traits n traits = 5,185 and π0 = 0.69. The header defines π0 as the proportion of studies consistent with resemblance solely from additive genetic variation. The results sentence prints 69% for the 2rDZ = rMZ pattern. The same paragraph prints the three-domain exception in F027.
- Adversarial check: the 69% is not uniform. Table 2 domain π0 values include activities 0.35, reproduction 0.44, and dermatological 0.45.
- Claim text: Of 5,185 traits with both correlations, 69% had a pattern consistent with 2 x rDZ = rMZ, which the authors interpret as resemblance due only to additive genetic variation.

### F011 — KEEP

- Legacy ledger status: `kept` (question 1, cycle 1). Reopened 2026-11-06.
- Locator: advance-online PDF page 10, Online Methods, the sentence beginning "We thus assumed independency of samples."
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: They also report that 34% of studies used US samples, with South America 0.5%, Africa 0.2%, and Asia 5%.
- Reopen: the page prints "We thus assumed independency of samples in the meta-analyses. This assumption leads to an underestimation of the variance of weighted estimates and an overestimation of their precision." The geography percentages in the ledger note are on PDF page 2, with F001.
- Claim text: The authors state that overlapping twin samples across papers were treated as independent, which underestimates the variance of the weighted estimates and overstates their precision.

### F027 — KEEP

- Legacy ledger status: `kept` (question 3, cycle 3). Reopened 2026-11-06 with the Table 2 reading for F010.
- Locator: advance-online PDF page 6, results paragraph beginning "In only 3 of 28 general trait domains," and Table 2 rows Activities, Reproduction, and Dermatological.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: The all-trait proportion consistent with the additive pattern is 69 percent, logged as F010.
- Reopen: the paragraph prints "In only 3 of 28 general trait domains were most studies inconsistent with this model. These domains were activities (35%), reproduction (44%) and dermatological (45%)." Table 2 prints π0 = 0.35, 0.44, and 0.45 for those domains.
- Claim text: Polderman et al. 2015 Table 2 reports that most studies were inconsistent with a purely additive twin-correlation model in only 3 of 28 domains: activities (35 percent), reproduction (44 percent), and dermatological (45 percent).

### F028 — KEEP

- Legacy ledger status: `kept` (question 3, cycle 3). Reopened 2026-11-06 on the same Supplementary Table 16 page as F006 and F009.
- Locator: supplementary PDF page 50, Supplementary Table 16, Cell and Reproduction rows, h2 and c2 columns.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: These two domains qualify a universal reading of Turkheimer's second law. The all-trait reported figures still have h2 = 0.488 above c2 = 0.174.
- Reopen: Cell prints h2 0.149 (0.054) and c2 0.674 (0.048). Reproduction prints h2 0.313 (0.099) and c2 0.320 (0.061). The all-trait Table 1 contrast, h2 0.488 above c2 0.174, remains F003.
- Claim text: In Polderman Supplementary Table 16, reported shared environment exceeds reported heritability in the cell domain (c2 = 0.674, s.e.m. 0.048; h2 = 0.149, s.e.m. 0.054) and is essentially tied with it in reproduction (c2 = 0.320, s.e.m. 0.061; h2 = 0.313, s.e.m. 0.099).

### F029 — KEEP

- Legacy ledger status: `kept` (question 3, cycle 3). Reopened 2026-11-06 from Table 2.
- Locator: advance-online PDF page 6, Table 2, row Temperament and personality functions, rMZ columns.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: That MZ discordance is the quantitative neighborhood of Turkheimer's 'around 50 percent' for a behavioral trait. The all-trait rMZ of 0.636 leaves a smaller remainder, about 36 percent.
- Reopen: the row prints rMZ 0.470 (0.008), 1,134 traits, 334,190 pairs. The "about 53 percent" remainder is 1 − 0.470. The table does not print 53%.
- Claim text: For temperament and personality functions, Polderman Table 2 gives rMZ = 0.470 (s.e.m. 0.008; 1,134 traits; 334,190 pairs), so about 53 percent of the variance is not shared by monozygotic twins.

### F037 — LEGACY-UNVERIFIED

- Legacy ledger status: `kept` (question 4, cycle 4).
- Locator recorded in the ledger: Polderman Supplementary Table 16; Savage results paragraph; Lee Supplementary Note section 3.3.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: The Lee comparison mixes educational attainment with the cognitive trait domain. It is an arithmetic gap, not a within-phenotype decomposition.
- Reopen note, 2026-11-06: F009, F033, and F036 are now KEEP, so the inputs 0.468, 0.19, and 0.147 are printed. Subtracting them gives 0.278 and 0.321. No source prints those gaps. Educational attainment is not the cognitive-domain phenotype. F037 stays LEGACY-UNVERIFIED.
- Claim text: The gap between Polderman et al. 2015 cognitive-domain twin heritability (h2 = 0.468) and Savage et al. 2018 SNP heritability (0.19) is 0.278. The gap between that same twin figure and Lee et al. 2018 mean EduYears SNP heritability (0.147) is 0.321.

### V001 — KEEP

- Reopened 2026-11-06. Not a legacy ledger id.
- Remote primary, not a local raw copy: publisher advance-online PDF of https://doi.org/10.1038/ng.3285 (PDF metadata: Nature Genetics volume 47, pages 702–709; created 12 May 2015).
- Locator: PDF page 3 of 11, section "Estimates of h2 and c2 cluster in functional domains".
- The page prints: "The lowest heritability estimates were for traits in the environment, reproduction and social values domains (Fig. 2d and Supplementary Table 16)."
- This KEEP is the quotation. It does not make that sentence the ranking in Supplementary Table 16. See V002 and F007.

### V002 — KEEP

- Reopened 2026-11-06. Not a legacy ledger id.
- Remote primary, not a local raw copy: supplementary PDF whose pages end "Nature Genetics: doi:10.1038/ng.3285" (PDF title "ng.3285"; created 6 May 2015).
- Locator: supplementary PDF page 50, Supplementary Table 16, h2 estimate and SE columns, and the Nstudies/Npairs block under those columns.
- Cell h2 = 0.149 (SE 0.054; 23 studies; 1,808 pairs). Environment h2 = 0.290 (SE 0.017; 95 studies; 195,606 pairs). Reproduction h2 = 0.313 (SE 0.099; 10 studies; 28,819 pairs). Social values h2 = 0.313 (SE 0.019; 38 studies; 54,610 pairs). Social interactions h2 = 0.319 (SE 0.038; 26 studies; 52,889 pairs).
- Same table, same row alignment: ophthalmological h2 = 0.712 (SE 0.041) and cell c2 = 0.674 (SE 0.048). Both match the main-text sentences for the highest h2 and the largest c2, so the cell h2 column is not a shifted read.
- Among domains with a non-missing h2 on this page, Cell is the lowest. Aging, Developmental, and Muscular have no h2 estimate in the table.

### V012 — KEEP

- Read 2026-11-11. Not a legacy ledger id.
- Remote primary, not a local raw copy: supplementary PDF whose pages end "Nature Genetics: doi:10.1038/ng.3285" (PDF title "ng.3285"; created 6 May 2015). Not copied into `research/raw/`.
- Locator: Supplementary Table 26 on supplementary PDF page 58. The assumptions are in the Supplementary Note on PDF page 21.
- Page 21 sets every trait to an AE model with true h2 = 0.6 and average samples of about 270 MZ pairs and 500 DZ pairs. At that average size it predicts full-model h2 = 0.492, close to the observed 0.488. It then says the bias is non-linear in sample size, so the average across 3,160 entries is Supplementary Table 26, and that the usual testing strategy produces "a nearly 10% downward bias of the estimate of narrow sense heritability."
- Table 26 prints three columns, ACE = FULL, ANE = FULL, and Average. rMZ is 0.579, 0.621, and 0.600. rDZ is 0.374, 0.226, and 0.300. h2 (FULL) is 0.410, 0.283, and 0.347. c2/n2 (FULL) is 0.169, 0.338, and 0.254. h2 (BEST) is 0.574, 0.562, and 0.568. c2/n2 (BEST) is 0.023, 0.041, and 0.032. The type-I error rate for C or N is 0.133, 0.121, and 0.127.
- Adversarial check: the table does not reestimate the meta-analysis. True h2 is set to 0.60. The full-model average of 0.347 is a larger drop than the main-text "10%" sentence and larger than the page-21 average-sample-size prediction of 0.492. The best-model average is 0.568. No cell is printed as 10%. F003 stays 0.488. F005 stays the authors' 10% sentence.

## Contested Claims

F007 and F008 were reopened. Both quotations are in the primary PDFs. The split is internal and remains: the prose names three domains, and Supplementary Table 16's lowest reported h2 is the cell domain. Neither row is dropped.

### F007 — CONTESTED; LEGACY-UNVERIFIED

- Legacy ledger status: `contested` (question 1, cycle 1).
- Locator recorded in the ledger: Results, 'Estimates of h2 and c2 cluster in functional domains'.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: Contested against F008. The same paper's Supplementary Table 16 reports a lower cell-domain h2.
- Reopen: V001 confirms this sentence on advance-online PDF page 3. The sentence is real. It is not the lowest row of Supplementary Table 16.
- Claim text: The main text states that the lowest heritability estimates were for the environment, reproduction, and social values domains.

### F008 — CONTESTED; LEGACY-UNVERIFIED

- Legacy ledger status: `contested` (question 1, cycle 1).
- Locator recorded in the ledger: Supplementary Table 16.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: Contested against F007. Social interactions is next at h2 = 0.319 (s.e.m. 0.038). Cell c2 in the same row is 0.674 (s.e.m. 0.048), matching the main text.
- Reopen: V002 confirms these h2 values on supplementary PDF page 50. The numbers stay. The ranking disagreement with F007 stays.
- Claim text: Supplementary Table 16 reports cell-domain h2 = 0.149 (s.e.m. 0.054; 23 studies; 1,808 pairs), which is lower than environment h2 = 0.290 (s.e.m. 0.017; 95 studies; 195,606 pairs), reproduction h2 = 0.313 (s.e.m. 0.099; 10 studies; 28,819 pairs), and social values h2 = 0.313 (s.e.m. 0.019; 38 studies; 54,610 pairs).

## Disproven Ideas / Dead Ends

Dropped rows stay out of synthesis except as dead ends.

### F013 — DROPPED; LEGACY-UNVERIFIED

- Legacy ledger status: `dropped` (question 1, cycle 1).
- Locator recorded in the ledger: Abstract contrasted with Supplementary Table 16.
- Remote primary, not a local raw copy: https://doi.org/10.1038/ng.3285
- Ledger source tier: Tier-1.
- Ledger note: 0.488 is the random-effects mean of reported estimates. Domain h2 in Supplementary Table 16 runs from 0.149 (cell) to 0.712 (ophthalmological).
- Claim text: Every human trait has a heritability of 49%.

## Next Open Hypothesis

F001 and F005–F011 are KEEP, as are F027–F029 and V012. F007 and F008 stay contested. F037 stays unverified as a printed gap. F012 and F013 stay dropped. Supplementary Table 26 has been read. Its simulation does not replace 0.488.
