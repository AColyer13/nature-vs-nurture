# Spengler et al. 2018 German parental education

## Citation

Spengler M, Gottschling J, Hahn E, Tucker-Drob EM, Harzer C, Spinath FM. Does the heritability of cognitive abilities vary as a function of parental education? Evidence from a German twin sample. PLoS ONE. 2018;13(5):e0196597. DOI 10.1371/journal.pone.0196597. Received 12 September 2017. Accepted 16 April 2018. Published 8 May 2018.

Remote primary (not a file in `research/raw/`): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5940208/

## Core thesis

In 531 German twin pairs aged 7 to 14, parental education does not significantly moderate the genetic variance of a general cognitive score. The one model that beats a main-effects model is verbal ability, and the term that clears p < .05 is nonshared environment, which is larger when parents are more educated.

## Coverage

Related: [[gene-environment-interaction]] [[twin-design]] [[turkheimer-2003-ses-iq]] [[tucker-drob-bates-2016]] [[hanscombe-2012-teds-ses]] [[figlio-2017-florida-ses]] [[turkheimer-2017-norway]] [[eric-turkheimer]] [[marion-spengler]]

Read 2026-12-04 from the Europe PMC full-text XML of PMC5940208. It was not copied into `research/raw/`.

## Verified Facts & Numbers

### V031 — KEEP

- Locator: Methods, "Participants."
- The analysis sample is 531 twin pairs (192 monozygotic: 106 male and 86 female; 339 dizygotic: 85 male, 103 female, and 151 opposite-sex). Total N = 1,062. Age 7 to 14 years, mean 10.25, SD 1.83.
- Parental education was available for 526 mothers (mean age 40.17, SD 4.30) and 517 fathers (mean age 42.65, SD 5.17).

### V032 — KEEP

- Locator: Table 1.
- Full-sample means (SD): total score 62.50 (15.25), verbal 27.53 (7.47), nonverbal 34.97 (10.01). N = 1,062.
- Intraclass correlations, MZ then DZ, with 95% intervals: total .81 [.75, .85] and .66 [.60, .72]; verbal .78 [.72, .83] and .63 [.56, .69]; nonverbal .72 [.64, .78] and .55 [.47, .62].

### V033 — KEEP

- Locator: Results, "Main effects models," and Table 3 unstandardized paths.
- For the total score the authors assign 29% of phenotypic variance to additive genetics, 47% to shared environment, 19% to nonshared environment, and the remaining 4% to parental education. Table 3 main-effects paths are a = 0.538 (SE 0.059), c = 0.684 (SE 0.050), e = 0.436 (SE 0.022), and βM = 0.201 (SE 0.039).
- Verbal main-effects shares in the same paragraph are 23% genetic, 49% shared environment, 24% nonshared environment, and 4% parental education. Nonverbal shares are 37%, 33%, 27%, and 3%.

### V034 — KEEP

- Locator: Results, "G×E analyses," Table 3 interaction columns, and Table 4.
- Total score: the interaction model does not fit better than main effects (difference in −2LL = 6.11 on 3 df, p = 0.11). The genetic moderation is βx = −0.017 (SE 0.071). Shared-environment moderation is βy = −0.079 (SE 0.056). Nonshared moderation is βz = 0.017 (SE 0.025).
- Verbal score: the interaction model fits better (difference in −2LL = 10.53 on 3 df, p = 0.01). The authors mark βz = 0.049 (SE 0.021) as p < .05, in the direction of more nonshared environment at higher parental education. They mark βx = −0.126 (SE 0.078) as p < .10, a tendency toward more genetic variance at lower parental education.
- Nonverbal score: difference in −2LL = 4.78 on 3 df, p = 0.19. βx = −0.006 (SE 0.076).

### V035 — KEEP

- Locator: Methods, "Cognitive ability."
- Tests were given by a parent at home in 49.7% of the sample and by a trained interviewer by telephone in 50.3%. The paper reports strong measurement invariance between those two administrations: χ²(df = 9, p = .28) = 10.89, CFI = .99, RMSEA = .02.

## Contested Claims

### The printed rough heritability range does not cover every Falconer figure on Table 1

- The descriptive-statistics paragraph says doubling the MZ–DZ gap gives a rough heritability "ranging from 28% - 32%."
- On the same Table 1, 2(.81 − .66) = .30 and 2(.78 − .63) = .30, which sit inside that range. 2(.72 − .55) = .34 for nonverbal ability does not. The intraclass correlations stay KEEP. The "28%–32%" sentence does not describe the nonverbal row.

### This sample does not reproduce h2 = 0.10 versus 0.72

- [[turkheimer-2003-ses-iq]] median-split full-scale heritabilities are 0.10 and 0.72. V034 does not print those two heritabilities, and the general-ability interaction test is p = 0.11.
- The verbal genetic coefficient that approaches p < .10 runs toward higher genetic variance at lower parental education, the opposite direction from the 2003 affluent-end result.

## Disproven Ideas / Dead Ends

### World Bank Gini figures were not reopened

- The discussion prints a U.S. Gini index of 40.64 in 2010 and a German index of 31.14 in 2010, and cites the World Bank. Those two numbers were not opened in the World Bank table. They are not KEEP from this paper.

### The questionnaire accuracy rate is a citation

- The zygosity section says physical-similarity questionnaires have accuracy rates of around 95% compared with DNA, citing Price et al. 2000. This sample's own DNA check is not in the paper. The 95% figure is not a KEEP from these 531 pairs.

## Next Open Hypothesis

A primary results table that prints both full-scale MZA and DZA WAIS correlations is still required before any revival of F022. On 2026-12-04 the Wayne State repository page for Bouchard, Human Biology 70:257–279 (1998), loaded, and the PDF link redirected to a bepress guest login with situation=subscription. A direct request for the PDF returned 403. The article was not read. [[turkheimer-2017-norway]] is the contrary European report this paper cites as a meaningful interaction. That 2017 results section splits the claim: twin-correlation slopes move with mid-parent education, and the non-negative ACE model does not.
