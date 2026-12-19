# Figlio, Freese, Karbownik, and Roth 2017 Florida SES

## Citation

Figlio DN, Freese J, Karbownik K, Roth J. Socioeconomic status and genetic influences on cognitive development. Proceedings of the National Academy of Sciences. 2017;114(51):13441–13446. DOI 10.1073/pnas.1708491114. Received 26 May 2017. Approved 18 October 2017. Published online 13 November 2017.

Remote primary (not a file in `research/raw/`): https://pmc.ncbi.nlm.nih.gov/articles/PMC5754768/

## Core thesis

In Florida birth and public-school records, genetic variance in math and reading scores does not rise with maternal education. The modified ACE moderator A′ is negative or includes zero.

## Coverage

Related: [[gene-environment-interaction]] [[twin-design]] [[eric-turkheimer]] [[david-figlio]] [[tucker-drob-bates-2016]] [[turkheimer-2003-ses-iq]]

Read 2026-12-03 from the Europe PMC PDF of the published article, pages 13441–13446. It was not copied into `research/raw/`. The SI Appendix tables named in the text were not opened cell by cell.

## Verified Facts & Numbers

### V023 — KEEP

- Locator: PNAS 114:13441, "Current Study."
- Children born in Florida from 1994 to 2002 and later enrolled in Florida public schools. The twin file with matched birth and school records and test scores is 24,640 twins.
- In that twin sample, 25.6% of mothers were African American, 18.0% were Hispanic, 14.5% were aged 21 or younger, and 32.0% were unmarried at the birth.
- Figure 1 caption, page 13442: the combined file is 299,426 children (24,640 twins and 274,786 singletons) and 1,796,532 children-year observations.
- Figure 3 caption, page 13443: the twin variance split uses 24,640 twins and 147,828 children-year observations.
- Zygosity is not in the administrative file. Opposite-sex pairs are dizygotic. Same-sex pairs are treated as a mix. The main ACE models use relatedness 0.76 in grades 3–5 and 0.77 in grades 6–8. Relatedness is (n − M)/n + 0.5(M/n), where n is the number of same-sex twins and M is the number of opposite-sex twins.

### V024 — KEEP

- Locator: PNAS 114:13442, paragraph on Figure 1.
- Children whose mothers did not finish high school scored about 0.5 SD below the overall mean. Children whose mothers completed college scored about 0.7 SD above it. The tests are the Florida Comprehensive Assessment Test in mathematics and reading, standardized within sex.

### V025 — KEEP

- Locator: PNAS 114:13444, Table 1, "Modified ACE variance components model." SES in the table is years of maternal education at birth. A is the additive-genetic variance at average SES. A′ is the genetic × SES moderator. The Scarr-Rowe prediction stated in the table note is that A′ is positive and statistically significant.
- Math, grades 3–5: A = 0.590, M = 0.143, C = 0.052, E = 0.209, A′ = −0.101, 95% CI −0.120 to −0.082, n = 34,432.
- Reading, grades 3–5: A = 0.619, M = 0.149, C = 0.003, E = 0.224, A′ = −0.030, 95% CI −0.073 to 0.013. That row does not print a separate n.
- Math, grades 6–8: A = 0.628, M = 0.169, C = 0.000, E = 0.181, A′ = −0.050, 95% CI −0.110 to 0.010, n = 21,653.
- Reading, grades 6–8: A = 0.594, M = 0.166, C = 0.017, E = 0.197, A′ = −0.077, 95% CI −0.130 to −0.023. That row does not print a separate n.
- Two intervals exclude zero, and both are negative: math grades 3–5 and reading grades 6–8. The other two intervals include zero.
- Adversarial check: the sharpest printed moderator is math grades 3–5, A′ = −0.101. The same article says the file has no zygosity measure, and that over assumed monozygotic shares of 0.4 to 0.6 the interaction terms stayed signed against the Scarr-Rowe prediction but were not always significant (SI Appendix Table S3, not opened here). The outcome is an achievement test, not the Wechsler full-scale IQ used in [[turkheimer-2003-ses-iq]]. This row does not replace h2 = 0.10 versus 0.72.

## Contested Claims

### Sign of the U.S. Gene × SES term

- [[tucker-drob-bates-2016]] Table 2 prints a U.S. a′ of 0.074 (SE 0.020) and, on the Figure 1 paragraph, heritability of 26% at 2 SD below mean SES and 61% at 2 SD above it.
- This 2017 Table 1 prints A′ from −0.101 to −0.030. None of the four point estimates is positive. Two confidence intervals include zero.
- The split is the sample and the phenotype. Tucker-Drob and Bates pool earlier twin and sibling studies, many with measured zygosity and cognitive tests. Figlio and colleagues use Florida public-school achievement tests, same-sex versus opposite-sex pairs, and maternal education at birth. F050 on [[tucker-drob-bates-2016]] stays dropped: neither paper prints a swing from about zero heritability to nearly 100%.

## Disproven Ideas / Dead Ends

### Full-scale MZA 0.62 and DZA 0.50 are not in this article

- This paper is not a MISTRA results table. It does not print 0.62 or 0.50. F022 on [[joseph-2022-mistra-reevaluation]] stays dropped.
- Segal, Born Together—Reared Apart (2012), pages 285–286, was checked again on 2026-12-03 and was still not opened. Google Books and the Internet Archive did not serve those pages. Newman, Tellegen, and Bouchard (1998) and McCourt et al. (1999) were not opened; no open full text was retrieved.

## Next Open Hypothesis

A primary results table that prints both full-scale MZA and DZA WAIS correlations is still required before any revival of F022. SI Appendix Table S3 of this article, the zygosity-share sensitivity, was named in the main text and was not opened cell by cell.
