# Hanscombe et al. 2012 TEDS SES

## Citation

Hanscombe KB, Trzaskowski M, Haworth CMA, Davis OSP, Dale PS, Plomin R. Socioeconomic status (SES) and children's intelligence (IQ): in a UK-representative sample SES moderates the environmental, not genetic, effect on IQ. PLoS ONE. 2012;7(2):e30320. DOI 10.1371/journal.pone.0030320. Received 4 August 2011. Accepted 16 December 2011. Published 1 February 2012.

Remote primary (not a file in `research/raw/`): https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0030320&type=printable

## Core thesis

In the Twins Early Development Study, parental socioeconomic status does not raise the genetic variance of children's general cognitive ability. Where the variance split changes, the change is in the shared-environment term, which is larger at lower SES.

## Coverage

Related: [[gene-environment-interaction]] [[twin-design]] [[eric-turkheimer]] [[turkheimer-2003-ses-iq]] [[tucker-drob-bates-2016]] [[figlio-2017-florida-ses]] [[ken-hanscombe]]

Read 2026-12-03 from the PLoS ONE printable PDF, 16 pages. It was not copied into `research/raw/`. A minus glyph in that PDF is stored in a font that extracts as the digit 2. The coefficients below were checked against the glyph positions on pages 7 and 10. Supplementary Tables S1–S3 were not opened as a laid-out table.

## Verified Facts & Numbers

### V026 — KEEP

- Locator: PLoS ONE 7(2):e30320, Methods, "Participants," PDF page 3.
- TEDS is a population-based longitudinal study of twins born in England and Wales in 1994, 1995, and 1996. Zygosity used a parent-rated instrument that the paper says yielded 95% accuracy against DNA markers; uncertainties were followed up with DNA testing.
- The analysis subsample is 8,716 twin pairs (2,996 monozygotic and 5,720 dizygotic) with an IQ score for at least one twin at any age and at least one SES index. Age-specific models use the available subset with full-information maximum likelihood.

### V027 — KEEP

- Locator: abstract, PDF page 1, and Results, "Performance of the continuous moderator model," PDF page 7.
- The authors' power calculation says about 5,000 twin pairs are required to detect moderation of the genetic component as small as 0.25, with about 80% power. They translate that moderation into a heritability difference of about 11% at −2 SD of SES and about 53% at +2 SD.
- The same results section says about 2,500 MZ pairs and 2,500 DZ pairs are needed to detect a genetic moderation between 0.25 and 0.30 with 80% power. That pair count is the same 5,000-pair total.

### V028 — KEEP

- Locator: Table 6, PDF page 10, SES index 1 row, age 7 column; Results paragraph on PDF page 7; Table 7, PDF page 12.
- SES index 1 is parental education and occupation at first contact, when the twins were 18 months old. At age 7 the full continuous-moderator model prints a = 0.60, c = 0.46, e = 0.57, βA = 0.03, βC = −0.04, βE = −0.01, and βM = 0.31.
- The results text says the best-fitting model at ages 3, 7, and 12 for this index has no moderation of the genetic or environmental components. Table 7 marks those three ages the same way. Age 7 is the age of the WISC sample in [[turkheimer-2003-ses-iq]]. This table does not print h2 = 0.10 versus 0.72.

### V029 — KEEP

- Locator: Results, SES index 1, PDF page 7, and Table 6 age-10 column.
- The only significant genetic moderation the results text reports for SES index 1 is at age 10: βA = −0.10, a decrease in the additive-genetic path as SES rises. Table 6 prints that cell as −0.10.
- The same paragraph says every significant moderation for this index was in the direction of greater IQ variance at lower SES. The discussion, PDF page 9, says this age-10 genetic term was opposite the environmental-disadvantage prediction and was not significant when SES was the age-7 education-and-occupation composite or the age-9 family income.

### V030 — KEEP

- Locator: "Discontinuous analysis," PDF page 9.
- At age 9 the sample is split into quartiles. For SES index 1, shared environment is .40 in the bottom quartile (95% CI .27–.53) and .19 in the top quartile (95% CI .08–.31). For SES index 2 the same contrast is .48 (.34–.62) versus .25 (.13–.37).
- Equating the SES index 1 shared-environment term across those quartiles changes fit by Δ−2lnL = 5.45 on 1 df (ΔAIC = 3.45, p = .02). The paragraph says the heritability estimates are identical in the low- and high-SES groups and does not print that common value.

## Contested Claims

### Age-14 shared-environment sign inside this paper

- The results paragraph on PDF page 7 says the age-14 best-fitting model for SES index 1 has βC = −.19.
- Table 6 on PDF page 10 prints the age-14 SES index 1 βC cell as 0.19, with no minus glyph in that cell.
- Both strings are in the file that was opened. The sign of that one cell is contested inside the article. It does not change V028 or V029.

### UK null genetic moderation against the U.S. interaction

- This paper's own data, V028 and V029, do not show heritability rising with SES. The age-9 quartile split in V030 puts the extra low-SES variance on C, and the authors say the unstandardized genetic effect does not differ.
- [[turkheimer-2003-ses-iq]] prints a U.S. median split of h2 = 0.10 versus 0.72 at age 7, and a continuous model the authors describe as essentially zero heritability at the impoverished end. [[tucker-drob-bates-2016]] prints a pooled U.S. a′ of 0.074 and heritability of 26% to 61%. [[figlio-2017-florida-ses]] prints later Florida achievement A′ estimates that are negative or include zero.
- The split is country, age, and test. Hanscombe and colleagues discuss that possibility in the PDF page 11 sampling section and cite the 2003 median-split percentages as 10%–72% in their Table 1. Those 10% and 72% figures are not re-measured here. They stay KEEP only on the 2003 page.

### SES index 2 quartile fit line

- The same PDF page 9 sentence that prints the consistent SES index 1 fit change also prints, for SES index 2, Δ−2lnL = 3.572, Δdf = 1, and ΔAIC = 5.57.
- Under the paper's own definition AIC = χ² − 2df, 3.572 on 1 df is not an AIC change of 5.57. The C point estimates in V030 are the numbers used. The index 2 fit triple is not a KEEP.

## Disproven Ideas / Dead Ends

### This article is not a reared-apart WAIS table

- It does not print MZA or DZA full-scale WAIS correlations of 0.62 and 0.50. F022 on [[joseph-2022-mistra-reevaluation]] stays dropped.

### F050 stays dropped

- The detectable genetic swing in V027 is the authors' power translation, about 11% to 53%, and the study reports that it did not find that swing. Nothing here restores the claim that later studies reproduce heritability from about zero to nearly 100%.

### Table 1 is a literature summary

- The 10%–72%, 5%–50%, and other rows in Table 1 are the authors' summary of earlier papers. They are not new measurements. The Turkheimer row is not a second KEEP of h2 = 0.10 versus 0.72.

## Next Open Hypothesis

A primary results table that prints both full-scale MZA and DZA WAIS correlations is still required before any revival of F022. Supplementary Tables S1–S3 of this article, the nested-model tests behind Table 7, were not opened cell by cell. The main text already names which terms the authors treated as significant.
