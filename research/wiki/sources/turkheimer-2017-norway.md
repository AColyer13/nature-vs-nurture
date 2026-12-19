# Turkheimer et al. 2017 Norwegian conscripts

## Citation

Turkheimer E, Beam CR, Sundet JM, Tambs K. Interaction between parental education and twin correlations for cognitive ability in a Norwegian conscript sample. Behavior Genetics. 2017;47(5):507–515. DOI 10.1007/s10519-017-9857-z. Published online 25 July 2017. Issue date September 2017.

Remote primary (not a file in `research/raw/`): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5748346/

## Core thesis

In Norwegian male conscript twins, monozygotic and dizygotic correlations for a general ability score both decline as mid-parent education rises, and the dizygotic decline is steeper. A classical ACE model that keeps variances non-negative does not show that interaction. The interaction reappears only if shared-environment variance is allowed to go negative, because many dizygotic correlations fall below half the monozygotic correlation.

## Coverage

Related: [[gene-environment-interaction]] [[twin-design]] [[eric-turkheimer]] [[turkheimer-2003-ses-iq]] [[spengler-2018-german-pe]] [[tucker-drob-bates-2016]]

Read 2026-12-04 from the PMC5748346 HTML. It was not copied into `research/raw/`. This reading is the adversarial check on [[spengler-2018-german-pe]], which cites the article as a meaningful gene-by-parental-education interaction.

## Verified Facts & Numbers

### V036 — KEEP

- Locator: Method, opening paragraph, and the paragraph before Figure 2.
- The file with zygosity, an intelligence score, and education for at least one parent is 700 monozygotic pairs and 1,006 dizygotic pairs. The men were born in 1931–1960, with 1936–1943 missing, and were tested in the late teens or early twenties.
- Twin correlations for the general ability score are r = .84 in monozygotic twins and r = .51 in dizygotic twins. Mean general ability is 5.30 (SD 1.85). Mid-parent education correlates .35 with child general ability. Maternal education correlates .31 and paternal education correlates .34.

### V037 — KEEP

- Locator: Results paragraph introducing Table 1, and Table 1.
- Table 1 intercepts and slopes on mid-parent education: monozygotic correlation b0 = 0.83 (SE 0.01), b1 = −0.04 (SE 0.02); dizygotic correlation b0 = 0.45 (SE 0.03), b1 = −0.12 (SE 0.04).
- The same paragraph states the slopes as MZ −.04 (.02) and DZ −.12 (.04). The log variance of general ability has b1 = −0.22 (SE 0.04).

### V038 — KEEP

- Locator: Results paragraph after Figure 6, and Table 2.
- With ACE variances constrained to be non-negative, Table 2 prints an additive-genetic slope of 0.004 (SE 0.01) and a shared-environment slope of −0.02 (SE 0.06). The text says this model showed no indication of an interaction between mid-parent education and either A or C.
- With negative variances allowed, Table 2 prints an additive-genetic slope of 0.10 (SE 0.06) and a shared-environment slope of −0.12 (SE 0.06). The text calls the shared-environment decline significant.

### V039 — KEEP

- Locator: Results, "Distribution of Education and Censoring of GA Scores."
- In the right-censored model with four education levels, the linear trends are A = .853 (SE = 1.439) and C = −1.70 (SE = 2.55). Each trend alone is not statistically significant. A Wald test that both trends are zero is chi-square = 8.16 on 2 df, p = .016.
- The same paragraph says the effect appears in the twin correlations, or if A and C are allowed outside the classical twin-model bounds, and that most of it is in the highest education group.

## Contested Claims

### "Meaningful interaction" versus no interaction in the non-negative ACE model

- [[spengler-2018-german-pe]] cites this paper for a meaningful gene-by-parental-education interaction on general cognitive ability.
- V037 is a real decline in the twin correlations. V038 says the non-negative ACE parameterization does not show an A or C interaction. Both statements are in the primaries. The split is the constraint, not a dispute about the printed slopes.

### This is not the 2003 median split

- [[turkheimer-2003-ses-iq]] reports full-scale IQ heritability of 0.10 versus 0.72 at a median split of socioeconomic status in 7-year-olds. This 2017 paper does not print those two heritabilities. The outcome is a military stanine in young men, not the Wechsler scale used in 2003.

## Disproven Ideas / Dead Ends

### The Bronfenbrenner and Ceci footnote is not the results table

- The introduction quotes a footnote in which Sundet's preliminary correlations were .80 and .47 at low maternal education and .82 and .39 at higher education, with heritabilities .66 and .86, and says the dizygotic difference might not be significant. Those four correlations are the footnote, not Table 1. Table 1 is the model that was fit for this paper. The footnote numbers are not a second KEEP sample.

## Next Open Hypothesis

Whether other European papers that reported no gene-by-SES interaction on intelligence would show a twin-correlation slope if shared-environment variance were allowed to be negative. This paper names that as a possibility and does not reanalyze those files. The German test in [[spengler-2018-german-pe]] used the Purcell model and did not find a significant genetic moderation of the general score.
