# Savage et al. 2018 intelligence GWAS

## Citation

Savage JE, Jansen PR, Stringer S, et al. Nature Genetics. 2018;50:912–919.

Remote primary (not a file in `research/raw/`): https://doi.org/10.1038/s41588-018-0152-6

## Core thesis

A GWAS meta-analysis of intelligence reports SNP heritability and an upper bound on polygenic prediction in independent samples.

## Coverage

Related: [[snp-heritability]] [[polygenic-score]] [[jeanne-savage]]

Provenance is `research/findings.tsv`. On 2026-11-06 the published Nature Genetics article was reopened through the Europe PMC full text of PMID 29942086 (same paper as https://doi.org/10.1038/s41588-018-0152-6; volume 50, July 2018, pages 912–919). It was not copied into `research/raw/`. The bioRxiv preprint (10.1101/184853, N = 279,930) is a different version and was not used. F036 is KEEP. F039 stays dropped. On 2026-11-07 the PMC download page returned a proof-of-work challenge. The same workbook was then opened from the journal supplementary file 41588_2018_152_MOESM3_ESM.xlsx. V004 names the four samples. V005 is Supplementary Table 9.

## Verified Facts & Numbers

Local raw copy: MISSING. See `research/raw/README.md`. Rows below are KEEP only where this page says so.

### F036 — KEEP

- Legacy ledger status: `kept` (question 4, cycle 4). Reopened 2026-11-06.
- Locator: Nature Genetics 50:912–919, results paragraph beginning "Despite sample and methodological variations," as printed in the Europe PMC full text of the published article (PMID 29942086). The next paragraph, beginning "In the meta-analysis," contains the 5.2 percent sentence.
- Remote primary, not a local raw copy: https://doi.org/10.1038/s41588-018-0152-6
- Ledger source tier: Tier-1.
- Ledger note: The LD-score intercept is 1.08 (SE 0.02). The per-sample R-squared values are in Supplementary Table 9, which was not opened, so only the paper's 'up to 5.2 percent' is logged.
- Reopen: the paragraph prints full-sample h²_SNP = 0.19 (s.e. = 0.01), age-stratified h²_SNP = 0.19–0.22, LD-score intercept 1.08 (s.e. = 0.02), and λ_GC = 1.92. The following paragraph prints "up to 5.2% of the variance in intelligence in four independent samples." Sample size n = 269,867 is in the abstract and the study description: 14 European-ancestry cohorts and 9,295,118 variants.
- Adversarial check: Supplementary Table 9 was still not opened on 2026-11-07, so the four sample-specific R² values stay unread and the KEEP is only the paper's "up to 5.2%" sentence. The methods name those samples (V004) without printing the R² cells. The bioRxiv preprint uses N = 279,930 and is not this result. SNP h² 0.19 and prediction of at most 5.2% do not recover the cognitive-domain twin h² of 0.468 (F003's domain is a different estimator; F039 stays dropped). The authors say the intercept shows most of the λ_GC inflation is polygenic signal; that is their reading of the intercept, not a second heritability.
- Claim text: Savage et al. 2018 report a full-sample SNP heritability of intelligence of 0.19 (SE 0.01) in 269,867 individuals, with age-stratified estimates of 0.19 to 0.22, and write that polygenic scores explain up to 5.2 percent of the variance in intelligence in four independent samples.

### V004 — KEEP

- Reopened 2026-11-07. Not a legacy ledger id.
- Locator: PMC6411041 online methods, section "Polygenic Scoring," of the published article https://doi.org/10.1038/s41588-018-0152-6.
- The paragraph prints that four cohorts were reserved for score validation: a child sample (GENR), a young-adult sample (S4S), an adult sample (RS), and UKB-wb (N = 53,576).
- This KEEP names the samples. The R² cells are V005.

### V005 — KEEP

- Reopened 2026-11-07. Not a legacy ledger id. This is the claim gated in this batch.
- Locator: supplementary workbook 41588_2018_152_MOESM3_ESM.xlsx, sheet "Table S9," title "Supplementary Table 9. Polygenic scores derived from GWAS meta-analysis results predicting intelligence in independent samples." Same paper as https://doi.org/10.1038/s41588-018-0152-6. The file was not copied into `research/raw/`.
- The sheet prints four validation blocks. Discovery and validation sample sizes are GENR 267,938 and 1,929; Spit 4 Science 267,049 and 2,818; Rotterdam Study 263,685 and 6,182; UK Biobank web-based 216,291 and 53,576.
- The column headed "D R2" is the incremental R². Highest LDpred cells: GENR 4.18894×10⁻² at prior 1; Spit 4 Science 4.538886×10⁻² at prior 1; Rotterdam Study 2.407585×10⁻² at the infinitesimal prior; UK Biobank web-based 4.711566×10⁻² at the infinitesimal prior.
- Highest PRSice cells: GENR 4.135424×10⁻² at p = 0.104; Spit 4 Science 3.990349×10⁻² at p = 0.041; Rotterdam Study 1.962267×10⁻² at p = 0.02; UK Biobank web-based 5.215642×10⁻² at p = 0.058.
- Adversarial check: the table note says the PRSice threshold is the discovery p-value filter that optimized prediction in the validation sample. The 5.2% sentence in the main text matches that UK Biobank PRSice cell, 5.215642×10⁻², not an LDpred cell. The highest LDpred cell in the same UK Biobank block is 4.711566×10⁻². Spit 4 Science LDpred at prior 0.001 has incremental R² of 0.

## Contested Claims

No contested legacy row uses this URL as its source.

## Disproven Ideas / Dead Ends

Dropped rows stay out of synthesis except as dead ends.

### F039 — DROPPED; LEGACY-UNVERIFIED

- Legacy ledger status: `dropped` (question 4, cycle 4).
- Locator recorded in the ledger: Savage results paragraph compared with Polderman Supplementary Table 16 and Lee polygenic-prediction section.
- Remote primary, not a local raw copy: https://doi.org/10.1038/s41588-018-0152-6
- Ledger source tier: Tier-1.
- Ledger note: Out-of-sample prediction tops out at 5.2 percent for Savage and about 10 to 13 percent for Lee, against a cognitive-domain twin h2 of 0.468.
- Reopen: F036 confirms the Savage side (h²_SNP = 0.19 and up to 5.2% prediction). That side still does not recover twin heritability. The Lee side of this sentence was not reopened in this batch.
- Claim text: The polygenic scores in Lee et al. 2018 and Savage et al. 2018 recover the twin-study heritability of cognitive traits.

## Next Open Hypothesis

F036, V004, and V005 are KEEP. The 5.2% ceiling is the UK Biobank web-based PRSice cell. Do not use the bioRxiv preprint (N = 279,930) as a substitute.
