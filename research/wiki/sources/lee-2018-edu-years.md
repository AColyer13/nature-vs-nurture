# Lee et al. 2018 educational attainment GWAS

## Citation

Lee JJ, Wedow R, Okbay A, et al. Nature Genetics. 2018;50:1112–1121.

Remote primary (not a file in `research/raw/`): https://doi.org/10.1038/s41588-018-0147-3

## Core thesis

A GWAS of years of schooling in about 1.1 million people of European descent reports SNP heritability, lead SNPs, and out-of-sample polygenic prediction, with within-family and ancestry limits.

## Coverage

Related: [[snp-heritability]] [[polygenic-score]] [[james-lee]]

Provenance is `research/findings.tsv`. The supplementary PDF and the published article via PMC6393768 full text (https://doi.org/10.1038/s41588-018-0147-3) were reopened remotely and were not copied into `research/raw/`. F032, F033, F034, F035, and F038 are KEEP.

## Verified Facts & Numbers

Local raw copy: MISSING. See `research/raw/README.md`. Rows below are KEEP only where this page says so.

### F032 — KEEP

- Legacy ledger status: `kept` (question 4, cycle 4). Reopened 2026-11-07.
- Locator: PMC6393768 full text of Nature Genetics 50:1112–1121, opening paragraph, and Results section "Primary GWAS of EduYears."
- Remote primary, not a local raw copy: https://doi.org/10.1038/s41588-018-0147-3
- Ledger source tier: Tier-1.
- Ledger note: The GWAS was restricted to European-descent cohorts.
- Reopen: the opening paragraph prints "N = 1,131,881" and "We identify 1,271 lead SNPs." The results section prints "1,271 approximately independent (pairwise r2 < 0.1) SNPs at genome-wide significance (P < 5×10−8)." The same section prints that association analyses were restricted to European-descent individuals.
- Adversarial check: 995 of those SNPs remain at the stricter threshold P < 1×10−8. The opening paragraph also reports ten X-chromosome lead SNPs in a subsample of 694,894, which are not part of the 1,271. The 0.147 SNP-heritability mean (F033) is not an LD-score regression on all 1,131,881 people.
- Claim text: Lee et al. 2018 meta-analyzed educational attainment (EduYears) in 1,131,881 individuals of European descent and identified 1,271 approximately independent genome-wide-significant SNPs.

### F033 — KEEP

- Legacy ledger status: `kept` (question 4, cycle 4). Reopened 2026-11-06.
- Locator: supplementary PDF page 46, section 3.3 ("Variation in Heritability and Mean Genetic Correlation of EduYears Across Cohorts"), the paragraph that limits the data to non-negative estimates; PDF page 47, the Results paragraph; restated on PDF page 56, section 3.8 ("Concluding Discussion").
- Remote primary, not a local raw copy: https://doi.org/10.1038/s41588-018-0147-3
- Ledger source tier: Tier-1.
- Ledger note: Cohorts with negative heritability estimates were excluded before the average was taken. This is a mean of cohort-specific LD-score estimates, not one LD-score regression on the full meta-analysis.
- Reopen: page 46 prints that heritability was negative for 23 of 71 cohorts, that those cohorts are 32% of cohorts and 6% of respondents, and that the analysis uses the 48 cohorts with non-negative estimates, containing 1,060,743 respondents. Page 47 prints: "The sample-size-weighted mean heritability of EduYears across cohorts is 0.147 (SE = 0.009)." Page 56 repeats 0.147 (SE = 0.009) for those 48 cohorts.
- Adversarial check: dropping the 23 negative estimates raises the mean relative to an average that included them. The KEEP is only the mean after that filter, which the sentence states. It is not an LD-score heritability of the 1,131,881-person meta-analysis. A different regression on PDF page 51 also prints an expected heritability of 0.147, but with SE = 0.008 at mean covariates; that is not the section 3.3 mean. The standard error on the cross-cohort standard deviation is 0.048 around a point estimate of 0.023, so heterogeneity is poorly estimated and does not replace 0.147.
- Claim text: In the Lee et al. 2018 supplementary note, the sample-size-weighted mean SNP heritability of EduYears across 48 cohorts with non-negative estimates (1,060,743 respondents) is 0.147 (SE 0.009).

### F034 — KEEP

- Legacy ledger status: `kept` (question 4, cycle 4). Reopened 2026-11-06. This is the claim gated in this batch.
- Locator: Results, section "Polygenic Prediction," second paragraph, in the PMC6393768 full text of the published article.
- Remote primary, not a local raw copy: https://doi.org/10.1038/s41588-018-0147-3
- Ledger source tier: Tier-1.
- Ledger note: Incremental R-squared is the gain after sex, birth year, their interaction, and 10 principal components. The same section says the bottom-to-top quintile gap in college completion is 45 points in Add Health and 36 points in HRS.
- Reopen: the section defines incremental R² as the gain after sex, birth year, their interaction, and 10 principal components. Scores exclude the prediction cohorts. The LDpred HapMap3 score has incremental R² 12.7% in Add Health (N = 4,775) and 10.6% in HRS (N = 8,609), "a sample-size weighted average of 11.4%." The next paragraph prints the college-completion quintile gaps of 45 and 36 percentage points.
- Adversarial check, same article: after all demographic variables jointly, incremental R² falls to 4.6% (that paragraph, Supplementary Figure 12). Within-family effect sizes are roughly 40% smaller than GWAS effect sizes (Results, "Within-Family Association Analyses"). In 1,519 African-American HRS participants the incremental R² is 1.6% (same Polygenic Prediction section). Those limits qualify 11.4%; they do not replace the European-ancestry LDpred figure. See F038.
- Claim text: The LDpred polygenic score for EduYears, built without the prediction cohorts, had an incremental R-squared of 12.7 percent in Add Health (n = 4,775) and 10.6 percent in the Health and Retirement Study (n = 8,609), for a sample-size-weighted mean of 11.4 percent.

### F035 — KEEP

- Legacy ledger status: `kept` (question 4, cycle 4). Reopened 2026-11-06 with the prediction section.
- Locator: Results, "Related Cognitive Phenotypes and MTAG," WLS paragraph; Discussion, paragraph beginning "For research at the intersection of genetics and neuroscience."
- Remote primary, not a local raw copy: https://doi.org/10.1038/s41588-018-0147-3
- Ledger source tier: Tier-1.
- Ledger note: Add Health verbal-cognition incremental R-squared values in that section are 5.1 percent (GWAS) and 6.9 percent (MTAG).
- Reopen: the discussion prints scores that "explain 11–13% and 7–10% of the variance of EA and cognitive performance, respectively." The WLS paragraph prints MTAG 9.7% of Cognitive Performance variance versus 7.0% for the GWAS score. The same paragraph prints Add Health verbal-cognition incremental R² of 5.1% (GWAS) and 6.9% (MTAG).
- Claim text: Lee et al. write that multi-trait scores explain 11 to 13 percent of the variance in educational attainment and 7 to 10 percent of the variance in cognitive performance. In the Wisconsin Longitudinal Study the MTAG score predicts 9.7 percent of cognitive-performance variance, versus 7.0 percent for the GWAS score.

### F038 — KEEP

- Legacy ledger status: `kept` (question 4, cycle 4). Reopened 2026-11-06 as the countercheck on F034.
- Locator: Results, "Within-Family Association Analyses," the all-SNP paragraph; Results, "Polygenic Prediction," the African-American HRS paragraph; Discussion caveat paragraph.
- Remote primary, not a local raw copy: https://doi.org/10.1038/s41588-018-0147-3
- Ledger source tier: Tier-1.
- Ledger note: Adversarial check inside the same paper. The authors say it is inappropriate to treat the score as a measure of genetic endowment without controlling for rearing environment.
- Reopen: the within-family paragraph prints "within-family effect sizes are roughly 40% smaller than GWAS effect sizes" (22,135 sibling pairs; GWAS comparison N = 1,070,751). The prediction section prints incremental R² of 1.6% in African-American HRS participants (N = 1,519), "an attenuation of 85%." The discussion says it is inappropriate to interpret the EduYears score as a measure of genetic endowment without controls for this bias.
- Claim text: Lee et al. estimate that within-family effect sizes are roughly 40 percent smaller than the GWAS effect sizes, and that the EduYears score's incremental R-squared falls to 1.6 percent in 1,519 African-American Health and Retirement Study participants.

## Contested Claims

No contested legacy row uses this URL as its source.

## Disproven Ideas / Dead Ends

No dropped legacy row uses this URL as its source.

## Next Open Hypothesis

F032, F033, F034, F035, and F038 are KEEP. Supplementary Table 9 of [[savage-2018-intelligence]] is V005.
